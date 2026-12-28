import { buildApiHeaders, cleanTextField, readBoundedJson, resolveCorsOrigin } from '../_security';

interface Env {
    DB?: D1Database;
    LEADS_ADMIN_TOKEN?: string;
    GOOGLE_APPS_SCRIPT_WEBHOOK_URL?: string;
    GOOGLE_APPS_SCRIPT_SECRET?: string;
}

const ALLOWED_STATUSES = [
    'New',
    'Contacted',
    'Site Visit Scheduled',
    'Visited',
    'Negotiation',
    'Booked',
    'Not Interested',
] as const;

type LeadStatus = (typeof ALLOWED_STATUSES)[number];

interface LeadRow extends Record<string, unknown> {
    id: number;
    created_at?: string;
    lead_uid?: string;
    name?: string;
    phone?: string;
    email?: string;
    project_id?: string;
    configuration?: string;
    enquiry_type?: string;
    source?: string;
    page_url?: string;
    message?: string;
    status?: string;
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

function authenticateAdmin(request: Request, env: Env | undefined, headers: HeadersInit): Response | null {
    const expectedToken = env?.LEADS_ADMIN_TOKEN || '';
    if (!expectedToken) {
        return new Response(
            JSON.stringify({
                success: false,
                error: 'LEADS_ADMIN_TOKEN secret is not configured in Cloudflare Pages.',
            }),
            { status: 503, headers }
        );
    }

    const authHeader = request.headers.get('Authorization') || '';
    const bearer = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (!constantTimeEquals(bearer, expectedToken)) {
        return new Response(JSON.stringify({ success: false, error: 'Unauthorized' }), {
            status: 401,
            headers,
        });
    }

    if (!env?.DB) {
        return new Response(JSON.stringify({ success: false, error: 'Cloudflare D1 DB binding missing.' }), {
            status: 500,
            headers,
        });
    }

    return null;
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
    const corsOrigin = resolveCorsOrigin(context.request, false);
    const headers = buildApiHeaders(corsOrigin, 'GET, POST, OPTIONS');

    const authError = authenticateAdmin(context.request, context.env, headers);
    if (authError) return authError;

    const db = context.env!.DB!;
    const url = new URL(context.request.url);
    const limitParam = Number(url.searchParams.get('limit') || 500);
    const limit = Number.isFinite(limitParam) ? Math.min(Math.max(1, limitParam), 2000) : 500;
    const format = (url.searchParams.get('format') || 'json').toLowerCase();
    const statusFilter = cleanTextField(url.searchParams.get('status') || '', 40);
    const searchQuery = cleanTextField(url.searchParams.get('q') || '', 120).toLowerCase();

    let rowsResult: D1Result<Record<string, unknown>>;
    try {
        rowsResult = await db.prepare(`SELECT * FROM leads ORDER BY id DESC LIMIT ?1`).bind(limit).all();
    } catch (err) {
        const msg = err instanceof Error ? err.message : 'Database read failed.';
        return new Response(
            JSON.stringify({
                success: false,
                error: /limit|quota/i.test(msg)
                    ? 'Cloudflare D1 free-tier daily quota reached on account. Historical/live leads continue syncing to Google Apps Script.'
                    : 'Unable to query Cloudflare D1 leads right now.',
            }),
            { status: 503, headers }
        );
    }

    const allRows = (rowsResult.results || []) as LeadRow[];
    const rows = allRows.filter((row) => {
        if (statusFilter && statusFilter !== 'ALL' && String(row.status || 'New') !== statusFilter) {
            return false;
        }
        if (searchQuery) {
            const haystack = `${row.id} ${row.lead_uid || ''} ${row.name || ''} ${row.phone || ''} ${row.email || ''} ${row.project_id || ''} ${row.configuration || ''} ${row.enquiry_type || ''} ${row.source || ''} ${row.message || ''}`.toLowerCase();
            if (!haystack.includes(searchQuery)) return false;
        }
        return true;
    });

    const countsByStatus: Record<string, number> = {};
    let totalInDb = 0;
    if (allRows.length < limit) {
        for (const r of allRows) {
            const key = String(r.status || 'New');
            countsByStatus[key] = (countsByStatus[key] || 0) + 1;
            totalInDb++;
        }
    } else {
        try {
            const statsResult = await db
                .prepare(`SELECT COALESCE(status, 'New') AS status, COUNT(*) AS cnt FROM leads GROUP BY COALESCE(status, 'New')`)
                .all();
            for (const entry of (statsResult.results || []) as { status?: string; cnt?: number }[]) {
                const key = String(entry.status || 'New');
                const cnt = Number(entry.cnt || 0);
                countsByStatus[key] = cnt;
                totalInDb += cnt;
            }
        } catch {
            totalInDb = allRows.length;
        }
    }

    if (format === 'csv') {
        const columns = [
            'id',
            'created_at',
            'lead_uid',
            'name',
            'phone',
            'email',
            'project_id',
            'configuration',
            'enquiry_type',
            'source',
            'page_url',
            'message',
            'status',
        ];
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
                totalInDb,
                countsByStatus,
                readiness: {
                    d1Bound: true,
                    googleSheetWebhookConfigured: Boolean(
                        context.env?.GOOGLE_APPS_SCRIPT_WEBHOOK_URL &&
                            /^https:\/\/script\.google\.com\//i.test(context.env.GOOGLE_APPS_SCRIPT_WEBHOOK_URL)
                    ),
                    googleSheetSecretConfigured: Boolean(context.env?.GOOGLE_APPS_SCRIPT_SECRET),
                },
                leads: rows,
            },
            null,
            2
        ),
        { status: 200, headers }
    );
};

