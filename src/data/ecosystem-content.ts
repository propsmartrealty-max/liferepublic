export interface EcosystemProjectFAQ {
    question: string;
    answer: string;
}

export interface EcosystemProjectProfile {
    id: string;
    slug: string;
    name: string;
    sector: string;
    typologyLabel: string;
    carpetRange: string;
    price: string;
    possession: string;
    status: 'New Launch' | 'Active' | 'Ready to Move' | 'Sold Out / Resale';
    rera: string;
    tags: ('2bhk' | '3bhk' | '4bhk' | 'row-house' | 'villa' | 'plot')[];
    idealFor: string;
    investmentThesis: string;
    connectivityHighlight: string;
    acresOrScale: string;
    rentalRange: string;
    paymentPlan: string;
    faqSlug: string;
    artifactSlug: string;
    blogSlug?: string;
    architecturalNotes: string[];
    siblingIds: string[];
    faqs: EcosystemProjectFAQ[];
}

export interface TownshipAmenityCategory {
    category: string;
    sectorCoverage: string;
    summary: string;
    items: {
        name: string;
        detail: string;
        iconKey: 'Trees' | 'Dumbbell' | 'ShieldCheck' | 'GraduationCap' | 'Zap' | 'Building2' | 'Compass' | 'HeartHandshake';
    }[];
}

