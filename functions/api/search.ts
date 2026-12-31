import { buildApiHeaders, cleanTextField, readBoundedJson, resolveCorsOrigin } from '../_security';
import {
    extractQueryIntent,
    sanitizeQueryInput,
    searchTownshipKnowledge,
    TOWNSHIP_CORE_FACTS,
    type KnowledgeSearchHit,
} from '../../src/data/ai-knowledge';
import sectorsData from '../../src/data/sectors.json';

interface Env {
    AI?: {
        run: (
            model: string,
            input: {
                query: string;
                contexts: { text: string }[];
                top_k?: number;
            }
        ) => Promise<{
            response?: { id: number; score: number }[];
            data?: { id: number; score: number }[];
        }>;
    };
}

const NEURAL_RERANK_MODEL = '@cf/baai/bge-reranker-base';

function buildLexicalCandidates(rawQuery: string, limit: number): KnowledgeSearchHit[] {
    const query = sanitizeQueryInput(cleanTextField(rawQuery, 160));
    const coreMatches = searchTownshipKnowledge(query, Math.max(limit * 2, 18));
    const q = query.toLowerCase();

    const sectorMatches: KnowledgeSearchHit[] = [
        ...(sectorsData.sectors || []).map((s) => ({
            type: 'sector' as const,
            title: s.name,
            subtitle: `${s.segment} • ${s.rera_possession} • ${s.usp}`,
            snippet: `${s.name} (${s.segment}) in Life Republic Hinjewadi: ${s.usp}, possession ${s.rera_possession}`,
            path: `/location/${s.slug}`,
            url: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/location/${s.slug}`,
            score: 60,
        })),
        ...(sectorsData.avenues || []).map((a) => ({
            type: 'sector' as const,
            title: a.name,
            subtitle: `Spine & Infrastructure Corridor • ${a.distance}`,
            snippet: `${a.name} corridor (${a.distance}): ${a.usp}`,
            path: `/location/${a.slug}`,
            url: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/location/${a.slug}`,
            score: 50,
        })),
        ...(sectorsData.localities || []).map((l) => ({
            type: 'sector' as const,
            title: l.name,
            subtitle: `${l.distance} commute radius • ${l.usp}`,
            snippet: `${l.name} (${l.distance}): ${l.usp}`,
            path: `/location/${l.slug}`,
            url: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/location/${l.slug}`,
            score: 45,
        })),
    ].filter((item) => !q || `${item.title} ${item.subtitle}`.toLowerCase().includes(q));

    return [...coreMatches, ...sectorMatches]
        .filter((item, idx, arr) => arr.findIndex((o) => o.path === item.path) === idx)
        .sort((a, b) => b.score - a.score)
        .slice(0, Math.max(limit + 6, 18));
}

async function applyNeuralReranker(
    env: Env,
    query: string,
    candidates: KnowledgeSearchHit[],
    edgeCache: Cache | undefined
): Promise<{ hits: KnowledgeSearchHit[]; mode: 'hybrid-neural' | 'lexical'; reranker: string | null }> {
    if (!env.AI?.run || !query || query.length < 3 || candidates.length <= 1) {
        return { hits: candidates, mode: 'lexical', reranker: null };
    }

    const shortlist = candidates.slice(0, 14);
    const cacheKey = new Request(
        `https://life-republic.in/__internal/rerank-v1?q=${encodeURIComponent(query.toLowerCase())}&n=${shortlist.length}`
    );

    try {
        let neuralPairs: { id: number; score: number }[] | null = null;
        if (edgeCache) {
            const cached = await edgeCache.match(cacheKey);
            if (cached) {
                neuralPairs = (await cached.json()) as { id: number; score: number }[];
            }
        }

        if (!neuralPairs) {
            const contexts = shortlist.map((c) => ({
                text: cleanTextField(`${c.title}. ${c.snippet || c.subtitle}`, 320),
            }));
            const aiPromise = env.AI.run(NEURAL_RERANK_MODEL, {
                query,
                contexts,
                top_k: shortlist.length,
            });
            const timeoutPromise = new Promise<never>((_, reject) =>
                setTimeout(() => reject(new Error('rerank-timeout')), 1400)
            );
            const aiRes = await Promise.race([aiPromise, timeoutPromise]);
            const rawPairs = Array.isArray(aiRes?.response)
                ? aiRes.response
                : Array.isArray(aiRes?.data)
                  ? aiRes.data
                  : null;
            if (rawPairs && rawPairs.length > 0) {
                neuralPairs = rawPairs.filter(
                    (x): x is { id: number; score: number } =>
                        typeof x?.id === 'number' && typeof x?.score === 'number'
                );
                if (edgeCache && neuralPairs.length > 0) {
                    await edgeCache.put(
                        cacheKey,
                        new Response(JSON.stringify(neuralPairs), {
                            status: 200,
                            headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=3600' },
                        })
                    );
                }
            }
        }

        if (neuralPairs && neuralPairs.length > 0) {
            const neuralByIdx = new Map<number, number>();
            for (const pair of neuralPairs) {
                neuralByIdx.set(pair.id, pair.score);
            }
            const reranked = shortlist
                .map((item, idx) => {
                    const nScore = neuralByIdx.get(idx) ?? 0;
                    const normalizedLexical = Math.min(item.score / 120, 1);
                    const blended = Math.round((nScore * 0.62 + normalizedLexical * 0.38) * 100);
                    return {
                        ...item,
                        neuralScore: Number(nScore.toFixed(4)),
                        score: blended,
                    };
                })
                .sort((a, b) => b.score - a.score);
            return { hits: reranked, mode: 'hybrid-neural', reranker: NEURAL_RERANK_MODEL };
        }
    } catch {
        // Fall through cleanly to lexical results
    }

    return { hits: candidates, mode: 'lexical', reranker: null };
}

async function runEnterpriseSearch(
    env: Env,
    rawQuery: string,
    limit: number,
    enableNeural: boolean,
    edgeCache: Cache | undefined
) {
    const query = sanitizeQueryInput(cleanTextField(rawQuery, 160));
    const intent = extractQueryIntent(query);
    const candidates = buildLexicalCandidates(query, limit);
    const { hits, mode, reranker } = enableNeural
        ? await applyNeuralReranker(env, query, candidates, edgeCache)
        : { hits: candidates, mode: 'lexical' as const, reranker: null };

    const finalResults = hits.slice(0, limit).map(({ snippet: _s, ...rest }) => rest);

    return {
        success: true,
        query,
        intent: {
            bhk: intent.detectedBhk,
            budgetMaxLakhs: intent.budgetMaxLakhs,
            possession: intent.possessionFilter,
            isReraIntent: intent.isReraIntent,
            isConnectivityIntent: intent.isConnectivityIntent,
        },
        mode,
        reranker,
        count: finalResults.length,
        township: TOWNSHIP_CORE_FACTS.name,
        mahareraAgent: TOWNSHIP_CORE_FACTS.mahareraAgent,
        results: finalResults,
        timestamp: new Date().toISOString(),
    };
}

export const onRequestOptions: PagesFunction<Env> = async (context) => {
    const corsOrigin = resolveCorsOrigin(context.request, true);
    return new Response(null, {
        status: 204,
        headers: buildApiHeaders(corsOrigin, 'GET, POST, OPTIONS', 'public, max-age=300'),
    });
};

export const onRequestGet: PagesFunction<Env> = async (context) => {
    const corsOrigin = resolveCorsOrigin(context.request, true);
    const headers = buildApiHeaders(corsOrigin, 'GET, POST, OPTIONS', 'public, max-age=300');
    const url = new URL(context.request.url);
    const q = url.searchParams.get('q') || url.searchParams.get('query') || '';
    const limitParam = Number(url.searchParams.get('limit') || 12);
    const limit = Number.isFinite(limitParam) ? Math.min(Math.max(1, limitParam), 30) : 12;
    const enableNeural = url.searchParams.get('neural') !== '0';
    const edgeCache = typeof caches !== 'undefined' ? (caches as unknown as { default?: Cache }).default : undefined;
    const payload = await runEnterpriseSearch(context.env || {}, q, limit, enableNeural, edgeCache);
    return new Response(JSON.stringify(payload, null, 2), { status: 200, headers });
};

export const onRequestPost: PagesFunction<Env> = async (context) => {
    const corsOrigin = resolveCorsOrigin(context.request, true);
    const headers = buildApiHeaders(corsOrigin, 'GET, POST, OPTIONS', 'public, max-age=300');
    const parsed = await readBoundedJson(context.request, 16 * 1024);
    if (parsed.ok === false) {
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
    const enableNeural = parsed.data.neural !== false;
    const edgeCache = typeof caches !== 'undefined' ? (caches as unknown as { default?: Cache }).default : undefined;
    const payload = await runEnterpriseSearch(context.env || {}, q, limit, enableNeural, edgeCache);
    return new Response(JSON.stringify(payload, null, 2), { status: 200, headers });
};
