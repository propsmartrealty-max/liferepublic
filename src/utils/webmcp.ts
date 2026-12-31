import { searchTownshipKnowledge, getCanonicalTownshipAnswer, TOWNSHIP_CORE_FACTS } from '../data/ai-knowledge';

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
 * (Chrome 150+ WebMCP / Lighthouse Agentic Browsing), with zero impact on standard browsers.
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
                'Search across all 16 Kolte Patil Life Republic Hinjewadi sectors, 24 Kolte Patil Pune projects, and 67 Pune micro-markets.',
            inputSchema: {
                type: 'object',
                properties: {
                    query: { type: 'string', description: 'Search query (e.g. "2 BHK Echoes", "Canvas 3 BHK", "MahaRERA")' },
                },
                required: ['query'],
            },
            execute: async (input) => {
                const q = String(input?.query || '');
                const hits = searchTownshipKnowledge(q, 8);
                return { query: q, count: hits.length, results: hits };
            },
        },
        {
            name: 'ask_township_concierge',
            description:
                'Answer verified questions on Kolte Patil Life Republic prices, MahaRERA numbers, possession timelines, schools, and Hinjewadi transit.',
            inputSchema: {
                type: 'object',
                properties: {
                    question: { type: 'string', description: 'Homebuyer question' },
                },
                required: ['question'],
            },
            execute: async (input) => {
                const question = String(input?.question || '');
                return getCanonicalTownshipAnswer(question);
            },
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
