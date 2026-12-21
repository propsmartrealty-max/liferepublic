import { buildApiHeaders, cleanTextField, readBoundedJson, resolveCorsOrigin } from '../_security';
import { sanitizeQueryInput, searchTownshipKnowledge, TOWNSHIP_CORE_FACTS } from '../../src/data/ai-knowledge';
import sectorsData from '../../src/data/sectors.json';

interface Env {
    [key: string]: unknown;
}

function runSearch(rawQuery: string, limit = 12) {
    const query = sanitizeQueryInput(cleanTextField(rawQuery, 160));
    const coreMatches = searchTownshipKnowledge(query, limit);
    const q = query.toLowerCase();

    const sectorMatches = [
        ...(sectorsData.sectors || []).map((s) => ({
            type: 'sector' as const,
            title: s.name,
            subtitle: `${s.segment} • ${s.rera_possession} • ${s.usp}`,
            path: `/location/${s.slug}`,
            url: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/location/${s.slug}`,
            score: 60,
        })),
        ...(sectorsData.avenues || []).map((a) => ({
            type: 'sector' as const,
            title: a.name,
            subtitle: `Spine & Infrastructure Corridor • ${a.distance}`,
            path: `/location/${a.slug}`,
            url: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/location/${a.slug}`,
            score: 50,
        })),
        ...(sectorsData.localities || []).map((l) => ({
            type: 'sector' as const,
            title: l.name,
            subtitle: `${l.distance} commute radius • ${l.usp}`,
            path: `/location/${l.slug}`,
            url: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/location/${l.slug}`,
            score: 45,
        })),
    ].filter((item) => !q || `${item.title} ${item.subtitle}`.toLowerCase().includes(q));

    const combined = [...coreMatches, ...sectorMatches]
        .filter((item, idx, arr) => arr.findIndex((o) => o.path === item.path) === idx)
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);

    return {
        success: true,
        query,
        count: combined.length,
        township: TOWNSHIP_CORE_FACTS.name,
        mahareraAgent: TOWNSHIP_CORE_FACTS.mahareraAgent,
        results: combined,
        timestamp: new Date().toISOString(),
    };
}

export const onRequestOptions: PagesFunction<Env> = async (context) => {
    const corsOrigin = resolveCorsOrigin(context.request, true);
    return new Response(null, { status: 204, headers: buildApiHeaders(corsOrigin, 'GET, POST, OPTIONS', 'public, max-age=300') });
};

export const onRequestGet: PagesFunction<Env> = async (context) => {
    const corsOrigin = resolveCorsOrigin(context.request, true);
    const headers = buildApiHeaders(corsOrigin, 'GET, POST, OPTIONS', 'public, max-age=300');
    const url = new URL(context.request.url);
    const q = url.searchParams.get('q') || url.searchParams.get('query') || '';
    const limitParam = Number(url.searchParams.get('limit') || 12);
    const limit = Number.isFinite(limitParam) ? Math.min(Math.max(1, limitParam), 30) : 12;
    return new Response(JSON.stringify(runSearch(q, limit), null, 2), { status: 200, headers });
};

export const onRequestPost: PagesFunction<Env> = async (context) => {
    const corsOrigin = resolveCorsOrigin(context.request, true);
    const headers = buildApiHeaders(corsOrigin, 'GET, POST, OPTIONS', 'public, max-age=300');
    const parsed = await readBoundedJson(context.request, 16 * 1024);
    if (!parsed.ok) {
        return new Response(JSON.stringify({ success: false, error: parsed.error }), {
            status: parsed.status,
            headers,
        });
    }
    const q =
        typeof parsed.data.query === 'string'
            ? parsed.data.query
            : typeof parsed.data.q === 'string'
              ? parsed.data.q
              : '';
    const limit =
        typeof parsed.data.limit === 'number' && Number.isFinite(parsed.data.limit)
            ? Math.min(Math.max(1, parsed.data.limit), 30)
            : 12;
    return new Response(JSON.stringify(runSearch(q, limit), null, 2), { status: 200, headers });
};
