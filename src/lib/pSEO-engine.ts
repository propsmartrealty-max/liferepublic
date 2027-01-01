import { projectsRegistry } from '../data/projects';
import { CLUSTERS } from '../lib/clusters';
import type { Project } from '../lib/types';

import { ID_TO_SLUG } from '../data/slug-registry';

export interface CuratedSearchItem {
    slug: string;
    title: string;
    category: 'Comparison' | 'Infrastructure' | 'Price' | 'Floor Plans' | 'Brochure' | 'MahaRERA' | 'Possession' | 'Reviews' | 'Site Visit' | 'Offers';
}

const COMPETITOR_PROFILES: Record<string, {
    name: string;
    scale: string;
    entryPrice: string;
    locationNote: string;
    schoolAccess: string;
    edgeAdvantage: string;
}> = {
    'life-republic-vs-megapolis-hinjewadi': {
        name: 'Megapolis Hinjewadi',
        scale: '150+ Acres (Hinjewadi Phase 3)',
        entryPrice: '₹76L* – ₹1.40 Cr*',
        locationNote: 'Hinjewadi Phase 3 end of IT corridor vs Life Republic Marunji Spine Gate',
        schoolAccess: 'Pawnanagar / Pawar Public outside Phase 3 cluster vs on-campus Crimson Anisha Global School',
        edgeAdvantage: '390+ acres integrated scale (2.6x larger), Pune’s tallest 40-storey Canvas towers, and faster Wakad/Expressway access without Phase 3 traffic bottlenecks.',
    },
    'life-republic-vs-godrej-woodsville-hinjewadi': {
        name: 'Godrej Woodsville',
        scale: '4.5 Acres (Maan Road)',
        entryPrice: '₹79L* – ₹1.28 Cr*',
        locationNote: 'Compact stand-alone cluster near Maan-Hinjewadi Ph 1 vs 390-acre integrated township',
        schoolAccess: 'Relies on off-campus transport vs walkable 4.5-acre Crimson Anisha Global School inside gates',
        edgeAdvantage: '50+ internal sector & township amenities, 3.5-acre Central Urban Park, captive fire station, and proven 10-year 12,500+ family ecosystem.',
    },
    'life-republic-vs-vtp-bellissimo-hinjewadi': {
        name: 'VTP Bellissimo',
        scale: '5.5 Acres (Hinjewadi Phase 1)',
        entryPrice: '₹82L* – ₹1.38 Cr*',
        locationNote: 'Dense single-plot towers in Phase 1 vs low-congestion 150-ft Spine Road boulevard',
        schoolAccess: 'External school commutes across Phase 1 vs safe zero-highway-crossing K-12 campus school',
        edgeAdvantage: '70% open green reserves, multiple active configurations from 2 BHK Duet/Echoes to 4 BHK Canvas & 24K Espada villas, and 2.5 MLD ESG infrastructure.',
    },
    'life-republic-vs-kohinoor-coral-hinjewadi': {
        name: 'Kohinoor Coral',
        scale: '3.2 Acres (Hinjewadi Phase 3)',
        entryPrice: '₹74L* – ₹95L*',
        locationNote: 'Outer Phase 3 pocket vs central Marunji–Hinjewadi Phase 1/2 gateway',
        schoolAccess: 'Limited on-site kid spaces vs operational Anisha Global School, Olympic pool, and sports academy',
        edgeAdvantage: '10–15 minutes faster commute to Hinjewadi Phase 1, Wakad & Mumbai–Pune Expressway, plus higher 6.2%–7.1% township rental yield liquidity.',
    },
    'life-republic-vs-shapoorji-joyville-hinjewadi': {
        name: 'Shapoorji Joyville Hinjewadi',
        scale: '8.1 Acres (Maan–Hinjewadi)',
        entryPrice: '₹78L* – ₹1.18 Cr*',
        locationNote: 'Maan–Hinjewadi Phase 1 pocket vs 390-acre multi-avenue township across R1–R34',
        schoolAccess: 'Single clubhouse & lawn vs 3.5-acre botanical park, multiple clubhouses, cricket & fire safety civic grid',
        edgeAdvantage: 'Larger master township appreciation track record, luxury upgrade path into 40-storey Canvas & 24K Espada row villas, and wider carpet bands up to 2,023 sq.ft.',
    },
    'life-republic-vs-kasturi-balmoral-hinjewadi': {
        name: 'Kasturi Balmoral',
        scale: '5.5 Acres (Balewadi–Hinjewadi Belt)',
        entryPrice: '₹1.90 Cr* – ₹3.90 Cr*',
        locationNote: 'Standalone Balewadi boutique enclave vs full-service 390-acre integrated township',
        schoolAccess: 'Off-site city school drop-offs vs self-sustained school, retail high street, and 4 km spine loop',
        edgeAdvantage: 'Comparable luxury via 4 BHK Canvas & 24K Espada row villas at sharper value per sq.ft., deeper parkland ratio (70% open space), and private gated avenues.',
    },
    'life-republic-vs-rohan-nidita-hinjewadi': {
        name: 'Rohan Nidita',
        scale: '4 Acres (Maan–Hinjewadi)',
        entryPrice: '₹77L* – ₹1.12 Cr*',
        locationNote: 'Boutique mid-rise cluster vs established 390-acre township with operational hospitals/retail',
        schoolAccess: 'No on-premise school vs operational K-12 Crimson Anisha Global School & retail pharmacies',
        edgeAdvantage: 'Over 20,000+ current township residents proving social vibrancy, multi-sector choice (Echoes R31, Duet R34, Qrious R14), and higher resale velocity.',
    },
};

