import {
    buildApiHeaders,
    cleanTextField,
    isPlausibleEmail,
    isValidPhoneDigits,
    normalizePhoneDigits,
    readBoundedJson,
    resolveCorsOrigin,
    verifySameOriginRequest,
} from '../_security';

interface Env {
    DB?: D1Database;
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
        if (!parsed.ok) {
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

        const leadUid = `lr_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
        const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

        // 1. Persist lead in Cloudflare D1 (lr-d1-db) when DB binding is configured
        let dbSaved = false;
        if (context.env?.DB) {
            const richProjectContext = `${cluster} [${configuration} | ${enquiryType}]`;
            const richMessage = `${message} (Source: ${source} | URL: ${safeUrl} | UID: ${leadUid})`;
            try {
                await context.env.DB.prepare(
                    `INSERT INTO leads (name, phone, email, project_id, configuration, enquiry_type, source, page_url, lead_uid, message, status)
                     VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, 'New')`
                )
                    .bind(name, cleanPhone, email || 'Not Provided', cluster, configuration, enquiryType, source, safeUrl, leadUid, message)
                    .run();
                dbSaved = true;
            } catch {
                try {
                    await context.env.DB.prepare(
                        `INSERT INTO leads (name, phone, email, project_id, message, status)
                         VALUES (?1, ?2, ?3, ?4, ?5, 'New')`
                    )
                        .bind(name, cleanPhone, email || 'Not Provided', richProjectContext, richMessage)
                        .run();
                    dbSaved = true;
                } catch {
                    dbSaved = false;
                }
            }
        }

        // 2. Real-time push to Google Apps Script Sheets CRM webhook (if secret URL & secret are configured)
        let googleSheetSynced = false;
        const gasWebhookUrl = context.env?.GOOGLE_APPS_SCRIPT_WEBHOOK_URL;
        const gasSecret = context.env?.GOOGLE_APPS_SCRIPT_SECRET || '';
        if (gasWebhookUrl && gasSecret && /^https:\/\/script\.google\.com\//i.test(gasWebhookUrl)) {
            try {
                const gasRes = await fetch(gasWebhookUrl, {
                    method: 'POST',
                    signal: AbortSignal.timeout(8000),
                    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                    body: JSON.stringify({
                        secret: gasSecret,
                        leadUid,
                        name,
                        phone: cleanPhone,
                        email: email || 'Not Provided',
                        cluster,
                        configuration,
                        enquiryType,
                        message,
                        source,
                        url: safeUrl,
                        timestamp,
                    }),
                });
                const gasData = (await gasRes.json().catch(() => null)) as { ok?: boolean } | null;
                googleSheetSynced = Boolean(gasRes.ok && gasData?.ok === true);
            } catch {
                googleSheetSynced = false;
            }
        }

        const formSubmitPayload: Record<string, string> = {
            _subject: `NEW LEAD: ${name} - ${cluster} (${configuration})`,
            _captcha: 'false',
            _template: 'table',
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
        };

        if (email && email.includes('@')) {
            formSubmitPayload._replyto = email;
        }

        let formSubmitSuccess = false;
        const recipientEmail = context.env?.LEAD_RECIPIENT_EMAIL || 'propsmartrealty@gmail.com';
        const web3FormsKey = context.env?.WEB3FORMS_KEY || 'b28972bc-8e15-4fe5-86b7-82b12ee0e82b';

        try {
            const formSubmitRes = await fetch(`https://formsubmit.co/ajax/${recipientEmail}`, {
                method: 'POST',
                signal: AbortSignal.timeout(8000),
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    'User-Agent': 'LifeRepublic-EdgeRelay/2.0',
                    Origin: 'https://life-republic.in',
                    Referer: 'https://life-republic.in/',
                },
                body: JSON.stringify(formSubmitPayload),
            });

            formSubmitSuccess = formSubmitRes.ok;
        } catch {
            formSubmitSuccess = false;
        }

        if (!formSubmitSuccess && web3FormsKey) {
            try {
                const w3Res = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    signal: AbortSignal.timeout(8000),
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                    },
                    body: JSON.stringify({
                        access_key: web3FormsKey,
                        subject: formSubmitPayload._subject,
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
                formSubmitSuccess = w3Res.ok;
            } catch {
                formSubmitSuccess = false;
            }
        }

        return new Response(
            JSON.stringify({
                success: true,
                message: 'Lead processed successfully',
                leadUid,
                dispatched: formSubmitSuccess || dbSaved || googleSheetSynced,
                channels: {
                    d1: dbSaved,
                    googleSheet: googleSheetSynced,
                    email: formSubmitSuccess,
                },
                timestamp,
            }),
            { status: 200, headers }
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
