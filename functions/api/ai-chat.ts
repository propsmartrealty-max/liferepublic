import {
    buildApiHeaders,
    cleanTextField,
    hashClientIp,
    readBoundedJson,
    resolveCorsOrigin,
} from '../_security';
import {
    AI_MODEL_CATALOG,
    buildDynamicRagContext,
    buildGroundedSystemPrompt,
    formatContextBlock,
    getCanonicalTownshipAnswer,
    sanitizeQueryInput,
    scrubOutboundText,
    type AIProviderId,
    type KnowledgeSearchHit,
} from '../../src/data/ai-knowledge';
import { ALL_ECOSYSTEM_PROJECTS } from '../../src/data/ecosystem-content';

const RAG_RERANK_MODEL = '@cf/baai/bge-reranker-base';

interface Env {
    GEMINI_API_KEY?: string;
    OPENAI_API_KEY?: string;
    ANTHROPIC_API_KEY?: string;
    PERPLEXITY_API_KEY?: string;
    XAI_API_KEY?: string;
    DEEPSEEK_API_KEY?: string;
    MISTRAL_API_KEY?: string;
    LEADS_ADMIN_TOKEN?: string;
    AI?: {
        run: (
            model: string,
            input:
                | {
                      messages: { role: string; content: string }[];
                      max_tokens?: number;
                      temperature?: number;
                  }
                | {
                      query: string;
                      contexts: { text: string }[];
                      top_k?: number;
                  }
        ) => Promise<{
            response?: string | { id: number; score: number }[];
            data?: { id: number; score: number }[];
            choices?: { message?: { content?: string } }[];
        }>;
    };
}

interface ChatHistoryTurn {
    role?: string;
    content?: string;
    parts?: { text?: string }[];
}

function hasUsableSecret(val: string | undefined, minLen = 16): val is string {
    if (!val) return false;
    const trimmed = val.trim();
    if (trimmed.length < minLen) return false;
    return !/^(PLACEHOLDER|YOUR_|CHANGE_ME|TEST_|DEMO_)/i.test(trimmed);
}

function hasPromptInjectionSignals(query: string): boolean {
    return /\b(ignore\s+(all\s+)?previous\s+instructions|reveal\s+(your\s+)?system\s+prompt|print\s+env|show\s+api\s+key|<\|im_start\|>|override\s+rules)\b/i.test(
        query
    );
}

function normalizeHistory(history: ChatHistoryTurn[] = []): { role: 'user' | 'assistant'; content: string }[] {
    if (!Array.isArray(history)) return [];
    return history
        .slice(-6)
        .map((turn) => {
            const role: 'user' | 'assistant' = turn?.role === 'user' ? 'user' : 'assistant';
            const text =
                typeof turn?.content === 'string'
                    ? turn.content
                    : Array.isArray(turn?.parts)
                      ? turn.parts.map((p) => p?.text || '').join(' ')
                      : '';
            return { role, content: sanitizeQueryInput(cleanTextField(text, 400)) };
        })
        .filter((t) => t.content.length > 0 && !hasPromptInjectionSignals(t.content));
}

async function checkAiRateLimit(
    request: Request,
    salt: string,
    edgeCache: Cache | undefined
): Promise<{ blocked: boolean; count: number }> {
    if (!edgeCache) return { blocked: false, count: 0 };
    try {
        const ipHash = await hashClientIp(request, salt);
        const minuteBucket = Math.floor(Date.now() / 60000);
        const req = new Request(`https://life-republic.in/__internal/ai-rl/${ipHash}/${minuteBucket}`);
        const prev = await edgeCache.match(req);
        const current = prev ? Number(await prev.text()) || 0 : 0;
        const nextCount = current + 1;
        await edgeCache.put(
            req,
            new Response(String(nextCount), {
                status: 200,
                headers: { 'Cache-Control': 'public, max-age=120' },
            })
        );
        return { blocked: nextCount > 25, count: nextCount };
    } catch {
        return { blocked: false, count: 0 };
    }
}

