export type PuneRegionalZone =
    | 'Pune West'
    | 'PCMC'
    | 'Pune East'
    | 'Pune South'
    | 'Pune North & Central';

export interface PuneMicroMarketProfile {
    id: string;
    name: string;
    zone: PuneRegionalZone;
    demandAnchor: string;
    infrastructureProfile: string;
    buyerFit: string;
    commuteVsLifeRepublic: string;
    koltePatilTouchpoints: string[];
}

export interface KoltePatilPuneProject {
    id: string;
    name: string;
    microMarket: string;
    zone: PuneRegionalZone;
    assetType: 'Township' | 'Residential' | 'Row houses' | 'Commercial';
    configurations: string;
    summary: string;
    verifiedRera: string | null;
    verificationNote: string;
    recommendedPath: string;
}

export interface LifeRepublicPrecinctMap {
    term: string;
    slug: string;
    mappedSectors: string;
    primaryClusters: string[];
    description: string;
    targetPath: string;
}

export interface PuneInfrastructureProject {
    id: string;
    name: string;
    category: 'Metro Rail' | 'Ring Road & Expressways' | 'IT & Employment SEZ' | 'Airport & Aviation' | 'On-Campus Civic Infra';
    corridor: string;
    status: string;
    impactSummary: string;
    connectedKoltePatilProjects: string[];
    commuteImpact: string;
}

export const PUNE_INFRASTRUCTURE_PROJECTS: PuneInfrastructureProject[] = [
    {
        id: 'pune-metro-line-3',
        name: 'Pune Metro Line 3 (Hinjewadi Phase 3 – Shivajinagar Civil Court)',
        category: 'Metro Rail',
        corridor: 'Hinjewadi – Balewadi – Baner – University Chowk – Shivajinagar',
        status: 'Elevated Viaduct & Station Systems Advancement',
        impactSummary:
            'Elevated 23.3 km rapid transit backbone linking Rajiv Gandhi Infotech Park Phase 1–3 with Baner, Pune University, and the central Civil Court interchange (Lines 1 & 2).',
        connectedKoltePatilProjects: ['Life Republic (All 16 Sectors)', 'Green Olive', '24K Altura', '24K Sereno', 'City Avenue'],
        commuteImpact: 'Stations near Hinjewadi Phase 1 & Shivaji Chowk (~4.2 km from Life Republic Spine Gate)',
    },
    {
        id: 'pmrda-ring-road',
        name: 'PMRDA 110m Inner & Outer Pune Ring Road (Western Alignment)',
        category: 'Ring Road & Expressways',
        corridor: 'Marunji – Nere – Kasarsai – Parandwadi – Hinjewadi Bypass',
        status: 'Land Acquisition & Corridor Execution',
        impactSummary:
            'Multi-lane 110-meter high-speed ring corridor rerouting freight traffic out of city bottlenecks while connecting Marunji–Hinjewadi West directly to Chakan, Wagholi, and Sinhgad Road.',
        connectedKoltePatilProjects: ['Life Republic (Echoes, Duet, Canvas, Qrious)', '24K Stargaze', 'The Winds', 'Little Earth'],
        commuteImpact: 'Reduces Wakad–Hinjewadi junction congestion and amplifies West Pune land appreciation',
    },
    {
        id: 'mumbai-pune-missing-link',
        name: 'Mumbai–Pune Expressway Missing Link & Kiwale–Gahunje Interchanges',
        category: 'Ring Road & Expressways',
        corridor: 'Gahunje / MCA Stadium – Kiwale – Ravet – Mumbai Expressway',
        status: 'Tunneling & Viaduct Final Alignment',
        impactSummary:
            'Eliminates Ghat curves via wide cable-stayed bridges and tunnels, slashing Mumbai–Pune travel times by 25–30 minutes and strengthening weekend/NRI second-home demand across Hinjewadi–Kiwale.',
        connectedKoltePatilProjects: ['Life Republic Township', 'Little Earth (Kiwale)', 'Western Avenue (Wakad)'],
        commuteImpact: '~12–15 mins from Life Republic to Gahunje / Kiwale Expressway ramps',
    },
    {
        id: 'rajiv-gandhi-infotech-park',
        name: 'Rajiv Gandhi Infotech Park (Hinjewadi Phases 1, 2 & 3)',
        category: 'IT & Employment SEZ',
        corridor: 'Hinjewadi Ph 1 – Ph 2 – Ph 3 – Marunji Spine Road',
        status: 'Operational 450,000+ Tech Workforce Hub',
        impactSummary:
            'India’s leading Western IT/R&D hub hosting Infosys, TCS, Wipro, Cognizant, Persistent, and Tech Mahindra campuses generating sustained 2 & 3 BHK tenant absorption.',
        connectedKoltePatilProjects: ['Life Republic (All 16 Clusters)', 'Green Olive', 'Western Avenue'],
        commuteImpact: '~4.5 km / 10 mins from Life Republic via 150-ft arterial Spine Road',
    },
    {
        id: 'pune-east-it-metro-axis',
        name: 'Pune Metro Aqua Line & Kharadi–EON IT–Viman Nagar–Wagholi Axis',
        category: 'IT & Employment SEZ',
        corridor: 'Vanaz – Civil Court – Ramwadi – Kharadi – Wagholi',
        status: 'Aqua Line Operational + Ramwadi–Wagholi Extension Planning',
        impactSummary:
            'Links central Pune with Viman Nagar Phoenix Mall, EON Free Zone, WTC Kharadi Grade-A offices, and Wagholi growth townships.',
        connectedKoltePatilProjects: ['Tuscan Parkland', 'City Vista', 'IVY Estate', 'Springshire', 'IVY Row Houses', 'Mount Castle'],
        commuteImpact: 'Direct east-side office walkability & airport frontage connectivity',
    },
    {
        id: 'pune-international-airport-upgrade',
        name: 'Pune International Airport New Integrated Terminal & PCMC Rail Grid',
        category: 'Airport & Aviation',
        corridor: 'Lohegaon – Dhanori – Yerawada – Chakan – Moshi',
        status: 'New Terminal Operational + PCMC Purple Line Active',
        impactSummary:
            'Doubles domestic and international passenger capacity while PCMC Purple Line (PCMC – Swargate) anchors manufacturing/EV mobility across Pimpri, Chinchwad, Moshi, and Nigdi.',
        connectedKoltePatilProjects: ['Crown (Moshi)', 'Little Earth (Kiwale)', 'Giga Platinum', 'Life Republic NRI Desk'],
        commuteImpact: '~35–40 mins airport connectivity via Aundh–Ravet BRT & Spine arterial roads',
    },
    {
        id: 'life-republic-internal-civic-infra',
        name: 'Life Republic On-Campus 390-Acre Self-Sustained Civic Grid',
        category: 'On-Campus Civic Infra',
        corridor: 'Survey No. 74 Marunji – 150-ft Spine Road – Sectors R1 to R34',
        status: 'Operational & Expanding Across 16 Clusters',
        impactSummary:
            'Integrates 150-ft internal Spine Road, operational Crimson Anisha Global School, Captive Government-Recognized Fire Station, 3.5-acre Urban Park, 5-acre Sports Complex, 2.5 MLD water grid, and 750 kW solar.',
        connectedKoltePatilProjects: ['Canvas', 'Echoes', 'Duet', 'Qrious', 'Atmos', 'Aros', '24K Espada', 'Nora'],
        commuteImpact: 'Zero-highway internal walkability to school, parks, clinics & retail high streets',
    },
];

export interface PuneZoneSummary {
    zone: PuneRegionalZone;
    slug: string;
    headline: string;
    subheadline: string;
    growthDrivers: string[];
    reportSlug: string;
    articleTitle: string;
}

export const PUNE_ZONE_SUMMARIES: PuneZoneSummary[] = [
    {
        zone: 'Pune West',
        slug: 'pune-west',
        headline: 'Pune West IT, Residential & Education Corridor (22 Micro-Markets)',
        subheadline:
            'Anchored by Rajiv Gandhi Infotech Park (Hinjewadi Ph 1–3), Marunji integrated township belt, Wakad–Baner–Balewadi High Street, and Bavdhan–Bhugaon hills.',
        growthDrivers: [
            'Pune Metro Line 3 (Hinjewadi Phase 3 to Shivajinagar Civil Court corridor)',
            '450,000+ IT & R&D workforce across Hinjewadi Phases 1, 2 & 3',
            'PMRDA Inner & Outer Ring Road interchange around Marunji–Nere–Kasarsai',
            'Direct Mumbai–Pune Expressway access via Wakad & Gahunje exits',
        ],
        reportSlug: 'pune-west-pcmc-37-micro-market-real-estate-outlook-2026',
        articleTitle: 'Pune West & PCMC 37-Micro-Market Benchmark Report (2026)',
    },
    {
        zone: 'PCMC',
        slug: 'pcmc',
        headline: 'PCMC Automotive, Expressway & Northwest Housing Belt (15 Micro-Markets)',
        subheadline:
            'Spanning Tathawade, Punawale, Ravet, Kiwale–Mamurdi, Wakad-adjacent Pimple Saudagar, and industrial-residential corridors from Nigdi to Moshi and Bhosari.',
        growthDrivers: [
            'Pimpri-Chinchwad Municipal Corporation civic road grid & Pavana water supply upgrades',
            'MCA International Cricket Stadium & Expressway junction at Kiwale–Mamurdi–Ravet',
            'Pune Metro Purple Line (PCMC – Swargate) serving Pimpri, Chinchwad & Bhosari commuters',
            'High-value 2 & 3 BHK townships such as Little Earth Kiwale alongside Life Republic spillovers',
        ],
        reportSlug: 'pune-west-pcmc-37-micro-market-real-estate-outlook-2026',
        articleTitle: 'Pune West & PCMC 37-Micro-Market Benchmark Report (2026)',
    },
    {
        zone: 'Pune East',
        slug: 'pune-east',
        headline: 'Pune East EON IT, Airport & Commercial Axis (10 Micro-Markets)',
        subheadline:
            'Driven by Kharadi EON IT Park, WTC, Magarpatta–Hadapsar tech SEZs, Viman Nagar airport frontage, Koregaon Park–Kalyani Nagar luxury enclaves, and Wagholi townships.',
        growthDrivers: [
            'EON Free Zone, World Trade Center Kharadi, and Magarpatta Cybercity Grade-A office absorption',
            'Pune International Airport modernization (Lohegaon–Viman Nagar frontage)',
            'Pune Metro Aqua Line (Vanaz – Ramwadi) + Ramwadi–Wagholi extension visibility',
            'Commercial & residential footprint via City Vista, Tuscan Parkland & IVY Estate Wagholi',
        ],
        reportSlug: 'pune-east-south-central-30-micro-market-corridors-report-2026',
        articleTitle: 'Pune East, South & Central 30-Micro-Market Corridors Report (2026)',
    },
    {
        zone: 'Pune South',
        slug: 'pune-south',
        headline: 'Pune South Nature Bypass & Heritage Residential Belt (12 Micro-Markets)',
        subheadline:
            'Encompassing Sinhgad Road, Vadgaon Budruk, Nanded City, Katraj–Kondhwa, Undri–Mohammadwadi, and NIBM–Wanowrie green foothills.',
        growthDrivers: [
            'NH-48 Katraj–Dehu Road Bypass & Katraj–Kondhwa Road widening corridor',
            'Riverside & hill-view community living along Sinhgad Road, Undri & NIBM greens',
            'Proximity to Magarpatta, SP Infocity & Swargate multimodal Metro interchange',
            'Kolte-Patil portfolio anchor projects including The Reserve, Three Jewels Moonstone & Centria',
        ],
        reportSlug: 'pune-east-south-central-30-micro-market-corridors-report-2026',
        articleTitle: 'Pune East, South & Central 30-Micro-Market Corridors Report (2026)',
    },
    {
        zone: 'Pune North & Central',
        slug: 'pune-north-central',
        headline: 'Pune North Airport-Adjacent & Central Heritage Core (8 Micro-Markets)',
        subheadline:
            'Combining growth belts in Dhanori–Lohegaon–Vishrantwadi with prime central educational, cultural & business districts across Shivajinagar, Model Colony, Deccan Gymkhana, Yerawada, and Camp.',
        growthDrivers: [
            'Central Pune Metro interchange at Civil Court / Shivajinagar linking Line 1, Line 2 & Line 3',
            'Established civic governance, universities, institutional hospitals & commercial offices in Yerawada',
            'Direct Lohegaon Airport access driving mid-income demand across Dhanori and Vishrantwadi',
        ],
        reportSlug: 'pune-east-south-central-30-micro-market-corridors-report-2026',
        articleTitle: 'Pune East, South & Central 30-Micro-Market Corridors Report (2026)',
    },
];

