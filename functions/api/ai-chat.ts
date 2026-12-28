import { buildApiHeaders, cleanTextField, readBoundedJson, resolveCorsOrigin } from '../_security';
import {
    AI_MODEL_CATALOG,
    buildGroundedSystemPrompt,
    getCanonicalTownshipAnswer,
    sanitizeQueryInput,
    scrubOutboundText,
    type AIProviderId,
} from '../../src/data/ai-knowledge';
import { ALL_ECOSYSTEM_PROJECTS } from '../../src/data/ecosystem-content';

interface Env {
    GEMINI_API_KEY?: string;
    OPENAI_API_KEY?: string;
    ANTHROPIC_API_KEY?: string;
    PERPLEXITY_API_KEY?: string;
    XAI_API_KEY?: string;
    DEEPSEEK_API_KEY?: string;
    MISTRAL_API_KEY?: string;
    AI?: {
        run: (model: string, input: { messages: { role: string; content: string }[]; max_tokens?: number; temperature?: number }) => Promise<{ response?: string }>;
    };
}

interface ChatHistoryTurn {
    role?: string;
    content?: string;
    parts?: { text?: string }[];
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
        .filter((t) => t.content.length > 0);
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
            max_tokens: 450,
            messages: [
                { role: 'system', content: systemPrompt },
                ...history,
                { role: 'user', content: query },
            ],
        }),
    });
    if (!res.ok) return null;
    const data: any = await res.json();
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

function extractSafeGrounding(candidate: any): WebGroundingResult | undefined {
    const gm = candidate?.groundingMetadata;
    if (!gm) return undefined;
    const queries = Array.isArray(gm.webSearchQueries)
        ? gm.webSearchQueries.filter((q: unknown): q is string => typeof q === 'string' && q.trim().length > 0).slice(0, 4)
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
    const attempts: { model: string; withSearch: boolean }[] = useGoogleSearch
        ? [
              { model: 'gemini-2.5-flash', withSearch: true },
              { model: 'gemini-2.5-pro', withSearch: true },
              { model: 'gemini-2.5-flash', withSearch: false },
              { model: 'gemini-2.0-flash', withSearch: false },
          ]
        : [
              { model: 'gemini-2.5-flash', withSearch: false },
              { model: 'gemini-2.0-flash', withSearch: false },
          ];

    for (const { model, withSearch } of attempts) {
        const bodyPayload: Record<string, unknown> = {
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [
                ...history.map((h) => ({
                    role: h.role === 'user' ? 'user' : 'model',
                    parts: [{ text: h.content }],
                })),
                { role: 'user', parts: [{ text: query }] },
            ],
            generationConfig: { temperature: 0.25, maxOutputTokens: 520 },
        };
        if (withSearch) {
            bodyPayload.tools = [{ google_search: {} }];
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
        const data: any = await res.json();
        const candidate = data?.candidates?.[0];
        const text = candidate?.content?.parts?.map((p: any) => p?.text || '').join('').trim();
        if (text) {
            const webGrounding = withSearch ? extractSafeGrounding(candidate) : undefined;
            return {
                text,
                model: withSearch ? `${model}+google_search` : model,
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
            max_tokens: 450,
            temperature: 0.25,
            system: systemPrompt,
            messages: [...history, { role: 'user', content: query }],
        }),
    });
    if (!res.ok) return null;
    const data: any = await res.json();
    const text = data?.content?.map((c: any) => c?.text || '').join('').trim();
    return text || null;
}

