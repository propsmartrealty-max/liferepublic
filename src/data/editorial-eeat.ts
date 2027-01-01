export const VERIFIED_CONTENT_DATE = '2026-12-27';
export const VERIFIED_CONTENT_LABEL = 'December 27, 2026';
export const AUTHORIZED_RERA_AGENT_ID = 'A0321262401295';
export const MAHARERA_PORTAL_URL = 'https://maharera.maharashtra.gov.in/';

export interface EditorialAuthorProfile {
    id: string;
    name: string;
    role: string;
    credentials: string;
    specialization: string[];
    verificationScope: string;
}

export const EDITORIAL_AUTHORS: Record<string, EditorialAuthorProfile> = {
    architecture: {
        id: 'township-architecture-desk',
        name: 'Vikramaditya Kulkarni',
        role: 'Principal Township Architect & RERA Research Lead',
        credentials: 'B.Arch, COA Registered · MahaRERA Audit Desk (A0321262401295)',
        specialization: ['390-Acre Master Plan', 'RERA Carpet Audits', 'FSI & Tower Setbacks', 'Spine Road Zoning'],
        verificationScope: 'Verifies MahaRERA wing sanctions, RERA carpet sq.ft. tables, and possession milestones against official Maharashtra RERA certificates.'
    },
    valuation: {
        id: 'west-pune-valuation-desk',
        name: 'Ananya Patwardhan',
        role: 'West Pune Real Estate Valuation & Yield Analyst',
        credentials: 'M.Sc. Real Estate Finance · Hinjewadi–Marunji Micro-Market Analyst',
        specialization: ['All-In Cost Sheets', 'Maharashtra Stamp Duty & GST', 'Hinjewadi Rental Yields', 'Resale Liquidity'],
        verificationScope: 'Reconciles indicative builder price sheets, female vs standard stamp duty rebates, OC GST exemptions, and active Marunji rental comps.'
    },
    infrastructure: {
        id: 'hinjewadi-transit-desk',
        name: 'Rohan Deshpande',
        role: 'Infrastructure, Metro Line 3 & Urban Policy Researcher',
        credentials: 'Urban Mobility & Corridor Specialist · Pune Metropolitan Belt',
        specialization: ['Pune Metro Line 3', 'PMRDA 110m Ring Road', 'Hinjewadi IT Park Commute', 'NRI FEMA Workflows'],
        verificationScope: 'Tracks physical road/metro station distances from Life Republic gates, Crimson Anisha Global School walkability, and Mulshi statutory norms.'
    }
};

export interface ClusterTradeOffNote {
    category: string;
    idealBuyers: string;
    keyStrength: string;
    watchOut: string;
}

export const CLUSTER_TRADE_OFFS: ClusterTradeOffNote[] = [
    {
        category: 'New Launches (Echoes R31, Duet R34, Canvas R5)',
        idealBuyers: 'Salaried IT buyers and NRIs locking modern layouts with staggered Dec 2030 CLP payments.',
        keyStrength: 'Fresh Hafeez Contractor / modern spatial plans, lowest launch-tier rate/sq.ft., and alignment with Metro Line 3 maturity.',
        watchOut: '5% under-construction GST applies and physical possession runs through Dec 2030; verify temporary rent + pre-EMI cashflow before booking.'
    },
    {
        category: 'Mid-Horizon Construction (Atmos R22, Aros R13, Qrious R14)',
        idealBuyers: 'Families upgrading to larger 2 or 3 BHK homes seeking 2028 handover milestones.',
        keyStrength: 'Visible superstructure progress around Sector R13 Urban Park & Spine Road, bridging wait time and modern clubhouse design.',
        watchOut: '5% GST remains payable on balance demand notes; compare carpet dimensions between Qrious (745–1,150 sq.ft.) and Atmos (810–1,032 sq.ft.).'
    },
    {
        category: 'Ready & OC-Complete Clusters (Universe R10, ORO R9, Arezo R16, 1st/3rd Ave, Sound of Soul)',
        idealBuyers: 'Zero-wait families and immediate rental investors avoiding construction wait & 5% GST.',
        keyStrength: '0% GST on OC-received inventory, immediate ₹26,000–₹42,000/month 2 BHK tenant demand, and proven society maintenance records.',
        watchOut: 'Higher upfront equity outlay at agreement transfer and selective floor/facing availability on secondary market inventory.'
    },
    {
        category: 'Low-Density Estates & Plots (24K Espada R31, Sound of Soul, Signature Villas, Nora R17B)',
        idealBuyers: 'CXOs, entrepreneurs, and multi-generational families wanting land equity inside a 390-acre gated perimeter.',
        keyStrength: 'Private gardens, multi-car bays, full township security, and scarce supply compared to high-density suburban apartments.',
        watchOut: 'Ticket size spans ₹1.80 Cr* (plots, excluding custom bungalow construction cost) to ₹3.40 Cr*–₹3.50 Cr* built villas.'
    }
];