export const PUNE_67_MICRO_MARKETS: PuneMicroMarketProfile[] = [
    // PUNE WEST (22)
    {
        id: 'marunji',
        name: 'Marunji',
        zone: 'Pune West',
        demandAnchor: '390-acre Kolte Patil Life Republic township & Hinjewadi Phase 1–2 overflow',
        infrastructureProfile: '150-ft township Spine Road, Hinjewadi–Marunji–Kasarsai Road, PMRDA Ring Road edge',
        buyerFit: 'IT families, first-time 2 BHK buyers, villa upgraders seeking walk-to-school township greens',
        commuteVsLifeRepublic: '0 mins (Core Location — Survey No. 74, Marunji)',
        koltePatilTouchpoints: ['Life Republic (All 16 Sectors: Atmos, Canvas, Echoes, Duet, Qrious, Aros, 24K Espada)'],
    },
    {
        id: 'hinjewadi-phase-1',
        name: 'Hinjewadi Phase 1',
        zone: 'Pune West',
        demandAnchor: 'Infosys, Wipro, Cognizant, Capgemini & Xion Mall IT hub',
        infrastructureProfile: 'Rajiv Gandhi Infotech Park Phase 1 Gateway & Metro Line 3 Station access',
        buyerFit: 'Walk-to-work tech professionals & high-yield rental investors',
        commuteVsLifeRepublic: '5–10 mins (~4.5 km via Marunji Spine Road)',
        koltePatilTouchpoints: ['Life Republic Township', 'Green Olive (Hinjewadi Phase 1)'],
    },
    {
        id: 'hinjewadi-phase-2',
        name: 'Hinjewadi Phase 2',
        zone: 'Pune West',
        demandAnchor: 'Embassy Tech Zone, Quadron Business Park, Infosys Phase 2 & TCS',
        infrastructureProfile: 'Direct IT SEZ arterial boulevard & Line 3 Metro connectivity',
        buyerFit: 'Senior IT managers & dual-income families prioritizing zero-traffic commute',
        commuteVsLifeRepublic: '10–12 mins (~6 km internal connector)',
        koltePatilTouchpoints: ['Life Republic Township (Sector R22, R13, R31, R34)'],
    },
    {
        id: 'hinjewadi-phase-3',
        name: 'Hinjewadi Phase 3',
        zone: 'Pune West',
        demandAnchor: 'TCS Sahyadri Park, Tech Mahindra SEZ & Metro Line 3 Megapolis Terminal',
        infrastructureProfile: 'Western IT SEZ terminus connecting toward Maan and Kasarsai valley',
        buyerFit: 'Long-term equity investors & SEZ engineering teams',
        commuteVsLifeRepublic: '12–15 mins (~7.5 km)',
        koltePatilTouchpoints: ['Life Republic Township', 'Echoes & Duet New Launches'],
    },
    {
        id: 'maan',
        name: 'Maan',
        zone: 'Pune West',
        demandAnchor: 'Hinjewadi Phase 1 & Phase 3 adjacent growth belt',
        infrastructureProfile: 'Maan–Hinjewadi–Marunji link corridors & proposed PMRDA Ring Road node',
        buyerFit: 'Mid-ticket 2 BHK end-users comparing township amenities vs standalone projects',
        commuteVsLifeRepublic: '7–10 mins via Hinjewadi–Maan Road',
        koltePatilTouchpoints: ['Life Republic Township (Marunji–Maan belt)'],
    },
    {
        id: 'nere',
        name: 'Nere',
        zone: 'Pune West',
        demandAnchor: 'Marunji–Dattawadi–Kasarsai western expansion & Symbiosis belt',
        infrastructureProfile: 'Direct rural-to-urban transformation along Hinjewadi–Kasarsai road',
        buyerFit: 'Value-focused buyers & long-horizon land appreciation investors',
        commuteVsLifeRepublic: '5–8 mins west along Kasarsai Road',
        koltePatilTouchpoints: ['Life Republic Township (Adjacent Survey Corridor)'],
    },
    {
        id: 'kasarsai',
        name: 'Kasarsai',
        zone: 'Pune West',
        demandAnchor: 'Kasarsai Dam lake belt & PMRDA Outer Ring Road green corridor',
        infrastructureProfile: 'Hinjewadi–Marunji–Kasarsai Road arterial frontage',
        buyerFit: 'Weekend-home, plotted development (Nora) & row-house lifestyle seekers',
        commuteVsLifeRepublic: '6–12 mins west of Life Republic Gate',
        koltePatilTouchpoints: ['Life Republic Nora Plots', '24K Espada & Sound of Soul Row Houses'],
    },
    {
        id: 'jambhe',
        name: 'Jambhe',
        zone: 'Pune West',
        demandAnchor: 'Marunji–Punawale–Nere tri-junction orbital residential zone',
        infrastructureProfile: 'Bridge connector between Marunji IT gateway and Mumbai–Pune Expressway',
        buyerFit: 'Expressway commuters & young families buying 2 BHK homes',
        commuteVsLifeRepublic: '6–9 mins',
        koltePatilTouchpoints: ['Life Republic Duet (R34)', 'Echoes (R31)'],
    },
    {
        id: 'wakad',
        name: 'Wakad',
        zone: 'Pune West',
        demandAnchor: 'Phoenix Mall of the Millennium, Hinjewadi Gateway & NH-48 Retail',
        infrastructureProfile: 'Mumbai–Bengaluru Highway interchange, BRT corridor & Metro feeder routes',
        buyerFit: 'Families seeking established civic convenience, retail & highway connectivity',
        commuteVsLifeRepublic: '10–14 mins (~5.5–6.5 km)',
        koltePatilTouchpoints: ['Western Avenue (Wakad)', 'City Avenue Commercial (Wakad)', 'Life Republic'],
    },
    {
        id: 'wakad-baner-link-road',
        name: 'Wakad-Baner Link Road',
        zone: 'Pune West',
        demandAnchor: 'Bridge linking Wakad retail with Balewadi High Street corporate offices',
        infrastructureProfile: 'Multi-lane connector parallel to NH-48 Bypass & Mula River bridge',
        buyerFit: 'Executives working across Balewadi High Street and Hinjewadi',
        commuteVsLifeRepublic: '12–16 mins',
        koltePatilTouchpoints: ['Western Avenue', '24K Altura Baner', 'Life Republic Canvas'],
    },
    {
        id: 'pimple-nilakh',
        name: 'Pimple Nilakh',
        zone: 'Pune West',
        demandAnchor: 'Rakshak Chowk, Aundh Military Station edge & Vishal Nagar',
        infrastructureProfile: 'Easy bridge links into Aundh, Baner & Balewadi IT clusters',
        buyerFit: 'Upper-mid & luxury families seeking low-density boutique residences',
        commuteVsLifeRepublic: '15–20 mins',
        koltePatilTouchpoints: ['24K Manor', '24K Atria', '24K Opula (Pimple Nilakh)'],
    },
    {
        id: 'baner',
        name: 'Baner',
        zone: 'Pune West',
        demandAnchor: 'Balewadi High Street, Panchshil Business Park & Pancard Club Road',
        infrastructureProfile: 'Pune Metro Line 3 Baner alignment & direct NH-48 access',
        buyerFit: 'CXO/NRI buyers targeting luxury 3 & 4 BHK sky-homes and high-street retail',
        commuteVsLifeRepublic: '16–22 mins via Wakad–Baner corridor',
        koltePatilTouchpoints: ['24K Altura (Baner)', '24K Sereno (Baner)', 'Life Republic 24K Espada'],
    },
    {
        id: 'balewadi',
        name: 'Balewadi',
        zone: 'Pune West',
        demandAnchor: 'Balewadi High Street, Cummins India & Shree Shiv Chhatrapati Sports Complex',
        infrastructureProfile: 'Metro Line 3 alignment along Baner–Balewadi–Mahalunge',
        buyerFit: 'Tech leadership families, sports enthusiasts & lifestyle upgraders',
        commuteVsLifeRepublic: '14–18 mins (~8.5 km)',
        koltePatilTouchpoints: ['24K Altura / Sereno corridor', 'Life Republic Canvas R5'],
    },
    {
        id: 'mahalunge',
        name: 'Mahalunge',
        zone: 'Pune West',
        demandAnchor: 'Maan–Mahalunge Hi-Tech City PMRDA DP & Balewadi Stadium edge',
        infrastructureProfile: 'Wide DP Town Planning roads linking Nande–Mahalunge–Hinjewadi Phase 1',
        buyerFit: 'New-generation 2 & 3 BHK investors riding planned TPS infrastructure',
        commuteVsLifeRepublic: '10–14 mins',
        koltePatilTouchpoints: ['Life Republic Township (Directly adjacent west of NH-48)'],
    },
    {
        id: 'sus',
        name: 'Sus',
        zone: 'Pune West',
        demandAnchor: 'Sus Road IT corridor, Sunny’s World & Vidya Valley School belt',
        infrastructureProfile: 'Direct 4-lane Pashan–Sus road upgrade & Sus–Nande connector to Hinjewadi',
        buyerFit: 'Quiet hill-breeze homebuyers wanting quick access to both Pashan & Hinjewadi',
        commuteVsLifeRepublic: '15–18 mins',
        koltePatilTouchpoints: ['Life Republic Township', '24K Stargaze Bavdhan'],
    },
    {
        id: 'pashan',
        name: 'Pashan',
        zone: 'Pune West',
        demandAnchor: 'NCL, IITM, C-DAC & Savitribai Phule Pune University research belt',
        infrastructureProfile: 'Pashan–Sus road, University Circle & direct Chandni Chowk Expressway access',
        buyerFit: 'Academics, scientists & established Pune families',
        commuteVsLifeRepublic: '18–24 mins',
        koltePatilTouchpoints: ['24K Stargaze Bavdhan', '24K Altura Baner'],
    },
    {
        id: 'aundh',
        name: 'Aundh',
        zone: 'Pune West',
        demandAnchor: 'Westend Mall, ITI Road high street & established elite residential enclave',
        infrastructureProfile: 'Pune University flyover modernization & Metro Line 3 University connector',
        buyerFit: 'Affluent multi-generational Pune buyers & luxury upgrade households',
        commuteVsLifeRepublic: '20–26 mins',
        koltePatilTouchpoints: ['24K Manor / Atria / Opula (Aundh–Pimple Nilakh edge)'],
    },
    {
        id: 'bavdhan',
        name: 'Bavdhan',
        zone: 'Pune West',
        demandAnchor: 'Chandni Chowk multilevel flyover & NDA/LMD hill views',
        infrastructureProfile: 'Seamless Expressway-Paud Road junction at Chandni Chowk',
        buyerFit: 'Nature-oriented 3 & 4 BHK families wanting fast Kothrud & Hinjewadi reach',
        commuteVsLifeRepublic: '20–25 mins via NH-48 Bypass',
        koltePatilTouchpoints: ['24K Stargaze (Bavdhan)'],
    },
    {
        id: 'bavdhan-budruk',
        name: 'Bavdhan Budruk',
        zone: 'Pune West',
        demandAnchor: 'Green hill fringes off Mumbai–Bengaluru Highway south of Chandni Chowk',
        infrastructureProfile: 'Direct service road access to NH-48 and Paud Highway',
        buyerFit: 'Spacious family apartment seekers comparing Bavdhan vs Marunji valley',
        commuteVsLifeRepublic: '22–26 mins',
        koltePatilTouchpoints: ['24K Stargaze', 'The Winds (Bhugaon)'],
    },
    {
        id: 'bhugaon',
        name: 'Bhugaon',
        zone: 'Pune West',
        demandAnchor: 'Paud Road–Mulshi valley residential destination west of Chandni Chowk',
        infrastructureProfile: 'Expanded Paud Road corridor & proposed Ring Road western alignment',
        buyerFit: 'Green-valley 2, 2.5 & 3 BHK buyers seeking calmer low-congestion living',
        commuteVsLifeRepublic: '25–30 mins via Chandni Chowk / Pirangut links',
        koltePatilTouchpoints: ['The Winds (Bhugaon)', '24K Stargaze'],
    },
    {
        id: 'kothrud',
        name: 'Kothrud',
        zone: 'Pune West',
        demandAnchor: 'Pune Aqua Line Metro terminal (Vanaz), Karve Road & MIT academic zone',
        infrastructureProfile: 'Operational Pune Metro Aqua Line + Chandni Chowk interchange',
        buyerFit: 'Legacy Pune families, doctors, and university faculty upgrading homes',
        commuteVsLifeRepublic: '25–32 mins',
        koltePatilTouchpoints: ['24K Stargaze (Adjacent Bavdhan)', 'The Winds'],
    },
    {
        id: 'warje',
        name: 'Warje',
        zone: 'Pune West',
        demandAnchor: 'NH-48 Warje Flyover linking Kothrud, Sinhgad Road & Hinjewadi IT traffic',
        infrastructureProfile: 'Direct highway commuter node bridging South and West Pune',
        buyerFit: 'Commuting families balancing Sinhgad Road & Hinjewadi workplace access',
        commuteVsLifeRepublic: '26–32 mins via Bypass',
        koltePatilTouchpoints: ['The Reserve (Sinhgad Road)', '24K Stargaze (Bavdhan)'],
    },

    // PCMC (15)
    {
        id: 'tathawade',
        name: 'Tathawade',
        zone: 'PCMC',
        demandAnchor: 'DYP University campus, JSPM & JSPM-Wakad arterial growth strip',
        infrastructureProfile: 'Spine–Expressway feeder roads adjacent to Wakad & Punawale',
        buyerFit: 'IT professionals & young families seeking modern 2 & 3 BHK communities',
        commuteVsLifeRepublic: '8–12 mins',
        koltePatilTouchpoints: ['Life Republic Township (Directly across Marunji–Tathawade)'],
    },
    {
        id: 'punawale',
        name: 'Punawale',
        zone: 'PCMC',
        demandAnchor: 'Kate Wasti – Mumbai–Pune Expressway frontier & new high-rise zone',
        infrastructureProfile: 'Zero-signal Expressway underpasses & Kate Wasti arterial widening',
        buyerFit: 'Value buyers commuting to Hinjewadi or Pimpri-Chinchwad industrial units',
        commuteVsLifeRepublic: '10–13 mins',
        koltePatilTouchpoints: ['Life Republic Township (10 mins west via Spine Road)'],
    },
    {
        id: 'ravet',
        name: 'Ravet',
        zone: 'PCMC',
        demandAnchor: 'SB Patil School, BRT corridor & Expressway–Katraj Bypass tri-junction',
        infrastructureProfile: 'Well-laid PCMC 45m & 30m grid roads + Bhakti-Shakti feeder',
        buyerFit: 'Mixed Mumbai–Pune commuters & established families in PCMC',
        commuteVsLifeRepublic: '15–18 mins',
        koltePatilTouchpoints: ['Little Earth (Kiwale–Mamurdi Road nearby)'],
    },
    {
        id: 'kiwale',
        name: 'Kiwale',
        zone: 'PCMC',
        demandAnchor: 'Symbiosis Skills University, Mukai Chowk & Mumbai–Pune Expressway zero-mile',
        infrastructureProfile: 'Expressway Toll Entry, BRT corridor & Ring Road northern connector',
        buyerFit: 'Frequent Mumbai–Pune travelers & mid-segment 2, 2.5 & 3 BHK township buyers',
        commuteVsLifeRepublic: '15–20 mins via Mukai Chowk / Punawale',
        koltePatilTouchpoints: ['Little Earth (Kiwale–Mamurdi Road)'],
    },
    {
        id: 'mamurdi',
        name: 'Mamurdi',
        zone: 'PCMC',
        demandAnchor: 'MCA International Cricket Stadium & integrated green PCMC boundary',
        infrastructureProfile: 'Mumbai–Pune Expressway Gahunje–Mamurdi interchange & Ring Road node',
        buyerFit: 'Large-township apartment buyers seeking low pollution & highway access',
        commuteVsLifeRepublic: '14–18 mins via Gahunje–Marunji link',
        koltePatilTouchpoints: ['Little Earth (Kiwale–Mamurdi Road)'],
    },
    {
        id: 'dehu-road',
        name: 'Dehu Road',
        zone: 'PCMC',
        demandAnchor: 'Old Mumbai–Pune Highway (NH-48), Talegaon & Cantonment green belt',
        infrastructureProfile: 'Suburban Rail station (Pune–Lonavala route) & NH-48 connectivity',
        buyerFit: 'Defence personnel, industrial managers & budget-friendly end-users',
        commuteVsLifeRepublic: '20–25 mins',
        koltePatilTouchpoints: ['Little Earth (Adjacent Kiwale–Mamurdi)'],
    },
    {
        id: 'rahatani',
        name: 'Rahatani',
        zone: 'PCMC',
        demandAnchor: 'Kalewadi Phata, Rainbow BRTS & Wakad–Pimple Saudagar residential zone',
        infrastructureProfile: '30m PCMC Spine arterial roads & Kokane Chowk retail access',
        buyerFit: 'Families prioritizing completed schools, clinics & settled civic streets',
        commuteVsLifeRepublic: '16–20 mins',
        koltePatilTouchpoints: ['Western Avenue (Wakad)', '24K Manor (Pimple Nilakh)'],
    },
    {
        id: 'pimple-saudagar',
        name: 'Pimple Saudagar',
        zone: 'PCMC',
        demandAnchor: 'Kokane Chowk, Linear Garden & Wakad–Pimpri golden residential triangle',
        infrastructureProfile: 'Nashik Phata–Wakad BRT corridor & Nashik/Pimpri Metro access',
        buyerFit: 'Established dual-income IT & PCMC industrial executive families',
        commuteVsLifeRepublic: '15–19 mins',
        koltePatilTouchpoints: ['24K Manor / Atria / Opula (Neighboring Pimple Nilakh)'],
    },
    {
        id: 'pimple-gurav',
        name: 'Pimple Gurav',
        zone: 'PCMC',
        demandAnchor: 'Pavana riverfront parks, Dapodi–Kasarwadi Metro & Khadki belt',
        infrastructureProfile: 'Proximity to Old Mumbai–Pune Highway & Kasarwadi Metro Station',
        buyerFit: 'Central PCMC–Kirkee commuters seeking settled family neighborhoods',
        commuteVsLifeRepublic: '22–28 mins',
        koltePatilTouchpoints: ['24K Pimple Nilakh Series', 'Crown (Moshi)'],
    },
    {
        id: 'pimpri',
        name: 'Pimpri',
        zone: 'PCMC',
        demandAnchor: 'Tata Motors, MIDC Finolex Chowk, Empire Estate & PCMC Metro Terminus',
        infrastructureProfile: 'Operational Purple Line Metro + Finolex BRT & Main Market hub',
        buyerFit: 'Manufacturing executives, business owners & Metro-commuting professionals',
        commuteVsLifeRepublic: '22–28 mins',
        koltePatilTouchpoints: ['Crown (Moshi)', 'Little Earth (Kiwale)'],
    },
    {
        id: 'chinchwad',
        name: 'Chinchwad',
        zone: 'PCMC',
        demandAnchor: 'Elpro City Square, MIDC Chinchwad & Aditya Birla Memorial belt',
        infrastructureProfile: 'Chinchwad Railway Junction + Metro access & Dange Chowk road link',
        buyerFit: 'Corporate manufacturing leaders & families seeking central PCMC infrastructure',
        commuteVsLifeRepublic: '18–22 mins via Dange Chowk–Bhumkar Chowk',
        koltePatilTouchpoints: ['Life Republic (Via Dange Chowk)', 'Little Earth'],
    },
    {
        id: 'akurdi',
        name: 'Akurdi',
        zone: 'PCMC',
        demandAnchor: 'PCCOER / DYP educational belt, Akurdi MIDC & Spine Road PCMC',
        infrastructureProfile: '90-ft Spine Road connecting Telco Road to Expressway',
        buyerFit: 'Engineering/automotive professionals & education-campus investors',
        commuteVsLifeRepublic: '22–26 mins',
        koltePatilTouchpoints: ['Little Earth (Kiwale)', 'Crown (Moshi)'],
    },
    {
        id: 'nigdi',
        name: 'Nigdi',
        zone: 'PCMC',
        demandAnchor: 'Pradhikaran planned sectoral town grid & Bhakti-Shakti terminal',
        infrastructureProfile: 'Wide tree-lined Pradhikaran sectors + Nigdi Metro extension corridor',
        buyerFit: 'Bungalow/spacious home lovers & senior industrial executives',
        commuteVsLifeRepublic: '22–26 mins',
        koltePatilTouchpoints: ['Little Earth (Kiwale–Mamurdi)', 'Crown (Moshi)'],
    },
    {
        id: 'moshi',
        name: 'Moshi',
        zone: 'PCMC',
        demandAnchor: 'PCMC International Exhibition Center, Spine Road & Chakan–Bhosari MIDC axis',
        infrastructureProfile: 'Pune–Nashik Highway (NH-60), Moshi–Alandi Road & Ring Road northern arc',
        buyerFit: 'Chakan/Bhosari MIDC professionals & high-value 2 BHK families',
        commuteVsLifeRepublic: '32–38 mins across Spine Road',
        koltePatilTouchpoints: ['Crown (Moshi–Alandi Road · RERA P52100020978)'],
    },
    {
        id: 'bhosari',
        name: 'Bhosari',
        zone: 'PCMC',
        demandAnchor: 'Bhosari MIDC industrial cluster, Indrayani Nagar & Nasik Phata Metro belt',
        infrastructureProfile: 'Pune–Nashik Highway & Spine Road industrial logistics network',
        buyerFit: 'MSME owners, Chakan–Bhosari engineers & value residential buyers',
        commuteVsLifeRepublic: '30–36 mins',
        koltePatilTouchpoints: ['Crown (Moshi adjacent)'],
    },

    // PUNE EAST (10)
    {
        id: 'kharadi',
        name: 'Kharadi',
        zone: 'Pune East',
        demandAnchor: 'EON IT Park, WTC Kharadi, Gera Commerzone & Zensar Tech Campus',
        infrastructureProfile: 'Mula–Mutha Riverfront bypass, Fountain Road & Kharadi–Hadapsar Bridge',
        buyerFit: 'IT/BFSI corporate tenants, Grade-A office investors & luxury 2–4 BHK buyers',
        commuteVsLifeRepublic: '45–55 mins (Cross-city West-to-East corridor)',
        koltePatilTouchpoints: ['City Vista Commercial (Kharadi)', 'Tuscan Parkland (Kharadi)'],
    },
    {
        id: 'eon-it-park-corridor',
        name: 'EON IT Park corridor',
        zone: 'Pune East',
        demandAnchor: 'Eastern Pune’s premier SEZ campus (Citi, UBS, Barclays, Synechron)',
        infrastructureProfile: 'Direct Grade-A commercial avenues + Upper Kharadi Ring Road links',
        buyerFit: 'Walk-to-office tech teams & commercial office/retail yield buyers',
        commuteVsLifeRepublic: '50 mins cross-city vs 10 mins Life Republic–Hinjewadi IT',
        koltePatilTouchpoints: ['City Vista (Commercial, EON IT Park Road)', 'Tuscan Parkland'],
    },
    {
        id: 'wagholi',
        name: 'Wagholi',
        zone: 'Pune East',
        demandAnchor: 'Kharadi SEZ spillover, Pune–Ahmednagar Highway & Lexicon/JSPM schools',
        infrastructureProfile: 'Proposed Metro Line expansion (Ramwadi–Wagholi) & Eastern Ring Road',
        buyerFit: 'Large-township 1, 2, 3 BHK families & row-house upgraders east of Kharadi',
        commuteVsLifeRepublic: '55 mins east corridor',
        koltePatilTouchpoints: ['Springshire (Wagholi)', 'IVY Estate', 'IVY Nia', 'IVY Apartments', 'IVY Row Houses', 'Mount Castle'],
    },
    {
        id: 'viman-nagar',
        name: 'Viman Nagar',
        zone: 'Pune East',
        demandAnchor: 'Pune International Airport, Phoenix Marketcity & Symbiosis Campus',
        infrastructureProfile: 'Ramwadi Metro Station (Aqua Line) & Nagar Road arterial highway',
        buyerFit: 'Aviation executives, NRIs, high-income professionals & luxury urbanists',
        commuteVsLifeRepublic: '38–45 mins',
        koltePatilTouchpoints: ['Giga Platinum (Viman Nagar · Verify approval status)', 'City Vista Kharadi'],
    },
    {
        id: 'kalyani-nagar',
        name: 'Kalyani Nagar',
        zone: 'Pune East',
        demandAnchor: 'Cerebrum IT Park, Business Bay & Bishops/Aga Khan Heritage Avenue',
        infrastructureProfile: 'Kalyani Nagar Metro Station (Aqua Line) & Koregaon Park bridge access',
        buyerFit: 'Ultra-HNIs, boutique office tenants & blue-chip luxury homebuyers',
        commuteVsLifeRepublic: '35–42 mins',
        koltePatilTouchpoints: ['Tuscan Parkland & City Vista (Nearby Kharadi Corridor)'],
    },
    {
        id: 'koregaon-park',
        name: 'Koregaon Park',
        zone: 'Pune East',
        demandAnchor: 'Pune’s ultra-prime heritage residential & hospitality district',
        infrastructureProfile: 'Central East riverside lanes bridging Bund Garden Metro & KP Annexe',
        buyerFit: 'Ultra-luxury villa/penthouse collectors & corporate consulate residences',
        commuteVsLifeRepublic: '35–42 mins',
        koltePatilTouchpoints: ['Kolte-Patil 24K Luxury & Commercial Ecosystem Reference'],
    },
    {
        id: 'mundhwa',
        name: 'Mundhwa',
        zone: 'Pune East',
        demandAnchor: 'KP Annexe, Magarpatta North Gate & Passport/IT office cluster',
        infrastructureProfile: 'Ghorpadi–Mundhwa Bridge linking Koregaon Park to Kharadi Bypass',
        buyerFit: 'Young dual-hub IT families commuting to Kharadi and Magarpatta',
        commuteVsLifeRepublic: '42–48 mins',
        koltePatilTouchpoints: ['Tuscan Parkland (Kharadi)', 'City Vista Commercial'],
    },
    {
        id: 'hadapsar',
        name: 'Hadapsar',
        zone: 'Pune East',
        demandAnchor: 'Magarpatta Cybercity, SP Infocity & Amanora IT SEZ ecosystem',
        infrastructureProfile: 'Pune–Solapur Highway (NH-65) & Hadapsar Railway terminal upgrades',
        buyerFit: 'IT/ITeS employees & East-Pune industrial households',
        commuteVsLifeRepublic: '48–55 mins',
        koltePatilTouchpoints: ['Tuscan Parkland (Kharadi)', 'Centria / Florence (South-East border)'],
    },
    {
        id: 'magarpatta',
        name: 'Magarpatta',
        zone: 'Pune East',
        demandAnchor: 'Pioneer walk-to-work SEZ township (Amdocs, Accenture, John Deere)',
        infrastructureProfile: 'Dedicated internal ring avenues adjacent Seasons & Amanora Malls',
        buyerFit: 'Integrated township lovers benchmarking Life Republic (West) vs Magarpatta (East)',
        commuteVsLifeRepublic: '48–55 mins',
        koltePatilTouchpoints: ['City Vista Kharadi (Across riverfront bridge)'],
    },
    {
        id: 'manjari',
        name: 'Manjari',
        zone: 'Pune East',
        demandAnchor: 'Manjari Stud Farm belt, Hadapsar–Solapur SEZ expansion & Serum Institute',
        infrastructureProfile: 'Solapur Highway widening & Manjari Budruk–Kharadi future connector',
        buyerFit: 'First-time mid-budget buyers seeking larger floor plates east of Hadapsar',
        commuteVsLifeRepublic: '55 mins',
        koltePatilTouchpoints: ['Springshire & IVY Wagholi / Kharadi Belt'],
    },

    // PUNE SOUTH (12)
    {
        id: 'sinhgad-road',
        name: 'Sinhgad Road',
        zone: 'Pune South',
        demandAnchor: 'Mutha River green corridor, Manik Baug & Swargate–NH-48 Bypass link',
        infrastructureProfile: 'Elevated Sinhgad Road flyover works connecting Rajaram Bridge to Fun Time',
        buyerFit: 'End-user families desiring central-Pune cultural proximity with modern clubhouses',
        commuteVsLifeRepublic: '28–35 mins via NH-48 Bypass',
        koltePatilTouchpoints: ['The Reserve (Sinhgad Road / Vadgaon Riverside Residences)'],
    },
    {
        id: 'vadgaon-budruk',
        name: 'Vadgaon Budruk',
        zone: 'Pune South',
        demandAnchor: 'Sinhgad Institutes belt, Mutha River edge & NH-48 Bypass',
        infrastructureProfile: 'Direct service-lane access onto Westerly Bypass heading toward Warje–Hinjewadi',
        buyerFit: 'South-West commuters balancing Sinhgad cultural roots & Hinjewadi work trips',
        commuteVsLifeRepublic: '26–32 mins via Bypass',
        koltePatilTouchpoints: ['The Reserve (Sinhgad Road / Vadgaon)'],
    },
    {
        id: 'dhayari',
        name: 'Dhayari',
        zone: 'Pune South',
        demandAnchor: 'Dhayari Phata, Sinhgad foothills & budget-friendly residential growth',
        infrastructureProfile: 'Connected via Sinhgad Road & Narhe–Ambegaon Bypass junctions',
        buyerFit: 'Budget first-time buyers seeking suburban spaciousness',
        commuteVsLifeRepublic: '32–36 mins',
        koltePatilTouchpoints: ['The Reserve (Adjacent Vadgaon / Sinhgad Road)'],
    },
    {
        id: 'nanded-city',
        name: 'Nanded City',
        zone: 'Pune South',
        demandAnchor: 'Integrated 700-acre township benchmark along Sinhgad–Bypass stretch',
        infrastructureProfile: 'NH-48 Westerly Bypass connectivity northward to Hinjewadi & Baner',
        buyerFit: 'Township lifestyle comparers weighing South Pune vs Life Republic Marunji',
        commuteVsLifeRepublic: '30–35 mins via Bypass',
        koltePatilTouchpoints: ['The Reserve (Sinhgad Road / Vadgaon)', 'Life Republic Comparison Benchmark'],
    },
    {
        id: 'katraj',
        name: 'Katraj',
        zone: 'Pune South',
        demandAnchor: 'Katraj–Swargate BRT corridor, Bharti Vidyapeeth & NH-48 Southern Gate',
        infrastructureProfile: 'Katraj–Kondhwa road widening & proposed Swargate–Katraj underground Metro',
        buyerFit: 'Value-conscious families buying structured 1, 2 & 3 BHK gated communities',
        commuteVsLifeRepublic: '34–40 mins via Bypass',
        koltePatilTouchpoints: ['Three Jewels Moonstone (Katraj)'],
    },
    {
        id: 'ambegaon',
        name: 'Ambegaon',
        zone: 'Pune South',
        demandAnchor: 'Bharati Vidyapeeth campus belt & Katraj–Dehu Road Bypass frontage',
        infrastructureProfile: 'Direct Westerly Bypass linkage to Warje, Bavdhan & Hinjewadi',
        buyerFit: 'Value-segment residential buyers & education-sector rental landlords',
        commuteVsLifeRepublic: '30–36 mins via Bypass',
        koltePatilTouchpoints: ['Three Jewels Moonstone (Nearby Katraj)', 'The Reserve'],
    },
    {
        id: 'bibwewadi',
        name: 'Bibwewadi',
        zone: 'Pune South',
        demandAnchor: 'Market Yard, VIT Campus & Old South Pune established civic zone',
        infrastructureProfile: 'Satara Road BRT access toward Swargate Multimodal Metro Hub',
        buyerFit: 'Legacy business families & second-generation Pune upgrader households',
        commuteVsLifeRepublic: '38–44 mins',
        koltePatilTouchpoints: ['Three Jewels (Katraj–Kondhwa belt)'],
    },
    {
        id: 'kondhwa',
        name: 'Kondhwa',
        zone: 'Pune South',
        demandAnchor: 'VIIT campus, Bishop’s School & NIBM–Katraj residential connector',
        infrastructureProfile: 'Khadi Machine Chowk flyover & Katraj–Kondhwa corridor improvements',
        buyerFit: 'Multi-generational households seeking large carpeted community apartments',
        commuteVsLifeRepublic: '42–48 mins',
        koltePatilTouchpoints: ['Three Jewels Moonstone', 'Centria', 'Florence'],
    },
    {
        id: 'undri',
        name: 'Undri',
        zone: 'Pune South',
        demandAnchor: 'Corinthians Club, Bishop’s Co-Ed School & Hadapsar/Magarpatta access',
        infrastructureProfile: 'Undri–Pisoli–Handewadi bypass toward Magarpatta & Solapur Highway',
        buyerFit: 'Nature-loving families opting for garden apartments & quiet South-East hills',
        commuteVsLifeRepublic: '48–55 mins',
        koltePatilTouchpoints: ['Centria (Undri / Off NIBM Road)', 'Florence'],
    },
    {
        id: 'mohammadwadi',
        name: 'Mohammadwadi',
        zone: 'Pune South',
        demandAnchor: 'Anandvan Reserved Forest greens, Dorabjee Heritage & NIBM–Undri edge',
        infrastructureProfile: 'Fast residential link toward Magarpatta Cybercity and Camp',
        buyerFit: 'Green-view 2 & 3 BHK buyers & Defence/BFSI families',
        commuteVsLifeRepublic: '45–52 mins',
        koltePatilTouchpoints: ['Florence (NIBM / Mohammadwadi)', 'Centria'],
    },
    {
        id: 'nibm-road',
        name: 'NIBM Road',
        zone: 'Pune South',
        demandAnchor: 'Clover Hills, Corinthian dining high-street & elite South Pune schools',
        infrastructureProfile: '20 mins to Camp/MG Road and ~22 mins to Magarpatta City',
        buyerFit: 'Upscale South Pune families valuing international schooling & boutique retail',
        commuteVsLifeRepublic: '42–48 mins',
        koltePatilTouchpoints: ['Florence (NIBM / Mohammadwadi)', 'Centria (Undri)'],
    },
    {
        id: 'wanowrie',
        name: 'Wanowrie',
        zone: 'Pune South',
        demandAnchor: 'AFMC / Southern Command Cantt greens, Sacred Heart Town & Fatima Nagar',
        infrastructureProfile: 'Immediate connectivity to Camp, Hadapsar & Solapur Road corridors',
        buyerFit: 'Defence families, doctors & established Pune South professionals',
        commuteVsLifeRepublic: '40–46 mins',
        koltePatilTouchpoints: ['Florence (NIBM Road)', 'City Vista Commercial (East)'],
    },

    // PUNE NORTH & CENTRAL (8)
    {
        id: 'dhanori',
        name: 'Dhanori',
        zone: 'Pune North & Central',
        demandAnchor: 'Lohegaon–Viman Nagar IT overflow & Symbiosis/DY Patil Lohegaon campuses',
        infrastructureProfile: 'Dhanori–Porwal–Lohegaon DP widening & Airport approach',
        buyerFit: 'Mid-income buyers working across Viman Nagar, Kalyani Nagar & Yerawada',
        commuteVsLifeRepublic: '40–46 mins',
        koltePatilTouchpoints: ['Giga Platinum (Nearby Viman Nagar)', 'Crown (North PCMC belt)'],
    },
    {
        id: 'lohegaon',
        name: 'Lohegaon',
        zone: 'Pune North & Central',
        demandAnchor: 'Pune Airport Cargo/Terminal zone & Viman Nagar northern residential spillover',
        infrastructureProfile: 'Airport road upgrades & Eastern/Northern Ring Road connectivity',
        buyerFit: 'Aviation employees & budget-conscious East-North homebuyers',
        commuteVsLifeRepublic: '44–50 mins',
        koltePatilTouchpoints: ['Springshire / IVY Estate (Wagholi adjacent)', 'Giga Platinum'],
    },
    {
        id: 'vishrantwadi',
        name: 'Vishrantwadi',
        zone: 'Pune North & Central',
        demandAnchor: 'Alandi Road Junction, Commerzone IT Park (Yerawada) & Bhosari link',
        infrastructureProfile: 'Direct 10-min ride to Pune Airport, Koregaon Park & Yerawada Metro hubs',
        buyerFit: 'Corporate employees working across Commerzone, Yerawada & Kalyani Nagar',
        commuteVsLifeRepublic: '34–40 mins',
        koltePatilTouchpoints: ['Crown (Moshi–Alandi Road)', 'Giga Platinum (Viman Nagar)'],
    },
    {
        id: 'yerawada',
        name: 'Yerawada',
        zone: 'Pune North & Central',
        demandAnchor: 'Panchshil Tech Park, Commerzone & Business Bay Grade-A offices',
        infrastructureProfile: 'Yerawada & Bund Garden Aqua Line Metro stations bridging East & Central',
        buyerFit: 'Senior IT/banking executives & institutional commercial investors',
        commuteVsLifeRepublic: '32–38 mins',
        koltePatilTouchpoints: ['Giga Platinum (Viman Nagar edge)', 'City Vista Commercial (Kharadi)'],
    },
    {
        id: 'shivajinagar',
        name: 'Shivajinagar',
        zone: 'Pune North & Central',
        demandAnchor: 'Civil Court Metro Mega-Interchange, COEP, JM Road & District Courts',
        infrastructureProfile: 'Terminus hub connecting Purple, Aqua & Line 3 (Hinjewadi) Metros',
        buyerFit: 'Central business elites, legal/academic professionals & redevelopment buyers',
        commuteVsLifeRepublic: '28–34 mins via University Rd / Metro Line 3',
        koltePatilTouchpoints: ['Metro Line 3 Direct Terminus to Hinjewadi–Life Republic'],
    },
    {
        id: 'model-colony',
        name: 'Model Colony',
        zone: 'Pune North & Central',
        demandAnchor: 'Fergusson College Road, Lakaki Lake heritage zone & Deep Bungalow Chowk',
        infrastructureProfile: 'Walkable central tree-lined lanes beside Shivajinagar Metro interchange',
        buyerFit: 'Ultra-affluent heritage Pune families seeking boutique low-density redevelopment',
        commuteVsLifeRepublic: '27–33 mins',
        koltePatilTouchpoints: ['Kolte-Patil 24K Luxury & Heritage Buyer Reference'],
    },
    {
        id: 'deccan-gymkhana',
        name: 'Deccan Gymkhana',
        zone: 'Pune North & Central',
        demandAnchor: 'JM Road, FC Road, Bhandarkar Road & Deccan Aqua Line Metro',
        infrastructureProfile: 'Historic cultural, retail & healthcare heart of Pune City',
        buyerFit: 'Legacy Pune families & high-net-worth central-city asset holders',
        commuteVsLifeRepublic: '28–35 mins',
        koltePatilTouchpoints: ['Pune Central Heritage Corridor Benchmark'],
    },
    {
        id: 'camp',
        name: 'Camp',
        zone: 'Pune North & Central',
        demandAnchor: 'MG Road, East Street heritage commerce & Pune Junction Railway hub',
        infrastructureProfile: 'Central civic grid bridging Koregaon Park, Hadapsar & Swargate',
        buyerFit: 'Established business dynasties, defence veterans & boutique retail operators',
        commuteVsLifeRepublic: '35–42 mins',
        koltePatilTouchpoints: ['Florence / Centria (South-East access) & City Vista (East)'],
    },
];

