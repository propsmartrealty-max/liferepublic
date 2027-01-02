import { cleanTextField } from './_security';
import {
    extractQueryIntent,
    sanitizeQueryInput,
    searchTownshipKnowledge,
    TOWNSHIP_CORE_FACTS,
    type KnowledgeSearchHit,
    type QueryIntent,
} from '../src/data/ai-knowledge';
import sectorsData from '../src/data/sectors.json';

export const EMBED_MODEL = '@cf/baai/bge-base-en-v1.5';
export const RERANK_MODEL = '@cf/baai/bge-reranker-base';

export interface VectorRagAiBinding {
    run: (model: string, input: Record<string, unknown>, options?: Record<string, unknown>) => Promise<unknown>;
}

export interface VectorRagIndexBinding {
    query: (
        vector: number[],
        options?: { topK?: number; returnMetadata?: 'all' | 'indexed' | 'none'; returnValues?: boolean }
    ) => Promise<{
        count?: number;
        matches?: {
            id: string;
            score: number;
            metadata?: Record<string, unknown>;
        }[];
    }>;
}

export type HybridRagMode = 'vector-hybrid-neural' | 'hybrid-neural' | 'vector-lexical' | 'lexical';

export interface HybridRagResult {
    hits: (KnowledgeSearchHit & { neuralScore?: number; semanticScore?: number })[];
    intent: QueryIntent;
    ragMode: HybridRagMode;
    reranker: string | null;
    embedder: string | null;
    vectorHits: number;
}