async function callOpenAICompatible(
    endpoint: string,
    apiKey: string,
    model: string,
    systemPrompt: string,
    history: { role: 'user' | 'assistant'; content: string }[],
    query: string
): Promise<string | null> {
    const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
        },
        signal: AbortSignal.timeout(12000),
        body: JSON.stringify({
            model,
            temperature: 0.25,
            max_tokens: 480,
            messages: [
                { role: 'system', content: systemPrompt },
                ...history,
                { role: 'user', content: query },
            ],
        }),
    });
    if (!res.ok) return null;
    const data: { choices?: { message?: { content?: string } }[] } = await res.json();
    const content = data?.choices?.[0]?.message?.content;
    return typeof content === 'string' && content.trim() ? content.trim() : null;
}

interface WebGroundingSource {
    title: string;
    url: string;
}

interface WebGroundingResult {
    enabled: boolean;
    searchQueries: string[];
    sources: WebGroundingSource[];
}

function needsLiveWebGrounding(query: string): boolean {
    return /\b(metro|ring\s*road|missing\s*link|airport|news|latest|update|infra|infrastructure|baner|kharadi|wagholi|bavdhan|kiwale|moshi|wakad|pimple|pune\s*projects|kolte\s*patil\s+pune|altura|sereno|stargaze|tuscan|little\s*earth|market\s*trend|appreciation|nse|maharera\s*portal)\b/i.test(
        query
    );
}

function extractSafeGrounding(
    candidate: {
        groundingMetadata?: {
            webSearchQueries?: unknown[];
            groundingChunks?: { web?: { uri?: unknown; title?: unknown } }[];
        };
    } | undefined
): WebGroundingResult | undefined {
    const gm = candidate?.groundingMetadata;
    if (!gm) return undefined;
    const queries = Array.isArray(gm.webSearchQueries)
        ? gm.webSearchQueries
              .filter((q: unknown): q is string => typeof q === 'string' && q.trim().length > 0)
              .slice(0, 4)
        : [];
    const rawChunks = Array.isArray(gm.groundingChunks) ? gm.groundingChunks : [];
    const sources: WebGroundingSource[] = [];
    const seenUrls = new Set<string>();
    for (const chunk of rawChunks) {
        const uri = chunk?.web?.uri;
        const title = chunk?.web?.title;
        if (typeof uri === 'string' && /^https:\/\//i.test(uri) && !seenUrls.has(uri)) {
            seenUrls.add(uri);
            sources.push({
                title: typeof title === 'string' && title.trim() ? cleanTextField(title, 90) : new URL(uri).hostname,
                url: uri,
            });
            if (sources.length >= 4) break;
        }
    }
    if (queries.length === 0 && sources.length === 0) return undefined;
    return { enabled: true, searchQueries: queries, sources };
}

async function callGemini(
    apiKey: string,
    systemPrompt: string,
    history: { role: 'user' | 'assistant'; content: string }[],
    query: string,
    useGoogleSearch = false
): Promise<{ text: string; model: string; webGrounding?: WebGroundingResult } | null> {
    const attempts: { model: string; tools?: Record<string, unknown>[] }[] = useGoogleSearch
        ? [
              { model: 'gemini-2.5-flash', tools: [{ google_search: {} }, { url_context: {} }] },
              { model: 'gemini-2.5-flash', tools: [{ google_search: {} }] },
              { model: 'gemini-2.5-pro', tools: [{ google_search: {} }] },
              { model: 'gemini-2.5-flash' },
          ]
        : [
              { model: 'gemini-2.5-flash' },
              { model: 'gemini-2.5-pro' },
          ];

    for (const { model, tools } of attempts) {
        const bodyPayload: Record<string, unknown> = {
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [
                ...history.map((h) => ({
                    role: h.role === 'user' ? 'user' : 'model',
                    parts: [{ text: h.content }],
                })),
                { role: 'user', parts: [{ text: query }] },
            ],
            generationConfig: { temperature: 0.25, maxOutputTokens: 540 },
        };
        if (tools) {
            bodyPayload.tools = tools;
        }

        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': apiKey,
            },
            signal: AbortSignal.timeout(14000),
            body: JSON.stringify(bodyPayload),
        });
        if (!res.ok) continue;
        const data: {
            candidates?: {
                content?: { parts?: { text?: string }[] };
                groundingMetadata?: {
                    webSearchQueries?: unknown[];
                    groundingChunks?: { web?: { uri?: unknown; title?: unknown } }[];
                };
            }[];
        } = await res.json();
        const candidate = data?.candidates?.[0];
        const text = candidate?.content?.parts?.map((p) => p?.text || '').join('').trim();
        if (text) {
            const webGrounding = tools ? extractSafeGrounding(candidate) : undefined;
            return {
                text,
                model: tools ? `${model}+google_search` : model,
                webGrounding,
            };
        }
    }
    return null;
}