export const KOLTE_PATIL_PUNE_PORTFOLIO: KoltePatilPuneProject[] = [
    {
        id: 'life-republic-township',
        name: 'Kolte Patil Life Republic (Flagship 390+ Acre Township)',
        microMarket: 'Marunji / Hinjewadi',
        zone: 'Pune West',
        assetType: 'Township',
        configurations: '2, 2.5, 3, 3.5, 4 BHK Apartments, 4 & 5 Bed Row Houses, Villas & NA Plots (Zero 1 BHK units offered)',
        summary: 'Pune’s premier 390-acre integrated township across 16 RERA clusters with Crimson Anisha Global School, 3.5-acre Urban Park, Fire Station & 20,000+ residents.',
        verifiedRera: 'Multiple Sector MahaRERA IDs (P52100079424, P52100077008, P52100051765, PM1261012502409, P52100079623, P52100047921, P52100002646, P52100022278, P52100049289)',
        verificationNote: 'Individual sector specs verified across all 16 cluster dossiers on this portal.',
        recommendedPath: '/projects',
    },
    {
        id: '24k-altura',
        name: 'Kolte Patil 24K Altura',
        microMarket: 'Baner',
        zone: 'Pune West',
        assetType: 'Residential',
        configurations: '3 & 4 BHK Ultra-Luxury Residences',
        summary: 'Flagship Baner high-rise under the signature 24K luxury series near Balewadi High Street and Metro Line 3.',
        verifiedRera: null,
        verificationNote: 'Verify active inventory, floor plates & project-specific MahaRERA on koltepatil.com / maharera.maharashtra.gov.in.',
        recommendedPath: '/artifacts/kolte-patil-pune-real-estate-portfolio-24k-townships-commercial',
    },
    {
        id: '24k-sereno',
        name: 'Kolte Patil 24K Sereno',
        microMarket: 'Baner (Pan Card Club Road)',
        zone: 'Pune West',
        assetType: 'Residential',
        configurations: '3 & 4 BHK Hill-View Luxury Residences',
        summary: 'IGBC-certified luxury residential landmark off Pan Card Club Road overlooking Baner Hills with 30+ lifestyle amenities.',
        verifiedRera: null,
        verificationNote: 'Verify active unit availability & MahaRERA registration directly on official Kolte-Patil / MahaRERA portals.',
        recommendedPath: '/artifacts/kolte-patil-pune-real-estate-portfolio-24k-townships-commercial',
    },
    {
        id: '24k-manor',
        name: 'Kolte Patil 24K Manor',
        microMarket: 'Pimple Nilakh',
        zone: 'Pune West',
        assetType: 'Residential',
        configurations: 'Premium Luxury Residences',
        summary: 'Low-density 24K luxury enclave in Pimple Nilakh positioned between Aundh, Baner & Wakad.',
        verifiedRera: null,
        verificationNote: 'Verify current phase possession & MahaRERA details on official developer & MahaRERA portals.',
        recommendedPath: '/artifacts/kolte-patil-pune-real-estate-portfolio-24k-townships-commercial',
    },
    {
        id: '24k-atria',
        name: 'Kolte Patil 24K Atria',
        microMarket: 'Pimple Nilakh',
        zone: 'Pune West',
        assetType: 'Residential',
        configurations: 'Luxury Residential Enclave (Portfolio)',
        summary: 'Completed/signature 24K residential community serving established Aundh–Pimple Nilakh families.',
        verifiedRera: null,
        verificationNote: 'Portfolio reference listing; verify secondary/resale availability and MahaRERA record.',
        recommendedPath: '/artifacts/kolte-patil-pune-real-estate-portfolio-24k-townships-commercial',
    },
    {
        id: '24k-opula',
        name: 'Kolte Patil 24K Opula',
        microMarket: 'Pimple Nilakh',
        zone: 'Pune West',
        assetType: 'Residential',
        configurations: 'Luxury Residential Community (Portfolio)',
        summary: 'Established ultra-luxury tower development in Pimple Nilakh catering to affluent West Pune households.',
        verifiedRera: null,
        verificationNote: 'Portfolio reference listing; verify secondary/resale availability and MahaRERA record.',
        recommendedPath: '/artifacts/kolte-patil-pune-real-estate-portfolio-24k-townships-commercial',
    },
    {
        id: '24k-stargaze',
        name: 'Kolte Patil 24K Stargaze',
        microMarket: 'Bavdhan',
        zone: 'Pune West',
        assetType: 'Residential',
        configurations: '3 & 4 BHK Hill-Top Luxury Homes',
        summary: 'Spacious valley-view residences in Bavdhan enjoying effortless Chandni Chowk access toward Kothrud and Hinjewadi.',
        verifiedRera: null,
        verificationNote: 'Verify active inventory and MahaRERA registration directly via koltepatil.com / MahaRERA.',
        recommendedPath: '/artifacts/kolte-patil-pune-real-estate-portfolio-24k-townships-commercial',
    },
    {
        id: 'the-winds',
        name: 'Kolte Patil The Winds',
        microMarket: 'Bhugaon',
        zone: 'Pune West',
        assetType: 'Residential',
        configurations: '2, 2.5 & 3 BHK Homes',
        summary: 'Hillside residential development along Paud Road in Bhugaon offering green valley breezes west of Chandni Chowk.',
        verifiedRera: null,
        verificationNote: 'Verify current tower status and MahaRERA registration directly before booking.',
        recommendedPath: '/artifacts/kolte-patil-pune-real-estate-portfolio-24k-townships-commercial',
    },
    {
        id: 'western-avenue',
        name: 'Kolte Patil Western Avenue',
        microMarket: 'Wakad',
        zone: 'Pune West',
        assetType: 'Residential',
        configurations: '1, 2 & 3 BHK Residential Community',
        summary: 'Well-settled multi-wing residential project on Wakad’s high-demand connector serving IT and retail families.',
        verifiedRera: null,
        verificationNote: 'Established community; verify unit availability (primary/resale) & MahaRERA registration per wing.',
        recommendedPath: '/artifacts/kolte-patil-pune-real-estate-portfolio-24k-townships-commercial',
    },
    {
        id: 'green-olive',
        name: 'Kolte Patil Green Olive',
        microMarket: 'Hinjewadi Phase 1',
        zone: 'Pune West',
        assetType: 'Residential',
        configurations: '2 & 3 BHK Ready Residences',
        summary: 'Ready residential community positioned inside Hinjewadi Phase 1 for zero-commute access to Rajiv Gandhi Infotech Park.',
        verifiedRera: null,
        verificationNote: 'Verify resale/secondary market inventory and MahaRERA completion certificate records.',
        recommendedPath: '/artifacts/kolte-patil-pune-real-estate-portfolio-24k-townships-commercial',
    },
    {
        id: 'little-earth',
        name: 'Kolte Patil Little Earth',
        microMarket: 'Kiwale – Mamurdi Road',
        zone: 'PCMC',
        assetType: 'Township',
        configurations: '2, 2.5 & 3 BHK Community Homes',
        summary: 'Large-scale 25-acre integrated gated community near MCA Cricket Stadium and the Mumbai–Pune Expressway Kiwale exit.',
        verifiedRera: null,
        verificationNote: 'Multi-phase development; verify phase-specific MahaRERA numbers & pricing on official developer portal.',
        recommendedPath: '/market-reports/pune-west-pcmc-37-micro-market-real-estate-outlook-2026',
    },
    {
        id: 'crown-moshi',
        name: 'Kolte Patil Crown',
        microMarket: 'Moshi – Alandi Road',
        zone: 'PCMC',
        assetType: 'Residential',
        configurations: '2 BHK Community Residences',
        summary: 'Suburban family residential community along Moshi–Alandi Road serving PCMC–Chakan–Bhosari workforces.',
        verifiedRera: 'P52100020978',
        verificationNote: 'Verify remaining units & possession milestones on MahaRERA portal using ID P52100020978.',
        recommendedPath: '/market-reports/pune-west-pcmc-37-micro-market-real-estate-outlook-2026',
    },
    {
        id: 'tuscan-parkland',
        name: 'Kolte Patil Tuscan Parkland',
        microMarket: 'Kharadi',
        zone: 'Pune East',
        assetType: 'Residential',
        configurations: '2, 3 & 4 BHK Luxury Apartments',
        summary: 'High-rise gated residences in Kharadi minutes from EON IT Park & World Trade Center with podium decks.',
        verifiedRera: null,
        verificationNote: 'Verify phase status & MahaRERA certificate directly on koltepatil.com / MahaRERA.',
        recommendedPath: '/market-reports/pune-east-south-central-30-micro-market-corridors-report-2026',
    },
    {
        id: 'springshire',
        name: 'Kolte Patil Springshire',
        microMarket: 'Wagholi',
        zone: 'Pune East',
        assetType: 'Residential',
        configurations: '2 & 3 BHK Residences',
        summary: 'Residential enclave in Wagholi catering to East Pune IT commuters traveling toward Kharadi and Viman Nagar.',
        verifiedRera: null,
        verificationNote: 'Verify active inventory and MahaRERA details on official developer & regulator portals.',
        recommendedPath: '/market-reports/pune-east-south-central-30-micro-market-corridors-report-2026',
    },
    {
        id: 'ivy-estate-wagholi',
        name: 'Kolte Patil IVY Estate / IVY Nia / IVY Apartments',
        microMarket: 'Wagholi',
        zone: 'Pune East',
        assetType: 'Residential',
        configurations: '1 & 2 BHK Apartments (Phase-Dependent)',
        summary: 'Large established Wagholi integrated housing enclave spanning multiple completed and occupied phases.',
        verifiedRera: null,
        verificationNote: 'Delivered/multi-phase enclave; confirm unit availability (primary/resale) & phase MahaRERA before decision.',
        recommendedPath: '/artifacts/kolte-patil-pune-real-estate-portfolio-24k-townships-commercial',
    },
    {
        id: 'ivy-row-houses',
        name: 'Kolte Patil IVY Row Houses',
        microMarket: 'Wagholi',
        zone: 'Pune East',
        assetType: 'Row houses',
        configurations: '3 & 4 BHK Row Houses',
        summary: 'Independent-entry low-rise row housing within the IVY Wagholi ecosystem for larger East Pune families.',
        verifiedRera: null,
        verificationNote: 'Limited low-density inventory; verify resale/leasing availability & MahaRERA records.',
        recommendedPath: '/artifacts/kolte-patil-pune-real-estate-portfolio-24k-townships-commercial',
    },
    {
        id: 'mount-castle',
        name: 'Kolte Patil Mount Castle',
        microMarket: 'Wagholi',
        zone: 'Pune East',
        assetType: 'Residential',
        configurations: '1 & 2 BHK Residences (Portfolio)',
        summary: 'Established residential cluster inside the Wagholi belt supporting entry-level East Pune homeownership.',
        verifiedRera: null,
        verificationNote: 'Portfolio/completed reference; verify resale & completion documentation on MahaRERA.',
        recommendedPath: '/artifacts/kolte-patil-pune-real-estate-portfolio-24k-townships-commercial',
    },
    {
        id: 'giga-platinum',
        name: 'Kolte Patil Giga Platinum',
        microMarket: 'Viman Nagar',
        zone: 'Pune East',
        assetType: 'Residential',
        configurations: 'Portfolio Listing (Approval & Configuration Verify)',
        summary: 'Viman Nagar residential portfolio entry adjacent Pune Airport and Ramwadi–Phoenix commercial hub.',
        verifiedRera: null,
        verificationNote: 'Strictly verify official approval status, configuration & MahaRERA listing directly with Kolte-Patil before enquiry.',
        recommendedPath: '/artifacts/kolte-patil-pune-real-estate-portfolio-24k-townships-commercial',
    },
    {
        id: 'the-reserve',
        name: 'Kolte Patil The Reserve',
        microMarket: 'Sinhgad Road / Vadgaon Budruk',
        zone: 'Pune South',
        assetType: 'Residential',
        configurations: 'Riverside Residences',
        summary: 'Quiet riverside community off Sinhgad Road / Vadgaon combining Mutha river greenery with NH-48 connectivity.',
        verifiedRera: null,
        verificationNote: 'Verify unit availability, carpet area & MahaRERA details on official developer portal.',
        recommendedPath: '/market-reports/pune-east-south-central-30-micro-market-corridors-report-2026',
    },
    {
        id: 'three-jewels-moonstone',
        name: 'Kolte Patil Three Jewels Moonstone',
        microMarket: 'Katraj – Kondhwa Road',
        zone: 'Pune South',
        assetType: 'Residential',
        configurations: '1, 2 & 3 BHK Community Apartments',
        summary: 'Large-scale South Pune community on Katraj–Kondhwa Road equipped with landscaped parks, clubhouses & community spaces.',
        verifiedRera: null,
        verificationNote: 'Verify current phase availability and exact MahaRERA registration on koltepatil.com / MahaRERA.',
        recommendedPath: '/market-reports/pune-east-south-central-30-micro-market-corridors-report-2026',
    },
    {
        id: 'centria-undri',
        name: 'Kolte Patil Centria',
        microMarket: 'Undri (Off NIBM – Undri Road)',
        zone: 'Pune South',
        assetType: 'Residential',
        configurations: '1, 2 & 3 BHK / Garden Homes (Phase-Dependent)',
        summary: 'Low-congestion South-East residential enclave near Undri greens and NIBM international schools.',
        verifiedRera: null,
        verificationNote: 'Verify configuration & MahaRERA records before publishing or transacting.',
        recommendedPath: '/market-reports/pune-east-south-central-30-micro-market-corridors-report-2026',
    },
    {
        id: 'city-vista-kharadi',
        name: 'Kolte Patil City Vista',
        microMarket: 'Kharadi (EON IT Park Corridor)',
        zone: 'Pune East',
        assetType: 'Commercial',
        configurations: 'Grade-A Commercial Offices & High-Street Retail',
        summary: 'Established commercial complex near EON IT Park & WTC Kharadi catering to office sale/lease & F&B retail.',
        verifiedRera: null,
        verificationNote: 'Verify floor-plate lease/sale inventory and commercial documentation per tower.',
        recommendedPath: '/market-reports/pune-east-south-central-30-micro-market-corridors-report-2026',
    },
    {
        id: 'city-avenue-wakad',
        name: 'Kolte Patil City Avenue',
        microMarket: 'Wakad (Mumbai–Bengaluru Highway)',
        zone: 'Pune West',
        assetType: 'Commercial',
        configurations: 'Commercial Offices & Highway-Frontage Retail',
        summary: 'High-visibility Wakad business hub bridging Hinjewadi IT traffic with NH-48 corporate transit.',
        verifiedRera: 'P52100003760',
        verificationNote: 'Registered under MahaRERA P52100003760; verify unit-specific lease or resale specs before transaction.',
        recommendedPath: '/artifacts/kolte-patil-pune-real-estate-portfolio-24k-townships-commercial',
    },
    {
        id: 'florence-pune',
        name: 'Kolte Patil Florence',
        microMarket: 'NIBM Road / Mohammadwadi & Retail Precincts',
        zone: 'Pune South',
        assetType: 'Commercial',
        configurations: 'Commercial Retail & Residential Portfolio Mixed-Use',
        summary: 'Commercial & mixed-use community footprint serving NIBM–Mohammadwadi and select township retail avenues.',
        verifiedRera: null,
        verificationNote: 'Verify exact commercial shop vs residential unit configuration with official Kolte-Patil desk.',
        recommendedPath: '/artifacts/kolte-patil-pune-real-estate-portfolio-24k-townships-commercial',
    },
];