const LANDMARK_PROFILES: Record<string, {
    h1: string;
    metaTitle: string;
    metaDescription: string;
    category: CuratedSearchItem['category'];
    badge: string;
    entity: string;
    rera: string;
}> = {
    'pune-metro-line-3-connectivity-life-republic': {
        h1: 'Pune Metro Line 3 Connectivity to Kolte Patil Life Republic',
        metaTitle: 'Pune Metro Line 3 to Life Republic | Distance & Impact',
        metaDescription: 'Check Pune Metro Line 3 (Hinjewadi Phase 3–Shivajinagar) distance (4.2 km) to Life Republic via 150-ft Spine Road, station feeders, and 2026–2030 price impact.',
        category: 'Infrastructure',
        badge: 'Metro Transit Corridor',
        entity: 'Pune Metro Line 3 Gateway',
        rera: 'PM1261012502409',
    },
    'pmrda-ring-road-marunji-life-republic': {
        h1: 'PMRDA 110m Ring Road Impact on Kolte Patil Life Republic Marunji',
        metaTitle: 'PMRDA Ring Road Marunji | Life Republic Growth Guide',
        metaDescription: 'See how Pune PMRDA 110m Inner/Outer Ring Road near Marunji-Kasarsai cuts airport & Expressway travel times and boosts Kolte Patil Life Republic values.',
        category: 'Infrastructure',
        badge: 'PMRDA Ring Road',
        entity: 'Marunji–Ring Road Growth Hub',
        rera: 'P52100079424',
    },
    'anisha-global-school-life-republic-campus': {
        h1: 'Crimson Anisha Global School at Life Republic Hinjewadi',
        metaTitle: 'Crimson Anisha Global School Life Republic | Campus Guide',
        metaDescription: 'Explore operational 4.5-acre Crimson Anisha Global School (CBSE/ICSE) inside Kolte Patil Life Republic Hinjewadi—walk-to-school residences from ₹79L*.',
        category: 'Infrastructure',
        badge: 'On-Campus K-12 School',
        entity: 'Anisha Global School Zone',
        rera: 'P52100077008',
    },
    'crimson-club-sports-academy-life-republic': {
        h1: 'Crimson Clubhouse & Multi-Sport Arena at Life Republic',
        metaTitle: 'Crimson Clubhouse & Sports Arena | Life Republic Pune',
        metaDescription: 'Tour Olympic swimming pool, padel & pickleball courts, fitness studios, and sector clubhouses inside 390-acre Kolte Patil Life Republic Hinjewadi.',
        category: 'Infrastructure',
        badge: 'Clubhouse & Sports Hub',
        entity: 'Crimson Club & Sports Campus',
        rera: 'P52100047921',
    },
    '3.5-acre-urban-park-botanical-gardens': {
        h1: '3.5-Acre Central Urban Park & Botanical Greens in Life Republic',
        metaTitle: '3.5-Acre Urban Park Life Republic | 70% Open Greens',
        metaDescription: 'Discover the 3.5-acre Central Urban Park, 7,700+ native trees, and 4 km cycling trail anchoring Aros (R13) & Echoes (R31) inside Life Republic Hinjewadi.',
        category: 'Infrastructure',
        badge: '3.5-Acre Botanical Park',
        entity: 'Urban Park Precinct',
        rera: 'PM1261012502409',
    },
    'mumbai-pune-expressway-gahunje-exit-connectivity': {
        h1: 'Mumbai–Pune Expressway & Gahunje Connectivity to Life Republic',
        metaTitle: 'Mumbai–Pune Expy Connectivity | Life Republic Gahunje',
        metaDescription: 'Evaluate 12-min access from Kolte Patil Life Republic to Mumbai–Pune Expressway via Gahunje-Marunji road and Dehu Link—ideal for Mumbai-Pune commuters.',
        category: 'Infrastructure',
        badge: 'Expressway Access',
        entity: 'Expressway–Gahunje Belt',
        rera: 'P52100051765',
    },
    'walk-to-work-homes-hinjewadi-phase-1-it-park': {
        h1: 'Walk-to-Work Flats Near Hinjewadi Phase 1 IT Park',
        metaTitle: 'Walk-to-Work Homes Near Hinjewadi Phase 1 | From ₹79L*',
        metaDescription: 'Cut daily commute to 10 mins from Infosys, Wipro, Cognizant & Quadron Ph 1—explore 2 & 3 BHK smart homes in Life Republic via 150-ft Spine Road.',
        category: 'Infrastructure',
        badge: 'IT Park Commute',
        entity: 'Hinjewadi Ph 1 Commute Homes',
        rera: 'P52100079623',
    },
    'it-professionals-housing-hinjewadi-phase-2-tcs-wipro-infosys': {
        h1: 'IT Professionals Flats Near TCS, Infosys & Wipro Hinjewadi Ph 2',
        metaTitle: 'IT Professionals Homes Near Hinjewadi Ph 2 | TCS & Infosys',
        metaDescription: 'Top 2 & 2.5 BHK WFH homes near TCS, Wipro & Infosys in Hinjewadi Phase 2—compare Echoes, Qrious, Duet & Atmos with 6.2%–7.1% rental yield.',
        category: 'Infrastructure',
        badge: 'Phase 2 Tech Workforce',
        entity: 'Hinjewadi Ph 2 IT Residences',
        rera: 'PM1261012502409',
    },
    'nri-investment-guide-life-republic-pune': {
        h1: 'NRI Property Investment Guide for Life Republic Hinjewadi (2026)',
        metaTitle: 'NRI Investment Guide Life Republic Pune | FEMA & ROI',
        metaDescription: '2026 NRI buying handbook for Kolte Patil Life Republic Pune—FEMA NRE/NRO rules, 12% appreciation benchmarks, digital booking & managed leasing.',
        category: 'Infrastructure',
        badge: 'NRI FEMA Desk',
        entity: 'NRI Township Desk',
        rera: 'P52100077008',
    },
};

const CURATED_CORRIDOR_SHORT_META: Record<string, { shortTarget: string; label: string; sector: string; price: string; carpet: string; possession: string; rera: string }> = {
    '2-bhk-flats-in-hinjewadi-kolte-patil-life-republic': { shortTarget: 'LR 2 BHK', label: 'Life Republic 2 BHK Flats (Hinjewadi)', sector: 'Township Sectors R14–R34', price: '₹78 Lakhs* – ₹95 Lakhs*', carpet: '610 – 880 sq.ft.', possession: 'Ready to Dec 2030', rera: 'PM1261012502409' },
    '2.5-bhk-flats-in-hinjewadi-echoes': { shortTarget: 'Echoes 2.5 BHK', label: 'Echoes 2.5 BHK (Sector R31)', sector: 'Sector R31', price: '₹85 Lakhs* – ₹1.09 Cr*', carpet: '837 – 978 sq.ft.', possession: 'Dec 2030', rera: 'PM1261012502409' },
    '3-bhk-flats-in-hinjewadi-kolte-patil-life-republic': { shortTarget: 'LR 3 BHK', label: 'Life Republic 3 BHK Flats (Hinjewadi)', sector: 'Sectors R5, R13, R14, R22', price: '₹1.15 Cr* – ₹1.75 Cr*', carpet: '1,007 – 1,496 sq.ft.', possession: 'Jun 2028 – Dec 2030', rera: 'P52100051765' },
    '4-bhk-flats-in-hinjewadi-kolte-patil-life-republic': { shortTarget: 'LR 4 BHK', label: 'Life Republic 4 BHK Flats (Canvas & Espada)', sector: 'Sectors R5 & R31', price: '₹2.59 Cr* – ₹3.50 Cr*', carpet: '1,876 – 2,274 sq.ft.', possession: 'Dec 2027 – Dec 2030', rera: 'P52100077008' },
    'row-houses-in-hinjewadi-24k-espada': { shortTarget: '24K Espada', label: '24K Espada Row Houses (Sector R31)', sector: 'Sector R31', price: '₹3.40 Cr*', carpet: '1,876 – 2,274 sq.ft.', possession: 'Ready / Dec 2027', rera: 'P52100002646' },
    'villas-in-hinjewadi-villas': { shortTarget: 'Signature Villas', label: 'Signature Villas (Life Republic)', sector: 'Sector R31 Estates', price: '₹2.85 Cr* – ₹4.50 Cr*', carpet: '2,200 – 3,600 sq.ft.', possession: 'Completed / Custom', rera: 'P52100002646' },
    'plots-in-hinjewadi-nora': { shortTarget: 'Nora Plots', label: 'Nora NA Bungalow Plots (R17B)', sector: 'Sector R17B', price: '₹1.80 Cr*', carpet: '1,500 – 4,000 sq.ft.', possession: 'Infrastructure Ready', rera: 'P52100022278' },
    '2-bhk-flats-in-marunji-duet': { shortTarget: 'Duet 2 BHK', label: 'Duet 2 BHK Flats (Sector R34)', sector: 'Sector R34', price: '₹79 Lakhs*', carpet: '740 – 766 sq.ft.', possession: 'Dec 2030', rera: 'P52100079424' },
    '3-bhk-flats-in-marunji-atmos': { shortTarget: 'Atmos 3 BHK', label: 'Atmos 3 BHK Towers (Sector R22)', sector: 'Sector R22', price: '₹1.15 Cr*', carpet: '1,007 – 1,032 sq.ft.', possession: 'Dec 2028', rera: 'P52100051765' },
    '2-bhk-flats-in-wakad-aros': { shortTarget: 'Aros 2 BHK', label: 'Aros Parkside 2 BHK (Sector R13)', sector: 'Sector R13', price: '₹92 Lakhs*', carpet: '836 sq.ft.', possession: 'June 2028', rera: 'P52100047921' },
    '2-bhk-flats-in-hinjewadi-universe': { shortTarget: 'Universe 2 BHK', label: 'Universe 2 BHK (Sector R10)', sector: 'Sector R10', price: '₹78 Lakhs* (Resale)', carpet: '560 – 629 sq.ft.', possession: 'Dec 2027', rera: 'P52100027629' },
    '3-bhk-flats-in-hinjewadi-canvas': { shortTarget: 'Canvas 3 BHK', label: 'Canvas 3 & 3.5 BHK (Sector R5)', sector: 'Sector R5', price: '₹1.59 Cr*', carpet: '1,332 – 1,496 sq.ft.', possession: 'Dec 2030', rera: 'P52100077008' },
    '2-bhk-flats-in-hinjewadi-qrious': { shortTarget: 'Qrious 2 BHK', label: 'Qrious Smart 2 BHK (Sector R14)', sector: 'Sector R14', price: '₹89 Lakhs*', carpet: '710 – 765 sq.ft.', possession: 'Dec 2028', rera: 'P52100079623' },
};

