import {
    AI_MODEL_CATALOG,
    getCanonicalTownshipAnswer,
    sanitizeQueryInput,
    scrubOutboundText,
    type AIProviderId,
} from '../data/ai-knowledge';

export interface AgentTurn {
    role: 'user' | 'model';
    parts: { text: string }[];
}

export interface WebGroundingSource {
    title: string;
    url: string;
}

export type NeuralRagMode = 'vector-hybrid-neural' | 'hybrid-neural' | 'vector-lexical' | 'lexical';

export interface AgentReply {
    answer: string;
    provider: AIProviderId;
    model: string;
    ragMode?: NeuralRagMode;
    embedder?: string | null;
    vectorHits?: number;
    reranker?: string | null;
    suggestedLinks: { label: string; path: string }[];
    webGrounding?: {
        enabled: boolean;
        searchQueries?: string[];
        sources?: WebGroundingSource[];
    };
}

export { AI_MODEL_CATALOG, type AIProviderId };

export const aiService = {
    async getLiveCapabilities(): Promise<Record<string, boolean> | null> {
        if (typeof window === 'undefined') return null;
        try {
            const res = await fetch('/api/ai-chat', { signal: AbortSignal.timeout(4000) });
            if (!res.ok) return null;
            const json = (await res.json()) as { configuredLiveProviders?: Record<string, boolean> };
            return json?.configuredLiveProviders || null;
        } catch {
            return null;
        }
    },

    async askTownshipAgent(
        query: string,
        history: AgentTurn[] = [],
        provider: AIProviderId = 'auto',
        shortlist: string[] = []
    ): Promise<AgentReply> {
        const cleanQuery = sanitizeQueryInput(query);
        const fallback = getCanonicalTownshipAnswer(cleanQuery);

        if (!cleanQuery) {
            return {
                answer: fallback.answer,
                provider: 'canonical',
                model: 'life-republic-canonical-v3',
                ragMode: 'lexical',
                suggestedLinks: fallback.suggestedLinks,
            };
        }

        if (typeof window !== 'undefined' && provider !== 'canonical') {
            const controller = new AbortController();
            const timeout = window.setTimeout(() => controller.abort(), 15000);
            try {
                const res = await fetch('/api/ai-chat', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    signal: controller.signal,
                    body: JSON.stringify({
                        query: cleanQuery,
                        provider,
                        shortlist: shortlist.slice(0, 6),
                        history: history.slice(-6).map((h) => ({
                            role: h.role === 'user' ? 'user' : 'assistant',
                            content: h.parts.map((p) => p.text).join(' '),
                        })),
                    }),
                });

                if (res.ok) {
                    const data = (await res.json()) as {
                        success?: boolean;
                        answer?: string;
                        provider?: AIProviderId;
                        model?: string;
                        ragMode?: NeuralRagMode;
                        embedder?: string | null;
                        vectorHits?: number;
                        reranker?: string | null;
                        suggestedLinks?: { label: string; path: string }[];
                        webGrounding?: AgentReply['webGrounding'];
                    };
                    if (data?.success && typeof data?.answer === 'string' && data.answer.trim()) {
                        return {
                            answer: scrubOutboundText(data.answer.trim()),
                            provider: (data.provider || 'canonical') as AIProviderId,
                            model: typeof data.model === 'string' ? data.model : 'life-republic-canonical-v3',
                            ragMode: data.ragMode,
                            embedder: data.embedder,
                            vectorHits: data.vectorHits,
                            reranker: data.reranker,
                            suggestedLinks: Array.isArray(data.suggestedLinks) && data.suggestedLinks.length > 0
                                ? data.suggestedLinks
                                : fallback.suggestedLinks,
                            webGrounding: data.webGrounding || undefined,
                        };
                    }
                }
            } catch {
                // Fall through to canonical deterministic engine seamlessly
            } finally {
                window.clearTimeout(timeout);
            }
        }

        return {
            answer: fallback.answer,
            provider: 'canonical',
            model: 'life-republic-canonical-v3',
            ragMode: 'lexical',
            suggestedLinks: fallback.suggestedLinks,
        };
    },
};