export const ALL_ECOSYSTEM_PROJECTS: EcosystemProjectProfile[] = [
    {
        id: 'echoes',
        slug: 'kolte-patil-life-republic-echoes-new-launch-2-2-5-bhk-hinjewadi',
        name: 'Kolte Patil Echoes',
        sector: 'Sector R31',
        typologyLabel: '2 & 2.5 BHK Smart Residences',
        carpetRange: '837 – 978 sq.ft.',
        price: '₹85 Lakhs*',
        possession: 'Dec 2030',
        status: 'New Launch',
        rera: 'PM1261012502409',
        tags: ['2bhk'],
        idealFor: 'Hinjewadi IT professionals and millennial families seeking a Hafeez Contractor-designed 2 BHK or dedicated home-office 2.5 BHK adjacent to the 3.5-acre Urban Park.',
        investmentThesis: 'Positioned in high-growth Sector R31 alongside 24K Espada, Echoes commands early-stage launch pricing ahead of Pune Metro Line 3 operationalization and PMRDA 110m Ring Road completion, targeting strong rental yields and 12%+ projected appreciation.',
        connectivityHighlight: '5 mins to 150-ft Spine Road, ~4.5 km to Hinjewadi Phase 1 & Metro Line 3.',
        acresOrScale: '5.89 Acres · Sector R31 · 40+ Lifestyle Amenities',
        rentalRange: '₹28,000 – ₹38,000 / month (projected)',
        paymentPlan: 'Construction-Linked & Flexi 20:80 Launch Plans',
        faqSlug: 'echoes-sector-r31',
        artifactSlug: 'kolte-patil-echoes-specification-dossier',
        blogSlug: 'echoes-sector-r31-new-launch-review',
        architecturalNotes: [
            'Master-planned design collaboration with Hafeez Contractor featuring expansive views over Sector R31 parkland',
            'Zero-wastage 2 BHK (837–840 sq.ft.) and 2.5 BHK study (963–978 sq.ft.) Vastu-friendly carpet layouts',
            'Rooftop co-working sky deck, meditation gardens, EV charging points, and multi-tier clubhouse access'
        ],
        siblingIds: ['duet', 'qrious', 'aros', 'atmos'],
        faqs: [
            {
                question: 'What is the MahaRERA registration number and possession timeline for Kolte Patil Echoes?',
                answer: 'Kolte Patil Echoes in Sector R31 is registered under MahaRERA number PM1261012502409 with possession scheduled for December 2030.'
            },
            {
                question: 'What configurations and starting prices are offered in Echoes at Life Republic Hinjewadi?',
                answer: 'Echoes offers spacious 2 BHK (837–840 sq.ft. carpet) starting from ₹85 Lakhs* and 2.5 BHK residences with dedicated study space (963–978 sq.ft. carpet) from ₹1.05 Cr*.'
            },
            {
                question: 'How close is Echoes Sector R31 to Hinjewadi IT Park and schools?',
                answer: 'Residents enjoy direct internal access to Crimson Anisha Global School inside the 390-acre township and reach Hinjewadi Phase 1 IT Park campuses within 10–12 minutes via the 150-ft Spine Road.'
            },
            {
                question: 'What amenities are accessible to Kolte Patil Echoes homeowners?',
                answer: 'Homeowners receive dedicated Sector R31 clubhouse, lounge decks, and landscaped leisure zones alongside full township privileges including the 3.5-acre Central Urban Park and township fire station security.'
            },
            {
                question: 'How does Echoes (2 & 2.5 BHK) compare with Duet (Sector R34) for IT buyers?',
                answer: 'Echoes offers larger carpet areas (837–978 sq.ft.) with a dedicated 2.5 BHK WFH study option in Sector R31, while Duet (740–766 sq.ft.) provides lower-ticket 2 BHK entry pricing from ₹79 Lakhs* in Sector R34.'
            },
            {
                question: 'Are SBI, HDFC, and ICICI home loans approved for Echoes Sector R31?',
                answer: 'Yes. Because Echoes holds full MahaRERA PM1261012502409 approval, major public and private banks including SBI, HDFC, ICICI, and Axis approve home loans with construction-linked disbursement.'
            },
            {
                question: 'What makes Sector R31 a prime residential pocket inside Life Republic?',
                answer: 'Sector R31 hosts flagship low-density developments including 24K Espada and sits close to the Central Urban Park and internal green boulevards, elevating neighborhood value and resale prestige.'
            }
        ]
    },
    {
        id: 'canvas',
        slug: 'kolte-patil-life-republic-canvas-luxury-3-4-bhk-flats-hinjewadi',
        name: 'Kolte Patil Canvas',
        sector: 'Sector R5',
        typologyLabel: '3, 3.5 & 4 BHK Ultra-Luxury High-Rise',
        carpetRange: '1,332 – 2,023 sq.ft.',
        price: '₹1.59 Cr*',
        possession: 'Dec 2030',
        status: 'Active',
        rera: 'P52100077008',
        tags: ['3bhk', '4bhk'],
        idealFor: 'Discerning families, CXOs, and HNI upgrade buyers seeking 40-storey skyline towers with expansive decks inside a self-sustained 390-acre gated community.',
        investmentThesis: 'Spanning 6.34 prime acres in Sector R5, Canvas represents Pune West’s rarest large-format high-rise luxury inventory (1,332 to 2,023 sq.ft. carpet) with scarcity value driven by limited 40-storey tower supply near Hinjewadi.',
        connectivityHighlight: '3 mins to Township High Street, direct walkability to Crimson Anisha Global School, 10 mins to Hinjewadi Ph 1.',
        acresOrScale: '6.34 Acres · G+4P+40 Storeys (~120m Towers)',
        rentalRange: '₹55,000 – ₹90,000 / month (projected)',
        paymentPlan: 'Milestone & Construction-Linked Luxury Payment Schedule',
        faqSlug: 'canvas-sector-r5',
        artifactSlug: 'kolte-patil-canvas-specification-dossier',
        blogSlug: 'canvas-sector-r13-luxury',
        architecturalNotes: [
            'Four iconic G+4P+40 storey ultra-luxury towers reaching ~120 meters high over Sector R5',
            'Expansive sun-decks, dual master bedrooms, private foyer concepts, and corner cross-ventilation',
            '21,000+ sq.ft. exclusive recreation & infinity-edge podium clubhouse with pickleball & padel courts'
        ],
        siblingIds: ['atmos', 'aros', '24k-espada', 'sound-of-soul'],
        faqs: [
            {
                question: 'What are the carpet area sizes in Kolte Patil Life Republic Canvas Sector R5?',
                answer: 'Canvas offers 3 BHK Portrait (1,332 sq.ft.), 3 BHK Landscape (1,452 & 1,496 sq.ft.), 3.5 BHK Macro (1,710 sq.ft.), and 4 BHK Mega residences (2,023 sq.ft. carpet area).'
            },
            {
                question: 'What is the starting price and MahaRERA ID of Canvas Life Republic?',
                answer: 'Kolte Patil Canvas starts from ₹1.59 Cr* for 3 BHK residences and is registered under MahaRERA number P52100077008.'
            },
            {
                question: 'What exclusive amenities distinguish Canvas from standalone Hinjewadi towers?',
                answer: 'Canvas spans 6.34 acres featuring G+4P+40 storey sky towers, an infinity-edge pool, pickleball & padel courts, and a 21,000 sq.ft. private clubhouse within the 390-acre Life Republic township.'
            },
            {
                question: 'When is Kolte Patil Canvas scheduled for possession?',
                answer: 'Scheduled RERA possession for Canvas Sector R5 is December 2030, with flexible construction-linked payment plans available at the official sales desk.'
            },
            {
                question: 'Do Canvas 3 BHK and 4 BHK homes include dual master suites?',
                answer: 'Yes. Select Landscape 3 BHK, 3.5 BHK Macro, and 4 BHK Mega floor plans incorporate dual master bedrooms with wide panoramic decks and minimal passage loss.'
            },
            {
                question: 'How tall are the towers at Canvas Sector R5?',
                answer: 'Canvas rises up to G+4P+40 storeys (~120 meters high), placing it among West Pune’s tallest residential towers overlooking Marunji’s green valley and Hinjewadi skyline.'
            },
            {
                question: 'How far is Canvas Sector R5 from Crimson Anisha Global School?',
                answer: 'Crimson Anisha Global School is at comfortable walking distance within the same internal township security perimeter, removing highway school-bus travel for families.'
            }
        ]
    },
    {
        id: 'duet',
        slug: 'kolte-patil-life-republic-duet-premium-2-bhk-flats-hinjewadi',
        name: 'Kolte Patil Duet',
        sector: 'Sector R34',
        typologyLabel: '2 BHK Eterna & Infinite Homes',
        carpetRange: '740 – 766 sq.ft.',
        price: '₹79 Lakhs*',
        possession: 'Dec 2030',
        status: 'Active',
        rera: 'P52100079424',
        tags: ['2bhk'],
        idealFor: 'Young couples, first-time IT homebuyers, and yield-focused investors wanting low-entry ticket size in a newly launched township sector.',
        investmentThesis: 'Located in Sector R34 near the township growth gateway and upcoming Metro connector, Duet combines high rental velocity from 450,000+ Hinjewadi tech professionals with an accessible ₹79 Lakhs* price point.',
        connectivityHighlight: '2 mins from Spine Road & future Metro connector, 10–12 mins to Hinjewadi IT Park Ph 1.',
        acresOrScale: 'High-Rise Cluster · Sector R34 · Rooftop Cosmic Zones',
        rentalRange: '₹26,000 – ₹34,000 / month (projected)',
        paymentPlan: 'Investor-Friendly Milestone & Bank-Linked Schedule',
        faqSlug: 'duet-sector-r34',
        artifactSlug: 'kolte-patil-duet-specification-dossier',
        blogSlug: 'duet-sector-r34-2-bhk-investment-review',
        architecturalNotes: [
            'Contemporary Eterna (740 sq.ft.) & Infinite (766 sq.ft.) 2 BHK smart floor layouts minimizing corridor wastage',
            'Rooftop cosmic play zone, indoor lounge pool, landscaped BBQ lawns, and multi-sports arena',
            'Earthquake-resistant RCC frame with biometric smart-lock door readiness'
        ],
        siblingIds: ['echoes', 'qrious', 'aros', 'universe'],
        faqs: [
            {
                question: 'What are the configurations in Kolte Patil Duet Sector R34?',
                answer: 'Duet offers two refined 2 BHK layouts: 2 BHK Eterna (740 sq.ft. carpet area) starting from ₹79 Lakhs* and 2 BHK Infinite (766 sq.ft. carpet area) from ₹82 Lakhs*.'
            },
            {
                question: 'Is Duet Life Republic MahaRERA approved?',
                answer: 'Yes, Kolte Patil Duet in Sector R34 holds valid MahaRERA registration number P52100079424 with possession targeted for December 2030.'
            },
            {
                question: 'What rental yield can investors expect from 2 BHK flats in Duet Hinjewadi?',
                answer: '2 BHK flats within Life Republic typically command ₹26,000 to ₹34,000 per month from IT professionals, translating into high occupancy and competitive long-term yields.'
            },
            {
                question: 'Are 1 BHK apartments available in Duet at Life Republic?',
                answer: 'No 1 BHK units are offered at Duet or Life Republic; the minimum residential configuration is a spacious 2 BHK designed for long-term family livability.'
            },
            {
                question: 'What is the difference between 2 BHK Eterna and 2 BHK Infinite in Duet?',
                answer: 'Eterna provides an optimized 740 sq.ft. functional carpet plate for value buyers starting ₹79L*, whereas Infinite expands to 766 sq.ft. carpet with enhanced living-dining openness and balcony orientation.'
            },
            {
                question: 'How close is Sector R34 Duet to Pune Metro Line 3 and Hinjewadi IT hubs?',
                answer: 'Duet sits just 2 minutes off the 150-ft Spine Road with direct feeder access toward Hinjewadi Phase 1 & Phase 3 Metro stations (~4.2 km).'
            }
        ]
    },
    {
        id: 'qrious',
        slug: 'kolte-patil-life-republic-qrious-smart-2-3-bhk-homes-hinjewadi',
        name: 'Kolte Patil Qrious',
        sector: 'Sector R14',
        typologyLabel: 'Smart 2 & 3 BHK Residences',
        carpetRange: '745 – 1,150 sq.ft.',
        price: '₹89 Lakhs*',
        possession: 'Dec 2028',
        status: 'Active',
        rera: 'P52100079623',
        tags: ['2bhk', '3bhk'],
        idealFor: 'Tech-forward IT professionals and nuclear families looking for high-street retail convenience directly along the 150-ft Spine Road.',
        investmentThesis: 'With 90 integrated high-street retail shops below 5 residential towers in Sector R14, Qrious blends everyday walkability with solid 2028 mid-term delivery and strong resale liquidity.',
        connectivityHighlight: 'Zero-minute access onto the 150-ft Spine Road, 3 mins to Main Entrance Gate.',
        acresOrScale: '5 High-Rise Towers · Sector R14 · 90 Integrated Retail Shops',
        rentalRange: '₹28,000 – ₹44,000 / month (projected)',
        paymentPlan: 'Construction-Linked Payment Schedule (Dec 2028 Target)',
        faqSlug: 'qrious-sector-r14',
        artifactSlug: 'kolte-patil-qrious-specification-dossier',
        blogSlug: 'qrious-smart-homes',
        architecturalNotes: [
            'Integrated lifestyle cluster featuring 5 high-rise residential towers with 50+ smart podium & ground amenities',
            'Four versatile layouts: 2 BHK Optimum (745 sq.ft.), 2 BHK Grande (820 sq.ft.), 3 BHK Supreme (1,025 sq.ft.), and 3 BHK Ultima (1,150 sq.ft.)',
            'Home automation readiness, digital access locks, and proximity to 90 planned retail avenues'
        ],
        siblingIds: ['echoes', 'atmos', 'aros', 'duet'],
        faqs: [
            {
                question: 'What makes Kolte Patil Qrious unique within Life Republic Hinjewadi?',
                answer: 'Qrious sits directly along the 150-ft arterial Spine Road in Sector R14 and integrates residential high-rises with 90 curated high-street retail spaces and tech-enabled home features.'
            },
            {
                question: 'What is the price range and MahaRERA ID of Qrious Life Republic?',
                answer: '2 BHK residences in Qrious start from ₹89 Lakhs* and 3 BHK homes start from ₹1.25 Cr*. Qrious Sector R14 is registered under MahaRERA P52100079623 / PR1260002500055.'
            },
            {
                question: 'When is possession expected for Sector R14 Qrious?',
                answer: 'Possession for Qrious residential towers is targeted for December 2028.'
            },
            {
                question: 'How does Qrious compare with Echoes and Atmos?',
                answer: 'Qrious emphasizes direct 150-ft Spine Road retail convenience with a Dec 2028 timeline, Echoes offers Dec 2030 Hafeez Contractor-designed parkside layouts, and Atmos provides Dec 2028 elevated sky amenities in Sector R22.'
            },
            {
                question: 'What IoT smart-home features are built into Qrious apartments?',
                answer: 'Qrious homes are provisioned with smart door lock compatibility, digital voice/app lighting switches, dual balcony options, EV charging infrastructure, and fiber-optic FTTH conduits.'
            },
            {
                question: 'What carpet sizes are available across Qrious 2 & 3 BHK variants?',
                answer: 'Carpet options span 2 BHK Optimum (745 sq.ft.), 2 BHK Grande (820 sq.ft.), 3 BHK Supreme (1,025 sq.ft.), and 3 BHK Ultima (1,150 sq.ft.).'
            }
        ]
    },
    {
        id: 'atmos',
        slug: 'kolte-patil-life-republic-atmos-modern-2-3-bhk-flats-hinjewadi',
        name: 'Kolte Patil Atmos',
        sector: 'Sector R22',
        typologyLabel: 'Modern 2, 2.5 & 3 BHK High-Rise',
        carpetRange: '810 – 1,032 sq.ft.',
        price: '₹1.15 Cr*',
        possession: 'Dec 2028',
        status: 'Active',
        rera: 'P52100051765',
        tags: ['2bhk', '3bhk'],
        idealFor: 'Mid-to-senior IT architects and upgrade buyers prioritizing rapid construction progress and signature Sector R22 sky amenities.',
        investmentThesis: 'Located in Sector R22 (22nd Avenue) with rapid construction velocity, Atmos captures strong upgrade demand for larger 3 BHK homes (1,007–1,032 sq.ft.) bridging compact 2 BHKs and ultra-luxury Canvas residences.',
        connectivityHighlight: '8 mins from Hinjewadi Phase 1, direct access to Township internal boulevards and PMRDA corridor.',
        acresOrScale: '22nd Avenue High-Rise Cluster · Sector R22 · Sky Wellness Club',
        rentalRange: '₹32,000 – ₹48,000 / month (projected)',
        paymentPlan: 'Active Construction-Linked Slab Plan',
        faqSlug: 'atmos-sector-r22',
        artifactSlug: 'kolte-patil-atmos-specification-dossier',
        blogSlug: 'atmos-premium-living',
        architecturalNotes: [
            'Contemporary high-rise towers featuring wide sun decks, cross-ventilated living rooms, and acoustic window sealing',
            'Rooftop stargazing deck, wellness sky lounge, infinity-edge swimming pool, and indoor recreation club',
            'Spacious 2 BHK (810 sq.ft.) and 3 BHK (1,007–1,032 sq.ft.) carpet configurations'
        ],
        siblingIds: ['canvas', 'aros', 'qrious', 'echoes'],
        faqs: [
            {
                question: 'What are the carpet area and price details for Kolte Patil Atmos Sector R22?',
                answer: 'Atmos offers modern 2 BHK flats (~810 sq.ft., from ₹92 Lakhs*) and 3 BHK luxury homes (1,007–1,032 sq.ft.) starting from ₹1.15 Cr*.'
            },
            {
                question: 'What is the MahaRERA number and possession status for Atmos Hinjewadi?',
                answer: 'Kolte Patil Atmos (Sector R22) carries MahaRERA number P52100051765 with scheduled completion in December 2028.'
            },
            {
                question: 'Why do families upgrade to Atmos 3 BHK residences?',
                answer: 'Atmos combines superior cross-ventilation, dedicated sky lounge leisure areas, and 3-tier township security just 8–10 minutes from Rajiv Gandhi Infotech Park Phase 1.'
            },
            {
                question: 'Can NRI buyers book units in Kolte Patil Atmos remotely?',
                answer: 'Yes. Through the official sales desk and RERA-compliant online allotment workflows, NRIs can complete virtual walkthroughs, documentation, and loan coordination seamlessly.'
            },
            {
                question: 'How does Atmos Sector R22 differ from Canvas Sector R5 for 3 BHK buyers?',
                answer: 'Atmos provides accessible 3 BHK sizing (1,007–1,032 sq.ft. from ₹1.15 Cr*, Dec 2028), whereas Canvas delivers oversized luxury 3, 3.5 & 4 BHK sky residences (1,332–2,023 sq.ft. from ₹1.59 Cr*, Dec 2030).'
            },
            {
                question: 'What signature rooftop amenities exist inside Atmos 22nd Avenue?',
                answer: 'Residents enjoy a rooftop stargazing deck, wellness lounge, infinity-edge swimming pool, indoor recreation zones, and seamless township parkland connectivity.'
            }
        ]
    },
    {
        id: 'aros',
        slug: 'kolte-patil-life-republic-aros-premium-2-3-bhk-flats-hinjewadi',
        name: 'Kolte Patil Aros',
        sector: 'Sector R13',
        typologyLabel: 'Park-Facing 2 & 3 BHK Homes',
        carpetRange: '750 – 1,080 sq.ft.',
        price: '₹92 Lakhs*',
        possession: 'June 2028',
        status: 'Active',
        rera: 'P52100047921',
        tags: ['2bhk', '3bhk'],
        idealFor: 'Families with children and wellness-focused professionals seeking direct adjacency to the 3.5-acre Central Urban Park and 4km fitness loop.',
        investmentThesis: 'Adjacent to the central ecological heart of Life Republic with earlier mid-2028 possession, Aros appeals strongly to end-users trading congestion in Wakad for parkside township serenity.',
        connectivityHighlight: '0 mins from 4km Jogging Spine & 3.5-acre Urban Park; 10 mins to Hinjewadi Ph 1.',
        acresOrScale: 'Park-Facing Multi-Tower Enclave · Sector R13',
        rentalRange: '₹29,000 – ₹45,000 / month (projected)',
        paymentPlan: 'Construction-Linked Schedule (Mid-2028 Possession)',
        faqSlug: 'aros-sector-r13',
        artifactSlug: 'kolte-patil-aros-specification-dossier',
        blogSlug: 'aros-sector-r13-urban-park-living-review',
        architecturalNotes: [
            'High-rise community overlooking Life Republic’s 3.5-acre Central Urban Park and landscaped greens',
            'Flexible 2 BHK Elite (750–795 sq.ft.), 3 BHK Imperial (980–1,020 sq.ft.), and 3 BHK Regal (1,080 sq.ft.) options',
            'Cricket simulation zone, senior citizen sit-outs, amphitheatre, and clubhouse amenities'
        ],
        siblingIds: ['atmos', 'qrious', 'echoes', 'canvas'],
        faqs: [
            {
                question: 'Where is Kolte Patil Aros situated inside Life Republic?',
                answer: 'Aros is located in Sector R13 right alongside the 3.5-acre Central Urban Park and the township’s 4 km jogging and cycling spine.'
            },
            {
                question: 'What is the starting price and RERA ID of Aros Hinjewadi?',
                answer: '2 BHK Elite residences start from ₹92 Lakhs* and 3 BHK Imperial/Regal configurations start from ₹1.18 Cr*. Sector R13 is registered under MahaRERA P52100047921 / P52100034608.'
            },
            {
                question: 'When is possession of Life Republic Aros planned?',
                answer: 'Possession for Aros in Sector R13 is targeted for June 2028.'
            },
            {
                question: 'What recreational facilities are inside Aros?',
                answer: 'Residents enjoy swimming pools, open-air amphitheatre spaces, landscaped gardens, indoor fitness studios, and direct access to township-wide sports courts.'
            },
            {
                question: 'Why do families with young children and seniors prefer Aros Sector R13?',
                answer: 'Direct zero-minute access to the 3.5-acre Central Urban Park, car-free walking trails, senior citizen sit-outs, and proximity to Anisha Global School make R13 ideal for multi-generational end-users.'
            },
            {
                question: 'Are park-facing balconies available in Aros 3 BHK Imperial and Regal flats?',
                answer: 'Yes. Select Sector R13 towers overlook the landscaped parkland greens, providing unobstructed natural light and lower ambient noise than Wakad roadside apartments.'
            }
        ]
    },
    {
        id: '24k-espada',
        slug: 'kolte-patil-life-republic-24k-espada-ultra-luxury-row-houses-hinjewadi',
        name: 'Kolte Patil 24K Espada',
        sector: 'Sector R24 / R31',
        typologyLabel: '4 & 5 BHK Ultra-Luxury Row Houses',
        carpetRange: '2,850 – 3,618 sq.ft.',
        price: '₹3.40 Cr*',
        possession: 'Dec 2027',
        status: 'Active',
        rera: 'P52100002646',
        tags: ['4bhk', 'row-house', 'villa'],
        idealFor: 'Business owners, senior executives, and HNIs demanding horizontal land-backed luxury row villas with private gardens and an exclusive 24K club.',
        investmentThesis: 'Built under Kolte-Patil’s bespoke 24K luxury label, ultra-low-density 4 & 5 BHK row houses near Hinjewadi command lasting capital preservation due to scarce freehold-feel land supply in Pune West.',
        connectivityHighlight: '1 min to 150-ft Main Spine Road, ~12 mins to Mumbai-Pune Expressway exit.',
        acresOrScale: 'Low-Density 24K Estate Row Villas · Private Elevators & Lawns',
        rentalRange: '₹95,000 – ₹1.45 Lakhs / month (projected corporate leases)',
        paymentPlan: 'Phased 24K Luxury Milestone Payment Plan',
        faqSlug: '24k-espada-sector-r31',
        artifactSlug: 'kolte-patil-24k-espada-specification-dossier',
        blogSlug: '24k-espada-vs-sound-of-soul-row-houses-hinjewadi',
        architecturalNotes: [
            'Multi-level 4 BHK (2,850 sq.ft.) and 5 BHK Signature (3,618 sq.ft.) gated row villas',
            'Private landscaped backyard decks, internal elevator provision, and covered two-car private porches',
            'Exclusive access to private 24K residents’ clubhouse alongside 390-acre township amenities'
        ],
        siblingIds: ['sound-of-soul', 'villas', 'canvas', 'nora'],
        faqs: [
            {
                question: 'What configurations are offered at Kolte Patil 24K Espada?',
                answer: '24K Espada features expansive 4 BHK Luxury Row Villas (2,850 sq.ft. carpet, from ₹3.10 Cr*) and 5 BHK Signature Estates (3,618 sq.ft. carpet, up to ₹3.50 Cr*).'
            },
            {
                question: 'What distinguishes 24K Espada from standard apartments in Hinjewadi?',
                answer: 'Each residence provides independent row-villa privacy, private garden spaces, internal vertical lift provisions, and members-only 24K clubhouse privileges inside a guarded 390-acre township.'
            },
            {
                question: 'What is the MahaRERA compliance status of 24K Espada?',
                answer: '24K Espada in Life Republic holds MahaRERA registration (P52100002646 / P52100052345), verifiable directly on maharera.maharashtra.gov.in.'
            },
            {
                question: 'Are ready/near-completion row house units available in Life Republic?',
                answer: 'Yes, prospective HNI buyers can compare phased Dec 2027 deliveries in 24K Espada against ready-to-move 4 BHK options in Sound of Soul via the official sales desk.'
            },
            {
                question: 'Does 24K Espada include private parking and garden spaces?',
                answer: 'Every 4 & 5 BHK Espada row villa integrates dedicated multi-car covered porches, private front/rear landscaped decks, and terrace entertainment lounges.'
            },
            {
                question: 'Why do CXOs prefer 24K Espada over Baner/Wakad bungalows?',
                answer: '24K Espada pairs low-density private villa living with 390 acres of managed greenery, a captive fire station, Anisha Global School, and 12-minute access to Mumbai–Pune Expressway.'
            }
        ]
    },
    {
        id: 'sound-of-soul',
        slug: 'kolte-patil-life-republic-sound-of-soul-luxury-4-bhk-row-houses-hinjewadi',
        name: 'Kolte Patil Sound of Soul',
        sector: 'Sector R15 / R17A',
        typologyLabel: 'Luxury 4 BHK Ready Row Houses',
        carpetRange: '2,450 – 2,780 sq.ft.',
        price: '₹2.90 Cr*',
        possession: 'Ready to Move',
        status: 'Ready to Move',
        rera: 'P52100049289',
        tags: ['4bhk', 'row-house', 'villa'],
        idealFor: 'Multi-generational families wanting immediate possession in an ultra-serene triplex row house enclave without construction wait.',
        investmentThesis: 'Ready-to-move 4 BHK horizontal inventory in an operational 390-acre gated township removes delivery risk while offering instant rental/self-occupation utility and strong appreciation alongside Marunji Ring Road.',
        connectivityHighlight: 'Quiet Sector R15/R17A tranquil pocket near water-feature landscaping, 10 mins from Main Gate.',
        acresOrScale: 'Ready Triplex Row House Enclave · Sector R15 / R17A',
        rentalRange: '₹85,000 – ₹1.25 Lakhs / month',
        paymentPlan: 'Immediate Ready Possession / Zero GST Applicable',
        faqSlug: 'sound-of-soul-sector-r17a',
        artifactSlug: 'kolte-patil-sound-of-soul-specification-dossier',
        blogSlug: '24k-espada-vs-sound-of-soul-row-houses-hinjewadi',
        architecturalNotes: [
            'Ready triplex 4 BHK Row Houses (2,450–2,780 sq.ft.) with private lawn terraces and double-height living zones',
            'Curated water bodies, sensory Zen pathways, private leisure deck, and bespoke Italian-grade finishes',
            'Immediate gated community security, operational township water/power redundancy, and walkability to schools'
        ],
        siblingIds: ['24k-espada', 'villas', 'nora', 'canvas'],
        faqs: [
            {
                question: 'Is Kolte Patil Sound of Soul ready to move in?',
                answer: 'Yes, Sound of Soul offers ready-to-move 4 BHK luxury row houses in Life Republic with prices starting around ₹2.90 Cr*.'
            },
            {
                question: 'What sizes are available in Sound of Soul Row Houses?',
                answer: 'Carpet areas span ~2,450 sq.ft. (4 BHK Row House) up to ~2,780 sq.ft. (4 BHK Royal Villa format) complete with private garden setbacks.'
            },
            {
                question: 'How does Sound of Soul compare with 24K Espada?',
                answer: 'Sound of Soul provides immediate ready-to-move 4 BHK row house living from ₹2.90 Cr*, whereas 24K Espada spans larger 4 & 5 BHK bespoke 24K couture specifications up to ₹3.50 Cr*.'
            },
            {
                question: 'What amenities are included for Sound of Soul residents?',
                answer: 'Residents receive dedicated enclave Zen gardens, clubhouse access, and full privileges across Life Republic’s schools, sports courts, and 3.5-acre central park.'
            },
            {
                question: 'Is GST charged on ready-to-move units at Sound of Soul?',
                answer: 'No. Completed OC-received residential units in Maharashtra are exempt from 5% GST, creating substantial tax savings compared with under-construction luxury projects.'
            },
            {
                question: 'What is the MahaRERA ID for Sound of Soul Life Republic?',
                answer: 'Sound of Soul Sector R15/R17A holds MahaRERA compliance under P52100049289 (with contiguous phase mapping P52100079424).'
            }
        ]
    },
    {
        id: 'villas',
        slug: 'kolte-patil-life-republic-villas-hinjewadi',
        name: 'Kolte Patil Signature Villas',
        sector: 'Sector R24 Enclave',
        typologyLabel: 'Private 4 & 5 BHK Gated Villas',
        carpetRange: '3,000 – 4,500 sq.ft.',
        price: '₹3.50 Cr*',
        possession: 'Ready / Limited',
        status: 'Active',
        rera: 'P52100002646',
        tags: ['4bhk', 'villa', 'row-house'],
        idealFor: 'Ultra-high-net-worth families seeking independent villa land ownership combined with managed township security and club infrastructure.',
        investmentThesis: 'Ultra-low-density independent villas inside a 390-acre tier-1 developer township are virtually impossible to replicate today inside municipal Hinjewadi corridors.',
        connectivityHighlight: 'Private villa avenue connecting directly to the 150-ft Spine Road and Mumbai-Pune Expressway.',
        acresOrScale: 'Ultra-Low-Density Villa Enclave · Independent Plot Ownership',
        rentalRange: '₹1.10 Lakhs – ₹1.60 Lakhs / month',
        paymentPlan: 'Custom Bespoke Estate Allocation Terms',
        faqSlug: 'signature-villas-hinjewadi',
        artifactSlug: 'kolte-patil-villas-specification-dossier',
        blogSlug: 'signature-villas-hinjewadi-luxury-estate-guide',
        architecturalNotes: [
            'Expansive private villa plots with manicured private lawns, personal plunge-pool scope, and servant quarters',
            'Architectural grandeur featuring double-height foyers, sky terraces, and covered multi-car parking',
            'Protected by Life Republic’s biometric perimeter surveillance and captive township fire station'
        ],
        siblingIds: ['24k-espada', 'sound-of-soul', 'nora', 'canvas'],
        faqs: [
            {
                question: 'What is the starting price of standalone villas in Kolte Patil Life Republic?',
                answer: 'Signature independent 4 & 5 BHK villas at Life Republic Hinjewadi start around ₹3.50 Cr* depending on plot size and customization.'
            },
            {
                question: 'How do Life Republic villas differ from standalone villa schemes near Hinjewadi?',
                answer: 'Unlike isolated villa layouts lacking social infrastructure, Life Republic villa owners have an operational ICSE/CBSE school, fire station, 150-ft concrete arterial roads, and maintained green parks on campus.'
            },
            {
                question: 'Are private row houses or bungalow plots also available nearby?',
                answer: 'Yes, buyers can explore 24K Espada row villas, Sound of Soul ready row houses, or Nora gated bungalow plots to match custom construction preferences.'
            },
            {
                question: 'Do Signature Villas provide multi-generational privacy and staff quarters?',
                answer: 'Yes. Layouts incorporate independent ground-level guest/elder suites, servant quarters, private sky terraces, and gated garden lawns.'
            },
            {
                question: 'What makes gated villas in Marunji–Hinjewadi resilient for NRI generational wealth?',
                answer: 'Owned land underneath an RERA-sanctioned Tier-1 township combines scarce supply with zero encroachment risk under professional Kolte-Patil estate management.'
            }
        ]
    },
    {
        id: 'nora',
        slug: 'kolte-patil-life-republic-nora-bungalow-plots-hinjewadi',
        name: 'Kolte Patil Nora Bungalow Plots',
        sector: 'Sector R17B',
        typologyLabel: 'Custom Gated Bungalow Plots',
        carpetRange: '2,200 – 5,000+ sq.ft. Plot Area',
        price: '₹1.80 Cr*',
        possession: 'Ready Infrastructure Plots',
        status: 'Active',
        rera: 'P52100022278',
        tags: ['plot', 'villa'],
        idealFor: 'Land investors and families wishing to architect their own bespoke bungalow inside an RERA-compliant gated township with ready civic utilities.',
        investmentThesis: 'Pure non-agricultural gated plotted development by Kolte-Patil inside Hinjewadi-Marunji commands exceptional land scarcity appreciation without standalone rural-plot title risks.',
        connectivityHighlight: 'Adjacent to tranquil township parkland, 5 mins to Spine Road & 10–12 mins to Hinjewadi Phase 1.',
        acresOrScale: 'Gated NA Bungalow Plots · Sector R17B · Ready Civic Lines',
        rentalRange: 'Land Asset / Custom Bungalow Yield',
        paymentPlan: 'Down-Payment & Plot Registry Schedule',
        faqSlug: 'nora-bungalow-plots-r17b',
        artifactSlug: 'kolte-patil-nora-specification-dossier',
        blogSlug: 'nora-bungalow-plots-sector-r17b-investment-guide',
        architecturalNotes: [
            'Demarcated NA residential bungalow plots with ready internal concreted avenues and storm-water drains',
            'Pre-provisioned underground electricity, piped township water lines, and sewage infrastructure at plot boundary',
            'Freedom to design custom G+1 or G+2 luxury bungalows conforming to township design guidelines'
        ],
        siblingIds: ['24k-espada', 'sound-of-soul', 'villas', 'canvas'],
        faqs: [
            {
                question: 'What is the MahaRERA registration number for Kolte Patil Nora Plots?',
                answer: 'Nora Bungalow Plots in Sector R17B are registered under MahaRERA number P52100022278.'
            },
            {
                question: 'What plot sizes and prices are available in Nora at Life Republic?',
                answer: 'Bungalow plots typically start around 2,200+ sq.ft. upwards of ₹1.80 Cr*, depending on exact corner/park-facing plot dimensions.'
            },
            {
                question: 'Do Nora plot owners get full access to Life Republic township amenities?',
                answer: 'Yes, Nora is seamlessly integrated within the 390-acre township security perimeter with access to roads, green reserves, Anisha Global School, and civic utilities.'
            },
            {
                question: 'Are Nora Sector R17B plots non-agricultural (NA) with 7/12 title clearance?',
                answer: 'Yes. All plots in Nora Sector R17B carry sanctioned residential NA clearances, PMRDA layout permissions, and demarcated utility connections.'
            },
            {
                question: 'Can homeowners design their own architect bungalow on a Nora plot?',
                answer: 'Yes, buyers may construct bespoke G+1 or G+2 villas tailored to family taste while adhering to Life Republic architectural setback and height harmonizing rules.'
            },
            {
                question: 'Why are gated township NA plots outperforming peripheral agricultural plots in Pune West?',
                answer: 'Township NA plots eliminate litigation, boundary encroachment, and missing municipal utility risks while capturing direct appreciation from Metro Line 3 and PMRDA Ring Road.'
            }
        ]
    },
    {
        id: 'universe',
        slug: 'kolte-patil-life-republic-universe-luxury-2-bhk-flats-hinjewadi',
        name: 'Kolte Patil The Universe',
        sector: 'Sector R10',
        typologyLabel: 'Smart 2 BHK (Planet Smart City)',
        carpetRange: '650 – 720 sq.ft.',
        price: '₹78 Lakhs* (Sold Out / Resale)',
        possession: 'Ready Possession',
        status: 'Sold Out / Resale',
        rera: 'P52100027629',
        tags: ['2bhk'],
        idealFor: 'End-users and investors seeking ready-to-move IoT smart homes in Hinjewadi via verified resale/rental or exploring nearby active Sector R34/R31 launches.',
        investmentThesis: 'Developed in collaboration with Planet Smart City, Sector R10 achieved complete sell-out velocity and commands strong tenant retention (~₹26k–₹32k/month rent) thanks to smart community features.',
        connectivityHighlight: 'Near township town-plaza hub and ~2–5 mins to Spine Road & Metro access.',
        acresOrScale: 'Planet Smart City Co-Creation · Sector R10 · 25+ Smart Features',
        rentalRange: '₹26,000 – ₹33,000 / month',
        paymentPlan: 'Sold Out Primary / Verified Resale & Leasing Desk',
        faqSlug: 'universe-sector-r10',
        artifactSlug: 'kolte-patil-universe-specification-dossier',
        blogSlug: 'universe-sector-r10-review',
        architecturalNotes: [
            'Co-designed with Planet Smart City incorporating 25+ smart tech, SOS poles, and energy-efficient systems',
            'Community co-working hubs, shared library/maker labs, outdoor gyms, and urban agriculture patches',
            'Ready/established Sector R10 social community with high occupancy'
        ],
        siblingIds: ['duet', 'echoes', 'qrious', 'arezo'],
        faqs: [
            {
                question: 'Are developer units still open in Kolte Patil The Universe Sector R10?',
                answer: 'The primary developer inventory in The Universe (RERA: P52100027629) is sold out; buyers looking for similar pricing and new-launch payment plans can explore Duet (Sector R34) and Echoes (Sector R31), or inquire for limited verified resale availability.'
            },
            {
                question: 'What makes The Universe unique among 2 BHK clusters in Life Republic?',
                answer: 'The Universe integrates Planet Smart City solutions—including air-quality sensors, shared digital innovation hubs, and smart water/energy management—across an active Hinjewadi sector.'
            },
            {
                question: 'What rental income does a 2 BHK flat in Universe R10 generate?',
                answer: 'Semi-furnished and furnished 2 BHK units in Sector R10 fetch ₹26,000 to ₹33,000 per month from IT professionals working in Hinjewadi Phases 1–3.'
            },
            {
                question: 'Which currently open cluster offers similar smart-home appeal to The Universe?',
                answer: 'Active buyers seeking new developer inventory compare Qrious (Sector R14, smart homes on 150-ft Spine Road) and Duet (Sector R34, starting ₹79L*).'
            },
            {
                question: 'What community innovations are part of Planet Smart City Sector R10?',
                answer: 'Features include shared Innovation Hub coworking rooms, library of things, smart solar benches, SOS emergency beacons, and community urban gardens.'
            }
        ]
    },
    {
        id: 'arezo',
        slug: 'kolte-patil-life-republic-arezo-efficient-2-bhk-flats-hinjewadi',
        name: 'Kolte Patil Arezo',
        sector: 'Sector R4 / R16',
        typologyLabel: 'Efficient 2 BHK Ready Residences',
        carpetRange: '660 – 720 sq.ft.',
        price: '₹78 Lakhs* (Resale / Limited)',
        possession: 'Ready Possession',
        status: 'Ready to Move',
        rera: 'P52100018539',
        tags: ['2bhk'],
        idealFor: 'Immediate end-users seeking an established residential enclave with mature landscaping and predictable community living.',
        investmentThesis: 'With high occupancy and strong historical capital growth since launch, Arezo provides steady rental demand from Hinjewadi Phase 1 & 2 tech employees.',
        connectivityHighlight: '4 mins from Township Plaza and Spine Road entrance.',
        acresOrScale: 'Completed Sector R4/R16 Community · High Occupancy',
        rentalRange: '₹26,000 – ₹32,000 / month',
        paymentPlan: 'Ready Resale / Zero Wait Occupation',
        faqSlug: 'arezo-sector-r16',
        artifactSlug: 'kolte-patil-arezo-specification-dossier',
        blogSlug: 'arezo-oro-avenue-ready-possession-2-bhk-review',
        architecturalNotes: [
            'Multi-tower efficient 2 BHK floor plates engineered for functional natural light and zero dead corridors',
            'Mature internal landscaped gardens, children’s play zones, and dedicated multi-level parking',
            'Verified MahaRERA P52100018539 residential enclave with active society governance'
        ],
        siblingIds: ['duet', 'universe', 'oro-avenue', 'i-tower'],
        faqs: [
            {
                question: 'What is the MahaRERA number and status of Kolte Patil Arezo?',
                answer: 'Arezo is registered under MahaRERA P52100018539. Direct developer inventory is primarily sold out, with buyers comparing Duet or Echoes for new launches and contacting the desk for ready resale units.'
            },
            {
                question: 'How close is Arezo to Hinjewadi IT Park?',
                answer: 'Arezo sits comfortably inside Life Republic with a 10–12 minute drive to Hinjewadi Phase 1 & 2 via the 150-ft Spine Road.'
            },
            {
                question: 'What makes Arezo 16th Avenue attractive to end-user families?',
                answer: 'Active resident welfare society operations, mature kids’ play courts, podium parking, and zero construction waiting time appeal directly to working couples.'
            },
            {
                question: 'Do Arezo residents use Crimson Anisha Global School and township parks?',
                answer: 'Yes. All Arezo homeowners share full membership access to the 390-acre green trails, Anisha Global School proximity, retail plazas, and township 24x7 security.'
            },
            {
                question: 'What alternatives exist if buyers want flexible payment slabs like Arezo sizing?',
                answer: 'For structured construction-linked payment plans in contemporary 2 BHK footprints, explore Duet (Sector R34) starting ₹79L* or Qrious (Sector R14) starting ₹89L*.'
            }
        ]
    },
    {
        id: 'oro-avenue',
        slug: 'kolte-patil-life-republic-oro-avenue-smart-2-bhk-hinjewadi',
        name: 'Kolte Patil ORO Avenue',
        sector: 'Sector R2 / R9',
        typologyLabel: 'Smart 2 BHK Ready Homes',
        carpetRange: '640 – 690 sq.ft.',
        price: '₹78 Lakhs* (Resale / Ready)',
        possession: 'Ready to Move',
        status: 'Ready to Move',
        rera: 'P52100017116',
        tags: ['2bhk'],
        idealFor: 'Ready-possession homebuyers and rental investors prioritizing proximity to the township entrance gate and retail promenade.',
        investmentThesis: 'Located near Sector R2/R9’s high-convenience zone, ORO Avenue maintains rapid tenant turnaround and steady resale demand from single IT professionals and young couples.',
        connectivityHighlight: '3–5 mins to Main Gate entrance & township commercial high street.',
        acresOrScale: 'Completed Sector R9 Cluster · Retail Promenade Adjacent',
        rentalRange: '₹25,000 – ₹31,000 / month',
        paymentPlan: 'Ready Possession Resale / Rental Yield Focus',
        faqSlug: 'oro-avenue-sector-r9',
        artifactSlug: 'kolte-patil-oro-avenue-specification-dossier',
        blogSlug: 'arezo-oro-avenue-ready-possession-2-bhk-review',
        architecturalNotes: [
            'Ready smart-size 2 BHK homes near Sector R2/R9 community plazas and retail convenience stores',
            'Operational landscaped courtyards, fitness area, and direct access to township bus/cab pickup zones',
            'Registered under MahaRERA P52100017116'
        ],
        siblingIds: ['duet', 'i-tower', 'arezo', 'first-avenue'],
        faqs: [
            {
                question: 'Is ORO Avenue ready to move in at Life Republic Hinjewadi?',
                answer: 'Yes, ORO Avenue (MahaRERA: P52100017116) is an operational, ready sector near the township’s entry corridor, with inquiries handled for available resale inventory or new-launch alternatives like Duet.'
            },
            {
                question: 'What makes ORO Avenue popular with IT renters in Hinjewadi?',
                answer: 'Proximity to the main entrance gate, shared IT company bus pickup hubs, daily supermarkets, and low vacancy turnarounds drive strong tenant demand.'
            },
            {
                question: 'What is the carpet area range for ORO Avenue 2 BHK flats?',
                answer: 'ORO Avenue smart 2 BHK homes typically range between 640 and 690 sq.ft. carpet area.'
            },
            {
                question: 'Does ORO Avenue attract GST on verified resale units?',
                answer: 'No. Because ORO Avenue holds completion certification, secondary resale purchases do not carry under-construction GST.'
            },
            {
                question: 'How does ORO Avenue compare with new-launch Duet 2 BHK?',
                answer: 'ORO Avenue prioritizes immediate rentability in compact 640–690 sq.ft. ready units, whereas Duet Sector R34 offers new-generation 740–766 sq.ft. layouts with Dec 2030 staged payment convenience.'
            }
        ]
    },
    {
        id: 'i-tower',
        slug: 'kolte-patil-life-republic-i-towers-smart-homes-hinjewadi',
        name: 'Kolte Patil i-Towers',
        sector: 'Sector R7 / R16',
        typologyLabel: 'Smart 2 & 3 BHK Established High-Rise',
        carpetRange: '750 – 950 sq.ft.',
        price: '₹78 Lakhs* (Resale / Ready)',
        possession: 'Ready to Move',
        status: 'Ready to Move',
        rera: 'P52100022154',
        tags: ['2bhk', '3bhk'],
        idealFor: 'Active families seeking ready possession high-rise living immediately beside township multi-sport courts and academies.',
        investmentThesis: 'Combines established ready-community occupancy (~90%+) with sports-adjacent demand from IT families.',
        connectivityHighlight: '3 mins from Township Sports Hub & Spine Road transit.',
        acresOrScale: 'Ready Sports-Zone High-Rise · ~90% Occupancy',
        rentalRange: '₹28,000 – ₹42,000 / month',
        paymentPlan: 'Completed Cluster Resale / Leasing Desk',
        faqSlug: 'i-towers-sector-r7',
        artifactSlug: 'kolte-patil-i-towers-specification-dossier',
        blogSlug: 'i-towers-first-avenue-3rd-avenue-township-track-record',
        architecturalNotes: [
            'Established smart-home residential towers adjacent to cricket, tennis, and multi-sport facilities',
            '2 BHK (750 sq.ft.) & 3 BHK (950 sq.ft.) livable layouts with active society amenities',
            'Verified MahaRERA P52100022154 compliance'
        ],
        siblingIds: ['aros', 'first-avenue', 'qrious', 'atmos'],
        faqs: [
            {
                question: 'What is the status and location of Kolte Patil i-Towers?',
                answer: 'i-Towers (Sector R7/R16, MahaRERA P52100022154) is a ready, high-occupancy residential cluster situated right next to the township sports hub. Prospective buyers seeking new-construction inventory are also guided toward Aros and Qrious.'
            },
            {
                question: 'What sports and fitness facilities border i-Towers Sector R7?',
                answer: 'Residents step directly out to cricket pitch nets, multi-sport courts, jogging tracks, and landscaped gardens adjacent to R7.'
            },
            {
                question: 'What apartment typologies exist inside i-Towers?',
                answer: 'i-Towers comprises practical 2 BHK (~750 sq.ft.) and 3 BHK (~950 sq.ft.) family residences with established society maintenance.'
            },
            {
                question: 'Is i-Towers suitable for proof-testing Kolte Patil Life Republic build quality?',
                answer: 'Yes. Prospective new-launch buyers routinely walk i-Towers alongside First Avenue to inspect live community maintenance, greenery growth, and resident satisfaction firsthand.'
            },
            {
                question: 'What new launches compare most closely to i-Towers 2 & 3 BHK plans?',
                answer: 'Compare i-Towers directly against Sector R13 Aros (park-facing, ₹92L*+) and Sector R14 Qrious (retail spine, ₹89L*+).'
            }
        ]
    },
    {
        id: 'first-avenue',
        slug: 'kolte-patil-life-republic-first-avenue-premium-2-3-bhk-hinjewadi',
        name: 'Kolte Patil First Avenue',
        sector: 'Sector R1',
        typologyLabel: 'Legacy 2 & 3 BHK Community Homes',
        carpetRange: '760 – 1,050 sq.ft.',
        price: '₹78 Lakhs* (Resale)',
        possession: 'Completed / Ready',
        status: 'Sold Out / Resale',
        rera: 'P52100002646',
        tags: ['2bhk', '3bhk'],
        idealFor: 'Buyers prioritizing mature 10-year trees, operational neighborhood shops, and immediate Main Gate connectivity.',
        investmentThesis: 'First Avenue serves as the flagship legacy benchmark of Life Republic, showcasing 10+ years of maintenance standards and sustained capital appreciation since township inception.',
        connectivityHighlight: 'Immediate proximity to Main Entrance Gate & 150-ft Spine Road.',
        acresOrScale: 'Pioneer Township Sector R1 · Mature 10-Year Greens',
        rentalRange: '₹27,000 – ₹41,000 / month',
        paymentPlan: 'Completed Primary Sector / Secondary Resale Only',
        faqSlug: 'first-avenue-sector-r1',
        artifactSlug: 'kolte-patil-first-avenue-specification-dossier',
        blogSlug: 'i-towers-first-avenue-3rd-avenue-township-track-record',
        architecturalNotes: [
            'Pioneer residential avenue featuring mature shade trees, landscaped podiums, and established community life',
            'Walking distance to township main-gate retail, medical pharmacies, and transport stands',
            'Proves Kolte-Patil’s long-term township upkeep and asset durability'
        ],
        siblingIds: ['3rd-avenue', 'i-tower', 'aros', 'atmos'],
        faqs: [
            {
                question: 'Why does First Avenue matter when evaluating new launches at Life Republic?',
                answer: 'Visiting Sector R1 (First Avenue) lets homebuyers inspect 10-year-old completed buildings, tree canopies, and active community management firsthand before booking new launches like Echoes, Canvas, or Duet.'
            },
            {
                question: 'Where is First Avenue situated inside Kolte Patil Life Republic?',
                answer: 'First Avenue occupies Sector R1 immediately adjacent to the main Marunji entrance gate and high-street retail boulevard.'
            },
            {
                question: 'Are developer units still available for primary booking in First Avenue?',
                answer: 'First Avenue (MahaRERA: P52100002646) is 100% delivered and occupied; buyers interested in Sector R1 explore secondary market resale or book new developer clusters.'
            },
            {
                question: 'How has property value in First Avenue appreciated over time?',
                answer: 'Early Sector R1 homeowners have experienced steady multi-cycle appreciation backed by operational campus schools, roads, and high occupancy (~95%).'
            },
            {
                question: 'What active clusters replicate First Avenue’s spacious 2 & 3 BHK family vibe?',
                answer: 'Aros (Sector R13), Atmos (Sector R22), and Qrious (Sector R14) bring updated 2026–2030 sky amenities to that proven township community model.'
            }
        ]
    },
    {
        id: '3rd-avenue',
        slug: 'kolte-patil-life-republic-3rd-avenue',
        name: 'Kolte Patil 3rd Avenue',
        sector: 'Sector R3',
        typologyLabel: '2 & 3 BHK Boulevard Residences',
        carpetRange: '780 – 1,040 sq.ft.',
        price: 'Sold Out / Resale',
        possession: 'Completed / Ready',
        status: 'Sold Out / Resale',
        rera: 'P52100016987',
        tags: ['2bhk', '3bhk'],
        idealFor: 'Buyers looking into established Sector R3 community residences near Anisha Global School and township commercial plazas.',
        investmentThesis: 'Demonstrates high long-term resident stickiness along Life Republic’s central educational and commercial boulevard, supporting strong resale valuations.',
        connectivityHighlight: '1 min from Town Plaza and walkable to Crimson Anisha Global School.',
        acresOrScale: 'Completed Sector R3 Boulevard · Walkable to Global School',
        rentalRange: '₹28,000 – ₹42,000 / month',
        paymentPlan: 'Completed Cluster / Secondary Market Only',
        faqSlug: '3rd-avenue-sector-r3',
        artifactSlug: 'kolte-patil-3rd-avenue-specification-dossier',
        blogSlug: 'i-towers-first-avenue-3rd-avenue-township-track-record',
        architecturalNotes: [
            'Well-settled Sector R3 residential cluster integrated along commercial lifestyle avenues',
            'Direct pedestrian access to Crimson Anisha Global School and internal shuttle zones',
            'Registered under MahaRERA P52100016987'
        ],
        siblingIds: ['first-avenue', 'canvas', 'aros', 'duet'],
        faqs: [
            {
                question: 'What is the status of 3rd Avenue Sector R3 in Life Republic?',
                answer: '3rd Avenue (Sector R3, MahaRERA P52100016987) is a completed, occupied community near the school and commercial zone. Contact the sales desk for active new-launch clusters (Echoes, Duet, Qrious, Canvas, Atmos) or verified resale assistance.'
            },
            {
                question: 'How close is 3rd Avenue Sector R3 to Crimson Anisha Global School?',
                answer: 'Sector R3 borders the campus education belt, giving resident children a safe 2–4 minute internal walk to Crimson Anisha Global School.'
            },
            {
                question: 'What configurations were delivered in 3rd Avenue Life Republic?',
                answer: 'Sector R3 delivered spacious 2 BHK (780+ sq.ft.) and 3 BHK (1,040 sq.ft.) family apartments along the main town plaza.'
            },
            {
                question: 'Is Sector R3 convenient for everyday grocery and medical needs?',
                answer: 'Yes. Commercial lifestyle shops, pharmacy clinics, banks, and dining options sit steps away along the central boulevard.'
            },
            {
                question: 'Which under-construction sector sits closest to Sector R3 amenities?',
                answer: 'Canvas (Sector R5) and Aros (Sector R13) sit directly nearby, sharing the same walkable proximity to Anisha Global School and central parks.'
            }
        ]
    }
];

