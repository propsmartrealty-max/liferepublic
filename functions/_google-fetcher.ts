/**
 * Enterprise Google Fetcher & Frontier AI Crawler Verification Module
 * Verifies Googlebot, Google-Extended, AdsBot, Chrome-Lighthouse & fetchers
 * against official Google published CIDR ranges + optional CloudFlare DoH FCrDNS.
 */

export type GoogleCrawlerClass =
    | 'common-crawler'
    | 'special-crawler'
    | 'user-triggered-fetcher'
    | 'ai-engine'
    | 'spoofed-ua'
    | 'standard';

export interface CrawlerClassification {
    isGoogleClaim: boolean;
    isAiClaim: boolean;
    isSearchBot: boolean;
    verified: boolean;
    verificationMethod: 'ip-range' | 'edge-cache-range' | 'ua-only' | 'none';
    crawlerClass: GoogleCrawlerClass;
    product: string;
    ipPrefix: string;
}

const GOOGLE_UA_PATTERNS: { re: RegExp; product: string; bucket: 'common' | 'special' | 'fetcher' }[] = [
    { re: /Googlebot-Image/i, product: 'Googlebot-Image', bucket: 'common' },
    { re: /Googlebot-News/i, product: 'Googlebot-News', bucket: 'common' },
    { re: /Googlebot-Video/i, product: 'Googlebot-Video', bucket: 'common' },
    { re: /Googlebot-Mobile/i, product: 'Googlebot-Mobile', bucket: 'common' },
    { re: /Googlebot/i, product: 'Googlebot', bucket: 'common' },
    { re: /GoogleOther-Image/i, product: 'GoogleOther-Image', bucket: 'common' },
    { re: /GoogleOther-Video/i, product: 'GoogleOther-Video', bucket: 'common' },
    { re: /GoogleOther/i, product: 'GoogleOther', bucket: 'common' },
    { re: /Storebot-Google/i, product: 'Storebot-Google', bucket: 'special' },
    { re: /AdsBot-Google-Mobile/i, product: 'AdsBot-Google-Mobile', bucket: 'special' },
    { re: /AdsBot-Google/i, product: 'AdsBot-Google', bucket: 'special' },
    { re: /Mediapartners-Google/i, product: 'Mediapartners-Google', bucket: 'special' },
    { re: /Google-InspectionTool/i, product: 'Google-InspectionTool', bucket: 'special' },
    { re: /Chrome-Lighthouse/i, product: 'Chrome-Lighthouse', bucket: 'special' },
    { re: /Google-Read-Aloud/i, product: 'Google-Read-Aloud', bucket: 'special' },
    { re: /Google-Safety/i, product: 'Google-Safety', bucket: 'special' },
    { re: /Google-Extended/i, product: 'Google-Extended', bucket: 'fetcher' },
    { re: /Google-CloudVertexBot/i, product: 'Google-CloudVertexBot', bucket: 'fetcher' },
    { re: /Gemini-Deep-Research/i, product: 'Gemini-Deep-Research', bucket: 'fetcher' },
    { re: /APIs-Google/i, product: 'APIs-Google', bucket: 'fetcher' },
    { re: /Google-Site-Verification/i, product: 'Google-Site-Verification', bucket: 'fetcher' },
];

const NON_GOOGLE_AI_PATTERNS: { re: RegExp; product: string }[] = [
    { re: /OAI-SearchBot/i, product: 'OAI-SearchBot' },
    { re: /ChatGPT-User/i, product: 'ChatGPT-User' },
    { re: /GPTBot/i, product: 'GPTBot' },
    { re: /Claude-SearchBot/i, product: 'Claude-SearchBot' },
    { re: /Claude-User/i, product: 'Claude-User' },
    { re: /ClaudeBot/i, product: 'ClaudeBot' },
    { re: /anthropic-ai/i, product: 'Anthropic-AI' },
    { re: /Perplexity-User/i, product: 'Perplexity-User' },
    { re: /PerplexityBot/i, product: 'PerplexityBot' },
    { re: /Applebot-Extended/i, product: 'Applebot-Extended' },
    { re: /Applebot/i, product: 'Applebot' },
    { re: /Meta-ExternalAgent/i, product: 'Meta-ExternalAgent' },
    { re: /Meta-ExternalFetcher/i, product: 'Meta-ExternalFetcher' },
    { re: /DuckAssistBot/i, product: 'DuckAssistBot' },
    { re: /DeepSeekBot/i, product: 'DeepSeekBot' },
    { re: /MistralAI-User/i, product: 'MistralAI-User' },
    { re: /GrokBot|xAI-Grok/i, product: 'xAI-Grok' },
    { re: /cohere-ai/i, product: 'Cohere-AI' },
    { re: /bingbot/i, product: 'Bingbot' },
    { re: /yandex/i, product: 'YandexBot' },
    { re: /duckduckbot/i, product: 'DuckDuckBot' },
    { re: /Amazonbot/i, product: 'Amazonbot' },
    { re: /YouBot/i, product: 'YouBot' },
];

