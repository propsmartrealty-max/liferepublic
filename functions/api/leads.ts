import {
    buildApiHeaders,
    cleanTextField,
    hashClientIp,
    isPlausibleEmail,
    isValidPhoneDigits,
    normalizePhoneDigits,
    readBoundedJson,
    recordLeadAudit,
    resolveCorsOrigin,
    verifySameOriginRequest,
} from '../_security';

interface Env {
    DB?: D1Database;
    EMAIL_RELAY?: Fetcher;
    LEAD_RECIPIENT_EMAIL?: string;
    WEB3FORMS_KEY?: string;
    GOOGLE_APPS_SCRIPT_WEBHOOK_URL?: string;
    GOOGLE_APPS_SCRIPT_SECRET?: string;
    LEADS_ADMIN_TOKEN?: string;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
    const corsOrigin = resolveCorsOrigin(context.request, false);
    const headers = buildApiHeaders(corsOrigin, 'GET, POST, OPTIONS');

    try {
        if (!verifySameOriginRequest(context.request)) {
            return new Response(
                JSON.stringify({ success: false, error: 'Cross-origin lead submissions are not permitted.' }),
                { status: 403, headers }
            );
        }

        const parsed = await readBoundedJson(context.request, 16 * 1024);
        if (parsed.ok === false) {
            return new Response(JSON.stringify({ success: false, error: parsed.error }), {
                status: parsed.status,
                headers,
            });
        }

        const body = parsed.data;
        const honeypot = cleanTextField(body.website ?? body.company_website ?? body._hp, 120);
        if (honeypot) {
            return new Response(JSON.stringify({ success: false, error: 'Invalid submission.' }), {
                status: 400,
                headers,
            });
        }

        const name = cleanTextField(body.name, 100);
        const cleanPhone = normalizePhoneDigits(body.phone);
        const email = cleanTextField(body.email, 160);
        const cluster = cleanTextField(body.cluster, 120) || 'Life Republic Township';
        const configuration = cleanTextField(body.configuration, 80) || 'Not Specified';
        const enquiryType = cleanTextField(body.enquiryType, 120) || 'Pricing & Brochure';
        const message = cleanTextField(body.message, 600) || 'Requesting cost sheet and site visit walkthrough.';
        const source = cleanTextField(body.source, 120) || 'life-republic.in';
        const rawUrl = cleanTextField(body.url, 300) || 'https://life-republic.in';
        const safeUrl = /^https:\/\/life-republic\.in(\/|$)/i.test(rawUrl) ? rawUrl : 'https://life-republic.in';
        const rawAttribution = body.attribution && typeof body.attribution === 'object' ? (body.attribution as Record<string, unknown>) : null;
        const safeAttribution: Record<string, string | string[]> = {};
        if (rawAttribution) {
            for (const key of ['gclid', 'fbclid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'entry_page', 'referrer_host'] as const) {
                const v = cleanTextField(rawAttribution[key], 120);
                if (v) safeAttribution[key] = v;
            }
            if (Array.isArray(rawAttribution.shortlisted_clusters) && rawAttribution.shortlisted_clusters.length > 0) {
                safeAttribution.shortlisted_clusters = rawAttribution.shortlisted_clusters
                    .slice(0, 6)
                    .map((s) => cleanTextField(s, 60))
                    .filter(Boolean);
            }
        }
        const attributionJson = Object.keys(safeAttribution).length > 0 ? JSON.stringify(safeAttribution) : '';
        const attrNote = attributionJson ? ` [Attr: ${cleanTextField(attributionJson, 220)}]` : '';
        const enrichedMessage = cleanTextField(`${message}${attrNote}`, 750);

        if (name.length < 2) {
            return new Response(JSON.stringify({ success: false, error: 'Please enter a valid full name.' }), {
                status: 400,
                headers,
            });
        }
        if (!isValidPhoneDigits(cleanPhone)) {
            return new Response(JSON.stringify({ success: false, error: 'Please enter a valid 10-digit mobile number.' }), {
                status: 400,
                headers,
            });
        }
        if (email && email.toLowerCase() !== 'not provided' && !isPlausibleEmail(email)) {
            return new Response(JSON.stringify({ success: false, error: 'Please enter a valid email address.' }), {
                status: 400,
                headers,
            });
        }

        const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
        const ipHash = await hashClientIp(
            context.request,
            context.env?.LEADS_ADMIN_TOKEN || 'lr-d1-ip-salt-2026'
        );

        // Pre-flight database rate-limiting and replay deduplication (non-blocking if D1 quota tight)
        if (context.env?.DB) {
            try {
                if (ipHash !== 'unknown') {
                    const rateRow = await context.env.DB.prepare(
                        `SELECT COUNT(*) AS cnt FROM leads WHERE ip_hash = ?1 AND created_at >= datetime('now', '-10 minutes')`
                    )
                        .bind(ipHash)
                        .first<{ cnt?: number }>();
                    if (Number(rateRow?.cnt || 0) >= 5) {
                        context.waitUntil(
                            recordLeadAudit(context.env.DB, {
                                action: 'RATE_LIMIT_BLOCK',
                                actorIpHash: ipHash,
                                details: `Blocked burst (>5/10m) for cluster ${cluster}`,
                            })
                        );
                        return new Response(
                            JSON.stringify({
                                success: false,
                                error: 'Too many submissions in a short window. Please try again in a few minutes or connect on WhatsApp.',
                            }),
                            { status: 429, headers: { ...headers, 'Retry-After': '600' } }
                        );
                    }
                }

                const existing = await context.env.DB.prepare(
                    `SELECT id, lead_uid FROM leads
                     WHERE phone = ?1 AND LOWER(COALESCE(project_id, '')) = LOWER(?2)
                       AND created_at >= datetime('now', '-5 minutes')
                     ORDER BY id DESC LIMIT 1`
                )
                    .bind(cleanPhone, cluster)
                    .first<{ id?: number; lead_uid?: string }>();

                if (existing?.lead_uid) {
                    context.waitUntil(
                        recordLeadAudit(context.env.DB, {
                            action: 'DEDUP_SKIP',
                            leadId: existing.id ?? null,
                            leadUid: existing.lead_uid,
                            actorIpHash: ipHash,
                            details: `Deduplicated repeat submission within 5m for ${cluster}`,
                        })
                    );
                    return new Response(
                        JSON.stringify({
                            success: true,
                            deduplicated: true,
                            message: 'Lead already received and queued.',
                            leadUid: existing.lead_uid,
                            dispatched: true,
                            channels: {
                                d1: true,
                                cfEmail: false,
                                googleSheet: false,
                                appsScriptEmail: false,
                                web3Forms: false,
                                email: true,
                            },
                            timestamp,
                        }),
                        { status: 200, headers }
                    );
                }
            } catch {
                // Allow lead delivery to continue even if pre-flight check errors
            }
        }

        const leadUid = `lr_${Date.now().toString(36)}_${crypto.randomUUID().replace(/-/g, '').slice(0, 10)}`;

        // Dispatch in parallel:
        // 1. Cloudflare D1 persistence (lr-d1-db + immutable audit log)
        // 2. First-party Cloudflare Email Routing Worker (EMAIL_RELAY -> propsmartrealty@gmail.com)
        // 3. Google Apps Script CRM + MailApp Gmail alert (when GOOGLE_APPS_SCRIPT_SECRET configured)
        // 4. Web3Forms backup dispatch (and clear error telemetry if any relay fails)
        const gasWebhookUrl = context.env?.GOOGLE_APPS_SCRIPT_WEBHOOK_URL;
        const gasSecret = context.env?.GOOGLE_APPS_SCRIPT_SECRET || '';
        const web3FormsKey = context.env?.WEB3FORMS_KEY || 'b28972bc-8e15-4fe5-86b7-82b12ee0e82b';

        const d1Task = async (): Promise<boolean> => {
            if (!context.env?.DB) return false;
            const richProjectContext = `${cluster} [${configuration} | ${enquiryType}]`;
            const richMessage = `${enrichedMessage} (Source: ${source} | URL: ${safeUrl} | UID: ${leadUid})`;
            try {
                const insertRes = await context.env.DB.prepare(
                    `INSERT INTO leads (name, phone, email, project_id, configuration, enquiry_type, source, page_url, lead_uid, message, status, ip_hash, attribution_json, updated_at)
                     VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, 'New', ?11, ?12, CURRENT_TIMESTAMP)`
                )
                    .bind(
                        name,
                        cleanPhone,
                        email || 'Not Provided',
                        cluster,
                        configuration,
                        enquiryType,
                        source,
                        safeUrl,
                        leadUid,
                        enrichedMessage,
                        ipHash,
                        attributionJson || null
                    )
                    .run();
                const insertedId = Number(insertRes.meta?.last_row_id || 0) || null;
                context.waitUntil(
                    recordLeadAudit(context.env.DB, {
                        action: 'CREATE',
                        leadId: insertedId,
                        leadUid,
                        actorIpHash: ipHash,
                        details: `Created lead for ${cluster} (${configuration}) via ${source}`,
                    })
                );
                return true;
            } catch {
                try {
                    await context.env.DB.prepare(
                        `INSERT INTO leads (name, phone, email, project_id, configuration, enquiry_type, source, page_url, lead_uid, message, status)
                         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, 'New')`
                    )
                        .bind(name, cleanPhone, email || 'Not Provided', cluster, configuration, enquiryType, source, safeUrl, leadUid, message)
                        .run();
                    return true;
                } catch {
                    try {
                        await context.env.DB.prepare(
                            `INSERT INTO leads (name, phone, email, project_id, message, status)
                             VALUES (?1, ?2, ?3, ?4, ?5, 'New')`
                        )
                            .bind(name, cleanPhone, email || 'Not Provided', richProjectContext, richMessage)
                            .run();
                        return true;
                    } catch {
                        return false;
                    }
                }
            }
        };

        const cfEmailTask = async (): Promise<{ sent: boolean; error?: string }> => {
            if (!context.env?.EMAIL_RELAY) {
                return { sent: false, error: 'EMAIL_RELAY binding not configured' };
            }
            try {
                const res = await context.env.EMAIL_RELAY.fetch('https://email-relay.internal/send', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        leadUid,
                        name,
                        phone: cleanPhone,
                        email: email || 'Not Provided',
                        cluster,
                        configuration,
                        enquiryType,
                        message: enrichedMessage,
                        source,
                        url: safeUrl,
                        timestamp,
                    }),
                });
                const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
                if (res.ok && json?.ok === true) {
                    return { sent: true };
                }
                return { sent: false, error: json?.error || `HTTP ${res.status}` };
            } catch (err) {
                return { sent: false, error: err instanceof Error ? err.message : 'Service binding call failed' };
            }
        };

        const gasTask = async (): Promise<{ synced: boolean; emailSent: boolean }> => {
            if (!gasWebhookUrl || !gasSecret || !/^https:\/\/script\.google\.com\//i.test(gasWebhookUrl)) {
                return { synced: false, emailSent: false };
            }
            try {
                const gasRes = await fetch(gasWebhookUrl, {
                    method: 'POST',
                    signal: AbortSignal.timeout(9000),
                    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                    body: JSON.stringify({
                        secret: gasSecret,
                        notifyEmail: true,
                        leadUid,
                        name,
                        phone: cleanPhone,
                        email: email || 'Not Provided',
                        cluster,
                        configuration,
                        enquiryType,
                        message: enrichedMessage,
                        source,
                        url: safeUrl,
                        timestamp,
                    }),
                });
                const gasData = (await gasRes.json().catch(() => null)) as { ok?: boolean; emailSent?: boolean } | null;
                const synced = Boolean(gasRes.ok && gasData?.ok === true);
                return { synced, emailSent: Boolean(synced && gasData?.emailSent === true) };
            } catch {
                return { synced: false, emailSent: false };
            }
        };

        const [d1Result, cfEmailResult, gasResult] = await Promise.allSettled([
            d1Task(),
            cfEmailTask(),
            gasTask(),
        ]);

        const dbSaved = d1Result.status === 'fulfilled' && d1Result.value;
        const cfEmailSent = cfEmailResult.status === 'fulfilled' && cfEmailResult.value.sent;
        const cfEmailError = cfEmailResult.status === 'fulfilled' ? cfEmailResult.value.error : 'Rejected';
        const googleSheetSynced = gasResult.status === 'fulfilled' && gasResult.value.synced;
        const gasEmailSent = gasResult.status === 'fulfilled' && gasResult.value.emailSent;

        // Web3Forms backup dispatch (fires only if neither Cloudflare Email nor Apps Script MailApp sent the email)
        let web3FormsSuccess = false;
        let web3FormsNote = '';
        if (!cfEmailSent && !gasEmailSent && web3FormsKey) {
            try {
                const w3Res = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    signal: AbortSignal.timeout(8000),
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                        Origin: 'https://life-republic.in',
                        Referer: 'https://life-republic.in/',
                    },
                    body: JSON.stringify({
                        access_key: web3FormsKey,
                        subject: `NEW LEAD: ${name} - ${cluster} (${configuration})`,
                        from_name: 'Life Republic Portal',
                        'Lead UID': leadUid,
                        'Applicant Name': name,
                        'Mobile Number': cleanPhone,
                        'Email Address': email || 'Not Provided',
                        'Interested Cluster': cluster,
                        'Configuration': configuration,
                        'Inquiry Type': enquiryType,
                        'Message': message,
                        'Source': source,
                        'Page URL': safeUrl,
                        'Submission Timestamp (IST)': timestamp,
                    }),
                });
                const w3Data = (await w3Res.json().catch(() => null)) as { success?: boolean; message?: string } | null;
                web3FormsSuccess = Boolean(w3Res.ok && w3Data?.success === true);
                web3FormsNote = w3Data?.message || `HTTP ${w3Res.status}`;
            } catch (err) {
                web3FormsSuccess = false;
                web3FormsNote = err instanceof Error ? err.message : 'Request failed';
            }
        }

        const emailDelivered = cfEmailSent || gasEmailSent || web3FormsSuccess;
        const dispatched = emailDelivered || dbSaved || googleSheetSynced;

        return new Response(
            JSON.stringify({
                success: dispatched,
                message: dispatched ? 'Lead processed successfully' : 'Unable to deliver enquiry across backup relays right now.',
                leadUid,
                dispatched,
                channels: {
                    d1: dbSaved,
                    cfEmail: cfEmailSent,
                    googleSheet: googleSheetSynced,
                    appsScriptEmail: gasEmailSent,
                    web3Forms: web3FormsSuccess,
                    email: emailDelivered,
                },
                diagnostics: {
                    cfEmailError: cfEmailSent ? undefined : cfEmailError,
                    web3FormsNote: web3FormsNote || undefined,
                },
                timestamp,
            }),
            { status: dispatched ? 200 : 502, headers }
        );
    } catch {
        return new Response(
            JSON.stringify({ success: false, error: 'Unable to process request right now.' }),
            { status: 500, headers }
        );
    }
};

