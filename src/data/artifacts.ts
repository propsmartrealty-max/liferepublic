import { ALL_ECOSYSTEM_PROJECTS, type EcosystemProjectFAQ } from './ecosystem-content';
import { CLUSTERS } from '../lib/clusters';
import { RERA_REGISTRY } from './rera';

export interface ArtifactTable {
    caption: string;
    headers: string[];
    rows: { cells: string[]; href?: string }[];
}

export interface ArtifactSection {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
}

export interface ResearchArtifact {
    slug: string;
    title: string;
    shortTitle: string;
    category: 'Master Plan & Pricing' | 'MahaRERA & Legal' | 'Floor Plans & Specs' | 'ROI, Transit & NRI' | 'Project Dossiers';
    updatedDate: string;
    summary: string;
    kpis: { label: string; value: string }[];
    table: ArtifactTable;
    sections: ArtifactSection[];
    relatedProjectSlug?: string;
    relatedFaqSlug?: string;
    relatedBlogSlug?: string;
    faqs: EcosystemProjectFAQ[];
}

const TOWNSHIP_ARTIFACTS: ResearchArtifact[] = [
    {
        slug: 'kolte-patil-life-republic-master-plan-390-acre-sector-map',
        title: 'Kolte Patil Life Republic 390-Acre Master Plan & All 16 Sectors Blueprint Artifact',
        shortTitle: '390-Acre Master Plan & 16 Sectors',
        category: 'Master Plan & Pricing',
        updatedDate: '2026-12-20',
        summary: 'Verified sector-by-sector spatial guide across Kolte Patil Life Republic Hinjewadi: Sector R1 through Sector R34 residences, 150-ft Spine Road, 3.5-acre Central Urban Park, and Crimson Anisha Global School.',
        kpis: [
            { label: 'Contiguous Land', value: '390+ Acres' },
            { label: 'Open Green Ratio', value: '70% Open Landscape' },
            { label: 'Residential Sectors', value: '16 Sectors (R1–R34)' },
            { label: 'Active Residents', value: '20,000+ Citizens' }
        ],
        table: {
            caption: 'Master Sector Allocation Matrix Inside Kolte Patil Life Republic Hinjewadi (2026)',
            headers: ['Project Name', 'Sector Code', 'Product Typology', 'Status', 'Possession'],
            rows: ALL_ECOSYSTEM_PROJECTS.map((p) => ({
                cells: [p.name, p.sector, p.typologyLabel, p.status, p.possession],
                href: `/projects/${p.slug}`
            }))
        },
        sections: [
            {
                heading: 'Zoning & Transit Spine Geometry',
                paragraphs: [
                    'Master-planned in collaboration with Ar. Hafeez Contractor, Kolte Patil Life Republic separates high-velocity vehicle transit onto its 150-foot concrete Spine Road while nesting residential enclaves around quiet landscaped podiums and the 3.5-acre Central Urban Park.',
                    'New residential launches—Echoes (Sector R31), Duet (Sector R34), Qrious (Sector R14), Atmos (Sector R22), Aros (Sector R13), and Canvas (Sector R5)—integrate directly onto mature campus water, solar, and security backbones already serving 12,500+ families.'
                ],
                bullets: [
                    'Education Belt: Crimson Anisha Global School walkable along Sector R3 / R5 avenues',
                    'Emergency Safety: On-campus government-recognized Township Fire Station & QRT patrol',
                    'Ecological Core: 3.5-Acre Central Urban Park + 4 km traffic-separated fitness & cycling loop'
                ]
            },
            {
                heading: 'Proven Delivery vs Future Growth Corridors',
                paragraphs: [
                    'Completed Sectors R1, R3, R7, R9, R10, and R16 validate construction durability and society maintenance over a decade of habitation. Meanwhile Sectors R5, R13, R14, R22, R31, and R34 unlock next-generation floor plans timed with Pune Metro Line 3 and the PMRDA 110m Ring Road.'
                ]
            }
        ],
        relatedFaqSlug: 'anisha-global-school-clubhouses-and-amenities',
        relatedBlogSlug: 'top-townships-in-pune-2026',
        faqs: [
            {
                question: 'How many residential sectors make up Kolte Patil Life Republic?',
                answer: 'The portfolio spans 16 distinct residential sectors and avenues (from Sector R1 First Avenue through Sector R34 Duet), covering apartments, row villas, and gated bungalow plots across 390+ acres.'
            },
            {
                question: 'Which sectors are closest to Crimson Anisha Global School and the Urban Park?',
                answer: 'First Avenue (R1), 3rd Avenue (R3), Canvas (R5), and Aros (R13) enjoy immediate 0-to-4-minute internal walking access to the school and Central Urban Park.'
            }
        ]
    },
    {
        slug: 'kolte-patil-life-republic-all-16-projects-price-carpet-matrix-2026',
        title: 'Kolte Patil Life Republic 2026 Price List & Carpet Area Matrix (All 16 Projects)',
        shortTitle: 'All 16 Projects Price & Carpet Ledger',
        category: 'Master Plan & Pricing',
        updatedDate: '2026-12-20',
        summary: 'Side-by-side indicative pricing, RERA carpet bands, rental estimates, and payment plan structures across every apartment, row house, villa, and NA plot inside Life Republic Hinjewadi.',
        kpis: [
            { label: '2 BHK Entry Price', value: '₹78L* – ₹92L*' },
            { label: '3 BHK Price Range', value: '₹1.15 Cr* – ₹1.89 Cr*' },
            { label: '4 & 5 BHK Estates', value: '₹2.59 Cr* – ₹3.50 Cr*' },
            { label: 'Smallest Unit Offered', value: '2 BHK (No 1 BHK)' }
        ],
        table: {
            caption: '2026 Price, Carpet Area & Indicative Monthly Rental Matrix (All 16 Sectors)',
            headers: ['Cluster', 'Typology', 'Carpet Band', 'Starting Price', 'Est. Monthly Rent'],
            rows: ALL_ECOSYSTEM_PROJECTS.map((p) => ({
                cells: [p.name, p.typologyLabel, p.carpetRange, p.price, p.rentalRange],
                href: `/projects/${p.slug}`
            }))
        },
        sections: [
            {
                heading: 'Understanding Cost Sheet Variables (Carpet vs Agreement vs All-In)',
                paragraphs: [
                    'Indicative prices across Life Republic correspond to verified RERA carpet configurations plus proportional exclusive decks/balconies. Final all-inclusive outgo varies by floor-rise tier, park/corner preferential location charges (PLC), GST (5% on active launches, 0% on OC-ready inventory), and Maharashtra stamp duty & registration.'
                ],
                bullets: [
                    'Budget Under ₹90L*: Duet (Sector R34 from ₹79L*), Echoes 2 BHK (Sector R31 from ₹85L*), Qrious 2 BHK (Sector R14 from ₹89L*)',
                    'Mid-Luxury ₹92L*–₹1.45 Cr*: Aros (R13 from ₹92L*), Atmos 3 BHK (R22 from ₹1.15 Cr*), Echoes 2.5 BHK Study (₹1.05 Cr*)',
                    'Signature Ultra-Luxury ₹1.59 Cr*–₹3.50 Cr*: Canvas 40-Storey Towers (R5), Sound of Soul Ready Row Houses (₹2.90 Cr*), 24K Espada (₹3.40 Cr*), Signature Villas (₹3.50 Cr*)'
                ]
            }
        ],
        relatedFaqSlug: 'price-list-payment-plans-stamp-duty',
        relatedBlogSlug: 'kolte-patil-life-republic-price-trends-2026',
        faqs: [
            {
                question: 'Is there any 1 BHK unit priced under ₹60L inside Kolte Patil Life Republic?',
                answer: 'No 1 BHK residences exist in Life Republic. The township’s compact entry tier starts at 2 BHK configurations from ₹78L*–₹79L* (Duet R34 and verified resale inventory).'
            },
            {
                question: 'Which clusters qualify for zero GST at Life Republic?',
                answer: 'Occupancy-certificate ready clusters including Sound of Soul, First Avenue, 3rd Avenue, ORO Avenue, Arezo, and i-Towers carry zero GST.'
            }
        ]
    },
    {
        slug: 'kolte-patil-life-republic-maharera-compliance-title-registry',
        title: 'Kolte Patil Life Republic Complete MahaRERA Registration & Legal Title Artifact',
        shortTitle: 'MahaRERA Verification Registry',
        category: 'MahaRERA & Legal',
        updatedDate: '2026-12-20',
        summary: 'Official verification reference ledger listing MahaRERA project numbers across all 16 Life Republic sectors alongside bank APF status and PMRDA Integrated Township sanction rules.',
        kpis: [
            { label: 'MahaRERA Agent ID', value: 'A0321262401295' },
            { label: 'Registered Phases', value: '16 Verified Sectors' },
            { label: 'Escrow Protection', value: '70% Ring-Fenced' },
            { label: 'NA Clearances', value: 'PMRDA Approved' }
        ],
        table: {
            caption: 'Official MahaRERA Registration Number Registry Across Life Republic Sectors',
            headers: ['Sector & Cluster', 'Sector Code', 'MahaRERA Reg. No.', 'RERA Status'],
            rows: RERA_REGISTRY.map((entry) => ({
                cells: [entry.title, entry.sector, entry.rera, entry.status],
                href: '/faqs/maharera-numbers-and-legal-approvals'
            }))
        },
        sections: [
            {
                heading: 'Buyer Due Diligence & Escrow Protections',
                paragraphs: [
                    'Under the Real Estate (Regulation and Development) Act, each launched avenue and residential sector inside Life Republic operates an audited RERA project escrow account where 70% of buyer receipts are restricted to land and direct construction deployment.',
                    'Homebuyers can verify sanctioned tower wings, carpet disclosures, FSI limits, and completion dates directly on maharera.maharashtra.gov.in using the sector IDs tabulated above.'
                ]
            }
        ],
        relatedFaqSlug: 'maharera-numbers-and-legal-approvals',
        faqs: [
            {
                question: 'Where can buyers verify every Life Republic MahaRERA ID independently?',
                answer: 'Enter the exact registration ID (for instance PM1261012502409 for Echoes or P52100077008 for Canvas) inside the Registered Projects search on the official MahaRERA Maharashtra Portal.'
            }
        ]
    },
    {
        slug: 'kolte-patil-life-republic-2-bhk-carpet-floor-plan-comparison',
        title: '2 BHK & 2.5 BHK Floor Plan & Carpet Comparison Dossier (Echoes vs Duet vs Qrious vs Aros)',
        shortTitle: '2 BHK & 2.5 BHK Comparison Spec',
        category: 'Floor Plans & Specs',
        updatedDate: '2026-12-20',
        summary: 'Technical comparison of all active and ready 2 BHK / 2.5 BHK clusters inside Kolte Patil Life Republic Hinjewadi: carpet efficiency, WFH study layouts, possession year, and rental yield.',
        kpis: [
            { label: 'Carpet Footprint', value: '640 – 978 sq.ft.' },
            { label: 'Price Spectrum', value: '₹78L* – ₹1.05 Cr*' },
            { label: 'Active Launches', value: '4 Open Clusters' },
            { label: 'Gross Rental Yield', value: '6.0% – 7.1%' }
        ],
        table: {
            caption: 'Head-to-Head 2 & 2.5 BHK Floor Plan Matrix Across Life Republic',
            headers: ['Project Cluster', 'Variants', 'RERA Carpet', 'Starting Price', 'Possession'],
            rows: [
                { cells: ['Kolte Patil Duet (R34)', '2 BHK Eterna / Infinite', '740 – 766 sq.ft.', '₹79 Lakhs*', 'Dec 2030'], href: '/projects/kolte-patil-life-republic-duet-premium-2-bhk-flats-hinjewadi' },
                { cells: ['Kolte Patil Echoes (R31)', '2 BHK / 2.5 BHK Study', '837 – 978 sq.ft.', '₹85 Lakhs*', 'Dec 2030'], href: '/projects/kolte-patil-life-republic-echoes-new-launch-2-2-5-bhk-hinjewadi' },
                { cells: ['Kolte Patil Qrious (R14)', '2 BHK Optimum / Grande', '745 – 820 sq.ft.', '₹89 Lakhs*', 'Dec 2028'], href: '/projects/kolte-patil-life-republic-qrious-smart-2-3-bhk-homes-hinjewadi' },
                { cells: ['Kolte Patil Aros (R13)', '2 BHK Elite (Park View)', '750 – 795 sq.ft.', '₹92 Lakhs*', 'June 2028'], href: '/projects/kolte-patil-life-republic-aros-premium-2-3-bhk-flats-hinjewadi' },
                { cells: ['Kolte Patil Atmos (R22)', '2 BHK Sky High-Rise', '810 sq.ft.', '₹92 Lakhs*', 'Dec 2028'], href: '/projects/kolte-patil-life-republic-atmos-modern-2-3-bhk-flats-hinjewadi' },
                { cells: ['Universe / Arezo / ORO', 'Ready 2 BHK Community', '640 – 720 sq.ft.', '₹78L* (Resale)', 'Ready Possession'], href: '/2-bhk-flats-in-hinjewadi' }
            ]
        },
        sections: [
            {
                heading: 'Decision Framework for IT Buyers & Investors',
                paragraphs: [
                    'Select Duet (R34) when optimizing lowest entry EMI inside an active Dec 2030 payment schedule. Select Qrious (R14) or Aros (R13) for earlier 2028 possession paired with high-street retail or direct 3.5-acre park access. Choose Echoes (R31) when a dedicated 2.5 BHK remote-work study or larger 837–978 sq.ft. family volume matters most.'
                ]
            }
        ],
        relatedProjectSlug: 'kolte-patil-life-republic-echoes-new-launch-2-2-5-bhk-hinjewadi',
        relatedFaqSlug: 'echoes-sector-r31',
        faqs: [
            {
                question: 'Which cluster has the largest 2 BHK & 2.5 BHK carpet area in Life Republic?',
                answer: 'Echoes in Sector R31 leads with 837–840 sq.ft. for 2 BHK and 963–978 sq.ft. carpet area for 2.5 BHK study homes.'
            }
        ]
    },
    {
        slug: 'kolte-patil-life-republic-3-4-bhk-luxury-floor-plan-dossier',
        title: '3, 3.5 & 4 BHK High-Rise Luxury Dossier (Canvas R5 vs Atmos R22 vs Aros R13 vs Qrious R14)',
        shortTitle: '3 & 4 BHK Luxury Comparison Spec',
        category: 'Floor Plans & Specs',
        updatedDate: '2026-12-20',
        summary: 'Architectural carpet breakdown comparing mid-luxury 3 BHK apartments (980–1,150 sq.ft.) with Canvas Sector R5 40-storey skyline estates (1,332–2,023 sq.ft.).',
        kpis: [
            { label: 'Entry 3 BHK Tier', value: '₹1.15 Cr* (Atmos/Aros)' },
            { label: 'Flagship Sky Tier', value: '₹1.59 Cr* – ₹2.59 Cr*' },
            { label: 'Max Apartment Carpet', value: '2,023 sq.ft. (Canvas)' },
            { label: 'Highest Elevation', value: 'G+4P+40 (~120m)' }
        ],
        table: {
            caption: '3 BHK, 3.5 BHK & 4 BHK High-Rise Specification Matrix',
            headers: ['Cluster & Sector', 'Unit Typologies', 'Carpet Band', 'Starting Price', 'Signature Differentiator'],
            rows: [
                { cells: ['Atmos (Sector R22)', '3 BHK High-Rise', '1,007 – 1,032 sq.ft.', '₹1.15 Cr*', 'Sky lounge & rapid build velocity (Dec 2028)'], href: '/projects/kolte-patil-life-republic-atmos-modern-2-3-bhk-flats-hinjewadi' },
                { cells: ['Aros (Sector R13)', '3 BHK Imperial / Regal', '980 – 1,080 sq.ft.', '₹1.18 Cr*', 'Zero-min from 3.5-Acre Central Park (Jun 2028)'], href: '/projects/kolte-patil-life-republic-aros-premium-2-3-bhk-flats-hinjewadi' },
                { cells: ['Qrious (Sector R14)', '3 BHK Supreme / Ultima', '1,025 – 1,150 sq.ft.', '₹1.25 Cr*', 'Smart IoT readiness on 150-ft Spine Road'], href: '/projects/kolte-patil-life-republic-qrious-smart-2-3-bhk-homes-hinjewadi' },
                { cells: ['Canvas (Sector R5)', '3, 3.5 & 4 BHK Estates', '1,332 – 2,023 sq.ft.', '₹1.59 Cr*', '40-storey ~120m sky towers & 21k sq.ft. club'], href: '/projects/kolte-patil-life-republic-canvas-luxury-3-4-bhk-flats-hinjewadi' }
            ]
        },
        sections: [
            {
                heading: 'Upgrading Within Hinjewadi Without Compromising Scale',
                paragraphs: [
                    'Canvas Sector R5 addresses the acute scarcity of genuine 1,332–2,023 sq.ft. carpet high-rise residences inside West Pune IT corridors, while Atmos, Aros, and Qrious provide efficient 1,000 sq.ft. family upgrades priced between ₹1.15 Cr* and ₹1.38 Cr*.'
                ]
            }
        ],
        relatedProjectSlug: 'kolte-patil-life-republic-canvas-luxury-3-4-bhk-flats-hinjewadi',
        relatedFaqSlug: 'canvas-sector-r5',
        faqs: [
            {
                question: 'Which cluster offers 4 BHK luxury flats inside towers rather than row houses?',
                answer: 'Kolte Patil Canvas in Sector R5 offers 4 BHK Mega high-rise sky residences spanning 2,023 sq.ft. carpet inside G+4P+40 storey towers.'
            }
        ]
    },
    {
        slug: 'kolte-patil-life-republic-row-houses-villas-nora-plots-spec-sheet',
        title: 'Row Houses, Signature Villas & Nora Bungalow Plots Horizontal Estates Artifact',
        shortTitle: 'Villas, Row Houses & Nora Plots Spec',
        category: 'Floor Plans & Specs',
        updatedDate: '2026-12-20',
        summary: 'Comprehensive buyer dossier comparing horizontal landed estates inside Kolte Patil Life Republic: 24K Espada (4 & 5 BHK), Sound of Soul (Ready 4 BHK), Signature Villas, and Nora NA Bungalow Plots.',
        kpis: [
            { label: 'Plot Entry', value: '₹1.80 Cr* (Nora R17B)' },
            { label: 'Ready Row Houses', value: '₹2.90 Cr* (Sound of Soul)' },
            { label: '24K Couture Villas', value: '₹3.10 Cr* – ₹3.50 Cr*' },
            { label: 'Area Footprint', value: '2,200 – 5,000+ sq.ft.' }
        ],
        table: {
            caption: 'Horizontal Landed Homes & Bungalow Plot Matrix in Life Republic',
            headers: ['Estate Cluster', 'Asset Type', 'Area Band', 'Price Band', 'Possession & RERA'],
            rows: [
                { cells: ['Nora (Sector R17B)', 'NA Bungalow Plots', '2,200 – 5,000+ sq.ft. Plot', '₹1.80 Cr*', 'Ready Infra · P52100022278'], href: '/projects/kolte-patil-life-republic-nora-bungalow-plots-hinjewadi' },
                { cells: ['Sound of Soul (R15/R17A)', 'Ready 4 BHK Row Villas', '2,450 – 2,780 sq.ft.', '₹2.90 Cr*', 'Ready to Move · P52100049289'], href: '/projects/kolte-patil-life-republic-sound-of-soul-luxury-4-bhk-row-houses-hinjewadi' },
                { cells: ['24K Espada (R24/R31)', '4 & 5 BHK 24K Row Villas', '2,850 – 3,618 sq.ft.', '₹3.40 Cr*', 'Dec 2027 · P52100002646'], href: '/projects/kolte-patil-life-republic-24k-espada-ultra-luxury-row-houses-hinjewadi' },
                { cells: ['Signature Villas (R24)', 'Standalone Private Villas', '3,000 – 4,500 sq.ft.', '₹3.50 Cr*', 'Ready / Limited · P52100002646'], href: '/projects/kolte-patil-life-republic-villas-hinjewadi' }
            ]
        },
        sections: [
            {
                heading: 'Why Township Horizontal Estates Outperform Peripheral Bungalow Schemes',
                paragraphs: [
                    'Standalone rural plots or peripheral villa layouts outside Baner–Hinjewadi often struggle with water tanker dependency, security perimeter gaps, and long school commutes. Every landed owner inside Life Republic gains captive township civic services, Anisha Global School walkability, and immediate Spine Road connectivity.'
                ]
            }
        ],
        relatedProjectSlug: 'kolte-patil-life-republic-24k-espada-ultra-luxury-row-houses-hinjewadi',
        relatedFaqSlug: '24k-espada-sector-r31',
        faqs: [
            {
                question: 'Which landed option in Life Republic is immediately ready to move without GST?',
                answer: 'Sound of Soul (Sector R15/R17A) offers ready-to-move 4 BHK triplex row houses from ₹2.90 Cr* with zero under-construction GST.'
            }
        ]
    },
    {
        slug: 'kolte-patil-life-republic-pune-metro-line-3-ring-road-transit-artifact',
        title: 'Pune Metro Line 3, PMRDA 110m Ring Road & 150-ft Spine Transit Connectivity Artifact',
        shortTitle: 'Metro Line 3 & Ring Road Artifact',
        category: 'ROI, Transit & NRI',
        updatedDate: '2026-12-20',
        summary: 'Verified distance and commute matrix linking Kolte Patil Life Republic (Survey No. 74, Marunji) to Rajiv Gandhi Infotech Park Phases 1–3, Metro Line 3 stations, and Mumbai–Pune Expressway.',
        kpis: [
            { label: 'Hinjewadi Ph 1 IT Park', value: '4.5 km (~10 mins)' },
            { label: 'Metro Line 3 Feeder', value: '~4.2 km (5–8 mins)' },
            { label: 'Mumbai-Pune E-way', value: '~8.5 km (~12 mins)' },
            { label: 'Spine Road Width', value: '150-ft Arterial Concrete' }
        ],
        table: {
            caption: 'Exact Origin-to-Landmark Distance & Drive Time Matrix from Life Republic',
            headers: ['Landmark / Corridor', 'Distance', 'Peak Drive Window', 'Primary Route'],
            rows: [
                { cells: ['Rajiv Gandhi Infotech Park Ph 1', '~4.5 km', '8 – 12 mins', '150-ft Spine Road -> Marunji–Hinjewadi'] },
                { cells: ['Pune Metro Line 3 (Megapolis / Ph 1)', '~4.2 km', '5 – 8 mins', 'Direct Feeder via Spine Road'] },
                { cells: ['Hinjewadi Phase 2 (Embassy / Infosys)', '~6.8 km', '12 – 15 mins', 'Marunji–Phase 2 Connector'] },
                { cells: ['Wakad & Phoenix Mall of Millennium', '~6.5 km', '12 – 15 mins', 'Spine Road -> Bhumkar Chowk'] },
                { cells: ['Mumbai-Pune Expressway (Gahunje)', '~8.5 km', '12 – 15 mins', 'PMRDA Ring Road / Marunji North Exit'] },
                { cells: ['Baner & Balewadi High Street', '~12 km', '18 – 22 mins', 'Wakad–Balewadi Corridor'] },
                { cells: ['Pune International Airport (PNQ)', '~27 km', '45 – 55 mins', 'BRT / Wakad–Aundh Highway'] }
            ]
        },
        sections: [
            {
                heading: 'Infrastructure Valuation Multiplier (2026–2030)',
                paragraphs: [
                    'Historically across Indian IT corridors, residences within a 10-minute access band of commissioned mass rapid transit stations experience a 15–22% price rerating plus compressed rental vacancy due to traffic relief along peak arterial roads.'
                ]
            }
        ],
        relatedFaqSlug: 'pune-metro-line-3-and-spine-road-connectivity',
        relatedBlogSlug: 'pune-metro-line-3-hinjewadi-connectivity-impact',
        faqs: [
            {
                question: 'Can residents reach Hinjewadi Phase 1 without entering Wakad Dange Chowk congestion?',
                answer: 'Yes. The internal 150-ft concrete Spine Road directly connects Life Republic gates to the Marunji–Hinjewadi bypass route, avoiding Bhumkar and Dange Chowk bottlenecks.'
            }
        ]
    },
    {
        slug: 'kolte-patil-life-republic-rental-yield-capital-appreciation-model',
        title: 'Rental Yield, Tenant Velocity & 10-Year Appreciation Financial Model (Hinjewadi)',
        shortTitle: 'Rental Yield & ROI Model',
        category: 'ROI, Transit & NRI',
        updatedDate: '2026-12-20',
        summary: 'Quantitative financial artifact modeling rental cashflow, gross yield bands, tenant retention windows, and projected Metro-driven appreciation across 2 BHK, 3 BHK, and 4 BHK assets.',
        kpis: [
            { label: '2 BHK Gross Yield', value: '6.4% – 7.1%' },
            { label: '3 BHK Gross Yield', value: '5.5% – 6.2%' },
            { label: '2 BHK Lease Turnaround', value: '< 14 Days Typical' },
            { label: 'Annualized CAGR Trend', value: '11% – 14% Historic' }
        ],
        table: {
            caption: 'Configuration Financial Return & Leasing Profile (Marunji – Hinjewadi Corridor)',
            headers: ['Typology', 'Ticket Band', 'Monthly Rental Band', 'Gross Yield', 'Primary Tenant Profile'],
            rows: [
                { cells: ['2 BHK Smart (Duet/Universe/Qrious)', '₹78L* – ₹92L*', '₹26,000 – ₹34,000', '6.4% – 7.1%', 'IT Engineers & Nuclear Couples'], href: '/2-bhk-flats-in-hinjewadi' },
                { cells: ['2.5 BHK Study (Echoes R31)', '₹1.05 Cr*', '₹35,000 – ₹42,000', '5.8% – 6.4%', 'Hybrid Tech Leads (WFH Study)'], href: '/projects/kolte-patil-life-republic-echoes-new-launch-2-2-5-bhk-hinjewadi' },
                { cells: ['3 BHK High-Rise (Atmos/Aros)', '₹1.15 Cr* – ₹1.38 Cr*', '₹38,000 – ₹50,000', '5.5% – 6.2%', 'Senior Engineering Families'], href: '/3-bhk-flats-in-hinjewadi' },
                { cells: ['3.5 & 4 BHK Estate (Canvas R5)', '₹1.59 Cr* – ₹2.59 Cr*', '₹55,000 – ₹90,000', '4.8% – 5.6%', 'CXO / Expat Corporate Leases'], href: '/projects/kolte-patil-life-republic-canvas-luxury-3-4-bhk-flats-hinjewadi' },
                { cells: ['4 & 5 BHK Row Villas (Espada/SoS)', '₹2.90 Cr* – ₹3.50 Cr*', '₹85,000 – ₹1.45 Lakhs', '4.5% – 5.3%', 'Multi-Year Corporate & Expats'], href: '/row-houses-in-life-republic' }
            ]
        },
        sections: [
            {
                heading: 'Why Gated Integrated Townships Outperform Standalone Punawale/Marunji Towers',
                paragraphs: [
                    'Corporate tenants relocating from Bangalore, Hyderabad, and overseas pay an observable 15–20% rental premium for operational 24x7 gated campuses offering reliable water treatment, internal groceries, green parks, and on-site emergency infrastructure.'
                ]
            }
        ],
        relatedFaqSlug: 'resale-rental-yields-and-roi-hinjewadi',
        relatedBlogSlug: 'kolte-patil-life-republic-price-trends-2026',
        faqs: [
            {
                question: 'Which clusters are best for pure cash-flow rental investors?',
                answer: 'Completed 2 BHKs in The Universe (R10), ORO Avenue (R9), and active 2028–2030 compact 2 BHKs in Qrious (R14) and Duet (R34) deliver the highest yield-to-ticket ratio.'
            }
        ]
    },
    {
        slug: 'kolte-patil-life-republic-nri-fema-home-loan-tax-checklist',
        title: 'NRI & OCI FEMA Property Acquisition, Power of Attorney & Repatriation Artifact',
        shortTitle: 'NRI FEMA & Tax Checklist',
        category: 'ROI, Transit & NRI',
        updatedDate: '2026-12-20',
        summary: 'Execution checklist for NRIs across USA, UAE, UK, Singapore, and Europe buying apartments, row villas, or NA plots inside Kolte Patil Life Republic Hinjewadi.',
        kpis: [
            { label: 'Eligible Assets', value: 'Flats, Villas & NA Plots' },
            { label: 'Home Loan LTV', value: 'Up to 75%–80%' },
            { label: 'Eligible Channels', value: 'NRE · NRO · FCNR' },
            { label: 'PoA Support', value: 'Remote Adjudication' }
        ],
        table: {
            caption: 'NRI FEMA Execution & Compliance Matrix',
            headers: ['Execution Step', 'Applicable Rule / Requirement', 'Handled By', 'Typical SLA'],
            rows: [
                { cells: ['1. Asset Qualification', 'Residential apartments, villas & sanctioned NA plots (Nora R17B)', 'RERA Allotment Desk', 'Day 1'] },
                { cells: ['2. KYC & Funding', 'NRE / NRO / FCNR inward remittance or SBI/HDFC/ICICI NRI Loan', 'Authorized AD Bank', '5 – 10 Days'] },
                { cells: ['3. Special PoA', 'Indian Consulate attestation + Pune Sub-Registrar adjudication', 'NRI Legal Desk', '7 – 14 Days'] },
                { cells: ['4. Stamp Duty & Registration', 'Maharashtra e-SBTR challan + PoA holder biometric execution', 'Registration Desk', '1 – 2 Days'] },
                { cells: ['5. Repatriation Compliance', 'Form 15CA / 15CB CA certification for NRE / NRO ($1M/yr limit)', 'Chartered Accountant', 'Upon Exit / Rent'] }
            ]
        },
        sections: [
            {
                heading: 'Currency Arbitrage & Zero-Hassle Asset Management',
                paragraphs: [
                    'NRIs buying in USD, AED, GBP, or EUR capture favorable exchange arbitrage on Grade-A Pune township assets while avoiding standalone maintenance disputes through Life Republic’s centralized estate management.'
                ]
            }
        ],
        relatedFaqSlug: 'nri-fema-home-loans-and-repatriation',
        faqs: [
            {
                question: 'Can an NRI sell later and repatriate proceeds abroad?',
                answer: 'Yes. Proceeds up to foreign currency brought in through NRE/FCNR routes are directly repatriable under RBI FEMA norms, with NRO capital repatriation permissible up to USD 1 million per financial year after tax compliance.'
            }
        ]
    },
    {
        slug: 'kolte-patil-life-republic-possession-construction-milestone-tracker',
        title: 'All 16 Sectors Possession Timeline & Construction Phase Tracker (2025–2030)',
        shortTitle: '16-Sector Possession Tracker',
        category: 'Master Plan & Pricing',
        updatedDate: '2026-12-20',
        summary: 'Chronological delivery calendar mapping every completed cluster, near-possession tower, 2028 skyline phase, and Dec 2030 flagship launch across Kolte Patil Life Republic.',
        kpis: [
            { label: 'Delivered Clusters', value: '7 Completed Sectors' },
            { label: '2027–2028 Waves', value: '4 Active Clusters' },
            { label: 'Dec 2030 Flagships', value: 'Echoes, Canvas & Duet' },
            { label: 'Families Residing', value: '12,500+ Households' }
        ],
        table: {
            caption: 'Chronological Possession Waves Inside Kolte Patil Life Republic',
            headers: ['Possession Window', 'Sector / Project', 'Product Focus', 'Payment Timing Advantage'],
            rows: [
                { cells: ['Ready / Completed', 'First Ave, 3rd Ave, i-Towers, ORO, Arezo, Universe, Sound of Soul', '2, 3 BHK & 4 BHK Row Villas', 'Zero GST · Immediate Rent / Move-in'], href: '/location/ready-possession-flats-hinjewadi' },
                { cells: ['Dec 2027', '24K Espada (Sector R24 / R31)', '4 & 5 BHK 24K Row Villas', 'Advanced structure stage'], href: '/projects/kolte-patil-life-republic-24k-espada-ultra-luxury-row-houses-hinjewadi' },
                { cells: ['June 2028', 'Aros (Sector R13)', 'Park-Facing 2 & 3 BHK', 'Mid-term staged slabs'], href: '/projects/kolte-patil-life-republic-aros-premium-2-3-bhk-flats-hinjewadi' },
                { cells: ['Dec 2028', 'Atmos (R22) & Qrious (R14)', '2 & 3 BHK High-Rise & Smart Spine', 'Synchronized with Metro Line 3'], href: '/projects/kolte-patil-life-republic-atmos-modern-2-3-bhk-flats-hinjewadi' },
                { cells: ['Dec 2030', 'Echoes (R31), Duet (R34) & Canvas (R5)', '2, 2.5, 3, 3.5 & 4 BHK Flagships', 'Lowest launch-stage outflow & long horizon'], href: '/projects/kolte-patil-life-republic-echoes-new-launch-2-2-5-bhk-hinjewadi' }
            ]
        },
        sections: [
            {
                heading: 'Aligning Possession Horizon With Family or Tax Planning',
                paragraphs: [
                    'Choosing between ready possession (Sound of Soul / secondary resales), 2028 completion (Aros / Atmos / Qrious), and Dec 2030 launches (Echoes / Duet / Canvas) lets buyers synchronize down-payment liquidity, existing school calendars, and Section 54 capital gains reinvestment deadlines.'
                ]
            }
        ],
        relatedFaqSlug: 'price-list-payment-plans-stamp-duty',
        faqs: [
            {
                question: 'Which cluster delivers earliest among active apartment launches?',
                answer: 'Aros (Sector R13) targets June 2028 possession, followed closely by Atmos (Sector R22) and Qrious (Sector R14) targeting December 2028.'
            }
        ]
    }
];