// Official Google Infrastructure Baseline IPv4 & IPv6 Prefixes (fast in-isolate lookup)
const BASELINE_GOOGLE_CIDRS = [
    '66.249.64.0/19',
    '66.102.0.0/20',
    '64.233.160.0/19',
    '72.14.192.0/18',
    '74.125.0.0/16',
    '108.177.0.0/17',
    '142.250.0.0/15',
    '172.217.0.0/16',
    '173.194.0.0/16',
    '192.178.0.0/15',
    '209.85.128.0/17',
    '216.58.192.0/19',
    '216.239.32.0/19',
    '34.64.0.0/10',
    '35.184.0.0/13',
    '35.192.0.0/14',
    '35.224.0.0/12',
    '2001:4860:4801::/48',
    '2001:4860:4000::/36',
    '2607:f8b0:4000::/36',
    '2a00:1450:4000::/36',
];

export const GOOGLE_IP_RANGE_FEEDS = [
    'https://developers.google.com/static/crawling/ipranges/common-crawlers.json',
    'https://developers.google.com/static/crawling/ipranges/special-crawlers.json',
    'https://developers.google.com/static/crawling/ipranges/user-triggered-fetchers.json',
    'https://developers.google.com/static/crawling/ipranges/user-triggered-fetchers-google.json',
] as const;

const EDGE_CIDR_CACHE_URL = 'https://life-republic.in/__internal/google-cidrs-v1.json';

function ipv4ToUint32(ip: string): number | null {
    const parts = ip.split('.');
    if (parts.length !== 4) return null;
    let out = 0;
    for (const part of parts) {
        if (!/^\d{1,3}$/.test(part)) return null;
        const n = Number(part);
        if (n < 0 || n > 255) return null;
        out = ((out << 8) | n) >>> 0;
    }
    return out;
}

function expandIpv6(ip: string): bigint | null {
    const clean = ip.toLowerCase().split('%')[0];
    const halves = clean.split('::');
    if (halves.length > 2) return null;
    const left = halves[0] ? halves[0].split(':') : [];
    const right = halves.length === 2 && halves[1] ? halves[1].split(':') : [];
    const fillCount = 8 - (left.length + right.length);
    if (fillCount < 0) return null;
    if (halves.length === 1 && left.length !== 8) return null;
    const groups = [...left, ...Array(fillCount).fill('0'), ...right];
    if (groups.length !== 8) return null;
    let result = 0n;
    for (const g of groups) {
        if (!/^[0-9a-f]{1,4}$/.test(g)) return null;
        result = (result << 16n) | BigInt(parseInt(g, 16));
    }
    return result;
}

export function ipMatchesCidr(ip: string, cidr: string): boolean {
    const slashIdx = cidr.indexOf('/');
    if (slashIdx === -1) return false;
    const net = cidr.slice(0, slashIdx);
    const prefixLen = Number(cidr.slice(slashIdx + 1));
    if (!Number.isInteger(prefixLen) || prefixLen < 0) return false;

    if (ip.includes('.') && net.includes('.')) {
        if (prefixLen > 32) return false;
        const ipNum = ipv4ToUint32(ip);
        const netNum = ipv4ToUint32(net);
        if (ipNum === null || netNum === null) return false;
        const mask = prefixLen === 0 ? 0 : (~0 << (32 - prefixLen)) >>> 0;
        return (ipNum & mask) === (netNum & mask);
    }

    if (ip.includes(':') && net.includes(':')) {
        if (prefixLen > 128) return false;
        const ipVal = expandIpv6(ip);
        const netVal = expandIpv6(net);
        if (ipVal === null || netVal === null) return false;
        const shift = BigInt(128 - prefixLen);
        return (ipVal >> shift) === (netVal >> shift);
    }

    return false;
}

