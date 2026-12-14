import sectorsData from '../data/sectors.json';
import { searchTownshipKnowledge } from '../data/ai-knowledge';

export interface SearchResult {
    type: 'sector' | 'project' | 'avenue' | 'locality' | 'config';
    title: string;
    subtitle: string;
    slug: string;
    relevance: number;
}

export const searchSynthesis = {
    async query(text: string): Promise<SearchResult[]> {
        const query = text.toLowerCase().trim();
        if (query.length < 2) return [];

        const results: SearchResult[] = [];

        // 1. Canonical Knowledge Graph across all 16 clusters, 20 hubs & township amenities
        for (const item of searchTownshipKnowledge(query, 10)) {
            results.push({
                type: item.type === 'project' ? 'project' : 'config',
                title: item.title,
                subtitle: item.subtitle,
                slug: item.path,
                relevance: item.score,
            });
        }

        // 2. Sector Registry (PSEO Silos)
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
                });
            }
        });

        // 3. Avenues & Localities
        [...sectorsData.avenues, ...sectorsData.localities].forEach((item) => {
            if (item.name.toLowerCase().includes(query) || item.slug.toLowerCase().includes(query)) {
                results.push({
                    type: item.slug.includes('avenue') ? 'avenue' : 'locality',
                    title: item.name,
                    subtitle: 'Township Connectivity Layer',
                    slug: `/location/${item.slug}`,
                    relevance: 60,
                });
            }
        });

        return results
            .filter((v, i, a) => a.findIndex((t) => t.slug === v.slug) === i)
            .sort((a, b) => b.relevance - a.relevance)
            .slice(0, 10);
    },
};
