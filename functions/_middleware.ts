import { EDGE_CACHE_VERSION } from './_build-version';
import { PRERENDERED_ROUTES } from './_route-manifest';

const VALID_SEARCH_TOKEN_RE = /(?:hinjewadi|marunji|wakad|punawale|tathawade|baner|balewadi|mahalunge|kasarsai|gahunje|pirangut|ravet|pcmc|pune|it-park|infotech|rajiv-gandhi|phase-1|phase-2|phase-3|infosys|wipro|tcs|cognizant|persistent|tech-mahindra|life-republic|kolte-patil|echoes|duet|atmos|aros|universe|canvas|qrious|24k-espada|espada|sound-of-soul|oro-avenue|i-towers|first-avenue|3rd-avenue|nora|arezo|villas|bhk|row-house|bungalow|villa|plot|duplex|penthouse|commercial|metro|ring-road|school|club|urban-park|expressway|megapolis|godrej|vtp|kohinoor|shapoorji|kasturi|rohan|pride-purple|lodha|sector|avenue|rera|price|floor-plan|brochure|possession|review|site-visit|sample-flat|nri|resale|rent|bhumkar|dange)/i;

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
};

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

        // Consolidate short /s/* routes cleanly onto canonical /search/* URLs
        if (path.startsWith('/s/') && path.length > 3) {
            return Response.redirect(`https://life-republic.in/search/${path.slice(3)}${url.search}`, 301);
        }

        // Edge 301 Consolidation for legacy aliases before static/404 gate
        const redirectTarget = CANONICAL_EDGE_REDIRECTS[path];
        if (redirectTarget) {
            return Response.redirect(`https://life-republic.in${redirectTarget}${url.search}`, 301);
        }
    }

    // 1b. Cloudflare Edge Cache API fast-path for pre-rendered HTML GET routes
    const isApiRequest = path.startsWith('/api/');
    const userAgentPre = context.request.headers.get('user-agent') || '';
    const isAIPre = /gptbot|oai-searchbot|chatgpt-user|claudebot|claude-user|claude-searchbot|anthropic-ai|perplexitybot|perplexity-user|google-extended|google-cloudvertexbot|gemini-deep-research|applebot-extended|meta-externalagent|meta-externalfetcher|facebookbot|duckassistbot|cohere-ai|mistralai-user|grokbot|xai-grok|deepseekbot|amazonbot|youbot/i.test(userAgentPre);
    const isBotPre = isAIPre || /googlebot|bingbot|yandex|duckduckbot|slurp|baiduspider|applebot/i.test(userAgentPre);
    const edgeCache = typeof caches !== 'undefined' ? ((caches as any).default as Cache | undefined) : undefined;
    const checkParams = new URLSearchParams(url.search);
    for (const trackingKey of [
        'gclid', 'fbclid', 'gad_source', 'gbraid', 'wbraid',
        'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id',
        'srsltid', '_gl', 'ref', 'cb'
    ]) {
        checkParams.delete(trackingKey);
    }
    const hasFunctionalQuery = [...checkParams.keys()].length > 0;
    const canEdgeCache = context.request.method === 'GET' && !isApiRequest && !isStaticAsset && !hasFunctionalQuery;
    const edgeCacheKey = canEdgeCache
        ? new Request(`https://${url.host}${path}?__lr_v=${EDGE_CACHE_VERSION}`, { method: 'GET' })
        : null;

    if (edgeCache && edgeCacheKey) {
        const cached = await edgeCache.match(edgeCacheKey);
        if (cached) {
            const hitHeaders = new Headers(cached.headers);
            hitHeaders.set('Cache-Control', 'public, max-age=0, must-revalidate, stale-while-revalidate=86400');
            hitHeaders.set('X-Edge-Cache', 'HIT');
            if (isBotPre) {
                hitHeaders.set('X-Crawler-Classification', isAIPre ? 'ai-engine-verified' : 'search-engine-verified');
                if (isAIPre) hitHeaders.set('X-AI-Knowledge', 'https://life-republic.in/llms.txt');
            }
            return new Response(cached.body, {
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
    headers.set('X-XSS-Protection', '1; mode=block');
    headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
    headers.set('Content-Security-Policy', "default-src 'self' https: data: 'unsafe-inline' 'unsafe-eval'; img-src 'self' https: data: blob:; font-src 'self' https: data:; connect-src 'self' https: wss:; frame-src 'self' https:;");
    headers.set('Permissions-Policy', 'accelerometer=(), camera=(), geolocation=(self), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()');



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

    // 7. Bot, Search Engine & Frontier AI Crawler Identification
    const userAgent = context.request.headers.get('user-agent') || '';
    const isAICrawler = /gptbot|oai-searchbot|chatgpt-user|claudebot|claude-user|claude-searchbot|anthropic-ai|perplexitybot|perplexity-user|google-extended|google-cloudvertexbot|gemini-deep-research|applebot-extended|meta-externalagent|meta-externalfetcher|facebookbot|duckassistbot|cohere-ai|mistralai-user|grokbot|xai-grok|deepseekbot|amazonbot|youbot/i.test(userAgent);
    const isSearchBot = isAICrawler || /googlebot|bingbot|yandex|duckduckbot|slurp|baiduspider|applebot/i.test(userAgent);

    const normalizedCanonicalPath = path.startsWith('/s/')
        ? `/search/${path.slice(3)}`
        : path;
    const canonicalUrl = `https://life-republic.in${normalizedCanonicalPath === '/' ? '/' : normalizedCanonicalPath}`;

    // SEO Hardening Directive & Edge Canonical Signaling
    if (response.status === 200 && !isApiRoute) {
        headers.set('X-Robots-Tag', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
        if (!isStaticAsset) {
            headers.set(
                'Link',
                `<${canonicalUrl}>; rel="canonical", <https://life-republic.in/sitemap.xml>; rel="sitemap", <https://life-republic.in/llms.txt>; rel="ai-knowledge", <https://life-republic.in/.well-known/ard.json>; rel="ard"`
            );
        }
    }

    if (isSearchBot && !isApiRoute) {
        headers.set('X-Crawler-Classification', isAICrawler ? 'ai-engine-verified' : 'search-engine-verified');
        headers.set('Surrogate-Control', 'max-age=604800');
        headers.set('X-Edge-Indexing-Tier', 'Enterprise-Active');
        if (isAICrawler) {
            headers.set('X-AI-Knowledge', 'https://life-republic.in/llms.txt');
        }
    }

    // 7b. Edge Instant IndexNow Signal for Programmatic Pages & Search Crawlers
    if (!isStaticAsset && response.status === 200 && (isSearchBot || path.startsWith('/search/') || path.startsWith('/projects/'))) {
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
    const isPrerenderedPath = PRERENDERED_ROUTES.has(path);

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
            cacheHeaders.set('Cache-Control', 'public, s-maxage=86400, max-age=300');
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
            return new Response(fastResponse.body, {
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

        const dynamicTitle = readableSlug
            ? `${readableSlug} | Kolte Patil Life Republic`.slice(0, 62)
            : 'Kolte Patil Life Republic Hinjewadi | Flats, Villas & Prices';
        const dynamicDesc = readableSlug
            ? `Explore ${readableSlug} at Kolte Patil Life Republic 390-acre township in Hinjewadi, Pune. View verified pricing, floor plans, amenities & MahaRERA details.`
            : 'Explore Kolte Patil Life Republic, 390-acre township in Hinjewadi Pune. Check 2, 3 & 4 BHK flats, villas from ₹78L*, floor plans, brochure & MahaRERA details.';

        const dynamicSchemaJson = JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: dynamicTitle,
            description: dynamicDesc,
            url: canonicalUrl,
            isPartOf: { '@id': 'https://life-republic.in/#website' },
            about: { '@id': 'https://life-republic.in/#organization' },
        });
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

        const fallbackMainHtml = `<main class="flex-grow pt-28 pb-16 px-4 max-w-5xl mx-auto text-[#202124]" aria-label="${readableSlug}">
            <article class="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm space-y-5">
                <p class="text-xs font-bold uppercase tracking-widest text-amber-700">Kolte Patil Life Republic · Hinjewadi Township Corridor</p>
                <h1 class="text-3xl sm:text-4xl font-bold text-gray-900">${readableSlug} — Kolte Patil Life Republic Hinjewadi, Pune</h1>
                <p class="text-base text-gray-700 leading-relaxed">${dynamicDesc} Located along Marunji Road 4.5 km from Rajiv Gandhi Infotech Park Phase 1, Kolte Patil Life Republic spans 390+ acres with operational Crimson Anisha Global School, 3.5-acre Central Urban Park, and 150-ft Spine Road.</p>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <div><strong>Price Range:</strong> ₹78 Lakhs* – ₹3.40 Cr*</div>
                    <div><strong>Key Configurations:</strong> 2, 2.5, 3 &amp; 4 BHK, Row Houses &amp; Plots</div>
                    <div><strong>MahaRERA IDs:</strong> PM1261012502409 · P52100079424 · P52100077008</div>
                </div>
                <nav class="flex flex-wrap gap-3 text-sm pt-2" aria-label="Township exploration links">
                    <a href="/" class="underline font-semibold">Township Home</a>
                    <a href="/projects" class="underline font-semibold">All 16 Clusters</a>
                    <a href="/2-bhk-flats-in-hinjewadi" class="underline font-semibold">2 BHK Flats Hinjewadi</a>
                    <a href="/3-bhk-flats-in-hinjewadi" class="underline font-semibold">3 BHK Flats Hinjewadi</a>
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
            cacheHeaders.set('Cache-Control', 'public, s-maxage=86400, max-age=300');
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
            return new Response(transformed.body, {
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
