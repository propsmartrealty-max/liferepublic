import { sanitizeQueryInput, searchTownshipKnowledge, TOWNSHIP_CORE_FACTS } from '../../src/data/ai-knowledge';
import sectorsData from '../../src/data/sectors.json';

interface Env {
    [key: string]: unknown;
}

const HEADERS = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Cache-Control': 'public, max-age=300',
    'X-Content-Type-Options': 'nosniff',
};

function runSearch(rawQuery: string, limit = 12) {
    const query = sanitizeQueryInput(rawQuery);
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

export const onRequestOptions: PagesFunction<Env> = async () => new Response(null, { status: 204, headers: HEADERS });

export const onRequestGet: PagesFunction<Env> = async (context) => {
    const url = new URL(context.request.url);
    const q = url.searchParams.get('q') || url.searchParams.get('query') || '';
    const limitParam = Number(url.searchParams.get('limit') || 12);
    const limit = Number.isFinite(limitParam) ? Math.min(Math.max(1, limitParam), 30) : 12;
    return new Response(JSON.stringify(runSearch(q, limit), null, 2), { status: 200, headers: HEADERS });
};

export const onRequestPost: PagesFunction<Env> = async (context) => {
    const body: any = await context.request.json().catch(() => ({}));
    const q = typeof body?.query === 'string' ? body.query : typeof body?.q === 'string' ? body.q : '';
    const limit = typeof body?.limit === 'number' ? Math.min(Math.max(1, body.limit), 30) : 12;
    return new Response(JSON.stringify(runSearch(q, limit), null, 2), { status: 200, headers: HEADERS });
};