const CURATED_INTENT_SHORT_META: Record<string, { shortLabel: string; category: CuratedSearchItem['category']; angle: string }> = {
    price: { shortLabel: 'Price Sheet', category: 'Price', angle: 'Download tower-wise cost sheet, stamp duty, GST & 20:80 payment plan' },
    'floor-plans': { shortLabel: 'Floor Plans', category: 'Floor Plans', angle: 'Inspect RERA carpet dimensions, room sizes, balconies & master layout' },
    brochure: { shortLabel: 'Brochure PDF', category: 'Brochure', angle: 'Access official architectural brochure PDF, elevation renders & amenity specs' },
    'rera-number': { shortLabel: 'MahaRERA ID', category: 'MahaRERA', angle: 'Verify MahaRERA registration number, legal title approvals & bank tie-ups' },
    'possession-date': { shortLabel: 'Possession', category: 'Possession', angle: 'Track tower-wise RERA possession timeline & live construction progress' },
    reviews: { shortLabel: 'Reviews', category: 'Reviews', angle: 'Read verified homeowner ratings (4.8★), residency pros & livability insights' },
    'site-visit': { shortLabel: 'Site Visit', category: 'Site Visit', angle: 'Schedule a complimentary guided site tour with AC pickup & model flat visit' },
    'booking-offers': { shortLabel: 'Offers 2026', category: 'Offers', angle: 'Unlock zero-brokerage builder booking offers, EOI priority & flexi milestones' },
};

export const ALL_CURATED_SEARCH_ITEMS: CuratedSearchItem[] = [
    ...Object.entries(COMPETITOR_PROFILES).map(([slug, c]) => ({
        slug,
        title: `Life Republic vs ${c.name}`,
        category: 'Comparison' as const,
    })),
    ...Object.entries(LANDMARK_PROFILES).map(([slug, l]) => ({
        slug,
        title: l.h1,
        category: l.category,
    })),
    ...Object.entries(CURATED_INTENT_SHORT_META).flatMap(([intentKey, intentMeta]) =>
        Object.entries(CURATED_CORRIDOR_SHORT_META).map(([corridorKey, corridorMeta]) => ({
            slug: `${intentKey}-${corridorKey}`,
            title: `${corridorMeta.shortTarget} — ${intentMeta.shortLabel}`,
            category: intentMeta.category,
        }))
    ),
];

export const CURATED_SEARCH_SLUGS_SET = new Set(ALL_CURATED_SEARCH_ITEMS.map((i) => i.slug));