const PROJECT_DOSSIER_ARTIFACTS: ResearchArtifact[] = ALL_ECOSYSTEM_PROJECTS.map((project) => {
    const clusterMeta = CLUSTERS.find((c) => c.id === project.id || c.slug === project.slug);
    const configRows = clusterMeta?.configurations?.length
        ? clusterMeta.configurations.map((cfg) => ({
              cells: [
                  cfg.type,
                  cfg.size || project.carpetRange,
                  cfg.price || project.price,
                  project.possession,
                  project.rera
              ],
              href: `/projects/${project.slug}`
          }))
        : [
              {
                  cells: [
                      project.typologyLabel,
                      project.carpetRange,
                      project.price,
                      project.possession,
                      project.rera
                  ],
                  href: `/projects/${project.slug}`
              }
          ];

    return {
        slug: project.artifactSlug,
        title: `${project.name} (${project.sector}) Technical Specification, Carpet Matrix & MahaRERA Artifact`,
        shortTitle: `${project.name} Spec Dossier`,
        category: 'Project Dossiers',
        updatedDate: '2026-12-20',
        summary: `Verified technical specification sheet for ${project.name} inside Kolte Patil Life Republic (${project.sector}, Hinjewadi Pune): ${project.typologyLabel}, ${project.carpetRange} RERA carpet band, ${project.price}, MahaRERA ID ${project.rera}.`,
        kpis: [
            { label: 'MahaRERA Reg.', value: project.rera },
            { label: 'Carpet Band', value: project.carpetRange },
            { label: 'Starting Price', value: project.price },
            { label: 'Possession Target', value: project.possession }
        ],
        table: {
            caption: `${project.name} Unit Configuration, Carpet Area & Price Ledger`,
            headers: ['Unit Configuration', 'RERA Carpet Size', 'Indicative Price', 'Target Possession', 'MahaRERA ID'],
            rows: configRows
        },
        sections: [
            {
                heading: `Cluster Architecture & Buyer Positioning (${project.sector})`,
                paragraphs: [
                    `${project.name} sits in ${project.sector} of the 390-acre Kolte Patil Life Republic integrated township (${project.acresOrScale}). ${project.idealFor}`,
                    project.investmentThesis
                ],
                bullets: [
                    ...project.architecturalNotes,
                    `Payment Terms: ${project.paymentPlan}`,
                    `Expected Leasing Range: ${project.rentalRange}`,
                    `Connectivity Telemetry: ${project.connectivityHighlight}`
                ]
            }
        ],
        relatedProjectSlug: project.slug,
        relatedFaqSlug: project.faqSlug,
        relatedBlogSlug: project.blogSlug,
        faqs: project.faqs
    };
});

export const RESEARCH_ARTIFACTS: ResearchArtifact[] = [
    ...TOWNSHIP_ARTIFACTS,
    ...PROJECT_DOSSIER_ARTIFACTS
];

export const getArtifactBySlug = (slug: string): ResearchArtifact | undefined => {
    const clean = slug.toLowerCase();
    return RESEARCH_ARTIFACTS.find((a) => a.slug.toLowerCase() === clean);
};
