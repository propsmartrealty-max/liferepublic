export interface AttributionContext {
    gclid?: string;
    fbclid?: string;
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    utm_term?: string;
    entry_page?: string;
    referrer_host?: string;
    shortlisted_clusters?: string[];
}

const ATTR_KEY = 'lr_attribution_v1';
const SHORTLIST_KEY = 'lr_shortlist_clusters_v1';

/** Capture non-PII ad/search attribution & shortlisted buyer clusters in sessionStorage only. */
export function captureAttributionContext(): AttributionContext {
    if (typeof window === 'undefined') return {};
    try {
        const existingRaw = window.sessionStorage?.getItem(ATTR_KEY);
        const existing: AttributionContext = existingRaw ? JSON.parse(existingRaw) : {};
        const params = new URLSearchParams(window.location.search);

        const gclid = params.get('gclid')?.trim() || existing.gclid;
        const fbclid = params.get('fbclid')?.trim() || existing.fbclid;
        const utm_source = params.get('utm_source')?.trim() || existing.utm_source;
        const utm_medium = params.get('utm_medium')?.trim() || existing.utm_medium;
        const utm_campaign = params.get('utm_campaign')?.trim() || existing.utm_campaign;
        const utm_term = params.get('utm_term')?.trim() || existing.utm_term;
        const entry_page = existing.entry_page || window.location.pathname;

        let referrer_host = existing.referrer_host;
        if (!referrer_host && document.referrer) {
            try {
                const refUrl = new URL(document.referrer);
                if (refUrl.hostname && !refUrl.hostname.includes('life-republic.in')) {
                    referrer_host = refUrl.hostname;
                }
            } catch {
                // Ignore invalid referrer
            }
        }

        const next: AttributionContext = {
            ...(gclid ? { gclid } : {}),
            ...(fbclid ? { fbclid } : {}),
            ...(utm_source ? { utm_source } : {}),
            ...(utm_medium ? { utm_medium } : {}),
            ...(utm_campaign ? { utm_campaign } : {}),
            ...(utm_term ? { utm_term } : {}),
            entry_page,
            ...(referrer_host ? { referrer_host } : {}),
        };
        window.sessionStorage?.setItem(ATTR_KEY, JSON.stringify(next));
        return { ...next, shortlisted_clusters: getShortlistedClusters() };
    } catch {
        return {};
    }
}

export function getShortlistedClusters(): string[] {
    if (typeof window === 'undefined') return [];
    try {
        const raw = window.sessionStorage?.getItem(SHORTLIST_KEY);
        const arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr.filter((x): x is string => typeof x === 'string').slice(0, 6) : [];
    } catch {
        return [];
    }
}

export function toggleShortlistedCluster(clusterId: string): string[] {
    if (typeof window === 'undefined' || !clusterId) return [];
    const current = getShortlistedClusters();
    const next = current.includes(clusterId)
        ? current.filter((x) => x !== clusterId)
        : [clusterId, ...current].slice(0, 6);
    try {
        window.sessionStorage?.setItem(SHORTLIST_KEY, JSON.stringify(next));
        window.dispatchEvent(new CustomEvent('lr-shortlist-updated', { detail: next }));
    } catch {
        // Ignore storage limitations
    }
    return next;
}
