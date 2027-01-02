import {
    searchTownshipKnowledge,
    getCanonicalTownshipAnswer,
    calculateTownshipCostSheet,
    TOWNSHIP_CORE_FACTS,
} from '../data/ai-knowledge';
import { getShortlistedClusters, toggleShortlistedCluster } from './buyer-session';

interface WebMcpToolDefinition {
    name: string;
    description: string;
    inputSchema: Record<string, unknown>;
    execute: (input: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface ModelContextContainer {
    registerTool?: (tool: WebMcpToolDefinition) => void;
    provideContext?: (ctx: { tools: WebMcpToolDefinition[] }) => void;
}

let registeredOnce = false;

/**
 * Registers imperative WebMCP browser tools when navigator.modelContext is available
 * (Chrome 150+ WebMCP / Lighthouse Agentic Browsing), with live /api/* edge endpoints and canonical fallbacks.
 */
export function registerWebMcpTools(): void {
    if (registeredOnce || typeof window === 'undefined' || typeof navigator === 'undefined') {
        return;
    }
    const mc = (navigator as Navigator & { modelContext?: ModelContextContainer }).modelContext;
    if (!mc) return;

    const tools: WebMcpToolDefinition[] = [
        {
            name: 'search_life_republic_homes',
            description:
                'Hybrid neural cross-encoder search across all 16 Kolte Patil Life Republic Hinjewadi sectors, 24 Kolte Patil Pune projects, and 67 Pune micro-markets.',
            inputSchema: {
                type: 'object',
                properties: {
                    query: { type: 'string', description: 'Search query (e.g. "2 BHK Echoes", "Canvas 3 BHK", "MahaRERA")' },
                },
                required: ['query'],
            },
            execute: async (input) => {
                const q = String(input?.query || '').trim();
                try {
                    const res = await fetch(`/api/search?q=${encodeURIComponent(q)}&limit=8`, {
                        signal: AbortSignal.timeout(2500),
                    });
                    if (res.ok) return await res.json();
                } catch {
                    // Fall through cleanly to local grounded KB
                }
                const hits = searchTownshipKnowledge(q, 8);
                return { query: q, mode: 'lexical', count: hits.length, results: hits };
            },
        },
        {
            name: 'ask_township_concierge',
            description:
                'Answer verified questions via BGE-reranked Edge AI on Kolte Patil Life Republic prices, MahaRERA numbers, possession timelines, schools, and Hinjewadi transit.',
            inputSchema: {
                type: 'object',
                properties: {
                    question: { type: 'string', description: 'Homebuyer question' },
                },
                required: ['question'],
            },
            execute: async (input) => {
                const question = String(input?.question || '').trim();
                try {
                    const res = await fetch('/api/ai-chat', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        signal: AbortSignal.timeout(6000),
                        body: JSON.stringify({ query: question, provider: 'auto' }),
                    });
                    if (res.ok) return await res.json();
                } catch {
                    // Fall through cleanly to deterministic engine
                }
                return getCanonicalTownshipAnswer(question);
            },
        },
        {
            name: 'get_cluster_maharera_specs',
            description:
                'Retrieve exact MahaRERA ID, RERA carpet area band, indicative price, possession timeline, and canonical URL for any Life Republic sector.',
            inputSchema: {
                type: 'object',
                properties: {
                    cluster: { type: 'string', description: 'Cluster name or sector (e.g. "Echoes", "Canvas", "Duet", "Atmos", "24K Espada")' },
                },
                required: ['cluster'],
            },
            execute: async (input) => {
                const cluster = String(input?.cluster || '').trim();
                const hits = searchTownshipKnowledge(cluster, 4);
                return { cluster, matches: hits };
            },
        },
        {
            name: 'calculate_cost_sheet',
            description:
                'Compute indicative Mulshi/Marunji Stamp Duty (6% female / 7% standard), GST (0% OC vs 5% UC), Registration, All-In Cost, 20% Down Payment & EMI.',
            inputSchema: {
                type: 'object',
                properties: {
                    agreementLakhs: { type: 'number', description: 'Agreement value in INR Lakhs (e.g. 85)' },
                    isFemaleOwner: { type: 'boolean', description: 'True for 6% female stamp duty rebate' },
                    isReadyOC: { type: 'boolean', description: 'True for 0% GST ready/resale homes' },
                },
            },
            execute: async (input) =>
                calculateTownshipCostSheet({
                    agreementLakhs: typeof input?.agreementLakhs === 'number' ? input.agreementLakhs : 85,
                    isFemaleOwner: input?.isFemaleOwner !== false,
                    isReadyOC: Boolean(input?.isReadyOC),
                }),
        },
        {
            name: 'get_sales_office_info',
            description: 'Retrieve official Kolte Patil Life Republic Sales Office address, hours, and MahaRERA agent details.',
            inputSchema: {
                type: 'object',
                properties: {},
            },
            execute: async () => TOWNSHIP_CORE_FACTS,
        },
        {
            name: 'manage_shortlist',
            description: 'Read or toggle shortlisted Kolte Patil Life Republic clusters saved in the buyer browser session.',
            inputSchema: {
                type: 'object',
                properties: {
                    clusterId: { type: 'string', description: 'Optional cluster ID/name to toggle in the session shortlist' },
                },
            },
            execute: async (input) => {
                const clusterId = typeof input?.clusterId === 'string' ? input.clusterId.trim() : '';
                const shortlist = clusterId ? toggleShortlistedCluster(clusterId) : getShortlistedClusters();
                return { shortlistedClusters: shortlist };
            },
        },
    ];

    try {
        if (typeof mc.provideContext === 'function') {
            mc.provideContext({ tools });
            registeredOnce = true;
            return;
        }
        if (typeof mc.registerTool === 'function') {
            for (const t of tools) {
                mc.registerTool(t);
            }
            registeredOnce = true;
        }
    } catch {
        // Ignore experimental browser implementation differences
    }
}
