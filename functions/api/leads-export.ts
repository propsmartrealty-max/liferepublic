import { buildApiHeaders, resolveCorsOrigin } from '../_security';

interface Env {
    DB?: D1Database;
    LEADS_ADMIN_TOKEN?: string;
}

function constantTimeEquals(a: string, b: string): boolean {
    if (!a || a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) {
        diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    }
    return diff === 0;
}

function csvEscape(val: unknown): string {
    const s = String(val ?? '').replace(/"/g, '""');
    return `"${s}"`;
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
    const corsOrigin = resolveCorsOrigin(context.request, false);
    const headers = buildApiHeaders(corsOrigin, 'GET, OPTIONS');

    const expectedToken = context.env?.LEADS_ADMIN_TOKEN || '';
    if (!expectedToken) {
        return new Response(
            JSON.stringify({
                success: false,
                error: 'LEADS_ADMIN_TOKEN secret is not configured in Cloudflare Pages.',
            }),
            { status: 503, headers }
        );
    }

    const authHeader = context.request.headers.get('Authorization') || '';
    const bearer = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (!constantTimeEquals(bearer, expectedToken)) {
        return new Response(JSON.stringify({ success: false, error: 'Unauthorized' }), {
            status: 401,
            headers,
        });
    }

    if (!context.env?.DB) {
        return new Response(JSON.stringify({ success: false, error: 'Cloudflare D1 DB binding missing.' }), {
            status: 500,
            headers,
        });
    }

    const url = new URL(context.request.url);
    const limitParam = Number(url.searchParams.get('limit') || 500);
    const limit = Number.isFinite(limitParam) ? Math.min(Math.max(1, limitParam), 2000) : 500;
    const format = (url.searchParams.get('format') || 'json').toLowerCase();

    const result = await context.env.DB.prepare(
        `SELECT * FROM leads ORDER BY id DESC LIMIT ?1`
    )
        .bind(limit)
        .all();

    const rows = (result.results || []) as Record<string, unknown>[];

    if (format === 'csv') {
        const columns = ['id', 'created_at', 'lead_uid', 'name', 'phone', 'email', 'project_id', 'configuration', 'enquiry_type', 'source', 'page_url', 'message', 'status'];
        const lines = [
            columns.join(','),
            ...rows.map((r) => columns.map((c) => csvEscape(r[c])).join(',')),
        ];
        return new Response(lines.join('\r\n'), {
            status: 200,
            headers: {
                ...headers,
                'Content-Type': 'text/csv; charset=utf-8',
                'Content-Disposition': `attachment; filename="life-republic-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
            },
        });
    }

    return new Response(
        JSON.stringify(
            {
                success: true,
                count: rows.length,
                leads: rows,
            },
            null,
            2
        ),
        { status: 200, headers }
    );
};

export const onRequestOptions: PagesFunction<Env> = async (context) => {
    const corsOrigin = resolveCorsOrigin(context.request, false);
    return new Response(null, {
        status: 204,
        headers: buildApiHeaders(corsOrigin, 'GET, OPTIONS'),
    });
};