export const onRequestPost: PagesFunction<Env> = async (context) => {
    const corsOrigin = resolveCorsOrigin(context.request, false);
    const headers = buildApiHeaders(corsOrigin, 'GET, POST, OPTIONS');

    const authError = authenticateAdmin(context.request, context.env, headers);
    if (authError) return authError;

    const parsed = await readBoundedJson(context.request, 32 * 1024);
    if (!parsed.ok) {
        return new Response(JSON.stringify({ success: false, error: parsed.error }), {
            status: parsed.status,
            headers,
        });
    }

    const db = context.env!.DB!;
    const body = parsed.data;
    const action = cleanTextField(body.action, 40);

    if (action === 'update_status') {
        const id = Number(body.id);
        const status = cleanTextField(body.status, 40) as LeadStatus;
        if (!Number.isInteger(id) || id <= 0) {
            return new Response(JSON.stringify({ success: false, error: 'Valid numeric lead id required.' }), {
                status: 400,
                headers,
            });
        }
        if (!ALLOWED_STATUSES.includes(status)) {
            return new Response(JSON.stringify({ success: false, error: 'Invalid lead status.' }), {
                status: 400,
                headers,
            });
        }
        await db.prepare(`UPDATE leads SET status = ?1 WHERE id = ?2`).bind(status, id).run();
        return new Response(JSON.stringify({ success: true, id, status }), { status: 200, headers });
    }

    if (action === 'delete_lead') {
        const id = Number(body.id);
        if (!Number.isInteger(id) || id <= 0 || body.confirm !== 'DELETE') {
            return new Response(
                JSON.stringify({ success: false, error: 'Valid numeric lead id and confirm="DELETE" required.' }),
                { status: 400, headers }
            );
        }
        await db.prepare(`DELETE FROM leads WHERE id = ?1`).bind(id).run();
        return new Response(JSON.stringify({ success: true, deletedId: id }), { status: 200, headers });
    }

    if (action === 'sync_google_sheet') {
        const gasWebhookUrl = context.env?.GOOGLE_APPS_SCRIPT_WEBHOOK_URL || '';
        const gasSecret = context.env?.GOOGLE_APPS_SCRIPT_SECRET || '';
        if (!gasWebhookUrl || !/^https:\/\/script\.google\.com\//i.test(gasWebhookUrl)) {
            return new Response(
                JSON.stringify({ success: false, error: 'GOOGLE_APPS_SCRIPT_WEBHOOK_URL is not configured.' }),
                { status: 503, headers }
            );
        }
        if (!gasSecret) {
            return new Response(
                JSON.stringify({
                    success: false,
                    error: 'GOOGLE_APPS_SCRIPT_SECRET is not configured in Cloudflare Pages yet.',
                }),
                { status: 503, headers }
            );
        }

        const limitParam = Number(body.limit || 200);
        const limit = Number.isFinite(limitParam) ? Math.min(Math.max(1, limitParam), 500) : 200;
        const rowsResult = await db.prepare(`SELECT * FROM leads ORDER BY id DESC LIMIT ?1`).bind(limit).all();
        const rows = (rowsResult.results || []) as LeadRow[];

        let inserted = 0;
        let alreadyPresent = 0;
        let failed = 0;
        let lastError = '';

        for (const lead of rows) {
            try {
                const created = lead.created_at ? new Date(`${String(lead.created_at).replace(' ', 'T')}Z`) : new Date();
                const timestamp = Number.isNaN(created.getTime())
                    ? String(lead.created_at || '')
                    : created.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

                const gasRes = await fetch(gasWebhookUrl, {
                    method: 'POST',
                    signal: AbortSignal.timeout(8000),
                    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                    body: JSON.stringify({
                        secret: gasSecret,
                        leadUid: String(lead.lead_uid || `d1_${lead.id}`),
                        name: String(lead.name || 'Website Visitor'),
                        phone: String(lead.phone || ''),
                        email: String(lead.email || 'Not Provided'),
                        cluster: String(lead.project_id || 'Life Republic Township'),
                        configuration: String(lead.configuration || 'Not Specified'),
                        enquiryType: String(lead.enquiry_type || 'Website Inquiry'),
                        message: String(lead.message || ''),
                        source: String(lead.source || 'Cloudflare D1 Sync'),
                        url: String(lead.page_url || 'https://life-republic.in'),
                        timestamp,
                    }),
                });
                const gasData = (await gasRes.json().catch(() => null)) as { ok?: boolean; inserted?: boolean; error?: string } | null;
                if (gasRes.ok && gasData?.ok === true) {
                    if (gasData.inserted) inserted++;
                    else alreadyPresent++;
                } else {
                    failed++;
                    lastError = gasData?.error || `HTTP ${gasRes.status}`;
                }
            } catch (err) {
                failed++;
                lastError = err instanceof Error ? err.message : 'Request failed';
            }
        }

        return new Response(
            JSON.stringify({
                success: failed === 0,
                attempted: rows.length,
                inserted,
                alreadyPresent,
                failed,
                lastError: lastError || undefined,
            }),
            { status: 200, headers }
        );
    }

    return new Response(JSON.stringify({ success: false, error: 'Unsupported CRM action.' }), {
        status: 400,
        headers,
    });
};

export const onRequestOptions: PagesFunction<Env> = async (context) => {
    const corsOrigin = resolveCorsOrigin(context.request, false);
    return new Response(null, {
        status: 204,
        headers: buildApiHeaders(corsOrigin, 'GET, POST, OPTIONS'),
    });
};
