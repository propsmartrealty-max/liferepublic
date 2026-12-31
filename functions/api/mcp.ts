import { buildApiHeaders, cleanTextField, readBoundedJson, resolveCorsOrigin } from '../_security';
import {
    getCanonicalTownshipAnswer,
    searchTownshipKnowledge,
    TOWNSHIP_CORE_FACTS,
} from '../../src/data/ai-knowledge';
import { ALL_ECOSYSTEM_PROJECTS } from '../../src/data/ecosystem-content';

interface Env {
    [key: string]: unknown;
}

const MCP_TOOLS = [
    {
        name: 'search_life_republic_homes',
        description:
            'Search across all 16 Kolte Patil Life Republic Hinjewadi sectors, 24 Kolte Patil Pune projects, 67 Pune micro-markets, research artifacts, FAQs, and market reports.',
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

function executeToolCall(name: string, args: Record<string, unknown>) {
    if (name === 'search_life_republic_homes') {
        const query = cleanTextField(args.query, 160);
        const limit = typeof args.limit === 'number' ? Math.min(Math.max(1, args.limit), 15) : 6;
        const hits = searchTownshipKnowledge(query, limit);
        return {
            content: [{ type: 'text', text: JSON.stringify({ query, count: hits.length, results: hits }, null, 2) }],
        };
    }

    if (name === 'get_cluster_maharera_specs') {
        const needle = cleanTextField(args.cluster, 80).toLowerCase();
        const match =
            ALL_ECOSYSTEM_PROJECTS.find(
                (p) =>
                    p.id.toLowerCase().includes(needle) ||
                    p.name.toLowerCase().includes(needle) ||
                    p.sector.toLowerCase().includes(needle)
            ) || ALL_ECOSYSTEM_PROJECTS[0];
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
        const result = executeToolCall(toolName, toolArgs);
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