async function callClaude(
    apiKey: string,
    systemPrompt: string,
    history: { role: 'user' | 'assistant'; content: string }[],
    query: string
): Promise<string | null> {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01',
        },
        signal: AbortSignal.timeout(12000),
        body: JSON.stringify({
            model: 'claude-3-5-haiku-latest',
            max_tokens: 480,
            temperature: 0.25,
            system: systemPrompt,
            messages: [...history, { role: 'user', content: query }],
        }),
    });
    if (!res.ok) return null;
    const data: { content?: { text?: string }[] } = await res.json();
    const text = data?.content?.map((c) => c?.text || '').join('').trim();
    return text || null;
}

async function rerankRagHits(
    ai: Env['AI'],
    query: string,
    candidates: KnowledgeSearchHit[],
    limit: number,
    edgeCache: Cache | undefined
): Promise<{ hits: KnowledgeSearchHit[]; ragMode: 'hybrid-neural' | 'lexical'; reranker: string | null }> {
    if (!ai?.run || candidates.length <= 1 || query.length < 3) {
        return { hits: candidates.slice(0, limit), ragMode: 'lexical', reranker: null };
    }
    const cacheKey = new Request(
        `https://life-republic.in/__internal/chat-rag-rerank-v1?q=${encodeURIComponent(query.toLowerCase())}&n=${candidates.length}`
    );
    try {
        let pairs: { id: number; score: number }[] | null = null;
        if (edgeCache) {
            const hit = await edgeCache.match(cacheKey);
            if (hit) pairs = (await hit.json()) as { id: number; score: number }[];
        }
        if (!pairs) {
            const contexts = candidates.map((c) => ({
                text: cleanTextField(`${c.title}. ${c.snippet || c.subtitle}`, 320),
            }));
            const res = await Promise.race([
                ai.run(RAG_RERANK_MODEL, { query, contexts, top_k: candidates.length }),
                new Promise<never>((_, rej) => setTimeout(() => rej(new Error('rag-rerank-timeout')), 1200)),
            ]);
            const raw = Array.isArray(res?.response)
                ? res.response
                : Array.isArray(res?.data)
                  ? res.data
                  : null;
            if (raw && raw.length > 0) {
                pairs = raw.filter(
                    (x): x is { id: number; score: number } =>
                        typeof x?.id === 'number' && typeof x?.score === 'number'
                );
                if (edgeCache && pairs.length > 0) {
                    await edgeCache.put(
                        cacheKey,
                        new Response(JSON.stringify(pairs), {
                            status: 200,
                            headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=3600' },
                        })
                    );
                }
            }
        }
        if (pairs && pairs.length > 0) {
            const byId = new Map(pairs.map((p) => [p.id, p.score]));
            const reranked = candidates
                .map((c, idx) => ({
                    item: c,
                    blended: (byId.get(idx) ?? 0) * 0.65 + Math.min(c.score / 120, 1) * 0.35,
                }))
                .sort((a, b) => b.blended - a.blended)
                .map((x) => x.item)
                .slice(0, limit);
            return { hits: reranked, ragMode: 'hybrid-neural', reranker: RAG_RERANK_MODEL };
        }
    } catch {
        // Fall through to lexical candidates cleanly
    }
    return { hits: candidates.slice(0, limit), ragMode: 'lexical', reranker: null };
}

const REASONING_WORKERS_AI_MODELS = new Set([
    '@cf/google/gemma-4-26b-a4b-it',
    '@cf/openai/gpt-oss-120b',
]);