export const LIFE_REPUBLIC_PRECINCTS: LifeRepublicPrecinctMap[] = [
    {
        term: 'Life Republic township',
        slug: 'township-in-hinjewadi-pune',
        mappedSectors: 'All 16 Sectors (R1 to R34)',
        primaryClusters: ['Atmos', 'Canvas', 'Echoes', 'Duet', 'Qrious', 'Aros', '24K Espada'],
        description: 'Overarching 390+ acre integrated township ecosystem in Marunji–Hinjewadi master-planned by Ar. Hafeez Contractor.',
        targetPath: '/township-guide',
    },
    {
        term: 'Sector R7',
        slug: 'sector-r7-life-republic',
        mappedSectors: 'Sector R7',
        primaryClusters: ['i-Towers', 'Spine Sports Park Connector'],
        description: 'Central residential & sports precinct anchored by i-Towers with fast internal access to the township sports arena.',
        targetPath: '/location/sector-r7-life-republic',
    },
    {
        term: '7th Avenue',
        slug: '7th-avenue-life-republic',
        mappedSectors: 'Sector R7 Boulevard',
        primaryClusters: ['i-Towers', 'Township Civic Spine'],
        description: 'Pedestrian-oriented internal avenue linking Sector R7 high-rises to Crimson Anisha Global School & retail streets.',
        targetPath: '/location/7th-avenue-life-republic',
    },
    {
        term: 'Sector R9',
        slug: 'sector-r9-life-republic',
        mappedSectors: 'Sector R9',
        primaryClusters: ['ORO Avenue'],
        description: 'Settled, family-occupied ready community anchored by ORO Avenue smart 2 BHK homes near internal greenery.',
        targetPath: '/location/sector-r9-life-republic',
    },
    {
        term: 'Sector R16',
        slug: 'sector-r16-life-republic',
        mappedSectors: 'Sector R16',
        primaryClusters: ['Arezo', '3.5-Acre Urban Park Zone'],
        description: 'Delivered residential precinct in Marunji prized for mature tree cover and steady rental occupancy via Arezo.',
        targetPath: '/location/sector-r16-life-republic',
    },
    {
        term: '16th Avenue',
        slug: '16th-avenue-life-republic',
        mappedSectors: 'Sector R16 Corridor',
        primaryClusters: ['Arezo', 'Urban Botanical Promenade'],
        description: 'Tranquil landscaped avenue skirting Sector R16 completed blocks and morning jogging tracks.',
        targetPath: '/location/16th-avenue-life-republic',
    },
    {
        term: 'Sector R17',
        slug: 'sector-r17-life-republic',
        mappedSectors: 'Sector R17 / R17-A / R17-B',
        primaryClusters: ['Sound of Soul', 'Nora'],
        description: 'Low-density villa, 4 BHK row house, and gated bungalow plot zone overlooking protected hill reserves.',
        targetPath: '/location/sector-r17-life-republic',
    },
    {
        term: '17th Avenue',
        slug: '17th-avenue-life-republic',
        mappedSectors: 'Sector R17 Luxury Spine',
        primaryClusters: ['Sound of Soul', 'Nora', 'Signature Villas'],
        description: 'Private low-density villa and plotted boulevard designed with wider setbacks and lower traffic volume.',
        targetPath: '/location/17th-avenue-life-republic',
    },
    {
        term: 'Sector R17-A',
        slug: 'sector-r17a-life-republic',
        mappedSectors: 'Sector R17-A',
        primaryClusters: ['Sound of Soul (4 BHK Row Houses, RERA P52100049289)'],
        description: 'Flagship ready/near-possession 4 BHK row-house enclave offering independent gardens and dual-level living.',
        targetPath: '/location/sector-r17a-life-republic',
    },
    {
        term: 'Sector R17-B',
        slug: 'sector-r17b-life-republic',
        mappedSectors: 'Sector R17-B',
        primaryClusters: ['Nora (NA Bungalow Plots, RERA P52100022278)'],
        description: 'Serviced non-agricultural gated villa plots with concealed power, stormwater drains, and 24x7 perimeter security.',
        targetPath: '/location/sector-r17b-life-republic',
    },
    {
        term: 'Sector R22',
        slug: 'sector-r22-life-republic',
        mappedSectors: 'Sector R22',
        primaryClusters: ['Atmos (2, 2.5 & 3 BHK, RERA P52100051765)'],
        description: 'High-demand active launch precinct pairing nature-deck sky towers with fast access to Hinjewadi Phase 1 & Spine Road.',
        targetPath: '/location/sector-r22-life-republic',
    },
    {
        term: '22nd Avenue',
        slug: '22nd-avenue-life-republic',
        mappedSectors: 'Sector R22 Boulevard',
        primaryClusters: ['Atmos', 'Botanical Trail & Gateway Spine'],
        description: 'Signature green residential avenue serving Atmos Sector R22 towers with dedicated EV charging & cycling paths.',
        targetPath: '/location/22nd-avenue-life-republic',
    },
    {
        term: 'Marunji-Hinjewadi corridor',
        slug: 'flats-near-marunji',
        mappedSectors: 'Township Gateway & Marunji Belt',
        primaryClusters: ['Duet', 'Echoes', 'Aros', 'Atmos'],
        description: 'West Pune’s highest-growth IT housing spine directly linking Hinjewadi Phases 1–3 to Life Republic.',
        targetPath: '/location/flats-near-marunji',
    },
    {
        term: 'Hinjewadi-Marunji-Kasarsai Road',
        slug: 'flats-on-hinjewadi-marunji-kasarsai-road',
        mappedSectors: 'Survey No. 74 Official Frontage Corridor',
        primaryClusters: ['Life Republic Sales Office', 'Atmos', 'Qrious', 'Canvas'],
        description: 'Primary arterial frontage housing Life Republic Experience Centre (Survey No. 74, Marunji) extending toward PMRDA Ring Road.',
        targetPath: '/location/flats-on-hinjewadi-marunji-kasarsai-road',
    },
];