export const pSEOMatrix = {
    intents: [
        { key: 'price', title: 'Price & Cost Sheet', aliases: ['price', 'pricing', 'cost', 'rate', 'rates', 'payment-plan', 'cost-sheet', 'budget', 'emi'] },
        { key: 'floor-plans', title: 'Floor Plans & Layouts', aliases: ['floor-plan', 'floor-plans', 'layout', 'layouts', 'master-plan', 'blueprint', 'carpet-area', 'dimensions'] },
        { key: 'brochure', title: 'Official Brochure PDF', aliases: ['brochure', 'pdf', 'download', 'e-kit', 'brochure-download'] },
        { key: 'rera-number', title: 'MahaRERA Registration & Legal Details', aliases: ['rera', 'maharera', 'rera-number', 'registration', 'legal', 'title', 'sanctioned', 'approved'] },
        { key: 'possession-date', title: 'Possession Date & Construction Status', aliases: ['possession', 'possession-date', 'completion', 'delivery', 'construction-update', 'work-status', 'ready-possession', 'ready-to-move'] },
        { key: 'reviews', title: 'Reviews & Homeowner Ratings', aliases: ['reviews', 'review', 'ratings', 'rating', 'feedback', 'testimonials', 'complaints'] },
        { key: 'contact-number', title: 'Contact Number & Sales Office Desk', aliases: ['contact', 'contact-number', 'phone', 'phone-number', 'sales-office', 'sales-team', 'office-address'] },
        { key: 'site-visit', title: 'VIP Site Visit & Free Cab Booking', aliases: ['site-visit', 'visit', 'vip-visit', 'free-cab', 'appointment', 'inspection'] },
        { key: 'sample-flat', title: 'Sample Flat Video & 360 Walkthrough', aliases: ['sample-flat', 'show-flat', 'model-flat', 'video', 'walkthrough', 'virtual-tour'] },
        { key: 'booking-offers', title: 'Exclusive Booking Offers & Discounts', aliases: ['offers', 'offer', 'discounts', 'discount', 'deals', 'festive-offer', 'pre-launch-offers'] },
        { key: 'luxury', title: 'Luxury Residences', aliases: ['luxury', 'ultra-luxury', 'super-luxury', 'signature', 'premium-luxury'] },
        { key: 'premium', title: 'Premium Lifestyle Apartments', aliases: ['premium', 'executive', 'deluxe'] },
        { key: 'affordable', title: 'Affordable & High-Value Flats', aliases: ['affordable', 'budget', 'cheap', 'low-cost', 'value-for-money'] },
        { key: 'ready-possession', title: 'Ready Possession Flats', aliases: ['ready-possession', 'ready-to-move', 'immediate-possession', 'oc-received'] },
        { key: 'under-construction', title: 'Under Construction Projects', aliases: ['under-construction', 'ongoing', 'in-progress'] },
        { key: 'investment', title: 'High-ROI Investment Properties', aliases: ['investment', 'invest', 'rental-yield', 'high-roi', 'capital-appreciation', 'roi', 'yield'] },
        { key: 'new-launch', title: 'New Launch Phases 2026', aliases: ['new-launch', 'new-project', 'latest-launch', 'just-launched'] },
        { key: 'pre-launch', title: 'Pre-Launch Booking Benefits', aliases: ['pre-launch', 'soft-launch', 'eoi', 'expression-of-interest'] },
        { key: 'best', title: 'Best Rated Properties', aliases: ['best', 'top', 'finest', 'leading', 'number-1', 'top-rated'] },
        { key: 'walk-to-work', title: 'Walk to Work IT Park Homes', aliases: ['walk-to-work', 'it-professionals', 'close-to-office', 'tech-park'] },
        { key: 'township', title: '390-Acre Integrated Township Living', aliases: ['township', 'integrated-township', 'gated-community', 'mega-township'] },
        { key: 'resale', title: 'Resale Properties & Investor Deals', aliases: ['resale', 'second-sale', 'investor-resale'] },
        { key: 'rent', title: 'Flats for Rent & Leasing', aliases: ['rent', 'rental', 'lease', 'tenant', 'to-let'] }
    ],
    configurations: [
        { key: '2-bhk-flats', title: '2 BHK Flats', bhk: 2, minPrice: '₹78 Lakhs*', maxPrice: '₹95 Lakhs*', lowPriceNum: 7800000, highPriceNum: 9500000, aliases: ['2-bhk', '2bhk', '2-bedroom', '2-bhk-flats'] },
        { key: '2.5-bhk-flats', title: '2.5 BHK Flats', bhk: 2.5, minPrice: '₹92 Lakhs*', maxPrice: '₹1.05 Cr*', lowPriceNum: 9200000, highPriceNum: 10500000, aliases: ['2.5-bhk', '2-5-bhk', '2.5bhk', '2-5-bhk-flats'] },
        { key: '3-bhk-flats', title: '3 BHK Flats', bhk: 3, minPrice: '₹98 Lakhs*', maxPrice: '₹1.45 Cr*', lowPriceNum: 9800000, highPriceNum: 14500000, aliases: ['3-bhk', '3bhk', '3-bedroom', '3-bhk-flats'] },
        { key: '3.5-bhk-flats', title: '3.5 BHK Flats', bhk: 3.5, minPrice: '₹1.35 Cr*', maxPrice: '₹1.80 Cr*', lowPriceNum: 13500000, highPriceNum: 18000000, aliases: ['3.5-bhk', '3-5-bhk', '3.5bhk', '3-5-bhk-flats'] },
        { key: '4-bhk-flats', title: '4 BHK Flats', bhk: 4, minPrice: '₹1.65 Cr*', maxPrice: '₹2.40 Cr*', lowPriceNum: 16500000, highPriceNum: 24000000, aliases: ['4-bhk', '4bhk', '4-bedroom', '4-bhk-flats'] },
        { key: '5-bhk-flats', title: '5 BHK Flats', bhk: 5, minPrice: '₹3.20 Cr*', maxPrice: '₹5.50 Cr*', lowPriceNum: 32000000, highPriceNum: 55000000, aliases: ['5-bhk', '5bhk', '5-bedroom', '5-bhk-flats'] },
        { key: 'duplex', title: 'Duplex Apartments', bhk: 3, minPrice: '₹1.45 Cr*', maxPrice: '₹2.25 Cr*', lowPriceNum: 14500000, highPriceNum: 22500000, aliases: ['duplex', 'duplex-apartments', 'duplex-flats'] },
        { key: 'penthouse', title: 'Penthouses', bhk: 4, minPrice: '₹1.85 Cr*', maxPrice: '₹3.80 Cr*', lowPriceNum: 18500000, highPriceNum: 38000000, aliases: ['penthouse', 'penthouses', 'sky-villas'] },
        { key: 'villas', title: 'Luxury Villas', bhk: 4, minPrice: '₹2.85 Cr*', maxPrice: '₹5.50 Cr*', lowPriceNum: 28500000, highPriceNum: 55000000, aliases: ['villas', 'luxury-villas', 'villa', 'bungalow-villas'] },
        { key: 'row-houses', title: 'Row Houses', bhk: 4, minPrice: '₹2.35 Cr*', maxPrice: '₹3.60 Cr*', lowPriceNum: 23500000, highPriceNum: 36000000, aliases: ['row-houses', 'row-house', 'townhouses'] },
        { key: 'twin-bungalows', title: 'Twin Bungalows', bhk: 4, minPrice: '₹2.95 Cr*', maxPrice: '₹4.50 Cr*', lowPriceNum: 29500000, highPriceNum: 45000000, aliases: ['twin-bungalows', 'bungalows', 'independent-bungalows'] },
        { key: 'luxury-residences', title: 'Luxury Residences', bhk: 3, minPrice: '₹1.15 Cr*', maxPrice: '₹2.80 Cr*', lowPriceNum: 11500000, highPriceNum: 28000000, aliases: ['luxury-residences', 'luxury-homes', 'premium-residences', 'luxury-flats'] },
        { key: 'plots', title: 'Bungalow Plots', bhk: 0, minPrice: '₹1.25 Cr*', maxPrice: '₹3.50 Cr*', lowPriceNum: 12500000, highPriceNum: 35000000, aliases: ['plots', 'bungalow-plots', 'residential-plots', 'land'] },
        { key: 'commercial-shops', title: 'Commercial Shops & Retail', bhk: 0, minPrice: '₹65 Lakhs*', maxPrice: '₹2.50 Cr*', lowPriceNum: 6500000, highPriceNum: 25000000, aliases: ['commercial-shops', 'shops', 'commercial', 'retail', 'showrooms', 'offices'] }
    ],
    locations: [
        { key: 'hinjewadi-phase-1', title: 'Hinjewadi Phase 1', commute: '5 mins (3.5 km)', distance: '3.5 km', aliases: ['hinjewadi-phase-1', 'phase-1', 'phase1'] },
        { key: 'hinjewadi-phase-2', title: 'Hinjewadi Phase 2', commute: '8 mins (5.0 km)', distance: '5.0 km', aliases: ['hinjewadi-phase-2', 'phase-2', 'phase2'] },
        { key: 'hinjewadi-phase-3', title: 'Hinjewadi Phase 3', commute: '12 mins (7.5 km)', distance: '7.5 km', aliases: ['hinjewadi-phase-3', 'phase-3', 'phase3'] },
        { key: 'hinjewadi-phase-4', title: 'Hinjewadi Phase 4', commute: '8 mins (4.5 km)', distance: '4.5 km', aliases: ['hinjewadi-phase-4', 'phase-4', 'phase4'] },
        { key: 'hinjewadi', title: 'Hinjewadi', commute: '7 mins (4.0 km)', distance: '4.0 km', aliases: ['hinjewadi', 'hinjawadi'] },
        { key: 'marunji', title: 'Marunji Road', commute: '0 mins (Township Gateway)', distance: '0 km', aliases: ['marunji', 'marunji-road'] },
        { key: 'kasarsai', title: 'Kasarsai Dam Corridor', commute: '5 mins (3.0 km)', distance: '3.0 km', aliases: ['kasarsai', 'kasarsai-dam'] },
        { key: 'wakad', title: 'Wakad', commute: '10 mins (6.0 km)', distance: '6.0 km', aliases: ['wakad', 'wakad-road'] },
        { key: 'baner', title: 'Baner', commute: '15 mins (11.0 km)', distance: '11.0 km', aliases: ['baner', 'baner-pashan'] },
        { key: 'balewadi', title: 'Balewadi High Street', commute: '15 mins (10.5 km)', distance: '10.5 km', aliases: ['balewadi', 'balewadi-high-street'] },
        { key: 'mahalunge-maan', title: 'Mahalunge-Maan Hi-Tech City', commute: '5 mins (3.5 km)', distance: '3.5 km', aliases: ['mahalunge-maan', 'hi-tech-city'] },
        { key: 'mahalunge', title: 'Mahalunge', commute: '10 mins (6.5 km)', distance: '6.5 km', aliases: ['mahalunge'] },
        { key: 'punawale', title: 'Punawale', commute: '7 mins (4.5 km)', distance: '4.5 km', aliases: ['punawale'] },
        { key: 'tathawade', title: 'Tathawade', commute: '8 mins (5.5 km)', distance: '5.5 km', aliases: ['tathawade'] },
        { key: 'bavdhan', title: 'Bavdhan', commute: '18 mins (14.0 km)', distance: '14.0 km', aliases: ['bavdhan'] },
        { key: 'sus', title: 'Sus Road', commute: '12 mins (8.5 km)', distance: '8.5 km', aliases: ['sus', 'sus-road'] },
        { key: 'pcmc', title: 'PCMC Industrial Corridor', commute: '12 mins (9.0 km)', distance: '9.0 km', aliases: ['pcmc', 'pimpri', 'chinchwad'] },
        { key: 'pune-west', title: 'Pune West', commute: '10 mins (6.0 km)', distance: '6.0 km', aliases: ['pune-west', 'western-pune', 'pune'] },
        { key: 'it-park', title: 'Rajiv Gandhi Infotech Park', commute: '5 mins (2.8 km)', distance: '2.8 km', aliases: ['it-park', 'infotech-park', 'tech-park', 'tcs-infosys'] },
        { key: 'gahunje', title: 'Gahunje Expressway Corridor', commute: '10 mins (7.0 km)', distance: '7.0 km', aliases: ['gahunje', 'expressway', 'mumbai-pune-expressway'] },
        { key: 'pirangut', title: 'Pirangut Corridor', commute: '15 mins (11.0 km)', distance: '11.0 km', aliases: ['pirangut'] },
        { key: 'ravet', title: 'Ravet', commute: '10 mins (6.8 km)', distance: '6.8 km', aliases: ['ravet'] },
        { key: 'kharadi', title: 'Kharadi & EON IT Corridor', commute: '45–55 mins (Cross-City IT Link)', distance: '31.0 km', aliases: ['kharadi', 'eon-it-park', 'eon'] },
        { key: 'wagholi', title: 'Wagholi', commute: '55 mins (East Corridor)', distance: '35.0 km', aliases: ['wagholi'] },
        { key: 'viman-nagar', title: 'Viman Nagar', commute: '38–45 mins (Airport Corridor)', distance: '25.0 km', aliases: ['viman-nagar', 'kalyani-nagar', 'koregaon-park', 'mundhwa', 'hadapsar', 'magarpatta', 'manjari', 'dhanori', 'lohegaon', 'vishrantwadi', 'yerawada'] },
        { key: 'pimple-nilakh', title: 'Pimple Nilakh & Pimple Saudagar', commute: '15–19 mins', distance: '9.5 km', aliases: ['pimple-nilakh', 'pimple-saudagar', 'pimple-gurav', 'aundh', 'pashan', 'rahatani'] },
        { key: 'kothrud', title: 'Kothrud, Bavdhan & Bhugaon', commute: '20–30 mins (NH-48 / Paud Link)', distance: '15.0 km', aliases: ['kothrud', 'bhugaon', 'bavdhan-budruk', 'warje', 'wakad-baner-link-road'] },
        { key: 'kiwale', title: 'Kiwale, Mamurdi & Dehu Road', commute: '14–22 mins (Expressway Node)', distance: '9.5 km', aliases: ['kiwale', 'mamurdi', 'dehu-road', 'akurdi', 'nigdi', 'moshi', 'bhosari'] },
        { key: 'sinhgad-road', title: 'Sinhgad Road, Katraj & South Pune', commute: '28–45 mins (Bypass Belt)', distance: '22.0 km', aliases: ['sinhgad-road', 'vadgaon-budruk', 'dhayari', 'nanded-city', 'katraj', 'ambegaon', 'bibwewadi', 'kondhwa', 'undri', 'mohammadwadi', 'nibm', 'wanowrie'] },
        { key: 'shivajinagar', title: 'Shivajinagar & Central Pune', commute: '28–35 mins (Metro Line 3 Axis)', distance: '19.0 km', aliases: ['shivajinagar', 'model-colony', 'deccan', 'camp', 'maan', 'nere', 'jambhe'] }
    ],
    entities: [
        { key: 'kolte-patil-life-republic', title: 'Kolte Patil Life Republic', sector: '390-Acre Master Township', rera: 'PM1261012502409', aliases: ['kolte-patil-life-republic', 'kolte-patil', 'life-republic'] },
        { key: 'life-republic-township', title: 'Life Republic Township', sector: 'Integrated Smart Township', rera: 'P52100079424', aliases: ['life-republic-township', 'township'] },
        { key: 'echoes', title: 'Life Republic Echoes', sector: 'Sector R31', rera: 'PM1261012502409', aliases: ['echoes', 'life-republic-echoes', 'r31'] },
        { key: 'duet', title: 'Life Republic Duet', sector: 'Sector R34', rera: 'P52100079424', aliases: ['duet', 'life-republic-duet', 'r34'] },
        { key: 'atmos', title: 'Life Republic Atmos', sector: 'Sector R22', rera: 'P52100051765', aliases: ['atmos', 'life-republic-atmos', 'r22'] },
        { key: 'aros', title: 'Life Republic Aros', sector: 'Sector R13', rera: 'P52100047921', aliases: ['aros', 'life-republic-aros', 'r13-aros'] },
        { key: 'universe', title: 'Life Republic Universe', sector: 'Sector R10', rera: 'P52100027629', aliases: ['universe', 'life-republic-universe', 'r10'] },
        { key: 'canvas', title: 'Life Republic Canvas', sector: 'Sector R5', rera: 'P52100077008', aliases: ['canvas', 'life-republic-canvas', 'r5'] },
        { key: 'qrious', title: 'Life Republic Qrious', sector: 'Sector R14', rera: 'P52100079623', aliases: ['qrious', 'life-republic-qrious', 'r14'] },
        { key: '24k-espada', title: 'Life Republic 24K Espada', sector: 'Sector R31', rera: 'P52100002646', aliases: ['24k-espada', 'espada', 'r31-espada'] },
        { key: 'sound-of-soul', title: 'Life Republic Sound of Soul', sector: 'Sector R17A', rera: 'P52100079424', aliases: ['sound-of-soul', 'sos', 'r17a'] },
        { key: 'oro-avenue', title: 'Life Republic Oro Avenue', sector: 'Sector R9', rera: 'P52100017116', aliases: ['oro-avenue', 'oro', 'r9'] },
        { key: 'i-towers', title: 'Life Republic I-Towers', sector: 'Sector R7', rera: 'P52100022154', aliases: ['i-towers', 'i-tower', 'itowers', 'r7'] },
        { key: 'nora', title: 'Life Republic Nora Bungalow Plots', sector: 'Sector R17B', rera: 'P52100022278', aliases: ['nora', 'nora-plots', 'r17b'] },
        { key: 'arezo', title: 'Life Republic Arezo', sector: 'Sector R16', rera: 'P52100018539', aliases: ['arezo', 'r16'] },
        { key: 'first-avenue', title: 'Life Republic First Avenue', sector: 'Sector R1', rera: 'P52100002646', aliases: ['first-avenue', '1st-avenue', 'r1'] },
        { key: '3rd-avenue', title: 'Life Republic 3rd Avenue', sector: 'Sector R3', rera: 'P52100016987', aliases: ['3rd-avenue', 'third-avenue', 'r3'] },
        { key: 'villas', title: 'Life Republic Signature Villas', sector: 'Sector R31', rera: 'P52100002646', aliases: ['villas', 'signature-villas'] }
    ]
};

