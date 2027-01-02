import { buildApiHeaders, cleanTextField, readBoundedJson, resolveCorsOrigin } from '../_security';
import { retrieveHybridRagContext, type VectorRagAiBinding, type VectorRagIndexBinding } from '../_vector-rag';
import { sanitizeQueryInput, TOWNSHIP_CORE_FACTS } from '../../src/data/ai-knowledge';

interface Env {
    AI?: VectorRagAiBinding;
    VECTORIZE?: VectorRagIndexBinding;
    AI_GATEWAY_ID?: string;
}

async function runEnterpriseSearch(
    env: Env,
    rawQuery: string,
    limit: number,
    enableNeural: boolean,
    edgeCache: Cache | undefined
) {
    const query = sanitizeQueryInput(cleanTextField(rawQuery, 160));
    const rag = await retrieveHybridRagContext({
        ai: env.AI,
        vectorize: env.VECTORIZE,
        query,
        edgeCache,
        limit,
        enableNeural,
        includeSectorsCatalog: true,
        aiGatewayId: env.AI_GATEWAY_ID,
    });

    const finalResults = rag.hits.slice(0, limit).map(({ snippet: _s, ...rest }) => rest);

    return {
        success: true,
        query,
        intent: {
            bhk: rag.intent.detectedBhk,
            budgetMaxLakhs: rag.intent.budgetMaxLakhs,
            possession: rag.intent.possessionFilter,
            isReraIntent: rag.intent.isReraIntent,
            isConnectivityIntent: rag.intent.isConnectivityIntent,
        },
        mode: rag.ragMode,
        embedder: rag.embedder,
        vectorHits: rag.vectorHits,
        reranker: rag.reranker,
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