export function ipInCidrList(ip: string, cidrs: readonly string[]): boolean {
    if (!ip || ip === 'unknown') return false;
    for (const cidr of cidrs) {
        if (ipMatchesCidr(ip, cidr)) return true;
    }
    return false;
}

export function maskIpPrefix(rawIp: string): string {
    if (!rawIp) return 'unknown';
    if (rawIp.includes('.')) {
        const parts = rawIp.split('.');
        return parts.length === 4 ? `${parts[0]}.${parts[1]}.x.x` : 'ipv4';
    }
    if (rawIp.includes(':')) {
        const groups = rawIp.split(':').slice(0, 3);
        return `${groups.join(':')}::`;
    }
    return 'unknown';
}

export async function getDynamicGoogleCidrs(
    edgeCache: Cache | undefined,
    waitUntil?: (p: Promise<unknown>) => void
): Promise<{ cidrs: string[]; source: 'edge-cache' | 'baseline' }> {
    if (!edgeCache) {
        return { cidrs: BASELINE_GOOGLE_CIDRS, source: 'baseline' };
    }
    try {
        const cacheReq = new Request(EDGE_CIDR_CACHE_URL, { method: 'GET' });
        const cached = await edgeCache.match(cacheReq);
        if (cached) {
            const payload = (await cached.json()) as { cidrs?: string[] };
            if (Array.isArray(payload?.cidrs) && payload.cidrs.length > 0) {
                return { cidrs: payload.cidrs, source: 'edge-cache' };
            }
        }
        const refreshTask = refreshGoogleCidrsCache(edgeCache).catch(() => {});
        if (waitUntil) waitUntil(refreshTask);
    } catch {
        // Non-fatal fallback to baseline CIDR list
    }
    return { cidrs: BASELINE_GOOGLE_CIDRS, source: 'baseline' };
}

export async function refreshGoogleCidrsCache(edgeCache?: Cache): Promise<string[]> {
    const collected = new Set<string>(BASELINE_GOOGLE_CIDRS);
    const results = await Promise.allSettled(
        GOOGLE_IP_RANGE_FEEDS.map(async (feedUrl) => {
            const res = await fetch(feedUrl, {
                signal: AbortSignal.timeout(4500),
                headers: { Accept: 'application/json' },
            });
            if (!res.ok) return [];
            const data = (await res.json()) as {
                prefixes?: { ipv4Prefix?: string; ipv6Prefix?: string }[];
            };
            const out: string[] = [];
            for (const item of data?.prefixes || []) {
                if (typeof item?.ipv4Prefix === 'string') out.push(item.ipv4Prefix);
                if (typeof item?.ipv6Prefix === 'string') out.push(item.ipv6Prefix);
            }
            return out;
        })
    );
    for (const r of results) {
        if (r.status === 'fulfilled') {
            for (const cidr of r.value) collected.add(cidr);
        }
    }
    const cidrs = Array.from(collected);
    if (edgeCache) {
        await edgeCache.put(
            new Request(EDGE_CIDR_CACHE_URL, { method: 'GET' }),
            new Response(JSON.stringify({ updatedAt: new Date().toISOString(), count: cidrs.length, cidrs }), {
                status: 200,
                headers: {
                    'Content-Type': 'application/json; charset=utf-8',
                    'Cache-Control': 'public, max-age=21600',
                },
            })
        );
    }
    return cidrs;
}

function ipToPtrArpa(ip: string): string | null {
    if (ip.includes('.')) {
        const parts = ip.split('.');
        if (parts.length !== 4) return null;
        return `${parts.reverse().join('.')}.in-addr.arpa`;
    }
    if (ip.includes(':')) {
        const expanded = expandIpv6(ip);
        if (expanded === null) return null;
        const hex = expanded.toString(16).padStart(32, '0');
        return `${hex.split('').reverse().join('.')}.ip6.arpa`;
    }
    return null;
}

/**
 * Forward-Confirmed Reverse DNS (FCrDNS) verification for Google crawlers via Cloudflare DoH.
 */
