import { buildApiHeaders, cleanTextField, readBoundedJson, resolveCorsOrigin } from '../_security';
import {
    calculateTownshipCostSheet,
    getCanonicalTownshipAnswer,
    searchTownshipKnowledge,
    TOWNSHIP_CORE_FACTS,
} from '../../src/data/ai-knowledge';
import { ALL_ECOSYSTEM_PROJECTS } from '../../src/data/ecosystem-content';

interface Env {
    AI?: {
        run: (
            model: string,
            input: {
                query: string;
                contexts: { text: string }[];
                top_k?: number;
            }
        ) => Promise<{
            response?: { id: number; score: number }[];
            data?: { id: number; score: number }[];
        }>;
    };
}

const NEURAL_RERANK_MODEL = '@cf/baai/bge-reranker-base';

const MCP_TOOLS = [
    {
        name: 'search_life_republic_homes',
        description:
            'Hybrid BGE neural cross-encoder search across all 16 Kolte Patil Life Republic Hinjewadi sectors, 24 Kolte Patil Pune projects, 67 Pune micro-markets, research artifacts, FAQs, and market reports.',
        inputSchema: {
            type: 'object',
            properties: {
                query: { type: 'string', description: 'Property query (e.g. "2 BHK Duet", "3 BHK Baner", "MahaRERA Echoes")' },
                limit: { type: 'number', description: 'Maximum results (1-15)', default: 6 },
            },
            required: ['query'],
        },
    },
    {
        name: 'get_cluster_maharera_specs',
        description: 'Return verified MahaRERA registration, sector, RERA carpet band, price, possession, and canonical URL for a Life Republic cluster.',
        inputSchema: {
            type: 'object',
            properties: {
                cluster: { type: 'string', description: 'Cluster name or sector (e.g. "Echoes", "Canvas", "Duet", "24K Espada", "Nora", "Atmos")' },
            },
            required: ['cluster'],
        },
    },
    {
        name: 'compare_clusters',
        description: 'Compare two Life Republic clusters side by side on sector, carpet band, starting price, MahaRERA ID, status, and possession.',
        inputSchema: {
            type: 'object',
            properties: {
                clusterA: { type: 'string', description: 'First cluster name or sector (e.g. "Echoes")' },
                clusterB: { type: 'string', description: 'Second cluster name or sector (e.g. "Duet")' },
            },
            required: ['clusterA', 'clusterB'],
        },
    },
    {
        name: 'calculate_cost_sheet',
        description: 'Calculate indicative Mulshi/Marunji Stamp Duty (6% female / 7% standard), GST (0% OC vs 5% UC), Registration, All-In Cost, 20% Down Payment, and 20-year EMI.',
        inputSchema: {
            type: 'object',
            properties: {
                agreementLakhs: { type: 'number', description: 'Base agreement price in INR Lakhs (e.g. 85 for ₹85L)', default: 85 },
                isFemaleOwner: { type: 'boolean', description: 'Apply 1% Maharashtra female homeowner stamp duty rebate (6% vs 7%)', default: true },
                isReadyOC: { type: 'boolean', description: 'True for 0% GST ready/resale units, false for 5% GST under-construction launches', default: false },
                configuration: { type: 'string', description: 'Optional configuration filter: all, 2bhk, 3bhk, 4bhk, row-house, plot', default: 'all' },
            },
        },
    },
    {
        name: 'ask_township_concierge',
        description: 'Get a grounded canonical answer on pricing, RERA, IT Park commute, Pune Metro Line 3, Crimson Anisha Global School, or NRI investment.',
        inputSchema: {
            type: 'object',
            properties: {
                question: { type: 'string', description: 'Natural-language buyer question' },
            },
            required: ['question'],
        },
    },
    {
        name: 'get_sales_office_details',
        description: 'Return official Sales Office & Experience Centre address, daily hours, MahaRERA agent ID, and booking URL.',
        inputSchema: {
            type: 'object',
            properties: {},
        },
    },
];