export const GOOGLE_HELPFUL_CONTENT_GUARDRAILS = [
    {
        rule: 'Verified Configuration Truthfulness',
        detail: 'Kolte Patil Life Republic active launches start at 2 BHK (₹78L*–₹79L*) up to 4 BHK, row houses & plots; zero 1 BHK flats are sold inside Life Republic. External Pune projects listing 1 BHK (e.g., Three Jewels Moonstone, IVY Estate, Western Avenue, Centria) carry an explicit verify-before-booking notice.',
    },
    {
        rule: 'Zero Doorway / Scaled Content Spam',
        detail: 'All 67 Pune micro-markets across Pune West (22), PCMC (15), Pune East (10), Pune South (12), and Pune North & Central (8) are synthesized into data-backed corridor studies and interactive directories instead of thin auto-generated locality doorway pages.',
    },
    {
        rule: 'Strict MahaRERA Attribution Hygiene',
        detail: 'Exact MahaRERA registration IDs are published exclusively where verified (all 16 Life Republic sectors + verified Pune assets such as City Avenue Wakad P52100003760 and Crown Moshi P52100020978); unverified external project IDs or prices are never fabricated.',
    },
];

export interface PuneTypologyHubConfig {
    key: '2bhk' | '3bhk' | '4bhk';
    path: string;
    shortLabel: string;
    seoTitle: string;
    seoDescription: string;
    h1: string;
    heroSummary: string;
    answerQuestion: string;
    answerText: string;
    priceBand: string;
    carpetBand: string;
    lifeRepublicClusterIds: string[];
    externalPortfolioHighlights: { name: string; locality: string; zone: PuneRegionalZone; config: string }[];
    faqs: { question: string; answer: string }[];
}

