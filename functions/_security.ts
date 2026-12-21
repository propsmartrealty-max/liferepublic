export const TRUSTED_HOST_PATTERNS = [
    /^https:\/\/life-republic\.in$/i,
    /^https:\/\/www\.life-republic\.in$/i,
    /^https:\/\/[a-z0-9-]+\.liferepublic\.pages\.dev$/i,
    /^http:\/\/localhost:\d+$/i,
    /^http:\/\/127\.0\.0\.1:\d+$/i,
];

export function isTrustedOrigin(origin: string | null): boolean {
    if (!origin) return false;
    return TRUSTED_HOST_PATTERNS.some((re) => re.test(origin));
}

export function resolveCorsOrigin(request: Request, allowWildcard = false): string {
    const origin = request.headers.get('Origin');
    if (origin && isTrustedOrigin(origin)) {
        return origin;
    }
    return allowWildcard ? '*' : 'https://life-republic.in';
}

export function verifySameOriginRequest(request: Request): boolean {
    const origin = request.headers.get('Origin');
    const referer = request.headers.get('Referer');
    const secFetchSite = request.headers.get('Sec-Fetch-Site');

    if (origin) {
        return isTrustedOrigin(origin);
    }
    if (referer) {
        try {
            return isTrustedOrigin(new URL(referer).origin);
        } catch {
            return false;
        }
    }
    return secFetchSite === 'same-origin';
}

export function buildApiHeaders(corsOrigin: string, methods: string, cacheControl = 'no-store, max-age=0'): Record<string, string> {
    return {
        'Content-Type': 'application/json; charset=utf-8',
        'Access-Control-Allow-Origin': corsOrigin,
        'Access-Control-Allow-Methods': methods,
        'Access-Control-Allow-Headers': 'Content-Type, Accept, Authorization',
        'Vary': 'Origin',
        'Cache-Control': cacheControl,
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'X-Robots-Tag': 'noindex, nofollow',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
    };
}

export async function readBoundedJson(
    request: Request,
    maxBytes = 16 * 1024
): Promise<{ ok: true; data: Record<string, unknown> } | { ok: false; status: number; error: string }> {
    const contentLengthHeader = request.headers.get('Content-Length');
    if (contentLengthHeader) {
        const declaredLength = Number(contentLengthHeader);
        if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
            return { ok: false, status: 413, error: 'Request payload exceeds size limit.' };
        }
    }

    const rawText = await request.text();
    const byteLength = new TextEncoder().encode(rawText).byteLength;
    if (byteLength > maxBytes) {
        return { ok: false, status: 413, error: 'Request payload exceeds size limit.' };
    }
    if (!rawText.trim()) {
        return { ok: true, data: {} };
    }

    try {
        const parsed: unknown = JSON.parse(rawText);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
            return { ok: false, status: 400, error: 'Request body must be a JSON object.' };
        }
        return { ok: true, data: parsed as Record<string, unknown> };
    } catch {
        return { ok: false, status: 400, error: 'Invalid JSON request body.' };
    }
}

export function cleanTextField(value: unknown, maxLen: number): string {
    if (typeof value !== 'string') return '';
    return value
        .replace(/[\r\n\t\x00-\x1F\x7F]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, maxLen);
}

export function normalizePhoneDigits(value: unknown): string {
    if (typeof value !== 'string' && typeof value !== 'number') return '';
    return String(value).replace(/\D+/g, '').slice(0, 15);
}

export function isValidPhoneDigits(digits: string): boolean {
    if (digits.length < 10 || digits.length > 15) return false;
    if (/^(\d)\1+$/.test(digits)) return false;
    if (digits === '1234567890' || digits === '0123456789' || digits === '9876543210') return false;
    return true;
}

export function isPlausibleEmail(email: string): boolean {
    if (!email) return true;
    return email.length <= 160 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}