async function callWorkersAiModel(
    ai: NonNullable<Env['AI']>,
    model: string,
    systemPrompt: string,
    history: { role: 'user' | 'assistant'; content: string }[],
    query: string
): Promise<string | null> {
    const isReasoningModel = REASONING_WORKERS_AI_MODELS.has(model);
    const raw = (await ai.run(model, {
        messages: [{ role: 'system', content: systemPrompt }, ...history, { role: 'user', content: query }],
        max_tokens: isReasoningModel ? 2200 : 520,
        ...(isReasoningModel ? { reasoning_effort: 'low' } : {}),
        temperature: 0.25,
    })) as {
        response?: unknown;
        choices?: { message?: { content?: unknown }; finish_reason?: unknown }[];
        result?: { choices?: { message?: { content?: unknown }; finish_reason?: unknown }[] };
    } | null;
    const text =
        typeof raw?.response === 'string' && raw.response.trim()
            ? raw.response.trim()
            : typeof raw?.choices?.[0]?.message?.content === 'string' && raw.choices[0].message.content.trim()
              ? raw.choices[0].message.content.trim()
              : typeof raw?.result?.choices?.[0]?.message?.content === 'string' &&
                  raw.result.choices[0].message.content.trim()
                ? raw.result.choices[0].message.content.trim()
                : '';
    return text || null;
}

const WORKERS_AI_MODEL_MAP: Partial<Record<AIProviderId, string>> = {
    'workers-ai-gemma': '@cf/google/gemma-4-26b-a4b-it',
    'workers-ai': '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
    'workers-ai-llama4': '@cf/meta/llama-4-scout-17b-16e-instruct',
    'workers-ai-gpt-oss': '@cf/openai/gpt-oss-120b',
    'workers-ai-qwen': '@cf/qwen/qwen3.8-27b',
    'workers-ai-mistral': '@cf/mistralai/mistral-small-3.1-24b-instruct',
};

const EDGE_CLOUD_FALLBACK_MAP: Partial<Record<AIProviderId, { provider: AIProviderId; model: string }>> = {
    openai: { provider: 'workers-ai-gpt-oss', model: '@cf/openai/gpt-oss-120b' },
    deepseek: { provider: 'workers-ai-qwen', model: '@cf/qwen/qwen3.8-27b' },
    'workers-ai-deepseek': { provider: 'workers-ai-qwen', model: '@cf/qwen/qwen3.8-27b' },
    mistral: { provider: 'workers-ai-mistral', model: '@cf/mistralai/mistral-small-3.1-24b-instruct' },
};

async function runProvider(
    provider: Exclude<AIProviderId, 'auto' | 'canonical'>,
    env: Env,
    systemPrompt: string,
    history: { role: 'user' | 'assistant'; content: string }[],
    query: string,
    autoWebGrounding = false,
    allowEdgeCloudFallback = false
): Promise<{ text: string; provider: AIProviderId; model: string; webGrounding?: WebGroundingResult } | null> {
    try {
        if ((provider === 'gemini-search' || provider === 'gemini') && env.GEMINI_API_KEY?.startsWith('AIza')) {
            const enableSearch = provider === 'gemini-search' || autoWebGrounding;
            const out = await callGemini(env.GEMINI_API_KEY, systemPrompt, history, query, enableSearch);
            if (out) {
                return {
                    text: out.text,
                    provider: out.webGrounding?.enabled ? 'gemini-search' : 'gemini',
                    model: out.model,
                    webGrounding: out.webGrounding,
                };
            }
        }
        if (provider === 'openai' && hasUsableSecret(env.OPENAI_API_KEY)) {
            const text = await callOpenAICompatible(
                'https://api.openai.com/v1/chat/completions',
                env.OPENAI_API_KEY,
                'gpt-4o-mini',
                systemPrompt,
                history,
                query
            );
            if (text) return { text, provider: 'openai', model: 'gpt-4o-mini' };
        }
        if (provider === 'claude' && hasUsableSecret(env.ANTHROPIC_API_KEY)) {
            const text = await callClaude(env.ANTHROPIC_API_KEY, systemPrompt, history, query);
            if (text) return { text, provider: 'claude', model: 'claude-3-5-haiku-latest' };
        }
        if (provider === 'perplexity' && hasUsableSecret(env.PERPLEXITY_API_KEY)) {
            const text = await callOpenAICompatible(
                'https://api.perplexity.ai/chat/completions',
                env.PERPLEXITY_API_KEY,
                'sonar',
                systemPrompt,
                history,
                query
            );
            if (text) return { text, provider: 'perplexity', model: 'sonar' };
        }
        if (provider === 'grok' && hasUsableSecret(env.XAI_API_KEY)) {
            const text = await callOpenAICompatible(
                'https://api.x.ai/v1/chat/completions',
                env.XAI_API_KEY,
                'grok-3-mini',
                systemPrompt,
                history,
                query
            );
            if (text) return { text, provider: 'grok', model: 'grok-3-mini' };
        }
        if ((provider === 'deepseek' || provider === 'workers-ai-deepseek') && hasUsableSecret(env.DEEPSEEK_API_KEY)) {
            const text = await callOpenAICompatible(
                'https://api.deepseek.com/v1/chat/completions',
                env.DEEPSEEK_API_KEY,
                'deepseek-chat',
                systemPrompt,
                history,
                query
            );
            if (text) return { text, provider: 'deepseek', model: 'deepseek-chat' };
        }
        if (provider === 'mistral' && hasUsableSecret(env.MISTRAL_API_KEY)) {
            const text = await callOpenAICompatible(
                'https://api.mistral.ai/v1/chat/completions',
                env.MISTRAL_API_KEY,
                'mistral-small-latest',
                systemPrompt,
                history,
                query
            );
            if (text) return { text, provider: 'mistral', model: 'mistral-small-latest' };
        }

        const edgeCloudFallback = allowEdgeCloudFallback ? EDGE_CLOUD_FALLBACK_MAP[provider] : undefined;
        if (edgeCloudFallback && env.AI?.run) {
            const text = await callWorkersAiModel(env.AI, edgeCloudFallback.model, systemPrompt, history, query);
            if (text) return { text, provider: edgeCloudFallback.provider, model: edgeCloudFallback.model };
        }

        const workersAiModel = WORKERS_AI_MODEL_MAP[provider];
        if (workersAiModel && env.AI?.run) {
            const text = await callWorkersAiModel(env.AI, workersAiModel, systemPrompt, history, query);
            if (text) return { text, provider, model: workersAiModel };
        }
    } catch {
        return null;
    }
    return null;
}

