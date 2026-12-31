import { buildApiHeaders, cleanTextField, constantTimeCompare, readBoundedJson, resolveCorsOrigin } from '../_security';
import {
    classifyRequestCrawler,
    getDynamicGoogleCidrs,
    GOOGLE_IP_RANGE_FEEDS,
    refreshGoogleCidrsCache,
    verifyGoogleIpViaDoH,
} from '../_google-fetcher';
import { PRERENDERED_ROUTES } from '../_route-manifest';
import { EDGE_CACHE_VERSION } from '../_build-version';

interface Env {
    LEADS_ADMIN_TOKEN?: string;
    INDEXNOW_SECRET?: string;
    ASSETS?: { fetch: (req: Request) => Promise<Response> };
}

interface ParityResult {
    path: string;
    url: string;
    status: number;
    ttfbMs: number;
    xRobotsTag: string | null;
    edgeCache: string | null;
    crawlerClass: string | null;
    fetcherVerified: string | null;
    title: string | null;
    canonical: string | null;
    canonicalMatch: boolean;
    hasHreflang: boolean;
    jsonLdCount: number;
    jsonLdValid: boolean;
    prerendered: boolean;
    passed: boolean;
}

const DEFAULT_PARITY_PATHS = [
    '/',
    '/kolte-patil-projects-pune',
    '/pune-real-estate-infrastructure',
    '/2-bhk-flats-in-pune',
    '/3-bhk-flats-in-pune',
    '/4-bhk-flats-in-pune',
    '/projects/kolte-patil-life-republic-echoes-new-launch-2-2-5-bhk-hinjewadi',
    '/projects/kolte-patil-life-republic-duet-premium-2-bhk-flats-hinjewadi',
    '/locations-directory',
    '/testimonials',
];

function extractTagMatch(html: string, re: RegExp): string | null {
    const m = html.match(re);
    return m?.[1] ? cleanTextField(m[1], 240) : null;
}

