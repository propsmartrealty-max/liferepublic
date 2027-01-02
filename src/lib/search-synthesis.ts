import sectorsData from '../data/sectors.json';
import { searchTownshipKnowledge } from '../data/ai-knowledge';

import type { NeuralRagMode } from '../services/ai';

export interface SearchResult {
    type: 'sector' | 'project' | 'avenue' | 'locality' | 'config' | 'artifact' | 'faq' | 'report' | 'blog' | 'hub' | 'amenity';
    title: string;
    subtitle: string;
    slug: string;
    relevance: number;
    neuralMode?: NeuralRagMode;
}

export const searchSynthesis = {
    async query(text: string): Promise<SearchResult[]> {
        const query = text.toLowerCase().trim();
        if (query.length < 2) return [];

        const results: SearchResult[] = [];

        // 1. Live Edge Hybrid Neural Search (/api/search with @cf/baai/bge-reranker-base) when running in browser
        if (typeof window !== 'undefined' && query.length >= 3) {
            try {
                const controller = new AbortController();
                const timer = window.setTimeout(() => controller.abort(), 1800);
                const res = await fetch(`/api/search?q=${encodeURIComponent(text.trim())}&limit=10`, {
                    signal: controller.signal,
                    headers: { Accept: 'application/json' },
                });
                window.clearTimeout(timer);
                if (res.ok) {
                    const data = (await res.json()) as {
                        success?: boolean;
                        mode?: NeuralRagMode;
                        results?: { type?: SearchResult['type']; title: string; subtitle: string; path?: string; score?: number }[];
                    };
                    if (data?.success && Array.isArray(data.results) && data.results.length > 0) {
                        return data.results.map((r) => ({
                            type: r.type || 'project',
                            title: r.title,
                            subtitle: r.subtitle,
                            slug: r.path || '/',
                            relevance: typeof r.score === 'number' ? r.score : 80,
                            neuralMode: data.mode,
                        }));
                    }
                }
            } catch {
                // Seamless fallback to local grounded synthesis
            }
        }

        // 2. Canonical Knowledge Graph across clusters, Pune 67 micro-markets, artifacts, FAQs & reports
        for (const item of searchTownshipKnowledge(query, 10)) {
            results.push({
                type: item.type,
                title: item.title,
                subtitle: item.subtitle,
                slug: item.path,
                relevance: item.score,
                neuralMode: 'lexical',
            });
        }

        // 3. Sector Registry (pSEO Silos)
        sectorsData.sectors.forEach((s) => {
            if (
                s.name.toLowerCase().includes(query) ||
                s.slug.toLowerCase().includes(query) ||
                s.id.toLowerCase().includes(query)
            ) {
                results.push({
                    type: 'sector',
                    title: s.name,
                    subtitle: `${s.segment} · ${s.rera_possession}`,
                    slug: `/location/${s.slug}`,
                    relevance: 75,
                    neuralMode: 'lexical',
                });
            }
        });

        // 4. Avenues & Localities
        [...sectorsData.avenues, ...sectorsData.localities].forEach((item) => {
            if (item.name.toLowerCase().includes(query) || item.slug.toLowerCase().includes(query)) {
                results.push({
                    type: item.slug.includes('avenue') ? 'avenue' : 'locality',
                    title: item.name,
                    subtitle: 'Township Connectivity Layer',
                    slug: `/location/${item.slug}`,
                    relevance: 60,
                    neuralMode: 'lexical',
                });
            }
        });

        return results
            .filter((v, i, a) => a.findIndex((t) => t.slug === v.slug) === i)
            .sort((a, b) => b.relevance - a.relevance)
            .slice(0, 10);
    },
};