async function runProvider(
    provider: Exclude<AIProviderId, 'auto' | 'canonical'>,
    env: Env,
    systemPrompt: string,
    history: { role: 'user' | 'assistant'; content: string }[],
    query: string,
    autoWebGrounding = false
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
        if (provider === 'openai' && env.OPENAI_API_KEY) {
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
        if (provider === 'claude' && env.ANTHROPIC_API_KEY) {
            const text = await callClaude(env.ANTHROPIC_API_KEY, systemPrompt, history, query);
            if (text) return { text, provider: 'claude', model: 'claude-3-5-haiku-latest' };
        }
        if (provider === 'perplexity' && env.PERPLEXITY_API_KEY) {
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
        if (provider === 'grok' && env.XAI_API_KEY) {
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
        if (provider === 'deepseek' && env.DEEPSEEK_API_KEY) {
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
        if (provider === 'mistral' && env.MISTRAL_API_KEY) {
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
        if (provider === 'workers-ai' && env.AI?.run) {
            const result = await env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast', {
                messages: [{ role: 'system', content: systemPrompt }, ...history, { role: 'user', content: query }],
                max_tokens: 450,
                temperature: 0.25,
            });
            const text = typeof result?.response === 'string' ? result.response.trim() : '';
            if (text) return { text, provider: 'workers-ai', model: '@cf/meta/llama-3.3-70b-instruct-fp8-fast' };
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
    const env = context.env || {};
    return new Response(
        JSON.stringify(
            {
                status: 'active',
                service: 'Kolte Patil Life Republic Multi-Model AI Concierge',
                endpoint: 'https://life-republic.in/api/ai-chat',
                searchEndpoint: 'https://life-republic.in/api/search',
                knowledgeGraph: 'https://life-republic.in/township-knowledge.json',
                llmsTxt: 'https://life-republic.in/llms.txt',
                llmsFullTxt: 'https://life-republic.in/llms-full.txt',
                models: AI_MODEL_CATALOG,
                configuredLiveProviders: {
                    gemini: Boolean(env.GEMINI_API_KEY?.startsWith('AIza')),
                    geminiSearchGrounding: Boolean(env.GEMINI_API_KEY?.startsWith('AIza')),
                    openai: Boolean(env.OPENAI_API_KEY),
                    claude: Boolean(env.ANTHROPIC_API_KEY),
                    perplexity: Boolean(env.PERPLEXITY_API_KEY),
                    grok: Boolean(env.XAI_API_KEY),
                    deepseek: Boolean(env.DEEPSEEK_API_KEY),
                    mistral: Boolean(env.MISTRAL_API_KEY),
                    workersAi: Boolean(env.AI?.run),
                    canonical: true,
                },
                geminiCalibration: {
                    models: ['gemini-2.5-flash', 'gemini-2.5-pro', 'gemini-2.0-flash'],
                    googleSearchGroundingTool: 'google_search',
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
        const parsed = await readBoundedJson(context.request, 16 * 1024);
        if (!parsed.ok) {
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
        const history = normalizeHistory((body.history as ChatHistoryTurn[]) || rawMessages.slice(0, -1));
        const systemPrompt = buildGroundedSystemPrompt();

        const providerOrder: Exclude<AIProviderId, 'auto' | 'canonical'>[] = [
            'gemini-search',
            'gemini',
            'openai',
            'claude',
            'perplexity',
            'grok',
            'deepseek',
            'mistral',
            'workers-ai',
        ];
        const useAutoSearch = body.useGoogleSearch === true || needsLiveWebGrounding(query);

        let llmResult: { text: string; provider: AIProviderId; model: string; webGrounding?: WebGroundingResult } | null = null;
        if (requestedProvider !== 'canonical') {
            const orderedCandidates =
                requestedProvider !== 'auto' && providerOrder.includes(requestedProvider)
                    ? [requestedProvider, ...providerOrder.filter((p) => p !== requestedProvider)]
                    : providerOrder;

            for (const candidate of orderedCandidates) {
                llmResult = await runProvider(candidate, context.env || {}, systemPrompt, history, query, useAutoSearch);
                if (llmResult) break;
            }
        }

        const safeAnswer = scrubOutboundText(llmResult?.text || canonical.answer);
        const usedFallback = !llmResult;

        return new Response(
            JSON.stringify({
                success: true,
                provider: usedFallback ? 'canonical' : llmResult!.provider,
                model: usedFallback ? 'life-republic-canonical-v2' : llmResult!.model,
                grounded: true,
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
            }),
            { status: 200, headers }
        );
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