async function auditLivePath(originUrl: string, path: string, userAgent: string): Promise<ParityResult> {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const targetUrl = `${originUrl}${normalizedPath}`;
    const start = Date.now();
    const res = await fetch(targetUrl, {
        method: 'GET',
        signal: AbortSignal.timeout(8000),
        headers: {
            'User-Agent': userAgent,
            Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        },
        redirect: 'manual',
    });
    const ttfbMs = Date.now() - start;
    const html = res.status === 200 ? await res.text() : '';
    const title = html ? extractTagMatch(html, /<title[^>]*>([\s\S]*?)<\/title>/i) : null;
    const canonical =
        html
            ? extractTagMatch(html, /<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/i) ||
              extractTagMatch(html, /<link[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["'][^>]*>/i)
            : null;
    const expectedCanonical = `https://life-republic.in${normalizedPath === '/' ? '/' : normalizedPath}`;
    const canonicalMatch = canonical === expectedCanonical;
    const hasHreflang = /rel=["']alternate["'][^>]*hreflang=["']en-IN["']/i.test(html);

    const scriptMatches = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
    let jsonLdValid = scriptMatches.length > 0;
    for (const m of scriptMatches) {
        try {
            JSON.parse(m[1]);
        } catch {
            jsonLdValid = false;
        }
    }

    const passed =
        res.status === 200 &&
        Boolean(title) &&
        canonicalMatch &&
        hasHreflang &&
        jsonLdValid;

    return {
        path: normalizedPath,
        url: targetUrl,
        status: res.status,
        ttfbMs,
        xRobotsTag: res.headers.get('X-Robots-Tag'),
        edgeCache: res.headers.get('X-Edge-Cache'),
        crawlerClass: res.headers.get('X-Google-Crawler-Class'),
        fetcherVerified: res.headers.get('X-Google-Fetcher-Verified'),
        title,
        canonical,
        canonicalMatch,
        hasHreflang,
        jsonLdCount: scriptMatches.length,
        jsonLdValid,
        prerendered: PRERENDERED_ROUTES.has(normalizedPath),
        passed,
    };
}

export const onRequestOptions: PagesFunction<Env> = async (context) => {
    const corsOrigin = resolveCorsOrigin(context.request, true);
    return new Response(null, { status: 204, headers: buildApiHeaders(corsOrigin, 'GET, POST, OPTIONS') });
};

export const onRequestGet: PagesFunction<Env> = async (context) => {
    const headers = buildApiHeaders(resolveCorsOrigin(context.request, true), 'GET, POST, OPTIONS');
    const edgeCache = typeof caches !== 'undefined' ? (caches as unknown as { default?: Cache }).default : undefined;
    const classification = await classifyRequestCrawler(
        context.request,
        edgeCache,
        (p) => context.waitUntil(p)
    );
    const cidrInfo = await getDynamicGoogleCidrs(edgeCache, (p) => context.waitUntil(p));
    const url = new URL(context.request.url);
    const runDoh = url.searchParams.get('doh') === '1';
    const rawIp = context.request.headers.get('CF-Connecting-IP') || '';

    const dohVerification =
        runDoh && classification.isGoogleClaim && rawIp
            ? await verifyGoogleIpViaDoH(rawIp)
            : undefined;

    return new Response(
        JSON.stringify(
            {
                status: 'active',
                service: 'Enterprise Google Fetcher & Crawler Telemetry Gate',
                domain: 'https://life-republic.in',
                edgeCacheVersion: EDGE_CACHE_VERSION,
                prerenderedRouteCount: PRERENDERED_ROUTES.size,
                caller: {
                    ...classification,
                    dohVerification,
                },
                googleInfrastructure: {
                    cidrCount: cidrInfo.cidrs.length,
                    cidrSource: cidrInfo.source,
                    officialFeeds: GOOGLE_IP_RANGE_FEEDS,
                    sitemaps: [
                        'https://life-republic.in/sitemap-index.xml',
                        'https://life-republic.in/sitemap.xml',
                        'https://life-republic.in/sitemap-images.xml',
                        'https://life-republic.in/sitemap-silos-index.xml',
                        'https://life-republic.in/feed.xml',
                    ],
                    agenticEndpoints: {
                        ard: 'https://life-republic.in/.well-known/ard.json',
                        aiCatalog: 'https://life-republic.in/.well-known/ai-catalog.json',
                        mcp: 'https://life-republic.in/api/mcp',
                        agentCard: 'https://life-republic.in/.well-known/agent-card.json',
                        llmsTxt: 'https://life-republic.in/llms.txt',
                        llmsFullTxt: 'https://life-republic.in/llms-full.txt',
                    },
                },
                timestamp: new Date().toISOString(),
            },
            null,
            2
        ),
        { status: 200, headers }
    );
};

export const onRequestPost: PagesFunction<Env> = async (context) => {
    const headers = buildApiHeaders(resolveCorsOrigin(context.request, false), 'GET, POST, OPTIONS');
    const configuredToken = context.env?.LEADS_ADMIN_TOKEN?.trim() || '';
    if (!configuredToken) {
        return new Response(JSON.stringify({ success: false, error: 'Admin verification token not configured.' }), {
            status: 503,
            headers,
        });
    }

    const authHeader = context.request.headers.get('Authorization') || '';
    const bearerToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (!(await constantTimeCompare(bearerToken, configuredToken))) {
        return new Response(JSON.stringify({ success: false, error: 'Unauthorized fetcher diagnostic request.' }), {
            status: 401,
            headers,
        });
    }

    const parsed = await readBoundedJson(context.request, 24 * 1024);
    if (parsed.ok === false) {
        return new Response(JSON.stringify({ success: false, error: parsed.error }), {
            status: parsed.status,
            headers,
        });
    }

    const edgeCache = typeof caches !== 'undefined' ? (caches as unknown as { default?: Cache }).default : undefined;
    if (parsed.data.refreshIpRanges === true) {
        const refreshed = await refreshGoogleCidrsCache(edgeCache);
        return new Response(
            JSON.stringify({
                success: true,
                refreshedCidrCount: refreshed.length,
                timestamp: new Date().toISOString(),
            }),
            { status: 200, headers }
        );
    }

    const reqPaths = Array.isArray(parsed.data.paths)
        ? parsed.data.paths
              .filter((p): p is string => typeof p === 'string' && p.startsWith('/'))
              .slice(0, 10)
        : DEFAULT_PARITY_PATHS;

    const ua =
        typeof parsed.data.userAgent === 'string' && parsed.data.userAgent.trim()
            ? cleanTextField(parsed.data.userAgent, 180)
            : 'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)';

    const originUrl = new URL(context.request.url).origin;
    const results = await Promise.all(reqPaths.map((p) => auditLivePath(originUrl, p, ua)));
    const passedCount = results.filter((r) => r.passed).length;

    return new Response(
        JSON.stringify(
            {
                success: true,
                auditedCount: results.length,
                passedCount,
                failedCount: results.length - passedCount,
                emulatedUserAgent: ua,
                results,
                timestamp: new Date().toISOString(),
            },
            null,
            2
        ),
        { status: 200, headers }
    );
};
