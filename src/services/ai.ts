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

export interface AgentReply {
    answer: string;
    provider: AIProviderId;
    model: string;
    suggestedLinks: { label: string; path: string }[];
    webGrounding?: {
        enabled: boolean;
        searchQueries?: string[];
        sources?: WebGroundingSource[];
    };
}

export { AI_MODEL_CATALOG, type AIProviderId };

export const aiService = {
    async askTownshipAgent(
        query: string,
        history: AgentTurn[] = [],
        provider: AIProviderId = 'auto'
    ): Promise<AgentReply> {
        const cleanQuery = sanitizeQueryInput(query);
        const fallback = getCanonicalTownshipAnswer(cleanQuery);

        if (!cleanQuery) {
            return {
                answer: fallback.answer,
                provider: 'canonical',
                model: 'life-republic-canonical-v3',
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
                        suggestedLinks?: { label: string; path: string }[];
                        webGrounding?: AgentReply['webGrounding'];
                    };
                    if (data?.success && typeof data?.answer === 'string' && data.answer.trim()) {
                        return {
                            answer: scrubOutboundText(data.answer.trim()),
                            provider: (data.provider || 'canonical') as AIProviderId,
                            model: typeof data.model === 'string' ? data.model : 'life-republic-canonical-v3',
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
            suggestedLinks: fallback.suggestedLinks,
        };
    },
};