export interface SiloFAQ {
    question: string;
    answer: string;
}

export interface RelatedSearch {
    title: string;
    slug: string;
}

export interface SiloData {
    h1: string;
    metaTitle: string;
    metaDescription: string;
    content: string;
    features: string[];
    schemaType: 'Product' | 'RealEstateListing';
    intent: string;
    intentKey: string;
    config: string;
    configKey: string;
    location: string;
    locationKey: string;
    entity: string;
    entityKey: string;
    sector: string;
    rera: string;
    priceRangeText: string;
    lowPriceNum: number;
    highPriceNum: number;
    commuteTime: string;
    distance: string;
    matchingProjects: Project[];
    canonicalProjectId?: string;
    faqs: SiloFAQ[];
    relatedSearches: RelatedSearch[];
}

export const extractSiloData = (rawSlug: string): SiloData => {
    // Normalize input: decode, separate 2bhk/3bhk/4bhk, replace spaces with hyphens, lowercase
    let cleaned = decodeURIComponent(rawSlug || '')
        .toLowerCase()
        .replace(/(\d+(?:\.\d+)?)\s*bhk/g, '$1-bhk')
        .replace(/[\s_+]+/g, '-')
        .replace(/[^a-z0-9-.]/g, '')
        .replace(/-+/g, '-');

    if (!cleaned || cleaned === 'search' || cleaned === 'all') {
        cleaned = 'kolte-patil-life-republic-township-hinjewadi';
    }

    // 1. Match Intent
    const intentMatch = pSEOMatrix.intents.find(i => 
        cleaned.includes(i.key) || i.aliases.some(a => cleaned.includes(a))
    );

    // 2. Match Configuration
    const configMatch = pSEOMatrix.configurations.find(c => 
        cleaned.includes(c.key) || c.aliases.some(a => cleaned.includes(a))
    );

    // 3. Match Location
    const locationMatch = pSEOMatrix.locations.find(l => 
        cleaned.includes(l.key) || l.aliases.some(a => cleaned.includes(a))
    );

    // 4. Match Entity / Cluster
    const entityMatch = pSEOMatrix.entities.find(e => 
        cleaned.includes(e.key) || e.aliases.some(a => cleaned.includes(a))
    );

    // Fallbacks
    const intentObj = intentMatch || { key: 'premium', title: 'Premium Lifestyle Apartments', aliases: [] };
    const configObj = configMatch || { key: '2-bhk-flats', title: '2 & 3 BHK Flats', bhk: 2, minPrice: '₹78 Lakhs*', maxPrice: '₹1.35 Cr*', lowPriceNum: 7800000, highPriceNum: 13500000, aliases: [] };
    const locationObj = locationMatch || { key: 'hinjewadi', title: 'Hinjewadi Pune', commute: '7 mins (4.0 km)', distance: '4.0 km', aliases: [] };
    const entityObj = entityMatch || { key: 'kolte-patil-life-republic', title: 'Kolte Patil Life Republic', sector: '390-Acre Master Township', rera: 'PM1261012502409', aliases: [] };

    const intent = intentObj.title;
    const config = configObj.title;
    const location = locationObj.title;
    const entity = entityObj.title;
    const sector = entityObj.sector;
    const rera = entityObj.rera;
    const commuteTime = locationObj.commute;
    const distance = locationObj.distance;

    const minPrice = configObj.minPrice;
    const maxPrice = configObj.maxPrice;
    const lowPriceNum = configObj.lowPriceNum;
    const highPriceNum = configObj.highPriceNum;
    const priceRangeText = `${minPrice} - ${maxPrice}`;

    // Dynamic H1, Title (strictly <= 60 chars & 100% unique) & Meta Description (strictly <= 158 chars & 100% unique)
    let h1 = `${intent} ${config} in ${location}`;
    let metaTitle = `${config} in ${location} | ${entity}`;
    let metaDescription = `${config} in ${location} at ${entity} (${sector}) from ${minPrice}. MahaRERA ${rera}. Book VIP site tour & cost sheet.`.slice(0, 158);
    let customComparisonHtml = '';

    const competitorSpec = COMPETITOR_PROFILES[cleaned];
    const landmarkSpec = LANDMARK_PROFILES[cleaned];
    const matchedCuratedCorridor = Object.entries(CURATED_CORRIDOR_SHORT_META).find(
        ([corridorKey]) => cleaned === `${intentObj.key}-${corridorKey}`
    );
    const curatedIntentMeta = CURATED_INTENT_SHORT_META[intentObj.key];

    if (competitorSpec) {
        h1 = `Kolte Patil Life Republic vs ${competitorSpec.name} (2026 Comparison)`;
        metaTitle = `Life Republic vs ${competitorSpec.name} | 2026 Guide`.slice(0, 60);
        metaDescription = `Compare Kolte Patil Life Republic (390 acres, ₹78L*+) vs ${competitorSpec.name} (${competitorSpec.scale}, ${competitorSpec.entryPrice}): connectivity, schools & ROI.`.slice(0, 158);
        customComparisonHtml = `
            <div class="my-8 not-prose overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
                <table class="w-full text-left border-collapse text-sm min-w-[620px]">
                    <thead>
                        <tr class="bg-gray-100 text-[#202124] border-b border-gray-200">
                            <th class="p-3.5 font-bold">Benchmark Factor</th>
                            <th class="p-3.5 font-bold text-emerald-800">Kolte Patil Life Republic (Marunji–Hinjewadi)</th>
                            <th class="p-3.5 font-bold">${competitorSpec.name}</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-200">
                        <tr><td class="p-3.5 font-semibold">Master Township Scale</td><td class="p-3.5 font-bold text-emerald-700">390+ Acres · 16 RERA Sectors</td><td class="p-3.5 text-[#5F6368]">${competitorSpec.scale}</td></tr>
                        <tr><td class="p-3.5 font-semibold">Indicative Price Band</td><td class="p-3.5 font-bold text-emerald-700">₹78 Lakhs* – ₹3.50 Cr* (2–4 BHK &amp; Villas)</td><td class="p-3.5 text-[#5F6368]">${competitorSpec.entryPrice}</td></tr>
                        <tr><td class="p-3.5 font-semibold">Micro-Location Axis</td><td class="p-3.5">Survey No. 74, 150-ft Spine Rd (5–10m IT Ph 1)</td><td class="p-3.5 text-[#5F6368]">${competitorSpec.locationNote}</td></tr>
                        <tr><td class="p-3.5 font-semibold">Education &amp; Park Ratio</td><td class="p-3.5">On-Campus Crimson Anisha Global School + 3.5-Acre Park</td><td class="p-3.5 text-[#5F6368]">${competitorSpec.schoolAccess}</td></tr>
                        <tr><td class="p-3.5 font-semibold">Key Structural Verdict</td><td class="p-3.5" colspan="2"><strong>Life Republic Edge:</strong> ${competitorSpec.edgeAdvantage}</td></tr>
                    </tbody>
                </table>
            </div>
        `;
    } else if (landmarkSpec) {
        h1 = landmarkSpec.h1;
        metaTitle = landmarkSpec.metaTitle.slice(0, 60);
        metaDescription = landmarkSpec.metaDescription.slice(0, 158);
    } else if (matchedCuratedCorridor && curatedIntentMeta) {
        const [, cMeta] = matchedCuratedCorridor;
        const intentHeadingMap: Record<string, string> = {
            price: `${cMeta.label} — 2026 Price List & Cost Sheet`,
            'floor-plans': `${cMeta.label} — RERA Carpet Floor Plans & Dimensions`,
            brochure: `${cMeta.label} — Official Brochure PDF & Specs`,
            'rera-number': `${cMeta.label} — MahaRERA ${cMeta.rera} & Approvals`,
            'possession-date': `${cMeta.label} — Possession Timeline (${cMeta.possession})`,
            reviews: `${cMeta.label} — Homeowner Reviews & Livability Rating`,
            'site-visit': `${cMeta.label} — Book VIP Cab Site Visit & Sample Flat Tour`,
            'booking-offers': `${cMeta.label} — Direct Developer Offers & Payment Plans (2026)`,
        };
        h1 = intentHeadingMap[intentObj.key] || `${cMeta.label} | ${curatedIntentMeta.shortLabel}`;
        metaTitle = `${cMeta.shortTarget} ${curatedIntentMeta.shortLabel} | Life Republic`.length <= 60
            ? `${cMeta.shortTarget} ${curatedIntentMeta.shortLabel} | Life Republic`
            : `${cMeta.shortTarget} ${curatedIntentMeta.shortLabel} | Pune`.slice(0, 60);
        metaDescription = `${cMeta.label} (${cMeta.sector}): ${curatedIntentMeta.angle}. Carpet ${cMeta.carpet}, ${cMeta.price}, RERA ${cMeta.rera}.`.slice(0, 158);
    } else {
        metaTitle = `${config} in ${location} | Life Republic`.slice(0, 60);
    }

    // Related Internal Permutations (strictly curated 200-OK links — zero 410 dead links)
    const relatedCandidates: RelatedSearch[] = matchedCuratedCorridor
        ? Object.entries(CURATED_INTENT_SHORT_META)
              .filter(([k]) => k !== intentObj.key)
              .map(([k, iMeta]) => ({
                  title: `${matchedCuratedCorridor[1].shortTarget} ${iMeta.shortLabel}`,
                  slug: `${k}-${matchedCuratedCorridor[0]}`,
              }))
        : ALL_CURATED_SEARCH_ITEMS.filter((item) => item.slug !== cleaned).slice(0, 8);

    const extraComparisons = Object.entries(COMPETITOR_PROFILES)
        .filter(([slug]) => slug !== cleaned)
        .slice(0, 4)
        .map(([slug, comp]) => ({ title: `Life Republic vs ${comp.name}`, slug }));

    const relatedSearches: RelatedSearch[] = [...relatedCandidates, ...extraComparisons]
        .filter((item, idx, arr) => CURATED_SEARCH_SLUGS_SET.has(item.slug) && item.slug !== cleaned && arr.findIndex((o) => o.slug === item.slug) === idx)
        .slice(0, 8);

    // Matching Projects from both registries
    const matchingProjects: Project[] = [];

    // Check specific cluster first
    const clusterMatch = CLUSTERS.find(c => c.id.toLowerCase() === entityObj.key || c.slug.toLowerCase().includes(entityObj.key));
    if (clusterMatch) {
        const pReg = projectsRegistry.find(p => p.id === clusterMatch.slug || p.id === clusterMatch.id || p.id.includes(clusterMatch.id));
        if (pReg) matchingProjects.push(pReg);
    }

    // Filter remaining projects based on configuration
    projectsRegistry.forEach(p => {
        if (matchingProjects.some(m => m.id === p.id)) return;
        if (configObj.key.includes('plot') || configObj.key.includes('villa')) {
            if (p.category === 'Plots' || p.category === 'Luxury' || p.title.toLowerCase().includes('plot') || p.title.toLowerCase().includes('villa')) {
                matchingProjects.push(p);
            }
        } else if (configObj.bhk) {
            const bhkPattern = `${configObj.bhk} BHK`;
            if (p.features.some(f => f.includes(bhkPattern)) || p.description.includes(bhkPattern) || p.title.includes(bhkPattern)) {
                matchingProjects.push(p);
            }
        } else {
            matchingProjects.push(p);
        }
    });

    const finalProjects = matchingProjects.slice(0, 4);

    // Contextual FAQs
    const faqs: SiloFAQ[] = [
        {
            question: `What is the current starting price for ${config.toLowerCase()} in ${location} at ${entity}?`,
            answer: `Current pricing for ${config.toLowerCase()} at ${entity} (${sector}) starts from ${minPrice} up to ${maxPrice}. Rates vary by tower floor level, balcony orientation, and precise carpet area. Zero brokerage and direct builder payment plans are currently available.`
        },
        {
            question: `What is the official MahaRERA registration number for ${entity}?`,
            answer: `${entity} is 100% legally approved under MahaRERA registration: ${rera}. All project approvals, sanctioned layout plans, and legal title reports can be verified directly on the official MahaRERA portal (maharera.maharashtra.gov.in).`
        },
        {
            question: `What is the actual commute time from ${location} to Hinjewadi Rajiv Gandhi IT Park?`,
            answer: `Commute time from ${location} to Hinjewadi IT Park (Phases 1, 2, and 3) is approximately ${commuteTime} via the 150-ft arterial Spine Road. The operational Pune Metro Line 3 further enhances high-speed connectivity.`
        },
        {
            question: `What educational and lifestyle amenities are inside the township?`,
            answer: `Residents at ${entity} enjoy direct access to the 390-acre township infrastructure, including Crimson Anisha Global School (ICSE/CBSE), the 3.5-acre Central Park, Olympic swimming pools, multipurpose sports arenas, multi-tier security, and in-township retail avenues.`
        },
        {
            question: `How can I schedule a VIP site visit with free pickup and drop facility?`,
            answer: `You can schedule a complimentary VIP site visit with free AC cab pickup and drop across Pune by clicking the Call Sales or WhatsApp button on this page. Guided physical model walkthroughs and sample flat tours are available 7 days a week.`
        }
    ];

    const content = `
        <div class="space-y-8">
            <div class="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                <p class="text-base sm:text-lg leading-relaxed text-[#5F6368] m-0">
                    ${customComparisonHtml ? `Side-by-side 2026 buyer comparison for <strong>${h1}</strong>. Evaluate township scale, carpet dimensions, school proximity, connectivity, and rental yield inside Kolte Patil Life Republic's 390-acre Marunji–Hinjewadi campus.` : `Explore <strong>${h1}</strong> (${sector}). Engineered by <strong>Kolte-Patil Developers Ltd.</strong> across a 390-acre gated smart township in Marunji–Hinjewadi, Pune with MahaRERA transparency (${rera}) and direct access to Hinjewadi IT Park.`}
                </p>
            </div>
            ${customComparisonHtml}

            <h2 class="text-2xl font-bold text-[#202124] tracking-tight">Strategic Advantages of ${config} in ${location}</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose my-6">
                <div class="p-4 bg-white rounded-xl border border-gray-200">
                    <h4 class="font-bold text-sm text-[#202124] mb-1">⚡ Unmatched IT Connectivity</h4>
                    <p class="text-xs text-[#5F6368] m-0">Just ${commuteTime} to Infosys, Wipro, TCS, Cognizant, and Quadron IT Park via 150-ft Spine Road.</p>
                </div>
                <div class="p-4 bg-white rounded-xl border border-gray-200">
                    <h4 class="font-bold text-sm text-[#202124] mb-1">🏫 Complete Social Infrastructure</h4>
                    <p class="text-xs text-[#5F6368] m-0">Walking distance to Crimson Anisha Global School, high-street retail, healthcare clinics, and emergency fire station.</p>
                </div>
                <div class="p-4 bg-white rounded-xl border border-gray-200">
                    <h4 class="font-bold text-sm text-[#202124] mb-1">📈 High Capital Growth & Rental Yield</h4>
                    <p class="text-xs text-[#5F6368] m-0">Consistent 12.4% annual capital appreciation in Hinjewadi corridor with commanding 5.5% - 7.2% rental yields from 300,000+ tech workforce.</p>
                </div>
                <div class="p-4 bg-white rounded-xl border border-gray-200">
                    <h4 class="font-bold text-sm text-[#202124] mb-1">🛡️ 100% Legal MahaRERA Transparency</h4>
                    <p class="text-xs text-[#5F6368] m-0">Clear title deeds, sanctioned building plans, environmental clearances, and MahaRERA ID: ${rera}.</p>
                </div>
            </div>

            <h2 class="text-2xl font-bold text-[#202124] tracking-tight mt-8">Official Configuration & Pricing Breakdown (2026)</h2>
            <div class="overflow-x-auto my-4 not-prose">
                <table class="w-full text-left border-collapse border border-gray-200 text-sm rounded-xl overflow-hidden shadow-sm">
                    <thead>
                        <tr class="bg-gray-100 text-[#202124]">
                            <th class="p-3.5 border border-gray-200 font-bold">Typology</th>
                            <th class="p-3.5 border border-gray-200 font-bold">Price Range</th>
                            <th class="p-3.5 border border-gray-200 font-bold">Carpet Area</th>
                            <th class="p-3.5 border border-gray-200 font-bold">MahaRERA Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="bg-white hover:bg-gray-50/50">
                            <td class="p-3.5 border border-gray-200 font-bold text-[#202124]">${config}</td>
                            <td class="p-3.5 border border-gray-200 text-emerald-700 font-bold">${priceRangeText}</td>
                            <td class="p-3.5 border border-gray-200 text-[#5F6368]">Spacious & Ergonomic</td>
                            <td class="p-3.5 border border-gray-200 text-emerald-600 font-medium">${rera}</td>
                        </tr>
                        <tr class="bg-gray-50/30">
                            <td class="p-3.5 border border-gray-200 font-medium">2 BHK Smart Residences</td>
                            <td class="p-3.5 border border-gray-200 font-semibold">₹78 - 89 Lakhs*</td>
                            <td class="p-3.5 border border-gray-200 text-[#5F6368]">740 - 840 sq.ft.</td>
                            <td class="p-3.5 border border-gray-200 text-emerald-600">Registered</td>
                        </tr>
                        <tr class="bg-white">
                            <td class="p-3.5 border border-gray-200 font-medium">2.5 BHK &amp; Study Flats</td>
                            <td class="p-3.5 border border-gray-200 font-semibold">₹92 Lakhs - 1.15 Cr*</td>
                            <td class="p-3.5 border border-gray-200 text-[#5F6368]">963 - 978 sq.ft.</td>
                            <td class="p-3.5 border border-gray-200 text-emerald-600">Registered</td>
                        </tr>
                        <tr class="bg-gray-50/30">
                            <td class="p-3.5 border border-gray-200 font-medium">3 BHK Luxury Residences</td>
                            <td class="p-3.5 border border-gray-200 font-semibold">₹98 Lakhs - 1.45 Cr*</td>
                            <td class="p-3.5 border border-gray-200 text-[#5F6368]">980 - 1,250 sq.ft.</td>
                            <td class="p-3.5 border border-gray-200 text-emerald-600">Registered</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <p class="text-xs text-[#5F6368] italic">
                *Government stamp duty, GST, and registration charges applicable as per statutory norms. Special builder subsidies and customized payment milestones available for early bookings.
            </p>
        </div>
    `;

    return {
        h1,
        metaTitle,
        metaDescription,
        content,
        features: [
            `Prime ${location} IT Proximity (${commuteTime})`,
            `Starting from ${minPrice}`,
            `Official MahaRERA: ${rera}`,
            `150-ft Arterial Spine Road Direct Access`,
            `390-Acre Master Township Infrastructure`,
            `Rental Yield 5.5% - 7.2% for IT Professionals`
        ],
        schemaType: configObj.key.includes('plot') ? 'RealEstateListing' : 'Product',
        intent,
        intentKey: intentObj.key,
        config,
        configKey: configObj.key,
        location,
        locationKey: locationObj.key,
        entity,
        entityKey: entityObj.key,
        sector,
        rera,
        priceRangeText,
        lowPriceNum,
        highPriceNum,
        commuteTime,
        distance,
        canonicalProjectId: ID_TO_SLUG[entityObj.key] || ID_TO_SLUG[finalProjects[0]?.id || ''] || 'kolte-patil-life-republic-echoes-new-launch-2-2-5-bhk-hinjewadi',
        matchingProjects: finalProjects,
        faqs,
        relatedSearches
    };
};