export const TOWNSHIP_AMENITIES_CATALOG: TownshipAmenityCategory[] = [
    {
        category: 'Ecological & Urban Parkland',
        sectorCoverage: '70% Open Green Reserves township-wide',
        summary: 'Anchored by a 3.5-acre Central Urban Park and 7,700+ native trees creating a cooler micro-climate along the Marunji hills.',
        items: [
            { name: '3.5-Acre Central Urban Park', detail: 'Lush botanical gardens, shaded reading alcoves, meditation lawns, and seasonal floral trails accessible to every sector.', iconKey: 'Trees' },
            { name: '4 km Spine Cycling & Jogging Track', detail: 'Dedicated car-free pedestrian and cycling loops lined with avenue foliage along the 150-ft Spine Road.', iconKey: 'Compass' }
        ]
    },
    {
        category: 'Clubhouses, Sports & Wellness',
        sectorCoverage: 'Crimson Club & Sector Clubhouses',
        summary: 'Multiple cluster clubhouses complemented by township-scale swimming pools, indoor courts, and professional sports coaching.',
        items: [
            { name: 'Olympic-Length Pool & Sun Deck', detail: 'Temperature-assisted main lap pool, toddler splash zones, and resort-style poolside cabanas.', iconKey: 'Dumbbell' },
            { name: 'Multi-Sport Arena & Courts', detail: 'Cricket pitch nets, pickleball & padel courts (Canvas), floodlit tennis, basketball courts, and high-tech gyms.', iconKey: 'Building2' }
        ]
    },
    {
        category: 'Education, Governance & Safety',
        sectorCoverage: 'Serving 20,000+ Township Residents',
        summary: 'Fully functional civic infrastructure inside the gates so families do not commute onto highways for schooling or emergency response.',
        items: [
            { name: 'Crimson Anisha Global School', detail: 'Operational 4.5-acre international K-12 campus offering CBSE/ICSE education within safe walking distance.', iconKey: 'GraduationCap' },
            { name: 'Captive Township Fire Station & QRT', detail: 'Government-recognized on-site fire station, 24x7 biometric gate access, CCTV spine monitoring, and quick-response teams.', iconKey: 'ShieldCheck' }
        ]
    },
    {
        category: 'Smart ESG & Retail Convenience',
        sectorCoverage: 'All 16 Sectors Connected',
        summary: 'Integrated high-street retail, EV-ready parking infrastructure, solar common lighting, and zero-liquid-discharge water treatment.',
        items: [
            { name: '2.5 MLD Zero-Discharge & Solar Grid', detail: '750 kW solar offset for common areas, greywater recycling for gardens, and organic waste composting.', iconKey: 'Zap' },
            { name: 'High-Street Retail & Co-Working Hubs', detail: 'Neighborhood supermarkets, pharmacies, clinics, cafés, and Qrious/Canvas co-working lounges inside campus.', iconKey: 'HeartHandshake' }
        ]
    }
];

