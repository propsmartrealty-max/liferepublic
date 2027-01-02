import { EDGE_CACHE_VERSION, CRITICAL_CSS_PATH } from './_build-version';
import { PRERENDERED_ROUTES } from './_route-manifest';
import { classifyRequestCrawler } from './_google-fetcher';

function buildLinkHeader(canonicalUrl: string, path: string): string {
    const parts = [
        `<${canonicalUrl}>; rel="canonical"`,
        `<https://life-republic.in/sitemap-index.xml>; rel="sitemap"`,
        `<https://life-republic.in/llms.txt>; rel="ai-knowledge"`,
        `<https://life-republic.in/.well-known/ard.json>; rel="ard"`,
        `<https://life-republic.in/.well-known/ai-catalog.json>; rel="ai-catalog"`,
        `<https://life-republic.in/api/mcp>; rel="mcp-server"`,
        `<https://life-republic.in/.well-known/agent-card.json>; rel="agent-card"`,
    ];
    if (CRITICAL_CSS_PATH && CRITICAL_CSS_PATH.startsWith('/assets/css/')) {
        parts.push(`<${CRITICAL_CSS_PATH}>; rel="preload"; as="style"`);
    }
    if (path === '/') {
        parts.push(`</hero-new-mobile.avif?v=3>; rel="preload"; as="image"`);
    }
    return parts.join(', ');
}

const VALID_SEARCH_TOKEN_RE = /(?:hinjewadi|marunji|wakad|punawale|tathawade|baner|balewadi|mahalunge|kasarsai|gahunje|pirangut|ravet|pcmc|pune|kharadi|wagholi|kothrud|bhugaon|kiwale|mamurdi|pimple-nilakh|pimple-saudagar|pimple-gurav|aundh|pashan|sus|bavdhan|warje|sinhgad|vadgaon|dhayari|nanded|katraj|ambegaon|bibwewadi|kondhwa|undri|mohammadwadi|nibm|wanowrie|hadapsar|magarpatta|manjari|viman-nagar|kalyani-nagar|koregaon-park|mundhwa|dhanori|lohegaon|vishrantwadi|yerawada|shivajinagar|model-colony|deccan|camp|rahatani|akurdi|nigdi|moshi|bhosari|dehu|maan|nere|jambhe|it-park|infotech|rajiv-gandhi|phase-1|phase-2|phase-3|infosys|wipro|tcs|cognizant|persistent|tech-mahindra|life-republic|kolte-patil|echoes|duet|atmos|aros|universe|canvas|qrious|24k-espada|espada|sound-of-soul|oro-avenue|i-towers|first-avenue|3rd-avenue|nora|arezo|villas|2bhk|3bhk|4bhk|bhk|row-house|bungalow|villa|plot|duplex|penthouse|commercial|metro|ring-road|school|club|urban-park|expressway|megapolis|godrej|vtp|kohinoor|shapoorji|kasturi|rohan|pride-purple|lodha|sector|avenue|rera|price|floor-plan|brochure|possession|review|site-visit|sample-flat|nri|resale|rent|bhumkar|dange)/i;

const CANONICAL_EDGE_REDIRECTS: Record<string, string> = {
    '/connectivity-hub': '/connectivity',
    '/roi-calculator': '/artifacts/kolte-patil-life-republic-rental-yield-capital-appreciation-model',
    '/projects/sector-r2-life-republic': '/location/sector-r2-life-republic',
    '/projects/sector-r17b-life-republic': '/projects/kolte-patil-life-republic-nora-bungalow-plots-hinjewadi',
    '/sales-office': '/life-republic-sales-office-hinjewadi',
    '/life-republic-sales-office': '/life-republic-sales-office-hinjewadi',
    '/4bhk-flats-hinjewadi': '/4-bhk-flats-in-hinjewadi',
    '/location-highlights': '/location',
    '/privacy': '/privacy-policy',
    '/terms': '/terms-of-service',
    '/reviews': '/testimonials',
    '/life-republic-reviews': '/testimonials',
    '/community-forum': '/community-hub',
    '/location/kolte-patil-life-republic-oro-avenue-smart-1-2-bhk-hinjewadi': '/location/kolte-patil-life-republic-oro-avenue-smart-2-bhk-hinjewadi',
    '/search/walk-to-work-1-bhk-flats-in-hinjewadi-phase-1-life-republic-township': '/search/walk-to-work-homes-hinjewadi-phase-1-it-park',
    '/search/walk-to-work-1-bhk-flats-in-hinjewadi-phase-2-life-republic-township': '/search/it-professionals-housing-hinjewadi-phase-2-tcs-wipro-infosys',
    '/search/investment-1-bhk-flats-in-pune-west-kolte-patil-life-republic': '/search/nri-investment-guide-life-republic-pune',
    '/search/site-visit-plots-in-hinjewadi-villas': '/search/site-visit-villas-in-hinjewadi-villas',
};

function resolveLegacySearchCanonical(pathname: string): string | null {
    if (pathname.endsWith('-life-republic-township')) {
        const candidate = `${pathname.slice(0, -'-life-republic-township'.length)}-kolte-patil-life-republic`;
        if (PRERENDERED_ROUTES.has(candidate)) return candidate;
    }
    if (pathname.endsWith('-luxury-residences-in-hinjewadi-villas')) {
        const candidate = `${pathname.slice(0, -'-luxury-residences-in-hinjewadi-villas'.length)}-villas-in-hinjewadi-villas`;
        if (PRERENDERED_ROUTES.has(candidate)) return candidate;
    }
    return null;
}

