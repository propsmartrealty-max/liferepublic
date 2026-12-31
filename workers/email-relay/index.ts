import { EmailMessage } from 'cloudflare:email';

interface Env {
    SEND_LEAD_EMAIL: {
        send: (message: EmailMessage) => Promise<{ messageId?: string } | void>;
    };
}

interface LeadEmailPayload {
    leadUid?: string;
    name?: string;
    phone?: string;
    email?: string;
    cluster?: string;
    configuration?: string;
    enquiryType?: string;
    message?: string;
    source?: string;
    url?: string;
    timestamp?: string;
}

const FROM_EMAIL = 'leads@life-republic.in';
const TO_EMAIL = 'propsmartrealty@gmail.com';

function cleanHeader(val: string, maxLen = 180): string {
    let sanitized = '';
    const str = String(val || '');
    for (let i = 0; i < str.length; i++) {
        const code = str.charCodeAt(i);
        sanitized += code < 32 || code === 127 ? ' ' : str[i];
    }
    return sanitized.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function escapeHtml(val: string): string {
    return String(val || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function encodeBase64Utf8(input: string): string {
    const bytes = new TextEncoder().encode(input);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
}

function wrapBase64(b64: string): string {
    const lines: string[] = [];
    for (let i = 0; i < b64.length; i += 76) {
        lines.push(b64.slice(i, i + 76));
    }
    return lines.join('\r\n');
}

function formatMimeWord(text: string): string {
    return `=?UTF-8?B?${encodeBase64Utf8(text)}?=`;
}

function isSafeReplyEmail(email: string): boolean {
    return (
        Boolean(email) &&
        email.length <= 160 &&
        !/not provided/i.test(email) &&
        !/[<>]/.test(email) &&
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
    );
}

function buildRawMimeEmail(lead: LeadEmailPayload): { raw: string; messageId: string } {
    const uid = cleanHeader(lead.leadUid || `lr_${Date.now().toString(36)}`, 64);
    const name = cleanHeader(lead.name || 'Website Visitor', 100);
    const phoneDigits = String(lead.phone || '').replace(/\D+/g, '').slice(0, 15);
    const waDigits = phoneDigits.length === 10 ? `91${phoneDigits}` : phoneDigits;
    const email = cleanHeader(lead.email || 'Not Provided', 160);
    const cluster = cleanHeader(lead.cluster || 'Life Republic Township', 120);
    const configuration = cleanHeader(lead.configuration || 'Not Specified', 80);
    const enquiryType = cleanHeader(lead.enquiryType || 'Pricing & Brochure', 120);
    const source = cleanHeader(lead.source || 'life-republic.in', 120);
    const pageUrl = /^https:\/\//i.test(String(lead.url || '')) ? String(lead.url).trim().slice(0, 300) : 'https://life-republic.in';
    const message = String(lead.message || '').replace(/\r\n/g, '\n').trim().slice(0, 800) || 'Requesting cost sheet and site visit walkthrough.';
    const timestamp = cleanHeader(lead.timestamp || new Date().toUTCString(), 80);

    const subject = `NEW LEAD: ${name} - ${cluster} (${configuration})`;
    const messageId = `<${uid}.${Date.now()}@life-republic.in>`;
    const boundary = `----=_Part_${uid}_${Math.random().toString(36).slice(2, 10)}`;

    const plainText = [
        'Kolte Patil Life Republic — Verified Website Enquiry',
        '====================================================',
        `Lead UID       : ${uid}`,
        `Applicant Name : ${name}`,
        `Mobile Number  : ${phoneDigits}`,
        `Email Address  : ${email}`,
        `Cluster        : ${cluster}`,
        `Configuration  : ${configuration}`,
        `Enquiry Type   : ${enquiryType}`,
        `Source         : ${source}`,
        `Page URL       : ${pageUrl}`,
        `Timestamp (IST): ${timestamp}`,
        `Message        : ${message}`,
        '',
        `Quick Call     : tel:+${waDigits}`,
        `Quick WhatsApp : https://wa.me/${waDigits}`,
    ].join('\r\n');

    const htmlBody = [
        '<div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;background:#ffffff;">',
        '<div style="background:#0f172a;color:#ffffff;padding:18px 22px;">',
        '<div style="font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#f59e0b;font-weight:bold;">Verified Website Lead • Cloudflare Edge Email</div>',
        `<h2 style="margin:6px 0 0;font-size:20px;color:#ffffff;">${escapeHtml(name)} — ${escapeHtml(cluster)}</h2>`,
        '</div>',
        '<table style="width:100%;border-collapse:collapse;font-size:13px;color:#111827;">',
        `<tr><td style="padding:10px 16px;border-bottom:1px solid #f1f5f9;font-weight:bold;width:36%;">Lead UID</td><td style="padding:10px 16px;border-bottom:1px solid #f1f5f9;">${escapeHtml(uid)}</td></tr>`,
        `<tr><td style="padding:10px 16px;border-bottom:1px solid #f1f5f9;font-weight:bold;">Mobile Number</td><td style="padding:10px 16px;border-bottom:1px solid #f1f5f9;"><a href="tel:+${escapeHtml(waDigits)}" style="color:#0f172a;font-weight:bold;text-decoration:none;">${escapeHtml(phoneDigits)}</a></td></tr>`,
        `<tr><td style="padding:10px 16px;border-bottom:1px solid #f1f5f9;font-weight:bold;">Email Address</td><td style="padding:10px 16px;border-bottom:1px solid #f1f5f9;">${escapeHtml(email)}</td></tr>`,
        `<tr><td style="padding:10px 16px;border-bottom:1px solid #f1f5f9;font-weight:bold;">Interested Cluster</td><td style="padding:10px 16px;border-bottom:1px solid #f1f5f9;">${escapeHtml(cluster)}</td></tr>`,
        `<tr><td style="padding:10px 16px;border-bottom:1px solid #f1f5f9;font-weight:bold;">Configuration</td><td style="padding:10px 16px;border-bottom:1px solid #f1f5f9;">${escapeHtml(configuration)}</td></tr>`,
        `<tr><td style="padding:10px 16px;border-bottom:1px solid #f1f5f9;font-weight:bold;">Inquiry Type</td><td style="padding:10px 16px;border-bottom:1px solid #f1f5f9;">${escapeHtml(enquiryType)}</td></tr>`,
        `<tr><td style="padding:10px 16px;border-bottom:1px solid #f1f5f9;font-weight:bold;">Source</td><td style="padding:10px 16px;border-bottom:1px solid #f1f5f9;">${escapeHtml(source)}</td></tr>`,
        `<tr><td style="padding:10px 16px;border-bottom:1px solid #f1f5f9;font-weight:bold;">Page URL</td><td style="padding:10px 16px;border-bottom:1px solid #f1f5f9;"><a href="${escapeHtml(pageUrl)}">${escapeHtml(pageUrl)}</a></td></tr>`,
        `<tr><td style="padding:10px 16px;border-bottom:1px solid #f1f5f9;font-weight:bold;">Message</td><td style="padding:10px 16px;border-bottom:1px solid #f1f5f9;">${escapeHtml(message)}</td></tr>`,
        `<tr><td style="padding:10px 16px;font-weight:bold;">Timestamp (IST)</td><td style="padding:10px 16px;">${escapeHtml(timestamp)}</td></tr>`,
        '</table>',
        '<div style="padding:16px;background:#f8fafc;">',
        `<a href="tel:+${escapeHtml(waDigits)}" style="display:inline-block;background:#0f172a;color:#ffffff;padding:10px 16px;border-radius:8px;text-decoration:none;font-size:12px;font-weight:bold;margin-right:8px;">Call Lead</a>`,
        `<a href="https://wa.me/${escapeHtml(waDigits)}" style="display:inline-block;background:#16a34a;color:#ffffff;padding:10px 16px;border-radius:8px;text-decoration:none;font-size:12px;font-weight:bold;">WhatsApp Lead</a>`,
        '</div></div>',
    ].join('');

    const headers = [
        `Date: ${new Date().toUTCString()}`,
        `Message-ID: ${messageId}`,
        `From: Life Republic Portal <${FROM_EMAIL}>`,
        `To: ${TO_EMAIL}`,
    ];

    if (isSafeReplyEmail(email)) {
        headers.push(`Reply-To: ${email}`);
    }

    headers.push(
        `Subject: ${formatMimeWord(subject)}`,
        'MIME-Version: 1.0',
        `Content-Type: multipart/alternative; boundary="${boundary}"`,
        '',
        `--${boundary}`,
        'Content-Type: text/plain; charset="UTF-8"',
        'Content-Transfer-Encoding: base64',
        '',
        wrapBase64(encodeBase64Utf8(plainText)),
        '',
        `--${boundary}`,
        'Content-Type: text/html; charset="UTF-8"',
        'Content-Transfer-Encoding: base64',
        '',
        wrapBase64(encodeBase64Utf8(htmlBody)),
        '',
        `--${boundary}--`,
        ''
    );

    return {
        raw: headers.join('\r\n'),
        messageId,
    };
}

export default {
    async fetch(request: Request, env: Env): Promise<Response> {
        if (request.method !== 'POST') {
            return Response.json({ ok: false, error: 'Method not allowed' }, { status: 405 });
        }
        try {
            const payload = (await request.json()) as LeadEmailPayload;
            const phoneDigits = String(payload?.phone || '').replace(/\D+/g, '');
            if (!payload?.name || phoneDigits.length < 10) {
                return Response.json({ ok: false, error: 'Invalid lead payload' }, { status: 400 });
            }

            const { raw, messageId } = buildRawMimeEmail(payload);
            const emailMsg = new EmailMessage(FROM_EMAIL, TO_EMAIL, raw);
            const sendResult = await env.SEND_LEAD_EMAIL.send(emailMsg);

            return Response.json({
                ok: true,
                channel: 'cloudflare-email',
                messageId: sendResult && typeof sendResult === 'object' && 'messageId' in sendResult ? sendResult.messageId : messageId,
            });
        } catch (err) {
            return Response.json(
                {
                    ok: false,
                    channel: 'cloudflare-email',
                    error: err instanceof Error ? err.message : 'Email send failed',
                },
                { status: 502 }
            );
        }
    },
};
