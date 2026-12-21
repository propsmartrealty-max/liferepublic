/**
 * Hardened Cloudflare Edge Indexing Ping Endpoint
 * Requires bearer token (when configured) or strict same-origin verification
 * and validates canonical https://life-republic.in URLs via the URL parser.
 */
import {
    buildApiHeaders,
    readBoundedJson,
    resolveCorsOrigin,
    verifySameOriginRequest,
} from '../_security';

interface Env {
    INDEXNOW_SECRET?: string;
    INDEXNOW_KEY?: string;
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
    const corsOrigin = resolveCorsOrigin(context.request, false);
    const headers = buildApiHeaders(corsOrigin, 'GET, POST, OPTIONS');
    return new Response(
        JSON.stringify(
            {
                status: 'active',
                service: 'Enterprise Edge Programmatic Indexer',
                domain: 'https://life-republic.in',
                features: [
                    'Origin & Token Protected Edge Broadcast',
                    'Canonical HTTP Link Header Injection',
                    'Strict URL Host Validation',
                ],
                sitemaps: [
                    'https://life-republic.in/sitemap.xml',
                    'https://life-republic.in/sitemap-silos-index.xml',
                    'https://life-republic.in/google-property-feed.xml',
                    'https://life-republic.in/feed.xml',
                ],
                timestamp: new Date().toISOString(),
            },
            null,
            2
        ),
        { status: 200, headers }
    );
};

export const onRequestPost: PagesFunction<Env> = async (context) => {
    const corsOrigin = resolveCorsOrigin(context.request, false);
    const headers = buildApiHeaders(corsOrigin, 'GET, POST, OPTIONS');

    try {
        const secret = context.env?.INDEXNOW_SECRET;
        const authHeader = context.request.headers.get('Authorization') || '';
        const hasValidBearer = Boolean(secret && authHeader === `Bearer ${secret}`);

        if (!hasValidBearer && (secret || !verifySameOriginRequest(context.request))) {
            return new Response(JSON.stringify({ success: false, error: 'Unauthorized indexing request.' }), {
                status: 403,
                headers,
            });
        }

        const parsed = await readBoundedJson(context.request, 32 * 1024);
        if (!parsed.ok) {
            return new Response(JSON.stringify({ success: false, error: parsed.error }), {
                status: parsed.status,
                headers,
            });
        }

        const rawUrls = Array.isArray(parsed.data.urls) ? parsed.data.urls : [];
        const validUrls: string[] = [];
        for (const item of rawUrls) {
            if (typeof item !== 'string') continue;
            try {
                const parsedUrl = new URL(item);
                if (parsedUrl.protocol === 'https:' && parsedUrl.hostname === 'life-republic.in') {
                    validUrls.push(parsedUrl.toString());
                    if (validUrls.length >= 50) break;
                }
            } catch {
                // Skip invalid URL entries
            }
        }

        if (validUrls.length === 0) {
            return new Response(
                JSON.stringify({ success: false, error: 'No valid https://life-republic.in URLs provided.' }),
                { status: 400, headers }
            );
        }

        const indexNowKey = context.env?.INDEXNOW_KEY || 'e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9';
        context.waitUntil(
            fetch('https://api.indexnow.org/indexnow', {
                method: 'POST',
                signal: AbortSignal.timeout(8000),
                headers: { 'Content-Type': 'application/json; charset=utf-8' },
                body: JSON.stringify({
                    host: 'life-republic.in',
                    key: indexNowKey,
                    keyLocation: `https://life-republic.in/${indexNowKey}.txt`,
                    urlList: validUrls,
                }),
            }).catch(() => {})
        );

        return new Response(
            JSON.stringify({
                success: true,
                message: `Broadcasting ${validUrls.length} URLs across search index syndicates at edge.`,
                urls: validUrls,
            }),
            { status: 200, headers }
        );
    } catch {
        return new Response(JSON.stringify({ success: false, error: 'Unable to broadcast indexing request.' }), {
            status: 500,
            headers,
        });
    }
};

export const onRequestOptions: PagesFunction<Env> = async (context) => {
    const corsOrigin = resolveCorsOrigin(context.request, false);
    return new Response(null, { status: 204, headers: buildApiHeaders(corsOrigin, 'GET, POST, OPTIONS') });
};
