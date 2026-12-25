export const VERIFIED_CONTENT_DATE = '2026-12-23';
export const VERIFIED_CONTENT_LABEL = 'December 23, 2026';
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

/**
 * Keeps page <title> values <= 62 characters without cutting mid-phrase or repeating "Life Republic".
 */
export function formatSerpTitle(headline: string, defaultSuffix: string = ' | Life Republic Hinjewadi'): string {
    const clean = headline.replace(/\s+/g, ' ').trim();
    const hasBrand = /life republic/i.test(clean);
    const hasHinjewadi = /hinjewadi/i.test(clean);

    let suffix = defaultSuffix;
    if (hasBrand && /life republic/i.test(defaultSuffix)) {
        suffix = hasHinjewadi ? ' | Pune' : ' | Hinjewadi Pune';
    } else if (hasHinjewadi && /hinjewadi/i.test(defaultSuffix) && !hasBrand) {
        suffix = ' | Life Republic';
    }

    if (clean.length <= 60) {
        if (clean.length + suffix.length <= 62) {
            return clean + suffix;
        }
        if (hasBrand) {
            return clean;
        }
    }

    // Prefer clean architectural clause before ":" when length fits naturally
    const colonIdx = clean.indexOf(':');
    if (colonIdx >= 22 && colonIdx <= 58) {
        const beforeColon = clean.slice(0, colonIdx).trim();
        const colonSuffix = /life republic/i.test(beforeColon)
            ? (/hinjewadi/i.test(beforeColon) ? ' | Pune' : ' | Hinjewadi')
            : suffix;
        if (beforeColon.length + colonSuffix.length <= 62) {
            return beforeColon + colonSuffix;
        }
        return beforeColon;
    }

    const maxLead = Math.max(24, 62 - suffix.length);
    const sub = clean.slice(0, maxLead);
    const lastSpace = sub.lastIndexOf(' ');
    const lead = (lastSpace > 18 ? sub.slice(0, lastSpace) : sub)
        .replace(/(?:\s+(?:vs|and|or|for|of|in|on|at|to|from|the|with|by|\d+))+$/i, '')
        .replace(/[\s|:@&,\-]+$/, '');
    return lead + suffix;
}
