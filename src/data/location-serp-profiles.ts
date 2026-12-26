import { ALL_ECOSYSTEM_PROJECTS, type EcosystemProjectProfile } from './ecosystem-content';

export interface LocationSERPProfile {
    question: string;
    answer: string;
    facts: { label: string; value: string }[];
    pros: string[];
    considerations: string[];
    primaryCta?: { label: string; to: string };
    secondaryCta?: { label: string; to: string };
    showCostMatcher: boolean;
    faqs: { question: string; answer: string }[];
}

export function matchClustersForLocationSlug(slug: string = ''): EcosystemProjectProfile[] {
    const s = slug.toLowerCase();

    const directMatches = ALL_ECOSYSTEM_PROJECTS.filter((p) => {
        if (s.includes('echoes') || s.includes('r31')) return p.id === 'echoes' || p.id === '24k-espada';
        if (s.includes('canvas') || s.includes('r5')) return p.id === 'canvas';
        if (s.includes('duet') || s.includes('r34')) return p.id === 'duet';
        if (s.includes('qrious') || s.includes('r14') || s.includes('smart-homes')) return p.id === 'qrious' || p.id === 'universe';
        if (s.includes('atmos') || s.includes('r22') || s.includes('22nd-avenue')) return p.id === 'atmos';
        if (s.includes('aros') || s.includes('r13')) return p.id === 'aros';
        if (s.includes('universe') || s.includes('r10')) return p.id === 'universe';
        if (s.includes('oro-avenue') || s.includes('r9')) return p.id === 'oro-avenue';
        if (s.includes('arezo') || s.includes('r16') || s.includes('16th-avenue')) return p.id === 'arezo';
        if (s.includes('i-tower') || s.includes('r7') || s.includes('7th-avenue')) return p.id === 'i-tower';
        if (s.includes('first-avenue') || s.includes('-r1-')) return p.id === 'first-avenue';
        if (s.includes('3rd-avenue') || s.includes('r3')) return p.id === '3rd-avenue' || p.id === 'canvas';
        if (s.includes('24k') || s.includes('espada') || s.includes('row-house')) return p.tags.includes('row-house') || p.tags.includes('villa');
        if (s.includes('sound-of-soul') || s.includes('r17a') || s.includes('17th-avenue')) return p.id === 'sound-of-soul' || p.id === 'nora';
        if (s.includes('nora') || s.includes('r17b') || s.includes('r17') || s.includes('plot')) return p.id === 'nora';
        if (s.includes('ready') || s.includes('resale')) return p.status === 'Ready to Move' || p.status === 'Sold Out / Resale';
        if (s.includes('new-launch') || s.includes('under-construction')) return p.status === 'New Launch' || p.status === 'Active';
        if (s.includes('under-60') || s.includes('under-80') || s.includes('under-1-crore') || s.includes('affordable')) {
            return p.tags.includes('2bhk');
        }
        if (s.includes('luxury') || s.includes('penthouse')) return p.tags.includes('3bhk') || p.tags.includes('4bhk');
        return false;
    });

    if (directMatches.length >= 4) return directMatches.slice(0, 8);

    const priorityDefaults = ALL_ECOSYSTEM_PROJECTS.filter((p) =>
        ['duet', 'echoes', 'qrious', 'atmos', 'aros', 'canvas', '24k-espada', 'nora'].includes(p.id)
    );
    const merged = [...directMatches];
    for (const item of priorityDefaults) {
        if (!merged.some((m) => m.id === item.id)) {
            merged.push(item);
        }
    }
    return merged.slice(0, 8);
}