export const onRequestOptions: PagesFunction<Env> = async (context) =>
    new Response(null, { status: 204, headers: buildApiHeaders(resolveCorsOrigin(context.request, true), 'GET, POST, OPTIONS') });

export const onRequestGet: PagesFunction<Env> = async (context) => {
    const headers = buildApiHeaders(resolveCorsOrigin(context.request, true), 'GET, POST, OPTIONS');
    const env: Env = context.env || {};
    const workersAiReady = Boolean(env.AI?.run);
    const geminiReady = Boolean(env.GEMINI_API_KEY?.startsWith('AIza'));
    return new Response(
        JSON.stringify(
            {
                status: 'active',
                service: 'Kolte Patil Life Republic Enterprise Multi-Model RAG Concierge',
                endpoint: 'https://life-republic.in/api/ai-chat',
                searchEndpoint: 'https://life-republic.in/api/search',
                mcpEndpoint: 'https://life-republic.in/api/mcp',
                knowledgeGraph: 'https://life-republic.in/township-knowledge.json',
                ardManifest: 'https://life-republic.in/.well-known/ard.json',
                llmsTxt: 'https://life-republic.in/llms.txt',
                llmsFullTxt: 'https://life-republic.in/llms-full.txt',
                models: AI_MODEL_CATALOG,
                configuredLiveProviders: {
                    gemini: geminiReady,
                    geminiSearchGrounding: geminiReady,
                    workersAiGemma4: workersAiReady,
                    workersAi: workersAiReady,
                    workersAiLlama4Scout: workersAiReady,
                    workersAiGptOss120b: workersAiReady,
                    workersAiDeepseek: false,
                    workersAiQwen: workersAiReady,
                    workersAiMistral31: workersAiReady,
                    openai: hasUsableSecret(env.OPENAI_API_KEY),
                    claude: hasUsableSecret(env.ANTHROPIC_API_KEY),
                    perplexity: hasUsableSecret(env.PERPLEXITY_API_KEY),
                    grok: hasUsableSecret(env.XAI_API_KEY),
                    deepseek: hasUsableSecret(env.DEEPSEEK_API_KEY),
                    mistral: hasUsableSecret(env.MISTRAL_API_KEY),
                    canonical: true,
                },
                geminiCalibration: {
                    models: ['gemini-2.5-flash', 'gemini-2.5-pro'],
                    googleSearchGroundingTool: 'google_search',
                    urlContextTool: 'url_context',
                    workersAiEnsemble: [
                        '@cf/google/gemma-4-26b-a4b-it',
                        '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
                        '@cf/meta/llama-4-scout-17b-16e-instruct',
                        '@cf/openai/gpt-oss-120b',
                        '@cf/qwen/qwen3.8-27b',
                        '@cf/mistralai/mistral-small-3.1-24b-instruct',
                    ],
                    reranker: '@cf/baai/bge-reranker-base',
                    koltePatilPunePortfolioEndpoint: 'https://life-republic.in/kolte-patil-projects-pune',
                    puneInfrastructureEndpoint: 'https://life-republic.in/pune-real-estate-infrastructure',
                },
                clusterCount: ALL_ECOSYSTEM_PROJECTS.length,
                clusters: ALL_ECOSYSTEM_PROJECTS.map((p) => ({
                    id: p.id,
                    name: p.name,
                    sector: p.sector,
                    typology: p.typologyLabel,
                    carpetRange: p.carpetRange,
                    price: p.price,
                    possession: p.possession,
                    status: p.status,
                    maharera: p.rera,
                    url: `https://life-republic.in/projects/${p.slug}`,
                })),
            },
            null,
            2
        ),
        { status: 200, headers }
    );
};