export const onRequestGet: PagesFunction<Env> = async (context) => {
    const corsOrigin = resolveCorsOrigin(context.request, false);
    const headers = buildApiHeaders(corsOrigin, 'GET, POST, OPTIONS');
    return new Response(
        JSON.stringify({
            status: 'active',
            service: 'Life Republic Lead Dispatch Relay',
            relay: 'server-side-secured',
            readiness: {
                d1Bound: Boolean(context.env?.DB),
                cfEmailBound: Boolean(context.env?.EMAIL_RELAY),
                googleSheetWebhookConfigured: Boolean(
                    context.env?.GOOGLE_APPS_SCRIPT_WEBHOOK_URL &&
                        /^https:\/\/script\.google\.com\//i.test(context.env.GOOGLE_APPS_SCRIPT_WEBHOOK_URL)
                ),
                googleSheetSecretConfigured: Boolean(context.env?.GOOGLE_APPS_SCRIPT_SECRET),
                adminExportConfigured: Boolean(context.env?.LEADS_ADMIN_TOKEN),
            },
            timestamp: new Date().toISOString(),
        }),
        { status: 200, headers }
    );
};

export const onRequestOptions: PagesFunction<Env> = async (context) => {
    const corsOrigin = resolveCorsOrigin(context.request, false);
    return new Response(null, {
        status: 204,
        headers: buildApiHeaders(corsOrigin, 'GET, POST, OPTIONS'),
    });
};