const MCP_RESOURCES = [
    { uri: 'https://life-republic.in/llms.txt', name: 'Concise Township AI Grounding Spec', mimeType: 'text/markdown' },
    { uri: 'https://life-republic.in/llms-full.txt', name: 'Complete Township Monograph', mimeType: 'text/markdown' },
    { uri: 'https://life-republic.in/township-knowledge.json', name: 'Township Structured Knowledge Graph', mimeType: 'application/json' },
    { uri: 'https://life-republic.in/kolte-patil-projects-pune', name: 'All 24 Kolte Patil Pune Projects Directory', mimeType: 'text/html' },
];

function findClusterProfile(needleRaw: unknown) {
    const needle = cleanTextField(needleRaw, 80).toLowerCase();
    return (
        ALL_ECOSYSTEM_PROJECTS.find(
            (p) =>
                p.id.toLowerCase().includes(needle) ||
                p.name.toLowerCase().includes(needle) ||
                p.sector.toLowerCase().includes(needle)
        ) || ALL_ECOSYSTEM_PROJECTS[0]
    );
}

async function executeToolCall(name: string, args: Record<string, unknown>, env?: Env) {
    if (name === 'search_life_republic_homes') {
        const query = cleanTextField(args.query, 160);
        const limit = typeof args.limit === 'number' ? Math.min(Math.max(1, args.limit), 15) : 6;
        const candidates = searchTownshipKnowledge(query, Math.max(limit * 2, 12));
        let finalHits = candidates.slice(0, limit);
        let searchMode: 'hybrid-neural' | 'lexical' = 'lexical';

        if (env?.AI?.run && candidates.length > 1 && query.length >= 3) {
            try {
                const aiRes = await Promise.race([
                    env.AI.run(NEURAL_RERANK_MODEL, {
                        query,
                        contexts: candidates.map((c) => ({ text: cleanTextField(`${c.title}. ${c.snippet || c.subtitle}`, 300) })),
                        top_k: candidates.length,
                    }),
                    new Promise<never>((_, rej) => setTimeout(() => rej(new Error('mcp-rerank-timeout')), 1200)),
                ]);
                const rawPairs = Array.isArray(aiRes?.response) ? aiRes.response : Array.isArray(aiRes?.data) ? aiRes.data : null;
                if (rawPairs && rawPairs.length > 0) {
                    const scores = new Map(rawPairs.map((p) => [p.id, p.score]));
                    finalHits = candidates
                        .map((item, idx) => ({ item, score: (scores.get(idx) ?? 0) * 0.65 + Math.min(item.score / 120, 1) * 0.35 }))
                        .sort((a, b) => b.score - a.score)
                        .slice(0, limit)
                        .map((x) => x.item);
                    searchMode = 'hybrid-neural';
                }
            } catch {
                // Keep lexical ordering seamlessly
            }
        }
        return {
            content: [{ type: 'text', text: JSON.stringify({ query, mode: searchMode, count: finalHits.length, results: finalHits }, null, 2) }],
        };
    }

    if (name === 'get_cluster_maharera_specs') {
        const match = findClusterProfile(args.cluster);
        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify(
                        {
                            name: match.name,
                            sector: match.sector,
                            typology: match.typologyLabel,
                            carpetRange: match.carpetRange,
                            startingPrice: match.price,
                            possession: match.possession,
                            status: match.status,
                            maharera: match.rera,
                            url: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/projects/${match.slug}`,
                        },
                        null,
                        2
                    ),
                },
            ],
        };
    }

    if (name === 'compare_clusters') {
        const a = findClusterProfile(args.clusterA);
        const b = findClusterProfile(args.clusterB);
        const summarize = (m: typeof a) => ({
            name: m.name,
            sector: m.sector,
            typology: m.typologyLabel,
            carpetRange: m.carpetRange,
            startingPrice: m.price,
            possession: m.possession,
            status: m.status,
            maharera: m.rera,
            idealFor: m.idealFor,
            url: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/projects/${m.slug}`,
        });
        return {
            content: [{ type: 'text', text: JSON.stringify({ comparison: [summarize(a), summarize(b)] }, null, 2) }],
        };
    }

    if (name === 'calculate_cost_sheet') {
        const configRaw = cleanTextField(args.configuration, 20).toLowerCase();
        const configuration = (['all', '2bhk', '3bhk', '4bhk', 'row-house', 'plot'].includes(configRaw)
            ? configRaw
            : 'all') as 'all' | '2bhk' | '3bhk' | '4bhk' | 'row-house' | 'plot';
        const cost = calculateTownshipCostSheet({
            agreementLakhs: typeof args.agreementLakhs === 'number' ? args.agreementLakhs : Number(args.agreementLakhs),
            isFemaleOwner: args.isFemaleOwner !== false,
            isReadyOC: Boolean(args.isReadyOC),
            configuration,
        });
        return {
            content: [{ type: 'text', text: JSON.stringify(cost, null, 2) }],
        };
    }

    if (name === 'ask_township_concierge') {
        const question = cleanTextField(args.question, 300);
        const out = getCanonicalTownshipAnswer(question);
        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify(
                        {
                            answer: out.answer,
                            suggestedLinks: out.suggestedLinks,
                        },
                        null,
                        2
                    ),
                },
            ],
        };
    }

    if (name === 'get_sales_office_details') {
        return {
            content: [{ type: 'text', text: JSON.stringify(TOWNSHIP_CORE_FACTS, null, 2) }],
        };
    }

    return null;
}