export async function verifyGoogleIpViaDoH(rawIp: string): Promise<{
    verified: boolean;
    ptrHost: string | null;
    reason: string;
}> {
    const ptrName = ipToPtrArpa(rawIp);
    if (!ptrName) return { verified: false, ptrHost: null, reason: 'invalid-ip' };
    try {
        const ptrRes = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(ptrName)}&type=PTR`, {
            headers: { Accept: 'application/dns-json' },
            signal: AbortSignal.timeout(2500),
        });
        if (!ptrRes.ok) return { verified: false, ptrHost: null, reason: 'ptr-lookup-failed' };
        const ptrData = (await ptrRes.json()) as { Answer?: { data?: string }[] };
        const host = String(ptrData?.Answer?.[0]?.data || '').replace(/\.$/, '').toLowerCase();
        if (!host) return { verified: false, ptrHost: null, reason: 'no-ptr-record' };
        const validSuffix =
            host.endsWith('.googlebot.com') ||
            host.endsWith('.google.com') ||
            host.endsWith('.gae.googleusercontent.com');
        if (!validSuffix) {
            return { verified: false, ptrHost: host, reason: 'non-google-ptr-domain' };
        }
        const recordType = rawIp.includes(':') ? 'AAAA' : 'A';
        const fwdRes = await fetch(
            `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(host)}&type=${recordType}`,
            { headers: { Accept: 'application/dns-json' }, signal: AbortSignal.timeout(2500) }
        );
        if (!fwdRes.ok) return { verified: false, ptrHost: host, reason: 'forward-lookup-failed' };
        const fwdData = (await fwdRes.json()) as { Answer?: { data?: string }[] };
        const ips = (fwdData?.Answer || []).map((a) => String(a?.data || '').toLowerCase());
        const matched = ips.includes(rawIp.toLowerCase());
        return {
            verified: matched,
            ptrHost: host,
            reason: matched ? 'fcrdns-confirmed' : 'forward-ip-mismatch',
        };
    } catch {
        return { verified: false, ptrHost: null, reason: 'doh-timeout' };
    }
}

export async function classifyRequestCrawler(
    request: Request,
    edgeCache?: Cache,
    waitUntil?: (p: Promise<unknown>) => void
): Promise<CrawlerClassification> {
    const ua = request.headers.get('user-agent') || '';
    if (!/(?:google|bot|crawl|spider|slurp|lighthouse|gpt|claude|anthropic|perplexity|gemini|deepseek|grok|mistral|cohere|applebot|facebook|amazon|youbot|duckassist|apis-google)/i.test(ua)) {
        return {
            isGoogleClaim: false,
            isAiClaim: false,
            isSearchBot: false,
            verified: false,
            verificationMethod: 'none',
            crawlerClass: 'standard',
            product: 'browser',
            ipPrefix: 'masked',
        };
    }
    const rawIp =
        request.headers.get('CF-Connecting-IP') ||
        (request.headers.get('X-Forwarded-For') || '').split(',')[0].trim() ||
        'unknown';
    const ipPrefix = maskIpPrefix(rawIp);

    const googleMatch = GOOGLE_UA_PATTERNS.find((p) => p.re.test(ua));
    if (googleMatch) {
        const { cidrs, source } = await getDynamicGoogleCidrs(edgeCache, waitUntil);
        const ipOk = ipInCidrList(rawIp, cidrs);
        const crawlerClass: GoogleCrawlerClass = !ipOk
            ? 'spoofed-ua'
            : googleMatch.bucket === 'common'
              ? 'common-crawler'
              : googleMatch.bucket === 'special'
                ? 'special-crawler'
                : 'user-triggered-fetcher';

        return {
            isGoogleClaim: true,
            isAiClaim:
                googleMatch.product === 'Google-Extended' ||
                googleMatch.product === 'Google-CloudVertexBot' ||
                googleMatch.product === 'Gemini-Deep-Research',
            isSearchBot: true,
            verified: ipOk,
            verificationMethod: ipOk
                ? source === 'edge-cache'
                    ? 'edge-cache-range'
                    : 'ip-range'
                : 'ua-only',
            crawlerClass,
            product: googleMatch.product,
            ipPrefix,
        };
    }

    const aiMatch = NON_GOOGLE_AI_PATTERNS.find((p) => p.re.test(ua));
    if (aiMatch) {
        const isAiBot = !['Bingbot', 'YandexBot', 'DuckDuckBot'].includes(aiMatch.product);
        return {
            isGoogleClaim: false,
            isAiClaim: isAiBot,
            isSearchBot: true,
            verified: false,
            verificationMethod: 'ua-only',
            crawlerClass: 'ai-engine',
            product: aiMatch.product,
            ipPrefix,
        };
    }

    return {
        isGoogleClaim: false,
        isAiClaim: false,
        isSearchBot: false,
        verified: false,
        verificationMethod: 'none',
        crawlerClass: 'standard',
        product: 'browser',
        ipPrefix,
    };
}