function buildSectorCatalogHits(query: string): KnowledgeSearchHit[] {
    const q = query.toLowerCase();
    return [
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
}

async function fetchVectorCandidates(
    ai: VectorRagAiBinding | undefined,
    vectorize: VectorRagIndexBinding | undefined,
    query: string,
    edgeCache: Cache | undefined,
    aiOptions?: Record<string, unknown>
): Promise<(KnowledgeSearchHit & { semanticScore?: number })[]> {
    if (!ai?.run || !vectorize?.query || !query || query.length < 3) {
        return [];
    }

    const normalized = query.toLowerCase().slice(0, 140);
    const cacheKey = new Request(
        `https://life-republic.in/__internal/vec-v1?q=${encodeURIComponent(normalized)}`
    );

    try {
        let cachedMatches: (KnowledgeSearchHit & { semanticScore?: number })[] | null = null;
        if (edgeCache) {
            const cached = await edgeCache.match(cacheKey);
            if (cached) {
                cachedMatches = (await cached.json()) as (KnowledgeSearchHit & { semanticScore?: number })[];
            }
        }
        if (cachedMatches && cachedMatches.length > 0) {
            return cachedMatches;
        }

        const embedPromise = ai.run(EMBED_MODEL, { text: [query] }, aiOptions);
        const embedRes = (await Promise.race([
            embedPromise,
            new Promise<never>((_, rej) => setTimeout(() => rej(new Error('embed-timeout')), 1400)),
        ])) as { data?: number[][]; result?: { data?: number[][] } } | null;

        const vec = Array.isArray(embedRes?.data?.[0])
            ? embedRes.data[0]
            : Array.isArray(embedRes?.result?.data?.[0])
              ? embedRes.result.data[0]
              : null;

        if (!vec || vec.length !== 768) {
            return [];
        }

        const vRes = await Promise.race([
            vectorize.query(vec, { topK: 12, returnMetadata: 'all' }),
            new Promise<never>((_, rej) => setTimeout(() => rej(new Error('vector-query-timeout')), 1200)),
        ]);

        const hits: (KnowledgeSearchHit & { semanticScore?: number })[] = [];
        for (const match of vRes?.matches || []) {
            const meta = match.metadata || {};
            const title = typeof meta.title === 'string' ? meta.title : '';
            const path = typeof meta.path === 'string' ? meta.path : '';
            if (!title || !path) continue;
            const semanticScore = Number(match.score || 0);
            if (semanticScore < 0.35) continue;
            const rawType = typeof meta.type === 'string' ? meta.type : 'project';
            const mappedType = (
                ['project', 'sector', 'amenity', 'comparison', 'faq', 'artifact', 'blog', 'report', 'micro-market', 'pune-project', 'infrastructure'].includes(rawType)
                    ? rawType
                    : 'project'
            ) as KnowledgeSearchHit['type'];
            hits.push({
                type: mappedType,
                title,
                subtitle: typeof meta.subtitle === 'string' ? meta.subtitle : '',
                snippet: typeof meta.snippet === 'string' ? meta.snippet : undefined,
                path,
                url: typeof meta.url === 'string' ? meta.url : `${TOWNSHIP_CORE_FACTS.canonicalDomain}${path}`,
                rera: typeof meta.rera === 'string' ? meta.rera : undefined,
                price: typeof meta.price === 'string' ? meta.price : undefined,
                semanticScore: Number(semanticScore.toFixed(4)),
                score: Math.round(semanticScore * 115),
            });
        }

        if (edgeCache && hits.length > 0) {
            await edgeCache
                .put(
                    cacheKey,
                    new Response(JSON.stringify(hits), {
                        status: 200,
                        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=1800' },
                    })
                )
                .catch(() => {});
        }
        return hits;
    } catch {
        return [];
    }
}

export async function retrieveHybridRagContext(params: {
    ai?: VectorRagAiBinding;
    vectorize?: VectorRagIndexBinding;
    query: string;
    edgeCache?: Cache;
    limit?: number;
    enableNeural?: boolean;
    includeSectorsCatalog?: boolean;
    aiGatewayId?: string;
}): Promise<HybridRagResult> {
    const query = sanitizeQueryInput(cleanTextField(params.query, 180));
    const intent = extractQueryIntent(query);
    const limit = Math.min(Math.max(params.limit ?? 8, 1), 30);
    const aiOptions = params.aiGatewayId ? { gateway: { id: params.aiGatewayId } } : undefined;

    const lexicalCore = searchTownshipKnowledge(query, Math.max(limit * 2, 16));
    const sectorHits = params.includeSectorsCatalog ? buildSectorCatalogHits(query) : [];
    const vectorHits =
        params.enableNeural === false
            ? []
            : await fetchVectorCandidates(params.ai, params.vectorize, query, params.edgeCache, aiOptions);

    // Merge lexical + vector candidates deduplicated by path, blending priors when both match
    const byPath = new Map<string, KnowledgeSearchHit & { neuralScore?: number; semanticScore?: number }>();
    for (const item of [...lexicalCore, ...sectorHits]) {
        const existing = byPath.get(item.path);
        if (!existing || item.score > existing.score) {
            byPath.set(item.path, { ...item });
        }
    }
    for (const vItem of vectorHits) {
        const existing = byPath.get(vItem.path);
        if (existing) {
            existing.semanticScore = vItem.semanticScore;
            existing.score = Math.min(existing.score + Math.round((vItem.semanticScore || 0) * 45), 220);
            if (!existing.snippet && vItem.snippet) existing.snippet = vItem.snippet;
        } else {
            byPath.set(vItem.path, { ...vItem });
        }
    }

    const candidates = Array.from(byPath.values())
        .sort((a, b) => b.score - a.score)
        .slice(0, Math.max(limit + 6, 14));

    const vectorUsed = vectorHits.length > 0;

    if (params.enableNeural === false || !params.ai?.run || !query || query.length < 3 || candidates.length <= 1) {
        return {
            hits: candidates.slice(0, limit),
            intent,
            ragMode: vectorUsed ? 'vector-lexical' : 'lexical',
            reranker: null,
            embedder: vectorUsed ? EMBED_MODEL : null,
            vectorHits: vectorHits.length,
        };
    }

    const shortlist = candidates.slice(0, 14);
    const rerankKey = new Request(
        `https://life-republic.in/__internal/rerank-v2?q=${encodeURIComponent(query.toLowerCase())}&n=${shortlist.length}&v=${vectorHits.length}`
    );

    try {
        let neuralPairs: { id: number; score: number }[] | null = null;
        if (params.edgeCache) {
            const cached = await params.edgeCache.match(rerankKey);
            if (cached) {
                neuralPairs = (await cached.json()) as { id: number; score: number }[];
            }
        }

        if (!neuralPairs) {
            const contexts = shortlist.map((c) => ({
                text: cleanTextField(`${c.title}. ${c.snippet || c.subtitle}`, 320),
            }));
            const aiRes = (await Promise.race([
                params.ai.run(RERANK_MODEL, { query, contexts, top_k: shortlist.length }, aiOptions),
                new Promise<never>((_, rej) => setTimeout(() => rej(new Error('rerank-timeout')), 1400)),
            ])) as { response?: unknown; data?: unknown } | null;

            const rawPairs = Array.isArray(aiRes?.response)
                ? aiRes.response
                : Array.isArray(aiRes?.data)
                  ? aiRes.data
                  : null;
            if (rawPairs && rawPairs.length > 0) {
                neuralPairs = rawPairs.filter(
                    (x): x is { id: number; score: number } =>
                        typeof (x as { id?: unknown })?.id === 'number' &&
                        typeof (x as { score?: unknown })?.score === 'number'
                );
                if (params.edgeCache && neuralPairs.length > 0) {
                    await params.edgeCache
                        .put(
                            rerankKey,
                            new Response(JSON.stringify(neuralPairs), {
                                status: 200,
                                headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=3600' },
                            })
                        )
                        .catch(() => {});
                }
            }
        }

        if (neuralPairs && neuralPairs.length > 0) {
            const scoreMap = new Map(neuralPairs.map((p) => [p.id, p.score]));
            const reranked = shortlist
                .map((item, idx) => {
                    const nScore = scoreMap.get(idx) ?? 0;
                    const normalizedPrior = Math.min(item.score / 130, 1);
                    const blended = Math.round((nScore * 0.62 + normalizedPrior * 0.38) * 100);
                    return {
                        ...item,
                        neuralScore: Number(nScore.toFixed(4)),
                        score: blended,
                    };
                })
                .sort((a, b) => b.score - a.score)
                .slice(0, limit);

            return {
                hits: reranked,
                intent,
                ragMode: vectorUsed ? 'vector-hybrid-neural' : 'hybrid-neural',
                reranker: RERANK_MODEL,
                embedder: vectorUsed ? EMBED_MODEL : null,
                vectorHits: vectorHits.length,
            };
        }
    } catch {
        // Fall through cleanly to merged candidates
    }

    return {
        hits: candidates.slice(0, limit),
        intent,
        ragMode: vectorUsed ? 'vector-lexical' : 'lexical',
        reranker: null,
        embedder: vectorUsed ? EMBED_MODEL : null,
        vectorHits: vectorHits.length,
    };
}