export const PUNE_TYPOLOGY_HUBS: Record<'2bhk' | '3bhk' | '4bhk', PuneTypologyHubConfig> = {
    '2bhk': {
        key: '2bhk',
        path: '/2-bhk-flats-in-pune',
        shortLabel: '2 BHK Flats in Pune (All 67 Micro-Markets)',
        seoTitle: '2 BHK Flats in Pune (67 Micro-Markets) | Kolte Patil',
        seoDescription: 'Compare verified 2 & 2.5 BHK flats across Pune West, PCMC, East & South. Anchored by Kolte Patil Life Republic Hinjewadi (Duet, Echoes, Qrious, Aros, Atmos from ₹78L*–₹79L*) plus Little Earth & Wagholi.',
        h1: '2 BHK & 2.5 BHK Flats in Pune Across 67 Micro-Markets',
        heroSummary: 'Whether comparing Hinjewadi, Marunji, Wakad, Baner, Punawale, Tathawade, Kiwale, Kharadi, Wagholi, Sinhgad Road, or Katraj, inspect verified carpet sizes, commute trade-offs, and Kolte-Patil 2 BHK communities.',
        answerQuestion: 'Which Pune Micro-Market & Kolte-Patil Project Offers the Best 2 BHK Value in 2026?',
        answerText: 'Inside Pune West’s IT corridor, Kolte Patil Life Republic (Survey No. 74, Marunji–Hinjewadi) anchors 2 BHK & 2.5 BHK value starting ₹78L*–₹79L* (Duet R34 P52100079424, Echoes R31 PM1261012502409, Qrious R14 P52100079623, Aros R13 P52100047921, Atmos R22 P52100051765) plus ready Universe/Arezo/ORO Avenue resale. Across sibling Pune zones, buyers compare Little Earth (Kiwale–Mamurdi), The Winds (Bhugaon), Springshire & IVY Estate (Wagholi), Tuscan Parkland (Kharadi), Crown (Moshi P52100020978), and Three Jewels Moonstone (Katraj).',
        priceBand: 'Life Republic ₹78L* – ₹1.18 Cr*',
        carpetBand: '560 – 978 sq.ft. RERA Carpet',
        lifeRepublicClusterIds: ['duet', 'echoes', 'qrious', 'aros', 'atmos', 'universe', 'arezo', 'oro-avenue'],
        externalPortfolioHighlights: [
            { name: 'Kolte Patil Little Earth', locality: 'Kiwale – Mamurdi Road', zone: 'PCMC', config: '2 & 2.5 BHK Community Homes' },
            { name: 'Kolte Patil The Winds', locality: 'Bhugaon', zone: 'Pune West', config: '2 & 2.5 BHK Hill Residences' },
            { name: 'Kolte Patil Western Avenue', locality: 'Wakad', zone: 'Pune West', config: '2 BHK Established Community' },
            { name: 'Kolte Patil Green Olive', locality: 'Hinjewadi Phase 1', zone: 'Pune West', config: '2 BHK Ready Apartments' },
            { name: 'Kolte Patil Crown', locality: 'Moshi – Alandi Rd', zone: 'PCMC', config: '2 BHK (RERA P52100020978)' },
            { name: 'Kolte Patil Tuscan Parkland', locality: 'Kharadi', zone: 'Pune East', config: '2 BHK Near EON IT Park' },
            { name: 'Kolte Patil Springshire & IVY Estate', locality: 'Wagholi', zone: 'Pune East', config: '2 BHK Gated Enclaves' },
            { name: 'Kolte Patil Three Jewels Moonstone', locality: 'Katraj', zone: 'Pune South', config: '2 BHK Community Flats' },
        ],
        faqs: [
            {
                question: 'Where can I buy 2 BHK flats by Kolte Patil across Pune micro-markets?',
                answer: 'Kolte Patil Life Republic in Marunji–Hinjewadi offers active 2 & 2.5 BHK clusters (Duet R34, Echoes R31, Qrious R14, Aros R13, Atmos R22) plus ready resale sectors. Beyond Life Republic, Kolte-Patil’s Pune portfolio spans Little Earth (Kiwale), Crown (Moshi), The Winds (Bhugaon), Western Avenue (Wakad), Green Olive (Hinjewadi Ph 1), Tuscan Parkland (Kharadi), Springshire/IVY Estate (Wagholi), and Three Jewels Moonstone (Katraj).',
            },
            {
                question: 'Why do Pune 2 BHK buyers from Wakad, Baner, Tathawade & Punawale shortlist Life Republic?',
                answer: 'Unlike congested standalone plots in Punawale, Tathawade, or outer Wakad, Kolte Patil Life Republic provides a 390-acre integrated township with a 150-ft Spine Road, Crimson Anisha Global School, captive 2.5 MLD water management, and high 6.3%–7.1% IT rental yields.',
            },
            {
                question: 'Are 1 BHK flats sold at Life Republic Pune alongside 2 BHK homes?',
                answer: 'No. Zero 1 BHK apartments exist inside Kolte Patil Life Republic Hinjewadi—entry configurations start strictly at spacious 2 BHK residences from ₹78L*–₹79L* for superior family livability.',
            },
        ],
    },
    '3bhk': {
        key: '3bhk',
        path: '/3-bhk-flats-in-pune',
        shortLabel: '3 BHK Flats in Pune (All 67 Micro-Markets)',
        seoTitle: '3 BHK Flats in Pune (67 Micro-Markets) | Kolte Patil',
        seoDescription: 'Explore 3 & 3.5 BHK flats across Pune West, PCMC, East & South. Compare Kolte Patil Life Republic Atmos R22, Aros R13, Qrious R14 & Canvas R5 (from ₹1.15Cr*) alongside 24K Baner, Bavdhan, Kharadi & Undri.',
        h1: '3 BHK & 3.5 BHK Luxury Flats in Pune Across 67 Micro-Markets',
        heroSummary: 'Detailed comparison of 3 BHK family apartments across Pune West, PCMC, East, South & Central—matching spacious RERA carpet plates inside Life Republic Marunji–Hinjewadi with Kolte-Patil’s 24K and regional Pune communities.',
        answerQuestion: 'How Do Kolte Patil Life Republic 3 BHK Homes Compare Across Pune’s Micro-Markets?',
        answerText: 'Buyers comparing Baner, Balewadi, Wakad, Pimple Nilakh, Kharadi, Kothrud, Bavdhan, and Undri frequently benchmark 3 BHK living at Kolte Patil Life Republic: Atmos (R22, ₹1.15Cr*), Aros (R13, ₹1.18Cr*), Qrious (R14, ₹1.25Cr*), and flagship 40-storey Canvas (R5, 1,332–1,710 sq.ft., from ₹1.59Cr*). External Pune Kolte-Patil 3 BHK offerings include 24K Altura & 24K Sereno (Baner), 24K Stargaze (Bavdhan), The Winds (Bhugaon), Little Earth (Kiwale), Tuscan Parkland (Kharadi), Springshire (Wagholi), Three Jewels (Katraj), and Centria (Undri).',
        priceBand: 'Life Republic ₹1.15 Cr* – ₹2.10 Cr*',
        carpetBand: '1,007 – 1,710 sq.ft. RERA Carpet',
        lifeRepublicClusterIds: ['atmos', 'aros', 'qrious', 'canvas', 'first-avenue', '3rd-avenue'],
        externalPortfolioHighlights: [
            { name: 'Kolte Patil 24K Altura & 24K Sereno', locality: 'Baner', zone: 'Pune West', config: '3 BHK Ultra-Luxury Series' },
            { name: 'Kolte Patil 24K Stargaze', locality: 'Bavdhan', zone: 'Pune West', config: '3 BHK Hill-Top Residences' },
            { name: 'Kolte Patil 24K Manor / Atria / Opula', locality: 'Pimple Nilakh', zone: 'Pune West', config: 'Premium Luxury Enclaves' },
            { name: 'Kolte Patil The Winds', locality: 'Bhugaon', zone: 'Pune West', config: '3 BHK Valley Homes' },
            { name: 'Kolte Patil Little Earth', locality: 'Kiwale – Mamurdi Road', zone: 'PCMC', config: '3 BHK Integrated Community' },
            { name: 'Kolte Patil Tuscan Parkland', locality: 'Kharadi', zone: 'Pune East', config: '3 BHK Podium High-Rise' },
            { name: 'Kolte Patil Centria', locality: 'Undri (Off NIBM Rd)', zone: 'Pune South', config: '3 BHK & Garden Residences' },
            { name: 'Kolte Patil Three Jewels Moonstone', locality: 'Katraj', zone: 'Pune South', config: '3 BHK Community Flats' },
        ],
        faqs: [
            {
                question: 'Which Kolte Patil sectors inside Life Republic offer active 3 BHK & 3.5 BHK flats?',
                answer: 'Active 3 BHK options span Aros (Sector R13), Atmos (Sector R22, dec 2028 target), Qrious (Sector R14 Smart Homes), and flagship G+4P+40 Canvas (Sector R5, offering 3 BHK Portrait 1,332 sq.ft., Landscape 1,452–1,496 sq.ft., and 3.5 BHK Macro 1,710 sq.ft.).',
            },
            {
                question: 'How does Canvas Sector R5 compare with 3 BHK projects in Baner or Wakad?',
                answer: 'Canvas R5 delivers larger 1,332–1,710 sq.ft. carpet decks inside a 390-acre walkable township with Anisha Global School, whereas standalone Wakad or Baner towers often sit on smaller plots at higher per-sq-ft costs without campus greens.',
            },
        ],
    },
    '4bhk': {
        key: '4bhk',
        path: '/4-bhk-flats-in-pune',
        shortLabel: '4 BHK Flats & Villas in Pune (All 67 Micro-Markets)',
        seoTitle: '4 BHK Flats & Villas in Pune (67 Zones) | Kolte Patil',
        seoDescription: 'Flagship 4 BHK flats, row houses & villas across Pune. Explore Kolte Patil Life Republic Canvas R5 (2,023 sq.ft.), 24K Espada Row Villas, Sound of Soul, Signature Villas & Nora Plots alongside 24K Baner & Bavdhan.',
        h1: '4 BHK Luxury Flats, Row Houses & Villas in Pune Across 67 Micro-Markets',
        heroSummary: 'Low-density 4 BHK sky apartments, private-elevator row villas, and gated bungalow land across Pune West, PCMC, East, South & Central—headlined by Life Republic’s Canvas R5, 24K Espada, Sound of Soul, and 24K Baner/Bavdhan estates.',
        answerQuestion: 'What Are the Premier 4 BHK Apartments, Row Houses & Villa Options in Pune by Kolte-Patil?',
        answerText: 'Inside Pune West’s largest 390-acre integrated township, Kolte Patil Life Republic offers 4 BHK Mega sky residences in Canvas (Sector R5, 2,023 sq.ft. carpet, RERA P52100077008), 24K Espada 4 & 5 BHK Row Houses (Sector R31, ₹3.40 Cr*, P52100002646), ready 4 BHK Sound of Soul Row Houses (Sector R17-A, ₹2.90 Cr*, P52100049289), Signature Villas (₹3.50 Cr*), and Nora NA Bungalow Plots (Sector R17-B, ₹1.80 Cr*). Beyond Hinjewadi, Kolte-Patil serves 4 BHK luxury buyers across Baner (24K Altura, 24K Sereno), Bavdhan (24K Stargaze), Kharadi (Tuscan Parkland), and Wagholi (IVY Row Houses).',
        priceBand: 'Life Republic ₹1.80 Cr* – ₹3.50 Cr*+',
        carpetBand: '2,023 – 3,618+ sq.ft. Carpet / Estate',
        lifeRepublicClusterIds: ['canvas', '24k-espada', 'sound-of-soul', 'villas', 'nora'],
        externalPortfolioHighlights: [
            { name: 'Kolte Patil 24K Altura & 24K Sereno', locality: 'Baner', zone: 'Pune West', config: '4 BHK Sky Luxury Residences' },
            { name: 'Kolte Patil 24K Stargaze', locality: 'Bavdhan', zone: 'Pune West', config: '4 BHK Hill-View Estates' },
            { name: 'Kolte Patil 24K Manor / Atria / Opula', locality: 'Pimple Nilakh', zone: 'Pune West', config: 'Ultra-Luxury Community' },
            { name: 'Kolte Patil Tuscan Parkland', locality: 'Kharadi', zone: 'Pune East', config: '4 BHK Near EON IT Park' },
            { name: 'Kolte Patil IVY Row Houses', locality: 'Wagholi', zone: 'Pune East', config: '4 BHK Row Houses' },
            { name: 'Kolte Patil The Reserve', locality: 'Sinhgad Rd / Vadgaon', zone: 'Pune South', config: 'Riverside Luxury Living' },
        ],
        faqs: [
            {
                question: 'Where can buyers find 4 BHK row houses vs 4 BHK high-rise flats in Kolte Patil Life Republic?',
                answer: 'Choose Canvas Sector R5 (RERA P52100077008) for 4 BHK Mega high-rise living (2,023 sq.ft. RERA carpet), 24K Espada Sector R31 (₹3.40 Cr*) or ready Sound of Soul Sector R17-A (₹2.90 Cr*) for 4–5 BHK row villas with private gardens, or Nora Sector R17-B (₹1.80 Cr*) for custom bungalow plots.',
            },
            {
                question: 'How does buying a 4 BHK estate in Life Republic compare to Baner, Koregaon Park, or Kharadi?',
                answer: 'At ₹1.80 Cr*–₹3.50 Cr*, Life Republic delivers villa land equity, private lift row houses, and 40-storey sky decks inside a 70% green 390-acre campus—often at substantially more generous carpet area per rupee than crowded central or Koregaon Park / Baner plots.',
            },
        ],
    },
};