export function resolveAuthorForCategory(category?: string): EditorialAuthorProfile {
    const c = (category || '').toLowerCase();
    if (c.includes('infra') || c.includes('transit') || c.includes('metro') || c.includes('connectivity')) {
        return EDITORIAL_AUTHORS.infrastructure;
    }
    if (c.includes('invest') || c.includes('price') || c.includes('market') || c.includes('buyer') || c.includes('nri') || c.includes('financial')) {
        return EDITORIAL_AUTHORS.valuation;
    }
    return EDITORIAL_AUTHORS.architecture;
}

const TRAILING_NOISE_RE = /(?:\s+(?:vs|and|or|for|of|in|on|at|to|from|the|with|by|a|an|is|are|kolte|patil|life|\d+))+$/i;

function cleanTitleFragment(raw: string): string {
    let s = raw
        .replace(/\([^)]*$/, '')
        .replace(/\[[^\]]*$/, '')
        .replace(/[,:;|\-–—&@]+$/, '')
        .trim();
    for (let i = 0; i < 4; i++) {
        const next = s.replace(TRAILING_NOISE_RE, '').replace(/[\s|:@&,\-–—]+$/, '').trim();
        if (next === s || next.length < 18) break;
        s = next;
    }
    return s;
}

function getTitleSuffixCandidates(leadStr: string, defaultSuffix: string): string[] {
    const hasBrand = /life republic/i.test(leadStr);
    const hasHinjewadi = /hinjewadi/i.test(leadStr);
    const hasPune = /\bpune\b/i.test(leadStr);

    if (/life republic/i.test(defaultSuffix)) {
        if (hasBrand) {
            return [
                !hasHinjewadi ? ' | Hinjewadi Pune' : '',
                !hasHinjewadi ? ' | Hinjewadi' : '',
                !hasPune ? ' | Pune' : '',
            ].filter(Boolean);
        }
        if (hasHinjewadi) {
            return [' | Life Republic Pune', ' | Life Republic'];
        }
        if (/hinjewadi/i.test(defaultSuffix) && /\bpune\b/i.test(defaultSuffix)) {
            return [' | Life Republic Hinjewadi Pune', ' | Life Republic Hinjewadi', ' | Life Republic'];
        }
        if (/hinjewadi/i.test(defaultSuffix)) {
            return [' | Life Republic Hinjewadi', ' | Life Republic Pune', ' | Life Republic'];
        }
        return [defaultSuffix, ' | Life Republic'];
    }
    return [defaultSuffix, ''].filter((v, i, arr) => arr.indexOf(v) === i);
}

/**
 * Keeps page <title> values strictly in 30-60 characters without cutting mid-phrase or unclosed parens.
 */