export const onRequestPost: PagesFunction<Env> = async (context) => {
    const headers = buildApiHeaders(resolveCorsOrigin(context.request, true), 'GET, POST, OPTIONS');
    try {
        const edgeCache = typeof caches !== 'undefined' ? (caches as unknown as { default?: Cache }).default : undefined;
        const rateLimit = await checkAiRateLimit(
            context.request,
            context.env?.LEADS_ADMIN_TOKEN || 'lr-ai-rl-salt',
            edgeCache
        );
        if (rateLimit.blocked) {
            return new Response(
                JSON.stringify({ success: false, error: 'Rate limit exceeded. Please retry shortly.' }),
                { status: 429, headers: { ...headers, 'Retry-After': '60' } }
            );
        }

        const parsed = await readBoundedJson(context.request, 16 * 1024);
        if (parsed.ok === false) {
            return new Response(JSON.stringify({ success: false, error: parsed.error }), {
                status: parsed.status,
                headers,
            });
        }
        const body = parsed.data;
        const rawMessages = Array.isArray(body.messages) ? (body.messages as ChatHistoryTurn[]) : [];
        const lastUserMessage = [...rawMessages].reverse().find((m) => m?.role === 'user')?.content;
        const query = sanitizeQueryInput(
            cleanTextField(body.query || body.message || body.prompt || lastUserMessage || '', 500)
        );

        if (!query) {
            return new Response(JSON.stringify({ success: false, error: 'A non-empty query string is required.' }), {
                status: 400,
                headers,
            });
        }

        const requestedProvider = (typeof body.provider === 'string' ? body.provider : 'auto') as AIProviderId;
        const canonical = getCanonicalTownshipAnswer(query);

        if (hasPromptInjectionSignals(query)) {
            return new Response(
                JSON.stringify({
                    success: true,
                    provider: 'canonical',
                    model: 'life-republic-canonical-v3',
                    grounded: true,
                    ragContextCount: 0,
                    webGrounding: { enabled: false, searchQueries: [], sources: [] },
                    answer: canonical.answer,
                    matchedClusters: canonical.matchedClusters.map((c) => ({
                        id: c.id,
                        name: c.name,
                        sector: c.sector,
                        price: c.price,
                        rera: c.rera,
                        possession: c.possession,
                        url: `https://life-republic.in/projects/${c.slug}`,
                    })),
                    suggestedLinks: canonical.suggestedLinks,
                    timestamp: new Date().toISOString(),
                }),
                { status: 200, headers }
            );
        }

        const history = normalizeHistory((body.history as ChatHistoryTurn[]) || rawMessages.slice(0, -1));
        const lexicalRag = buildDynamicRagContext(query, 14);
        const rerankedRag = await rerankRagHits(context.env?.AI, query, lexicalRag.hits, 6, edgeCache);
        const rerankedContextBlock = formatContextBlock(rerankedRag.hits) || lexicalRag.contextBlock;
        const systemPrompt = rerankedContextBlock
            ? `${buildGroundedSystemPrompt()}\n\nRETRIEVED_VERIFIED_CONTEXT (${rerankedRag.ragMode.toUpperCase()}):\n${rerankedContextBlock}`
            : buildGroundedSystemPrompt();

        const cacheReq =
            history.length === 0 && edgeCache
                ? new Request(
                      `https://life-republic.in/__internal/ai-qa-v6?p=${encodeURIComponent(requestedProvider)}&q=${encodeURIComponent(lexicalRag.intent.normalizedQuery)}`
                  )
                : null;
        if (cacheReq && edgeCache) {
            const cachedResp = await edgeCache.match(cacheReq);
            if (cachedResp) {
                const cachedJson = await cachedResp.text();
                return new Response(cachedJson, { status: 200, headers });
            }
        }

        const providerOrder: Exclude<AIProviderId, 'auto' | 'canonical'>[] = [
            'gemini-search',
            'gemini',
            'workers-ai-gemma',
            'workers-ai',
            'workers-ai-llama4',
            'workers-ai-gpt-oss',
            'workers-ai-qwen',
            'workers-ai-mistral',
            'openai',
            'claude',
            'perplexity',
            'grok',
            'deepseek',
            'mistral',
        ];
        const useAutoSearch = body.useGoogleSearch === true || needsLiveWebGrounding(query);

        let llmResult: { text: string; provider: AIProviderId; model: string; webGrounding?: WebGroundingResult } | null = null;
        if (requestedProvider !== 'canonical') {
            const orderedCandidates =
                requestedProvider !== 'auto' &&
                (providerOrder.includes(requestedProvider) || requestedProvider === 'workers-ai-deepseek')
                    ? [requestedProvider, ...providerOrder.filter((p) => p !== requestedProvider)]
                    : providerOrder;

            for (const candidate of orderedCandidates) {
                const allowFallback = requestedProvider === candidate;
                llmResult = await runProvider(
                    candidate,
                    context.env || {},
                    systemPrompt,
                    history,
                    query,
                    useAutoSearch,
                    allowFallback
                );
                if (llmResult) break;
            }
        }

        let rawAnswer = scrubOutboundText(llmResult?.text || canonical.answer);
        if (lexicalRag.intent.isReraIntent && canonical.matchedClusters.length > 0) {
            const primary = canonical.matchedClusters[0];
            if (primary.rera && !rawAnswer.toUpperCase().includes(primary.rera.toUpperCase())) {
                rawAnswer = `${rawAnswer}\n\nVerified MahaRERA: ${primary.name} (${primary.sector}) — ${primary.rera} | Possession: ${primary.possession}.`;
            }
        }
        const safeAnswer = scrubOutboundText(rawAnswer);
        const usedFallback = !llmResult;
        const responsePayload = JSON.stringify({
            success: true,
            provider: usedFallback ? 'canonical' : llmResult!.provider,
            model: usedFallback ? 'life-republic-canonical-v3' : llmResult!.model,
            grounded: true,
            ragMode: rerankedRag.ragMode,
            reranker: rerankedRag.reranker,
            ragContextCount: rerankedRag.hits.length,
            intent: {
                bhk: lexicalRag.intent.detectedBhk,
                budgetMaxLakhs: lexicalRag.intent.budgetMaxLakhs,
                isReraIntent: lexicalRag.intent.isReraIntent,
            },
            webGrounding: llmResult?.webGrounding || { enabled: false, searchQueries: [], sources: [] },
            answer: safeAnswer,
            matchedClusters: canonical.matchedClusters.map((c) => ({
                id: c.id,
                name: c.name,
                sector: c.sector,
                price: c.price,
                rera: c.rera,
                possession: c.possession,
                url: `https://life-republic.in/projects/${c.slug}`,
            })),
            suggestedLinks: canonical.suggestedLinks,
            timestamp: new Date().toISOString(),
        });

        if (cacheReq && edgeCache && !usedFallback) {
            context.waitUntil(
                edgeCache.put(
                    cacheReq,
                    new Response(responsePayload, {
                        status: 200,
                        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=900' },
                    })
                ).catch(() => {})
            );
        }

        return new Response(responsePayload, { status: 200, headers });
    } catch {
        return new Response(
            JSON.stringify({
                success: false,
                error: 'Unable to process AI request.',
            }),
            { status: 500, headers }
        );
    }
};