export function normalizeRealEstateQuery(raw: string): string {
    return (raw || '')
        .toLowerCase()
        .replace(/(\d+(?:\.\d+)?)\s*bhk/gi, '$1 bhk')
        .replace(/[^a-z0-9\s.-]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

export function detectBhkConfigIntent(raw: string): '2bhk' | '3bhk' | '4bhk' | null {
    const q = normalizeRealEstateQuery(raw);
    if (/\b4(\.5)?\s*bhk\b|\b5\s*bhk\b|\bvilla|\brow\s*house|\bbungalow|\bpenthouse/.test(q)) return '4bhk';
    if (/\b3(\.5)?\s*bhk\b|\bduplex/.test(q)) return '3bhk';
    if (/\b2(\.5)?\s*bhk\b/.test(q)) return '2bhk';
    return null;
}

const QUERY_STOPWORDS = new Set([
    'tell', 'me', 'about', 'what', 'where', 'when', 'which', 'how', 'is', 'are', 'the', 'and',
    'in', 'on', 'at', 'to', 'of', 'for', 'by', 'with', 'from', 'vs', 'or', 'kolte', 'patil', 'pune',
    'flats', 'flat', 'apartments', 'apartment', 'homes', 'home', 'buy', 'price', 'projects', 'project', 'bhk',
]);

export function searchPuneStrategy(rawQuery: string): {
    microMarkets: PuneMicroMarketProfile[];
    puneProjects: KoltePatilPuneProject[];
    precincts: LifeRepublicPrecinctMap[];
    detectedBhk: '2bhk' | '3bhk' | '4bhk' | null;
} {
    const q = normalizeRealEstateQuery(rawQuery);
    const detectedBhk = detectBhkConfigIntent(rawQuery);
    if (!q) {
        return {
            microMarkets: PUNE_67_MICRO_MARKETS.slice(0, 6),
            puneProjects: KOLTE_PATIL_PUNE_PORTFOLIO.slice(0, 6),
            precincts: LIFE_REPUBLIC_PRECINCTS.slice(0, 4),
            detectedBhk: null,
        };
    }
    const meaningfulTokens = q.split(' ').filter((t) => t.length >= 2 && !QUERY_STOPWORDS.has(t));

    const scoreMatch = (primaryLabel: string, secondaryText: string): number => {
        const label = primaryLabel.toLowerCase();
        const hay = `${label} ${secondaryText}`.toLowerCase();
        if (label.includes(q)) return 200;
        if (q.includes(label.replace(/^kolte patil\s+/i, '').trim()) && label.length > 4) return 180;
        let score = 0;
        for (const tok of meaningfulTokens) {
            if (label.includes(tok)) score += 35;
            else if (hay.includes(tok)) score += 12;
        }
        return score;
    };

    const rank = <T,>(items: T[], getPrimary: (x: T) => string, getSecondary: (x: T) => string, limit: number): T[] =>
        items
            .map((item) => ({ item, score: scoreMatch(getPrimary(item), getSecondary(item)) }))
            .filter((x) => x.score >= 35)
            .sort((a, b) => b.score - a.score)
            .map((x) => x.item)
            .slice(0, limit);

    return {
        microMarkets: rank(
            PUNE_67_MICRO_MARKETS,
            (m) => m.name,
            (m) => `${m.zone} ${m.demandAnchor} ${m.koltePatilTouchpoints.join(' ')}`,
            6
        ),
        puneProjects: rank(
            KOLTE_PATIL_PUNE_PORTFOLIO,
            (p) => p.name,
            (p) => `${p.microMarket} ${p.zone} ${p.assetType} ${p.configurations}`,
            6
        ),
        precincts: rank(
            LIFE_REPUBLIC_PRECINCTS,
            (pr) => pr.term,
            (pr) => `${pr.mappedSectors} ${pr.primaryClusters.join(' ')}`,
            5
        ),
        detectedBhk,
    };
}