export const onRequestOptions: PagesFunction<Env> = async (context) => {
    const corsOrigin = resolveCorsOrigin(context.request, true);
    return new Response(null, { status: 204, headers: buildApiHeaders(corsOrigin, 'GET, POST, OPTIONS', 'public, max-age=300') });
};

export const onRequestGet: PagesFunction<Env> = async (context) => {
    const headers = buildApiHeaders(resolveCorsOrigin(context.request, true), 'GET, POST, OPTIONS', 'public, max-age=300');
    return new Response(
        JSON.stringify(
            {
                name: 'Kolte Patil Life Republic Township MCP Server',
                protocolVersion: '2025-03-26',
                transport: 'streamable-http',
                endpoint: 'https://life-republic.in/api/mcp',
                serverInfo: {
                    name: 'life-republic-mcp',
                    version: '1.0.0',
                },
                capabilities: {
                    tools: { listChanged: false },
                    resources: { listChanged: false },
                },
                tools: MCP_TOOLS,
                resources: MCP_RESOURCES,
            },
            null,
            2
        ),
        { status: 200, headers }
    );
};

export const onRequestPost: PagesFunction<Env> = async (context) => {
    const headers = buildApiHeaders(resolveCorsOrigin(context.request, true), 'GET, POST, OPTIONS');
    const parsed = await readBoundedJson(context.request, 24 * 1024);
    if (parsed.ok === false) {
        return new Response(
            JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: parsed.error } }),
            { status: parsed.status, headers }
        );
    }

    const req = parsed.data;
    const id = (req.id as string | number | null | undefined) ?? null;
    const method = typeof req.method === 'string' ? req.method : '';

    if (method === 'initialize') {
        return new Response(
            JSON.stringify({
                jsonrpc: '2.0',
                id,
                result: {
                    protocolVersion: '2025-03-26',
                    serverInfo: { name: 'life-republic-mcp', version: '1.0.0' },
                    capabilities: { tools: { listChanged: false }, resources: { listChanged: false } },
                },
            }),
            { status: 200, headers }
        );
    }

    if (method === 'tools/list') {
        return new Response(
            JSON.stringify({ jsonrpc: '2.0', id, result: { tools: MCP_TOOLS } }),
            { status: 200, headers }
        );
    }

    if (method === 'resources/list') {
        return new Response(
            JSON.stringify({ jsonrpc: '2.0', id, result: { resources: MCP_RESOURCES } }),
            { status: 200, headers }
        );
    }

    if (method === 'tools/call') {
        const params = (req.params && typeof req.params === 'object' ? req.params : {}) as Record<string, unknown>;
        const toolName = typeof params.name === 'string' ? params.name : '';
        const toolArgs = (params.arguments && typeof params.arguments === 'object' ? params.arguments : {}) as Record<string, unknown>;
        const result = await executeToolCall(toolName, toolArgs, context.env);
        if (!result) {
            return new Response(
                JSON.stringify({ jsonrpc: '2.0', id, error: { code: -32601, message: `Unknown tool: ${toolName}` } }),
                { status: 404, headers }
            );
        }
        return new Response(
            JSON.stringify({ jsonrpc: '2.0', id, result }),
            { status: 200, headers }
        );
    }

    return new Response(
        JSON.stringify({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } }),
        { status: 404, headers }
    );
};