function isValidDynamicSiloPath(pathname: string): boolean {
    if (pathname === '/search' || pathname === '/search/') return true;
    if (!pathname.startsWith('/search/')) return false;
    const slug = pathname.slice('/search/'.length);
    if (!slug || slug.includes('/')) return false;
    return VALID_SEARCH_TOKEN_RE.test(slug);
}

function renderNotFoundHtml(pathname: string): Response {
    const safePath = pathname.replace(/[<>"&]/g, '');
    const html = `<!doctype html><html lang="en-IN"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/><title>404 Page Not Found | Kolte Patil Life Republic Hinjewadi</title><meta name="robots" content="noindex, nofollow"/><link rel="canonical" href="https://life-republic.in/"/><style>body{margin:0;font-family:Inter,system-ui,sans-serif;background:#0a0a0a;color:#f3f4f6;display:flex;min-height:100vh;align-items:center;justify-content:center;padding:24px}.card{max-width:600px;background:#151822;border:1px solid rgba(255,255,255,.15);border-radius:20px;padding:36px;text-align:center}h1{font-size:48px;margin:0 0 8px;color:#E5C07B}h2{font-size:22px;margin:0 0 12px}p{color:#9ca3af;line-height:1.6;margin:0 0 24px}.links{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}a{padding:12px 18px;border-radius:999px;text-decoration:none;font-weight:700;font-size:14px;background:#E5C07B;color:#0a0a0a}a.sec{background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(255,255,255,.18)}</style></head><body><main class="card"><h1>404</h1><h2>Page Not Found</h2><p>The URL <code>${safePath}</code> does not exist on Kolte Patil Life Republic Hinjewadi. Explore verified residences, sector guides, or MahaRERA details below.</p><nav class="links" aria-label="Primary recovery links"><a href="/">Life Republic Home</a><a href="/projects" class="sec">All 16 Clusters</a><a href="/township-guide" class="sec">Township Guide</a><a href="/contact" class="sec">Sales Office</a></nav></main></body></html>`;
    return new Response(html, {
        status: 404,
        headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'X-Robots-Tag': 'noindex, nofollow',
            'Cache-Control': 'public, max-age=300',
            'X-Content-Type-Options': 'nosniff',
        },
    });
}

export const onRequest: PagesFunction = async (context) => {
    const url = new URL(context.request.url);
    const path = url.pathname;

    // 0. Strict HTTPS & Apex Domain Normalization (Consolidate http:// and www.life-republic.in -> https://life-republic.in)
    const isWww = url.hostname === 'www.life-republic.in';
    const isHttp = url.protocol === 'http:';

    if (isWww || isHttp) {
        const targetHost = isWww ? 'life-republic.in' : url.hostname;
        return Response.redirect(`https://${targetHost}${url.pathname}${url.search}`, 301);
    }

    // 1. Enterprise Edge URL Normalization (Prevent Duplicate Content in Google SERP)
    const isStaticAsset = path.startsWith('/assets/') ||
                          path.startsWith('/images/') ||
                          path.startsWith('/fonts/') ||
                          path.endsWith('.xml') ||
                          path.endsWith('.json') ||
                          path.endsWith('.txt') ||
                          path.endsWith('.ico') ||
                          path.endsWith('.svg') ||
                          path.endsWith('.png') ||
                          path.endsWith('.jpg') ||
                          path.endsWith('.jpeg') ||
                          path.endsWith('.avif') ||
                          path.endsWith('.webp') ||
                          path.endsWith('.woff2') ||
                          path.endsWith('.webmanifest') ||
                          path.endsWith('.js') ||
                          path.endsWith('.css') ||
                          path.endsWith('.pdf');

    // Immediately return clean 404 noindex for automated vulnerability probes (prevents Soft 404s in GSC)
    if (/\.(php|asp|aspx|jsp|env|git|sql|bak)$/i.test(path) || /^\/(wp-|cgi-bin|xmlrpc|phpmyadmin)/i.test(path)) {
        return new Response('Not Found', {
            status: 404,
            headers: { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'public, max-age=3600' }
        });
    }

    if (!isStaticAsset && path !== '/' && !path.startsWith('/googleIAyC1c')) {
        // Enforce trailing slash removal
        if (path.endsWith('/')) {
            const cleanPath = path.slice(0, -1);
            return Response.redirect(`https://life-republic.in${cleanPath}${url.search}`, 301);
        }

        // Enforce lowercase URLs for SEO consolidation
        if (path !== path.toLowerCase()) {
            return Response.redirect(`https://life-republic.in${path.toLowerCase()}${url.search}`, 301);
        }

        // Consolidate short /s/* routes cleanly onto canonical verified routes (never 301 -> 410)
        if (path.startsWith('/s/') && path.length > 3) {
            const slug = path.slice(3);
            if (PRERENDERED_ROUTES.has(`/search/${slug}`)) {
                return Response.redirect(`https://life-republic.in/search/${slug}${url.search}`, 301);
            }
            const hubTarget =
                slug.includes('4-bhk') || slug.includes('villa') || slug.includes('row-house') || slug.includes('plot')
                    ? '/4-bhk-flats-in-pune'
                    : slug.includes('3-bhk')
                        ? '/3-bhk-flats-in-pune'
                        : '/2-bhk-flats-in-hinjewadi';
            return Response.redirect(`https://life-republic.in${hubTarget}${url.search}`, 301);
        }

        // Edge 301 Consolidation for legacy aliases before static/404 gate
        const redirectTarget = CANONICAL_EDGE_REDIRECTS[path];
        if (redirectTarget) {
            return Response.redirect(`https://life-republic.in${redirectTarget}${url.search}`, 301);
        }
    }

    // 1b. Cloudflare Edge Cache API + ETag 304 fast-path for GET & HEAD pre-rendered HTML routes
    const isApiRequest = path.startsWith('/api/');
    const isPrivatePortalRoute = path === '/crm-leads';
    const edgeCache = typeof caches !== 'undefined' ? ((caches as unknown as { default?: Cache }).default) : undefined;
    const crawler = await classifyRequestCrawler(
        context.request,
        edgeCache,
        (p) => context.waitUntil(p)
    );
    const normalizedCanonicalPath = path.startsWith('/s/')
        ? `/search/${path.slice(3)}`
        : path;
    const canonicalUrl = `https://life-republic.in${normalizedCanonicalPath === '/' ? '/' : normalizedCanonicalPath}`;
    const isPrerenderedPath = PRERENDERED_ROUTES.has(path);

    // 1c. Permanently decommission non-prerendered legacy /search/* permutations (after consolidating known GSC canonicals via 301)
    if (!isApiRequest && path.startsWith('/search/') && !isPrerenderedPath) {
        const legacyRedirect = resolveLegacySearchCanonical(path);
        if (legacyRedirect) {
            return Response.redirect(`https://life-republic.in${legacyRedirect}${url.search}`, 301);
        }
        const goneHtml = `<!doctype html><html lang="en-IN"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/><title>410 Content Moved | Kolte Patil Life Republic Hinjewadi</title><meta name="robots" content="noindex, nofollow"/><style>body{margin:0;font-family:Inter,system-ui,sans-serif;background:#0a0a0a;color:#f3f4f6;display:flex;min-height:100vh;align-items:center;justify-content:center;padding:24px}.card{max-width:620px;background:#151822;border:1px solid rgba(255,255,255,.15);border-radius:20px;padding:36px;text-align:center}h1{font-size:44px;margin:0 0 8px;color:#E5C07B}h2{font-size:20px;margin:0 0 12px}p{color:#9ca3af;line-height:1.6;margin:0 0 24px}.links{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}a{padding:12px 18px;border-radius:999px;text-decoration:none;font-weight:700;font-size:13px;background:#E5C07B;color:#0a0a0a}a.sec{background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(255,255,255,.18)}</style></head><body><main class="card"><h1>410</h1><h2>Search Archive Retired</h2><p>This legacy search permutation has been consolidated into our verified MahaRERA township hubs and 67-locality Pune atlas.</p><nav class="links" aria-label="Verified hubs"><a href="/">Life Republic Home</a><a href="/2-bhk-flats-in-pune" class="sec">2 BHK in Pune</a><a href="/kolte-patil-projects-pune" class="sec">Kolte Patil Pune Portfolio</a><a href="/projects" class="sec">All 16 Clusters</a></nav></main></body></html>`;
        return new Response(context.request.method === 'HEAD' ? null : goneHtml, {
            status: 410,
            headers: {
                'Content-Type': 'text/html; charset=utf-8',
                'X-Robots-Tag': 'noindex, nofollow',
                'Cache-Control': 'public, max-age=86400',
                'X-Google-Crawler-Class': crawler.crawlerClass,
                'X-Google-Fetcher-Verified': String(crawler.verified),
                'X-Content-Type-Options': 'nosniff',
            },
        });
    }

    const checkParams = new URLSearchParams(url.search);
    for (const trackingKey of [
        'gclid', 'fbclid', 'gad_source', 'gbraid', 'wbraid',
        'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id',
        'srsltid', '_gl', 'ref', 'cb'
    ]) {
        checkParams.delete(trackingKey);
    }
    const hasFunctionalQuery = [...checkParams.keys()].length > 0;
    const isCacheableMethod = context.request.method === 'GET' || context.request.method === 'HEAD';
    const canEdgeCache = isCacheableMethod && !isApiRequest && !isPrivatePortalRoute && !isStaticAsset && !hasFunctionalQuery;
    const routeEtag = `W/"${EDGE_CACHE_VERSION}:${normalizedCanonicalPath === '/' ? '/' : normalizedCanonicalPath}"`;
    const edgeCacheKey = canEdgeCache
        ? new Request(`https://${url.host}${path}?__lr_v=${EDGE_CACHE_VERSION}`, { method: 'GET' })
        : null;

    if (canEdgeCache && isPrerenderedPath) {
        const ifNoneMatch = context.request.headers.get('If-None-Match');
        if (ifNoneMatch && ifNoneMatch.includes(EDGE_CACHE_VERSION) && (ifNoneMatch === routeEtag || ifNoneMatch === '*')) {
            return new Response(null, {
                status: 304,
                headers: {
                    'ETag': routeEtag,
                    'Cache-Control': 'public, max-age=60, s-maxage=86400, stale-while-revalidate=604800',
                    'X-Edge-Cache': 'REVALIDATED',
                    'X-Robots-Tag': 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
                    'Link': buildLinkHeader(canonicalUrl, path),
                    'X-Google-Crawler-Class': crawler.crawlerClass,
                    'X-Google-Fetcher-Verified': String(crawler.verified),
                    'X-Google-Crawler-Product': crawler.product,
                },
            });
        }
    }

    if (edgeCache && edgeCacheKey) {
        const cached = await edgeCache.match(edgeCacheKey);
        if (cached) {
            const hitHeaders = new Headers(cached.headers);
            hitHeaders.set('Cache-Control', 'public, max-age=60, s-maxage=86400, stale-while-revalidate=604800');
            hitHeaders.set('ETag', routeEtag);
            hitHeaders.set('X-Edge-Cache', 'HIT');
            hitHeaders.set('X-Google-Crawler-Class', crawler.crawlerClass);
            hitHeaders.set('X-Google-Fetcher-Verified', String(crawler.verified));
            hitHeaders.set('X-Google-Crawler-Product', crawler.product);
            if (crawler.isSearchBot) {
                hitHeaders.set('X-Crawler-Classification', crawler.isAiClaim ? 'ai-engine-verified' : 'search-engine-verified');
                if (crawler.isAiClaim) hitHeaders.set('X-AI-Knowledge', 'https://life-republic.in/llms.txt');
            }
            return new Response(context.request.method === 'HEAD' ? null : cached.body, {
                status: cached.status,
                statusText: cached.statusText,
                headers: hitHeaders,
            });
        }
    }

    // 2. Fetch Origin Response
    const response = await context.next();
    const headers = new Headers(response.headers);

    // 3. Enterprise Security & Transport Directives
    headers.set('X-Content-Type-Options', 'nosniff');
    headers.set('X-Frame-Options', 'SAMEORIGIN');
    headers.set('X-XSS-Protection', '0');
    headers.set('X-Permitted-Cross-Domain-Policies', 'none');
    headers.set('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    if (!isStaticAsset && !isApiRequest) {
        headers.set('Cross-Origin-Resource-Policy', 'same-site');
    }
    headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
    headers.set(
        'Content-Security-Policy',
        "default-src 'self' https: data: blob: 'unsafe-inline'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' https: data: blob:; font-src 'self' https: data: https://fonts.gstatic.com; connect-src 'self' https: wss:; media-src 'self' https: data: blob:; worker-src 'self' blob:; frame-src 'self' https:; object-src 'none'; base-uri 'self'; frame-ancestors 'self'; form-action 'self' https://wa.me https://api.web3forms.com; upgrade-insecure-requests;"
    );
    headers.set('Permissions-Policy', 'accelerometer=(), camera=(), geolocation=(self), gyroscope=(), magnetometer=(), microphone=(self), payment=(), usb=(), display-capture=()');



    // 5. Dynamic Cache-Tag Allocation (Enterprise Targeted Edge Purging)
    let routeTag = 'lr-core';
    if (path === '/') {
        routeTag = 'lr-home, lr-core';
    } else if (path.startsWith('/projects/')) {
        const cluster = path.split('/').pop() || 'cluster';
        routeTag = `lr-clusters, lr-cluster-${cluster}, lr-projects`;
    } else if (path.startsWith('/search/')) {
        routeTag = 'lr-pseo, lr-search';
    } else if (path.startsWith('/insights/') || path.startsWith('/market-reports/') || path.startsWith('/media-center/')) {
        routeTag = 'lr-insights, lr-editorial';
    } else if (path === '/artifacts' || path.startsWith('/artifacts/')) {
        routeTag = 'lr-artifacts, lr-editorial';
    } else if (path === '/faqs' || path.startsWith('/faqs/')) {
        routeTag = 'lr-faqs, lr-editorial';
    } else if (path === '/amenities' || path === '/connectivity' || path === '/location') {
        routeTag = 'lr-township, lr-core';
    }
    const isApiRoute = path.startsWith('/api/');
    const isCrawlMeta =
        path === '/robots.txt' ||
        path === '/llms.txt' ||
        path === '/llms-full.txt' ||
        path === '/ai-catalog.json' ||
        path === '/township-knowledge.json' ||
        path.startsWith('/.well-known/') ||
        path.endsWith('.xml');
    if (isApiRoute) {
        headers.set('Cloudflare-CDN-Cache-Control', 'no-store');
    } else if (isCrawlMeta) {
        headers.set('Cache-Tag', `${routeTag}, lr-crawl-meta, lr-global`);
        headers.set('Cloudflare-CDN-Cache-Control', 'public, max-age=300, must-revalidate');
    } else {
        headers.set('Cache-Tag', `${routeTag}, lr-global`);
        headers.set('Cloudflare-CDN-Cache-Control', 'public, max-age=86400, stale-while-revalidate=604800');
    }

    // 6. Edge Geolocation & NRI Country Intelligence
    const cf = (context.request.cf || {}) as { country?: unknown; city?: unknown };
    const country = (typeof cf.country === 'string' ? cf.country : 'IN') || 'IN';
    const city = (typeof cf.city === 'string' ? cf.city : 'Pune') || 'Pune';
    const isNRI = country !== 'IN';

    // Map International Currency Preference for NRIs
    const currencyMap: Record<string, string> = {
        'US': 'USD',
        'AE': 'AED',
        'GB': 'GBP',
        'SG': 'SGD',
        'CA': 'CAD',
        'AU': 'AUD',
        'SA': 'SAR',
        'QA': 'QAR',
        'KW': 'KWD',
        'OM': 'OMR'
    };
    const preferredCurrency = isNRI ? (currencyMap[country] || 'USD') : 'INR';

    headers.set('X-Edge-Country', country);
    headers.set('X-Edge-City', city);
    headers.set('X-NRI-Visitor', isNRI ? 'true' : 'false');
    headers.set('X-Preferred-Currency', preferredCurrency);

    // 7. Verified Google Fetcher & Frontier AI Crawler Identification
    const isAICrawler = crawler.isAiClaim;
    const isSearchBot = crawler.isSearchBot;

    headers.set('X-Google-Crawler-Class', crawler.crawlerClass);
    headers.set('X-Google-Fetcher-Verified', String(crawler.verified));
    headers.set('X-Google-Crawler-Product', crawler.product);

    // SEO Hardening Directive & Edge Canonical Signaling
    // Anti-Doorway Policy: only SSR-prerendered curated routes are indexable; dynamic /search?q=... is noindex, follow.
    if (isApiRoute) {
        headers.set('X-Robots-Tag', 'noindex, nofollow');
        headers.set('Cache-Control', 'no-store, max-age=0');
        headers.set('CDN-Cache-Control', 'no-store');
        headers.set('Cloudflare-CDN-Cache-Control', 'no-store');
        headers.set('Referrer-Policy', 'no-referrer');
    } else if (isPrivatePortalRoute) {
        headers.set('X-Robots-Tag', 'noindex, nofollow');
        headers.set('Cache-Control', 'no-store, max-age=0');
        headers.set('CDN-Cache-Control', 'no-store');
        headers.set('Cloudflare-CDN-Cache-Control', 'no-store');
        headers.set('Referrer-Policy', 'no-referrer');
    } else if (response.status === 200) {
        const isDynamicSearchFallback = (!isPrerenderedPath && (path === '/search' || path.startsWith('/search/'))) || (path === '/search' && hasFunctionalQuery);
        headers.set(
            'X-Robots-Tag',
            isDynamicSearchFallback
                ? 'noindex, follow'
                : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        );
        if (!isStaticAsset) {
            headers.set('Content-Language', 'en-IN');
            headers.set('ETag', routeEtag);
            headers.set('Cache-Control', 'public, max-age=60, s-maxage=86400, stale-while-revalidate=604800');
            headers.set('Link', buildLinkHeader(canonicalUrl, path));
        }
    }

    if (isSearchBot && !isApiRoute) {
        headers.set('X-Crawler-Classification', isAICrawler ? 'ai-engine-verified' : 'search-engine-verified');
        headers.set('Surrogate-Control', 'max-age=604800');
        headers.set('X-Edge-Indexing-Tier', crawler.verified ? 'Enterprise-Verified-Google' : 'Enterprise-Active');
        if (isAICrawler) {
            headers.set('X-AI-Knowledge', 'https://life-republic.in/llms.txt');
        }
    }

    // 7b. Edge Instant IndexNow Signal ONLY for verified crawlers on canonical routes
    if (!isStaticAsset && !isPrivatePortalRoute && response.status === 200 && crawler.verified && (path.startsWith('/search/') || path.startsWith('/projects/'))) {
        const targetUrl = `https://life-republic.in${path}`;
        context.waitUntil(
            fetch('https://api.indexnow.org/indexnow', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json; charset=utf-8' },
                body: JSON.stringify({
                    host: 'life-republic.in',
                    key: 'e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9',
                    keyLocation: 'https://life-republic.in/e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9.txt',
                    urlList: [targetUrl]
                })
            }).catch(() => {})
        );
    }

    const contentType = headers.get('content-type') || '';
    if (isPrivatePortalRoute && contentType.includes('text/html') && response.status === 200) {
        const portalRewriter = new HTMLRewriter()
            .on('link[rel="preload"][href^="/hero-new"]', {
                element(el) {
                    el.remove();
                },
            })
            .on('meta[name="ssr-canonical"]', {
                element(el) {
                    el.setAttribute('content', 'fallback');
                },
            })
            .on('title', {
                element(el) {
                    el.setInnerContent('Leads CRM Console | Life Republic');
                },
            })
            .on('meta[name="robots"]', {
                element(el) {
                    el.setAttribute('content', 'noindex, nofollow');
                },
            })
            .on('script[type="application/ld+json"]', {
                element(el) {
                    el.remove();
                },
            })
            .on('div#root', {
                element(el) {
                    el.setInnerContent('', { html: true });
                },
            });
        return portalRewriter.transform(
            new Response(response.body, {
                status: response.status,
                statusText: response.statusText,
                headers,
            })
        );
    }

    // Prevent synthetic Soft 404s for unknown non-prerendered paths
    if (!isStaticAsset && !isApiRequest && contentType.includes('text/html') && response.status === 200 && !isPrerenderedPath && !isValidDynamicSiloPath(path)) {
        return renderNotFoundHtml(path);
    }

    // Fast-path for pre-rendered static routes — HTML is already canonical with baked metadata, JSON-LD & SSR DOM.
    if (contentType.includes('text/html') && response.status === 200 && isPrerenderedPath) {
        const fastResponse = new Response(response.body, {
            status: response.status,
            statusText: response.statusText,
            headers
        });
        if (edgeCache && edgeCacheKey) {
            const cacheHeaders = new Headers(headers);
            cacheHeaders.delete('content-length');
            cacheHeaders.delete('content-encoding');
            cacheHeaders.delete('etag');
            cacheHeaders.delete('vary');
            cacheHeaders.delete('set-cookie');
            cacheHeaders.delete('transfer-encoding');
            cacheHeaders.set('Cache-Control', 'public, max-age=60, s-maxage=86400, stale-while-revalidate=604800');
            cacheHeaders.set('ETag', routeEtag);
            const clonedForCache = fastResponse.clone();
            context.waitUntil(
                clonedForCache.arrayBuffer().then((buf) =>
                    edgeCache.put(
                        edgeCacheKey,
                        new Response(buf, { status: 200, headers: cacheHeaders })
                    )
                ).catch(() => {})
            );
            const missHeaders = new Headers(fastResponse.headers);
            missHeaders.set('X-Edge-Cache', 'MISS');
            return new Response(context.request.method === 'HEAD' ? null : fastResponse.body, {
                status: fastResponse.status,
                statusText: fastResponse.statusText,
                headers: missHeaders,
            });
        }
        return fastResponse;
    }

    // 8. Streaming Edge HTML Rewriting
    // Preserves authentic SSG / SSR pre-rendered schema, canonical, and title.
    // On dynamic SPA fallbacks (non-root path served from index.html), strips homepage JSON-LD/DOM
    // and synthesizes exact per-URL title, description, and self-referencing canonical at the Edge.
    if (contentType.includes('text/html') && response.status === 200) {
        const rawSlug = path.split('/').filter(Boolean).pop() || '';
        const readableSlug = rawSlug
            .replace(/-/g, ' ')
            .replace(/\bbhk\b/gi, 'BHK')
            .replace(/\bpune\b/gi, 'Pune')
            .replace(/\bhinjewadi\b/gi, 'Hinjewadi')
            .replace(/\bmarunji\b/gi, 'Marunji')
            .replace(/\bwakad\b/gi, 'Wakad')
            .replace(/\b24k\b/gi, '24K')
            .replace(/\brera\b/gi, 'RERA')
            .replace(/\b\w/g, (c) => c.toUpperCase());

        const baseTitle = readableSlug
            ? `${readableSlug} | Kolte Patil Life Republic`
            : 'Kolte Patil Life Republic Hinjewadi | Flats, Villas & Prices';
        const dynamicTitle = baseTitle.length <= 62
            ? baseTitle
            : `${readableSlug} | Life Republic`.length <= 62
                ? `${readableSlug} | Life Republic`
                : `${readableSlug.slice(0, 44).replace(/\s+\S*$/, '').trim()} | Life Republic`;
        const dynamicDesc = readableSlug
            ? `Explore ${readableSlug} at Kolte Patil Life Republic 390-acre township in Hinjewadi, Pune. View verified pricing, floor plans, amenities & MahaRERA details.`
            : 'Explore Kolte Patil Life Republic, 390-acre township in Hinjewadi Pune. Check 2, 3 & 4 BHK flats, villas from ₹78L*, floor plans, brochure & MahaRERA details.';

        const dynamicSchemaJson = JSON.stringify([
            {
                '@context': 'https://schema.org',
                '@type': 'WebPage',
                name: dynamicTitle,
                description: dynamicDesc,
                url: canonicalUrl,
                isPartOf: { '@id': 'https://life-republic.in/#website' },
                about: { '@id': 'https://life-republic.in/#organization' },
            },
            {
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: [
                    {
                        '@type': 'Question',
                        name: `What is the price range and configuration for ${readableSlug || 'Kolte Patil Life Republic'}?`,
                        acceptedAnswer: {
                            '@type': 'Answer',
                            text: 'Residences at Kolte Patil Life Republic Hinjewadi start from ₹78 Lakhs* for smart 2 BHK homes (Duet, Echoes, Arezo) up to ₹3.50 Cr* for 3 & 4 BHK sky residences (Canvas, Atmos), 24K Espada row villas, and Nora bungalow plots.'
                        }
                    },
                    {
                        '@type': 'Question',
                        name: `What are the official MahaRERA numbers across Kolte Patil Life Republic sectors?`,
                        acceptedAnswer: {
                            '@type': 'Answer',
                            text: 'Key MahaRERA registrations include Echoes PM1261012502409, Canvas P52100077008, Duet P52100079424, Qrious P52100079623, Atmos P52100051765, Aros P52100047921, Universe P52100027629, Nora Plots P52100022278, and 24K Espada P52100002646.'
                        }
                    }
                ]
            }
        ]);
        const edgeMeta = `
            <meta name="cf-edge-optimized" content="true" />
            <meta name="cf-edge-location" content="${city}, ${country}" />
            <meta name="nri-visitor" content="${isNRI ? 'true' : 'false'}" />
            <meta name="visitor-country" content="${country}" />
            <meta name="preferred-currency" content="${preferredCurrency}" />
            <script type="application/ld+json">${dynamicSchemaJson}</script>
        `;

        let hasSsrCanonical = false;
        let isSpaFallback = false;
        let hasCanonicalTag = false;
        const needsDynamicRewrite = () => isSpaFallback || (path !== '/' && !hasSsrCanonical);

        const fallbackMainHtml = `<main class="flex-grow pt-28 pb-16 px-4 max-w-6xl mx-auto text-[#202124]" aria-label="${readableSlug}">
            <article class="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200 shadow-sm space-y-6">
                <p class="text-xs font-bold uppercase tracking-widest text-amber-700">Kolte Patil Life Republic · Hinjewadi Township Corridor (MahaRERA Verified)</p>
                <h1 class="text-3xl sm:text-4xl font-bold text-gray-900">${readableSlug} — Kolte Patil Life Republic Hinjewadi, Pune</h1>
                <p class="text-base text-gray-700 leading-relaxed">${dynamicDesc} Situated at Survey No. 74, Marunji–Hinjewadi just 4.5 km from Rajiv Gandhi Infotech Park Phase 1, the 390+ acre integrated township combines 16 residential sectors with operational Crimson Anisha Global School, a 3.5-acre Central Urban Park, captive fire station, and direct 150-ft Spine Road access to Pune Metro Line 3.</p>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <div><strong>Price Range:</strong> ₹78 Lakhs* – ₹3.50 Cr*</div>
                    <div><strong>Configurations:</strong> 2, 2.5, 3, 3.5 &amp; 4 BHK, Row Houses &amp; Plots</div>
                    <div><strong>Authorized Agent RERA:</strong> A0321262401295</div>
                </div>
                <section class="overflow-x-auto rounded-xl border border-gray-200">
                    <table class="w-full text-left text-sm border-collapse">
                        <thead><tr class="bg-gray-100 text-gray-900"><th class="p-3">Sector Cluster</th><th class="p-3">Typology</th><th class="p-3">Starting Price</th><th class="p-3">MahaRERA ID</th><th class="p-3">Possession</th></tr></thead>
                        <tbody class="divide-y divide-gray-200">
                            <tr><td class="p-3 font-semibold"><a href="/projects/kolte-patil-life-republic-echoes-new-launch-2-2-5-bhk-hinjewadi" class="underline">Echoes (R31)</a></td><td class="p-3">2 &amp; 2.5 BHK</td><td class="p-3">₹85 Lakhs*</td><td class="p-3">PM1261012502409</td><td class="p-3">Dec 2030</td></tr>
                            <tr><td class="p-3 font-semibold"><a href="/projects/kolte-patil-life-republic-duet-premium-2-bhk-flats-hinjewadi" class="underline">Duet (R34)</a></td><td class="p-3">2 BHK Eterna/Infinite</td><td class="p-3">₹79 Lakhs*</td><td class="p-3">P52100079424</td><td class="p-3">Dec 2030</td></tr>
                            <tr><td class="p-3 font-semibold"><a href="/projects/kolte-patil-life-republic-qrious-smart-2-3-bhk-homes-hinjewadi" class="underline">Qrious (R14)</a></td><td class="p-3">Smart 2 &amp; 3 BHK</td><td class="p-3">₹89 Lakhs*</td><td class="p-3">P52100079623</td><td class="p-3">Dec 2028</td></tr>
                            <tr><td class="p-3 font-semibold"><a href="/projects/kolte-patil-life-republic-atmos-modern-2-3-bhk-flats-hinjewadi" class="underline">Atmos (R22)</a></td><td class="p-3">Modern 2 &amp; 3 BHK</td><td class="p-3">₹92L* – ₹1.15Cr*</td><td class="p-3">P52100051765</td><td class="p-3">Dec 2028</td></tr>
                            <tr><td class="p-3 font-semibold"><a href="/projects/kolte-patil-life-republic-aros-premium-2-3-bhk-flats-hinjewadi" class="underline">Aros (R13)</a></td><td class="p-3">Parkside 2 &amp; 3 BHK</td><td class="p-3">₹92 Lakhs*</td><td class="p-3">P52100047921</td><td class="p-3">June 2028</td></tr>
                            <tr><td class="p-3 font-semibold"><a href="/projects/kolte-patil-life-republic-canvas-luxury-3-4-bhk-flats-hinjewadi" class="underline">Canvas (R5)</a></td><td class="p-3">3, 3.5 &amp; 4 BHK</td><td class="p-3">₹1.59 Cr*</td><td class="p-3">P52100077008</td><td class="p-3">Dec 2030</td></tr>
                            <tr><td class="p-3 font-semibold"><a href="/projects/kolte-patil-life-republic-24k-espada-ultra-luxury-row-houses-hinjewadi" class="underline">24K Espada (R31)</a></td><td class="p-3">4 &amp; 5 BHK Row Villas</td><td class="p-3">₹3.40 Cr*</td><td class="p-3">P52100002646</td><td class="p-3">Dec 2027</td></tr>
                            <tr><td class="p-3 font-semibold"><a href="/projects/kolte-patil-life-republic-nora-bungalow-plots-hinjewadi" class="underline">Nora (R17B)</a></td><td class="p-3">NA Bungalow Plots</td><td class="p-3">₹1.80 Cr*</td><td class="p-3">P52100022278</td><td class="p-3">Infrastructure Ready</td></tr>
                        </tbody>
                    </table>
                </section>
                <nav class="flex flex-wrap gap-3 text-sm pt-2" aria-label="Township exploration links">
                    <a href="/" class="underline font-semibold">Township Home</a>
                    <a href="/projects" class="underline font-semibold">All 16 Clusters</a>
                    <a href="/2-bhk-flats-in-pune" class="underline font-semibold">2 BHK in Pune (67 Zones)</a>
                    <a href="/3-bhk-flats-in-pune" class="underline font-semibold">3 BHK in Pune (67 Zones)</a>
                    <a href="/4-bhk-flats-in-pune" class="underline font-semibold">4 BHK &amp; Villas in Pune</a>
                    <a href="/locations-directory" class="underline font-semibold">Pune 67-Locality Atlas</a>
                    <a href="/artifacts" class="underline font-semibold">31 Research Artifacts</a>
                    <a href="/faqs" class="underline font-semibold">120+ Cluster FAQs</a>
                    <a href="/media-center" class="underline font-semibold">28 Editorial Guides</a>
                    <a href="/market-reports" class="underline font-semibold">17 Market Reports</a>
                    <a href="/township-guide" class="underline font-semibold">390-Acre Guide</a>
                    <a href="/life-republic-sales-office-hinjewadi" class="underline font-semibold">Sales Office &amp; Visits</a>
                </nav>
            </article>
        </main>`;

        const rewriter = new HTMLRewriter()
            .on('link[rel="preload"][href^="/hero-new"]', {
                element(el) {
                    if (needsDynamicRewrite()) {
                        el.remove();
                    }
                }
            })
            .on('meta[name="ssr-canonical"]', {
                element(el) {
                    hasSsrCanonical = true;
                    const val = el.getAttribute('content') || '';
                    if (path !== '/' && val === 'https://life-republic.in/') {
                        isSpaFallback = true;
                        el.setAttribute('content', 'fallback');
                    }
                }
            })
            .on('title', {
                element(el) {
                    if (needsDynamicRewrite() && readableSlug) {
                        el.setInnerContent(dynamicTitle);
                    }
                }
            })
            .on('meta[name="description"]', {
                element(el) {
                    if (needsDynamicRewrite() && readableSlug) {
                        el.setAttribute('content', dynamicDesc);
                    }
                }
            })
            .on('meta[name="robots"]', {
                element(el) {
                    if (!isPrerenderedPath && (path === '/search' || path.startsWith('/search/'))) {
                        el.setAttribute('content', 'noindex, follow');
                    }
                }
            })
            .on('meta[property="og:url"], meta[property="twitter:url"]', {
                element(el) {
                    if (needsDynamicRewrite()) {
                        el.setAttribute('content', canonicalUrl);
                    }
                }
            })
            .on('meta[property="og:title"], meta[property="twitter:title"]', {
                element(el) {
                    if (needsDynamicRewrite() && readableSlug) {
                        el.setAttribute('content', dynamicTitle);
                    }
                }
            })
            .on('meta[property="og:description"], meta[property="twitter:description"]', {
                element(el) {
                    if (needsDynamicRewrite() && readableSlug) {
                        el.setAttribute('content', dynamicDesc);
                    }
                }
            })
            .on('meta[property="og:image:alt"], meta[name="twitter:image:alt"]', {
                element(el) {
                    if (needsDynamicRewrite() && readableSlug) {
                        el.setAttribute('content', `${dynamicTitle} – Architectural Showcase at Kolte Patil Life Republic Hinjewadi, Pune`);
                    }
                }
            })
            .on('link[rel="canonical"]', {
                element(el) {
                    hasCanonicalTag = true;
                    if (needsDynamicRewrite()) {
                        el.setAttribute('href', canonicalUrl);
                    }
                }
            })
            .on('link[rel="alternate"][hreflang]', {
                element(el) {
                    if (needsDynamicRewrite()) {
                        el.setAttribute('href', canonicalUrl);
                    }
                }
            })
            .on('script[type="application/ld+json"]', {
                element(el) {
                    if (needsDynamicRewrite()) {
                        el.remove();
                    }
                }
            })
            .on('div#root', {
                element(el) {
                    if (isSpaFallback) {
                        el.setInnerContent(fallbackMainHtml, { html: true });
                    }
                }
            })
            .on('head', {
                element(el) {
                    el.onEndTag((endTag) => {
                        if (needsDynamicRewrite() && !hasCanonicalTag) {
                            endTag.before(`<link rel="canonical" href="${canonicalUrl}" />\n`, { html: true });
                        }
                        endTag.before(edgeMeta, { html: true });
                    });
                }
            });

        const transformed = rewriter.transform(new Response(response.body, {
            status: response.status,
            statusText: response.statusText,
            headers
        }));

        if (edgeCache && edgeCacheKey) {
            const cacheHeaders = new Headers(headers);
            cacheHeaders.delete('content-length');
            cacheHeaders.delete('content-encoding');
            cacheHeaders.delete('etag');
            cacheHeaders.delete('vary');
            cacheHeaders.delete('set-cookie');
            cacheHeaders.delete('transfer-encoding');
            cacheHeaders.set('Cache-Control', 'public, max-age=60, s-maxage=86400, stale-while-revalidate=604800');
            cacheHeaders.set('ETag', routeEtag);
            const clonedForCache = transformed.clone();
            context.waitUntil(
                clonedForCache.arrayBuffer().then((buf) =>
                    edgeCache.put(
                        edgeCacheKey,
                        new Response(buf, { status: 200, headers: cacheHeaders })
                    )
                ).catch(() => {})
            );
            const missHeaders = new Headers(transformed.headers);
            missHeaders.set('X-Edge-Cache', 'MISS');
            return new Response(context.request.method === 'HEAD' ? null : transformed.body, {
                status: transformed.status,
                statusText: transformed.statusText,
                headers: missHeaders,
            });
        }

        return transformed;
    }

    return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers
    });
};