export function buildLocationSERPProfile(
    slug: string = '',
    title: string,
    clusters: EcosystemProjectProfile[]
): LocationSERPProfile {
    const s = slug.toLowerCase();
    const cleanTitle = title.split('|')[0].trim();
    const topCluster = clusters[0] || ALL_ECOSYSTEM_PROJECTS[0];

    const showCostMatcher =
        s.includes('price') ||
        s.includes('under-') ||
        s.includes('affordable') ||
        s.includes('new-launch') ||
        s.includes('ready-possession') ||
        s.includes('resale') ||
        s.includes('investment') ||
        s.includes('nri');

    if (s.includes('price')) {
        return {
            question: 'What Is the Complete 2026 Price List Across All 16 Sectors of Kolte Patil Life Republic?',
            answer: 'Kolte Patil Life Republic pricing starts from ₹78L*–₹79L* for 2 BHK homes in Duet (R34) and Universe/ORO resale, ₹85L*–₹1.05 Cr* for Echoes 2 & 2.5 BHK (R31), ₹1.15 Cr*–₹1.89 Cr* for 3 BHK towers (Atmos R22, Canvas R5), and ₹2.90 Cr*–₹3.50 Cr* for row houses & villas. Zero 1 BHK apartments exist.',
            facts: [
                { label: '2 BHK Starting', value: '₹78L* – ₹92L*' },
                { label: '3 BHK Range', value: '₹1.15 Cr* – ₹1.89 Cr*' },
                { label: '4 BHK & Row Villas', value: '₹2.59 Cr* – ₹3.50 Cr*' },
                { label: 'NA Bungalow Plots', value: 'From ₹1.80 Cr* (R17B)' },
            ],
            pros: [
                'Clear RERA carpet vs agreement pricing across 16 sectors with bank APF (SBI/HDFC/ICICI)',
                'Multiple statutory tax options: 0% GST on OC resale vs construction-linked slabs on Dec 2030 towers'
            ],
            considerations: [
                'Indicative base agreement prices exclude 5% UC GST, Mulshi stamp duty (6%–7%), registration (₹30,000), and floor-rise/PLC'
            ],
            primaryCta: { label: 'Open Full 16-Sector Price Artifact', to: '/artifacts/kolte-patil-life-republic-all-16-projects-price-carpet-matrix-2026' },
            secondaryCta: { label: 'Compare 2 BHK Floor Plans', to: '/2-bhk-flats-in-hinjewadi' },
            showCostMatcher: true,
            faqs: [
                {
                    question: 'Which cluster has the lowest price inside Kolte Patil Life Republic in 2026?',
                    answer: 'Among active developer launches, Duet (Sector R34) offers 2 BHK Eterna homes starting ₹79 Lakhs* (740 sq.ft. carpet), while completed Sector R10 The Universe and ORO Avenue resale units benchmark from ₹78 Lakhs*.'
                },
                {
                    question: 'Is there any 1 BHK flat available in Kolte Patil Life Republic?',
                    answer: 'No. Zero 1 BHK units are planned in Kolte Patil Life Republic. The smallest layout is a spacious 2 BHK residence starting around 560–740 sq.ft. RERA carpet.'
                },
                {
                    question: 'What is the stamp duty and GST rate at Life Republic Marunji?',
                    answer: 'Under-construction launches carry 5% GST whereas OC-completed resales attract 0% GST. Maharashtra stamp duty in Taluka Mulshi is ~7% for male owners and ~6% for eligible sole female owners, plus capped ₹30,000 registration.'
                },
                {
                    question: 'Does Kolte Patil offer flexible payment plans for 2028–2030 launches?',
                    answer: 'Yes. New launches like Echoes (R31), Duet (R34), Canvas (R5), and Qrious (R14) offer standard MahaRERA Construction-Linked Plans (CLP) alongside milestone schemes at the official sales gallery.'
                }
            ]
        };
    }

    if (s.includes('master-plan')) {
        return {
            question: 'How Is the 390-Acre Kolte Patil Life Republic Master Plan Divided Into 16 Sectors?',
            answer: 'Master-planned with Ar. Hafeez Contractor along Survey No. 74 Marunji–Hinjewadi, Life Republic dedicates 70% terrain to open greenery around a 3.5-acre Central Urban Park and 150-ft Spine Road. Sectors R1–R16 house established communities (First Ave, 3rd Ave, i-Towers, ORO, Universe, Arezo), while R5, R13, R14, R17B, R22, R31, and R34 host active launches and estates.',
            facts: [
                { label: 'Total Land Area', value: '390+ Acres' },
                { label: 'Open Landscape', value: '70% Green Reserve' },
                { label: 'Internal Arterial Road', value: '150-ft Concrete Spine' },
                { label: 'Master Clusters', value: '16 Residential Sectors' },
            ],
            pros: [
                'Traffic separation: heavy commuting stays on the 150-ft Spine Road away from podium gardens',
                'Operational school (Crimson Anisha Global), 2.5 MLD STP, 750 kW solar grid, and captive fire station'
            ],
            considerations: [
                'Choosing between Sector R1–R5 (school & retail gate convenience) vs Sector R13/R31 (quieter central park adjacency)'
            ],
            primaryCta: { label: 'Read Full 390-Acre Master Plan Artifact', to: '/artifacts/kolte-patil-life-republic-master-plan-390-acre-sector-map' },
            secondaryCta: { label: 'Explore Township Guide', to: '/township-guide' },
            showCostMatcher: false,
            faqs: [
                {
                    question: 'How many residential sectors are inside Kolte Patil Life Republic?',
                    answer: 'Life Republic encompasses 16 distinct residential sectors and avenues (from Sector R1 First Avenue and R5 Canvas through R31 Echoes/Espada and R34 Duet).'
                },
                {
                    question: 'Where is Crimson Anisha Global School located in the master layout?',
                    answer: 'Crimson Anisha Global School sits inside the gated perimeter adjacent to First Avenue (R1), 3rd Avenue (R3), and Canvas (R5), enabling safe walkability without crossing public highways.'
                },
                {
                    question: 'Which sectors border the 3.5-acre Central Urban Park?',
                    answer: 'Aros (Sector R13) sits directly alongside the 4 km fitness spine and Urban Park greens, with Echoes (Sector R31) and Canvas (Sector R5) enjoying rapid internal pathway access.'
                },
                {
                    question: 'How does the township reach Hinjewadi Phase 1 and Phase 3?',
                    answer: 'Residents exit via the 150-ft Spine Road toward Marunji–Hinjewadi Phase 1 (~4.5 km / 5–10 mins) or connect directly toward Megapolis Phase 3 and PMRDA 110m Ring Road.'
                }
            ]
        };
    }

    if (s.includes('reviews')) {
        return {
            question: 'What Do 20,000+ Residents Say About Living in Kolte Patil Life Republic?',
            answer: 'Verified feedback across delivered sectors (First Avenue, 3rd Avenue, i-Towers, ORO Avenue, Arezo, The Universe) highlights 70% green open space, walk-to-school security at Crimson Anisha Global School, captive STP water reliability, and sub-10-minute drives to Hinjewadi IT Park Phase 1—balanced against peak-hour Marunji/Wakad feeder traffic outside township gates.',
            facts: [
                { label: 'Active Residents', value: '20,000+ Citizens' },
                { label: 'Delivered Occupancy', value: '90% – 95% (R1–R16)' },
                { label: 'Maintenance Cost', value: '₹2.50 – ₹3.50 / sq.ft.' },
                { label: '2 BHK Tenant Demand', value: '10–20 Day Lease Turnaround' },
            ],
            pros: [
                'Reliable on-site civic governance: 2.5 MLD water treatment & 750 kW solar reduce tanker reliance',
                'Self-contained campus retail, pharmacies, clinic, ATM, and children’s play avenues inside gates'
            ],
            considerations: [
                'Approach roads outside township gates near Wakad/Marunji junction experience IT peak-hour congestion; Metro Line 3 & Ring Road are actively relieving bottlenecks',
                'High-density sectors near commercial avenues are livelier than low-density pockets like Nora R17B or Espada R31'
            ],
            primaryCta: { label: 'Read Verified Resident Stories', to: '/testimonials' },
            secondaryCta: { label: 'Compare All 16 Clusters', to: '/projects' },
            showCostMatcher: false,
            faqs: [
                {
                    question: 'Is Kolte Patil Life Republic safe for children and senior citizens?',
                    answer: 'Yes. Multi-tier biometric/RFID entry gates, 24/7 QRT security patrols, internal traffic-calmed pathways, and a captive township fire station serve over 12,500 resident families.'
                },
                {
                    question: 'Are there water supply issues inside Life Republic?',
                    answer: 'Life Republic operates a dedicated 2.5 MLD Zero-Liquid-Discharge STP for recycled landscape irrigation paired with organized township water storage, insulating residents from the acute tanker issues seen in standalone Marunji buildings.'
                },
                {
                    question: 'How is the construction quality of Kolte Patil Life Republic towers?',
                    answer: 'Projects utilize aluminum formwork (Mivan/monolithic RCC) across high-rise towers, audited by institutional lenders (SBI, HDFC, ICICI) and backed by a decade of inhabited delivery across R1–R16.'
                },
                {
                    question: 'Is Life Republic good for rental income investment?',
                    answer: 'Yes. 2 BHK apartments consistently achieve 6.2%–7.1% gross rental yields (₹26,000–₹34,000/month) thanks to direct proximity to Infosys, Wipro, TCS, and Cognizant.'
                }
            ]
        };
    }

    if (s.includes('oro-avenue') || s.includes('3rd-avenue') || s.includes('avenue') || s.includes('sector-') || s.includes('r7') || s.includes('r9') || s.includes('r13') || s.includes('r17') || s.includes('r22') || s.includes('r31') || s.includes('r34') || s.includes('r5') || s.includes('r10') || s.includes('r14') || s.includes('r16')) {
        return {
            question: `What Are the Carpet Areas, Prices & MahaRERA Details for ${cleanTitle}?`,
            answer: `${topCluster.name} (${topCluster.sector}) inside Kolte Patil Life Republic offers ${topCluster.typologyLabel} spanning ${topCluster.carpetRange} RERA carpet from ${topCluster.price}. Registered under MahaRERA ${topCluster.rera} (${topCluster.status}, possession ${topCluster.possession}), residents connect directly to the 150-ft Spine Road, Crimson Anisha Global School, and 3.5-acre Central Urban Park.`,
            facts: [
                { label: 'MahaRERA Number', value: topCluster.rera },
                { label: 'RERA Carpet', value: topCluster.carpetRange },
                { label: 'Starting Price', value: topCluster.price },
                { label: 'Possession Target', value: topCluster.possession },
            ],
            pros: [
                topCluster.idealFor,
                `Rental benchmark: ${topCluster.rentalRange} with ${topCluster.connectivityHighlight}`
            ],
            considerations: [
                topCluster.status === 'Ready to Move' || topCluster.status === 'Sold Out / Resale'
                    ? 'Secondary resale availability varies by floor/wing; ready OC units enjoy 0% construction GST'
                    : `Under-construction MahaRERA delivery (${topCluster.possession}); compare carpet efficiency against sister Life Republic clusters`
            ],
            primaryCta: { label: `Open Official ${topCluster.name} Monograph`, to: `/projects/${topCluster.slug}` },
            secondaryCta: { label: `${topCluster.name} Technical Spec Dossier`, to: `/artifacts/${topCluster.artifactSlug}` },
            showCostMatcher: true,
            faqs: topCluster.faqs.slice(0, 4)
        };
    }

    return {
        question: `Why Buyers Searching "${cleanTitle}" Choose Kolte Patil Life Republic Hinjewadi`,
        answer: `Located along the Marunji–Hinjewadi IT corridor (~4.5 km from Phase 1), Kolte Patil Life Republic offers ${topCluster.name}, ${clusters[1]?.name || 'Duet R34'}, and ${clusters[2]?.name || 'Canvas R5'} across 16 MahaRERA-registered sectors starting ₹78L*–₹79L* with Crimson Anisha Global School, Metro Line 3 access, and 70% green open space.`,
        facts: [
            { label: 'Township Scale', value: '390+ Acres · 16 Sectors' },
            { label: 'Price Band', value: '₹78L* – ₹3.50 Cr*' },
            { label: 'Hinjewadi Phase 1', value: '4.5 km (5–10 mins)' },
            { label: 'Rental Yield Band', value: '6.2% – 7.1% Gross' },
        ],
        pros: [
            '150-ft Spine Road separates township residences from narrow outside suburban lanes',
            'Choice of Ready OC (0% GST), June/Dec 2028 (Atmos/Aros/Qrious), or Dec 2030 launches (Echoes/Duet/Canvas)'
        ],
        considerations: [
            'Evaluate commute direction (Hinjewadi Phase 1 vs Wakad vs Expressway Gahunje) alongside family school needs before locking a sector'
        ],
        primaryCta: { label: 'Compare All 16 Clusters Matrix', to: '/artifacts/kolte-patil-life-republic-all-16-projects-price-carpet-matrix-2026' },
        secondaryCta: { label: 'Book VIP Sales Office Visit', to: '/life-republic-sales-office-hinjewadi' },
        showCostMatcher,
        faqs: [
            {
                question: `How does ${cleanTitle} compare with standalone apartments in Punawale or Wakad?`,
                answer: 'Unlike standalone single-plot societies that lack internal parks or footpaths, Kolte Patil Life Republic provides a 390-acre master-planned ecosystem with 70% open greens, an on-site K-12 global school, fire station, and dedicated STP/solar utilities.'
            },
            {
                question: 'What home configurations are available near Hinjewadi inside Life Republic?',
                answer: 'Buyers can choose 2 BHK (740–840 sq.ft.), 2.5 BHK study (963–978 sq.ft.), 3 BHK (1,007–1,496 sq.ft.), 3.5 & 4 BHK (1,710–2,023 sq.ft.), 4–5 BHK Row Villas (24K Espada & Sound of Soul), and Nora NA Bungalow Plots.'
            },
            {
                question: 'Are all residential sectors approved under MahaRERA?',
                answer: 'Yes. Every cluster holds independent MahaRERA registration (e.g., Echoes PM1261012502409, Canvas P52100077008, Duet P52100079424, Atmos P52100051765, Aros P52100047921).'
            },
            {
                question: 'How far is Pune Metro Line 3 and the Mumbai–Pune Expressway?',
                answer: 'Hinjewadi Metro Line 3 feeder access sits within 5–8 minutes via the Spine Road, while the Gahunje Mumbai–Pune Expressway interchange is roughly 8.5 km (12–15 minutes) away.'
            }
        ]
    };
}