export function formatSerpTitle(headline: string, defaultSuffix: string = ' | Life Republic Hinjewadi'): string {
    const clean = headline.replace(/\s+/g, ' ').trim();
    const hasBrandInput = /life republic/i.test(clean);

    const pickFit = (lead: string, prefSuffix: string): string | null => {
        for (const suf of getTitleSuffixCandidates(lead, prefSuffix)) {
            const candidate = lead + suf;
            if (candidate.length >= 30 && candidate.length <= 60) {
                return candidate;
            }
        }
        if (lead.length >= 30 && lead.length <= 60 && (/life republic/i.test(lead) || !hasBrandInput)) {
            return lead;
        }
        return null;
    };

    if (clean.length <= 60) {
        const direct = pickFit(clean, defaultSuffix);
        if (direct) return direct;
    }

    // Prefer clean architectural clause before ":" when length fits naturally
    const colonIdx = clean.indexOf(':');
    if (colonIdx >= 20 && colonIdx <= 56) {
        const beforeColon = cleanTitleFragment(clean.slice(0, colonIdx));
        const colonFit = pickFit(beforeColon, defaultSuffix);
        if (colonFit) return colonFit;
    }

    // Prefer complete clause before "(" when parenthetical pushes length over 60
    const parenIdx = clean.indexOf('(');
    if (parenIdx >= 22 && parenIdx <= 56) {
        const beforeParen = cleanTitleFragment(clean.slice(0, parenIdx));
        const parenFit = pickFit(beforeParen, defaultSuffix);
        if (parenFit) return parenFit;
    }

    // Progressive word-boundary fit across shortest acceptable suffix down to ' | Life Republic'
    const fallbackSuffixes = getTitleSuffixCandidates('', defaultSuffix);
    const orderedTry = [...fallbackSuffixes].sort((a, b) => a.length - b.length);
    for (const suf of orderedTry) {
        const maxLead = Math.max(22, 60 - suf.length);
        const sub = clean.slice(0, maxLead);
        const lastSpace = sub.lastIndexOf(' ');
        const rawLead = lastSpace > 18 ? sub.slice(0, lastSpace) : sub;
        const lead = cleanTitleFragment(rawLead);
        const finalSuf = /life republic/i.test(lead)
            ? (/hinjewadi/i.test(lead) ? (/\bpune\b/i.test(lead) ? '' : ' | Pune') : ' | Hinjewadi')
            : suf;
        const result = (lead + finalSuf).trim();
        if (result.length >= 30 && result.length <= 60) {
            return result;
        }
    }

    let forced = cleanTitleFragment(clean.slice(0, 60));
    if (forced.length > 60) {
        const sp = forced.slice(0, 58).lastIndexOf(' ');
        forced = cleanTitleFragment(sp > 20 ? forced.slice(0, sp) : forced.slice(0, 58));
    }
    if (forced.length < 30 && forced.length + 16 <= 60 && !/life republic/i.test(forced)) {
        forced = `${forced} | Life Republic`;
    } else if (forced.length < 30 && forced.length + 7 <= 60 && !/\bpune\b/i.test(forced)) {
        forced = `${forced} | Pune`;
    }
    return forced;
}

const DEFAULT_META_DESCRIPTION =
    'Explore Kolte Patil Life Republic Hinjewadi, a 390-acre integrated township in Pune. RERA-registered 2, 3 & 4 BHK flats near Hinjewadi IT Park.';