export const ECOSYSTEM_HUB_LINKS = [
    { label: 'Life Republic Township Home', to: '/', badge: '390-Acre Master Hub' },
    { label: 'All 16 Projects Portfolio', to: '/projects', badge: 'Compare Sectors' },
    { label: 'Kolte Patil Projects in Pune (All 24)', to: '/kolte-patil-projects-pune', badge: 'Pune Portfolio' },
    { label: 'Pune Real Estate Infrastructure', to: '/pune-real-estate-infrastructure', badge: 'Metro & Ring Road' },
    { label: 'Pune 67-Locality & Portfolio Atlas', to: '/locations-directory', badge: 'All 5 Pune Zones' },
    { label: '2 BHK Flats in Hinjewadi', to: '/2-bhk-flats-in-hinjewadi', badge: 'From ₹78L*' },
    { label: '3 BHK Flats in Hinjewadi', to: '/3-bhk-flats-in-hinjewadi', badge: 'Luxury High-Rise' },
    { label: '4 BHK Homes & Villas', to: '/4-bhk-flats-in-hinjewadi', badge: '24K & Estates' },
    { label: '2 BHK Flats in Pune (67 Zones)', to: '/2-bhk-flats-in-pune', badge: 'Pune-Wide Guide' },
    { label: '3 BHK Flats in Pune (67 Zones)', to: '/3-bhk-flats-in-pune', badge: 'Pune-Wide Guide' },
    { label: '4 BHK Homes & Villas in Pune', to: '/4-bhk-flats-in-pune', badge: 'Pune-Wide Luxury' },
    { label: 'Row Houses in Life Republic', to: '/row-houses-in-life-republic', badge: '24K Espada / SoS' },
    { label: 'Signature Villas near Hinjewadi', to: '/luxury-villas-near-hinjewadi', badge: 'Low Density' },
    { label: 'Nora Bungalow Plots', to: '/plots-in-hinjewadi', badge: 'Sector R17B' },
    { label: 'Research Artifacts & Spec Sheets', to: '/artifacts', badge: '31 Dossiers' },
    { label: '16-Cluster FAQ Knowledgebase', to: '/faqs', badge: '120+ Verified Q&As' },
    { label: 'Media Center & Township Blogs', to: '/media-center', badge: '28 Editorial Guides' },
    { label: 'Pune Market Research Reports', to: '/market-reports', badge: '17 Data Studies' },
    { label: 'Life Republic Precincts (R7–R34)', to: '/artifacts/life-republic-all-precincts-sectors-avenues-directory-2026', badge: 'Sectors & Avenues' },
    { label: '50+ Township Amenities', to: '/amenities', badge: 'School & Clubs' },
    { label: 'Location & Metro Line 3', to: '/location', badge: 'Infrastructure' },
    { label: 'Connectivity Matrix', to: '/connectivity', badge: 'Distance Guide' },
    { label: '2026 Master Township Guide', to: '/township-guide', badge: 'Pillar Monograph' },
    { label: 'Township Intelligence', to: '/township-intelligence', badge: 'Civic Infra' },
    { label: 'Lifestyle & Community', to: '/lifestyle', badge: '12,500+ Families' },
    { label: 'Sustainability & ESG', to: '/sustainability', badge: '70% Open Greens' },
    { label: 'IT Professionals Hub', to: '/it-professionals-hinjewadi', badge: 'Walk-to-Work ROI' },
    { label: 'NRI Investment Desk', to: '/nri-corner', badge: 'Global Buyers' },
    { label: 'Resident Reviews (4.8★)', to: '/testimonials', badge: 'Verified Stories' },
    { label: 'Long-Tail Hinjewadi Insights', to: '/insights', badge: 'Topic Guides' },
    { label: 'Official Sales Office & Visit', to: '/life-republic-sales-office-hinjewadi', badge: 'Book VIP Tour' }
];