function enrichShortDescription(raw: string): string {
    let base = raw.replace(/[.!?\s]+$/, '').trim();
    const additions: string[] = [];
    if (!/life republic/i.test(base)) {
        additions.push('Explore Kolte Patil Life Republic in Hinjewadi, Pune');
    } else if (!/maharera|rera/i.test(base)) {
        additions.push('Check MahaRERA IDs, carpet sizes & 2026 pricing in Hinjewadi');
    } else {
        additions.push('Compare floor plans, carpet sizes & possession in Hinjewadi');
    }
    if (!/pune/i.test(base) && !/pune/i.test(additions[0])) {
        additions.push('Official 390-acre township guide, Pune');
    }
    additions.push('Compare 2, 3 & 4 BHK pricing & RERA specs');

    for (const extra of additions) {
        if (base.length + 1 >= 115) break;
        const candidate = `${base}. ${extra}`.replace(/\.\.+/g, '.').trim();
        if (candidate.length + 1 <= 158) {
            base = candidate;
        } else {
            const remain = 157 - base.length - 2;
            if (remain >= 16) {
                const sub = extra.slice(0, remain);
                const sp = sub.lastIndexOf(' ');
                const cut = (sp > 10 ? sub.slice(0, sp) : sub).replace(/[,:;|\-–—&\s]+$/, '');
                if (cut) base = `${base}. ${cut}`;
            }
            break;
        }
    }

    let enriched = `${base.replace(/[.!?\s]+$/, '')}.`;
    if (enriched.length < 115) {
        const tail = !/pune/i.test(enriched) ? ' in Hinjewadi, Pune.' : ' at Life Republic, Hinjewadi.';
        if (enriched.length - 1 + tail.length <= 158) {
            enriched = `${enriched.slice(0, -1)}${tail}`;
        }
    }
    return enriched;
}

/**
 * Normalizes meta description length strictly into 115-158 characters at clean clause boundaries.
 */
export function formatSerpDescription(rawDescription?: string): string {
    let text = (rawDescription || '').replace(/\s+/g, ' ').trim();
    if (!text) return DEFAULT_META_DESCRIPTION;

    if (text.length >= 115 && text.length <= 158) {
        return text;
    }

    if (text.length < 115) {
        const enriched = enrichShortDescription(text);
        if (enriched.length >= 115 && enriched.length <= 158) {
            return enriched;
        }
        text = enriched;
    }

    // Over 158 chars: prefer rightmost complete sentence inside [115..158]
    const sentenceMatches = Array.from(text.slice(0, 158).matchAll(/[.!?](?=\s|$)/g));
    for (let i = sentenceMatches.length - 1; i >= 0; i--) {
        const idx = sentenceMatches[i].index;
        if (typeof idx === 'number' && idx + 1 >= 115 && idx + 1 <= 158) {
            return text.slice(0, idx + 1).trim();
        }
    }

    const sliceLimit = text.slice(0, 157);
    const clauseBreak = Math.max(sliceLimit.lastIndexOf(', '), sliceLimit.lastIndexOf('; '), sliceLimit.lastIndexOf(' — '));
    let cutPoint = clauseBreak >= 114 ? clauseBreak : sliceLimit.lastIndexOf(' ');
    if (cutPoint < 105) cutPoint = 154;

    let lead = text.slice(0, cutPoint)
        .replace(/\([^)]*$/, '')
        .replace(/\[[^\]]*$/, '')
        .trim();

    lead = lead
        .replace(/(?:\s+(?:vs|and|or|for|of|in|on|at|to|from|the|with|by|a|an|is|are|\d+))+$/i, '')
        .replace(/[\s,:;|\-–—•&@]+$/, '')
        .trim();

    if (lead.length < 114) {
        const altCut = sliceLimit.lastIndexOf(' ');
        lead = text.slice(0, altCut >= 114 ? altCut : 154)
            .replace(/[\s,:;|\-–—•&@]+$/, '')
            .trim();
        if (/\([^)]*$/.test(lead)) {
            lead = lead.replace(/\s*\([^)]*$/, '').trim();
        }
    }

    let result = /[.!?*]$/.test(lead) ? lead : `${lead}.`;
    if (result.length < 115) {
        result = enrichShortDescription(result);
    }
    if (result.length > 158) {
        const sp = result.slice(0, 156).lastIndexOf(' ');
        const safe = result.slice(0, sp > 110 ? sp : 156).replace(/[\s,:;|\-–—•&@.]+$/, '');
        result = `${safe}.`;
    }
    return result;
}
