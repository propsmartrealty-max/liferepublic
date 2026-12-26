export interface LandingConfig {
    title: string;
    description: string;
    keywords: string;
    infraScore: number;
    rentalYield: string;
    commutePhase1: string;
    highlights: string[];
}

export const pseoRegistry: Record<string, LandingConfig> = {
    'flats-near-marunji-road': {
        title: 'Premium Flats Near Marunji Road | Life Republic Hinjewadi',
        description: 'Discover luxury 2 & 3 BHK flats near Marunji Road in Kolte Patil Life Republic township Hinjewadi Pune.',
        keywords: 'flats near marunji road, life republic marunji, kolte patil marunji road',
        infraScore: 94, rentalYield: '5.8% - 6.5%', commutePhase1: '8 mins',
        highlights: ['Immediate access to Spine Road', 'Proximity to Anisha Global School', 'High appreciation corridor']
    },
    'ready-possession-flats-hinjewadi': {
        title: 'Ready Possession Flats in Hinjewadi Pune | Life Republic',
        description: 'Explore ready possession luxury flats in Kolte Patil Life Republic Hinjewadi. 2, 3, 4 BHK apartments with OC.',
        keywords: 'ready possession flats hinjewadi, immediate possession flats pune, ready to move life republic',
        infraScore: 98, rentalYield: '6.2% - 7.1%', commutePhase1: '10 mins',
        highlights: ['Zero GST benefits', 'Immediate rental income', 'Community of 12,000+ families']
    },
    'affordable-flats-in-hinjewadi': {
        title: 'Affordable Flats in Hinjewadi Pune | Kolte Patil Life Republic',
        description: 'Find premium 2 BHK flats in Hinjewadi starting ₹78 Lakhs at Kolte Patil Life Republic township.',
        keywords: 'affordable flats hinjewadi, budget flats hinjewadi pune, cheap flats near hinjewadi',
        infraScore: 90, rentalYield: '5.5% - 6.2%', commutePhase1: '10 mins',
        highlights: ['Starting ₹78 Lakhs*', 'PMAY eligible configurations', 'Metro connectivity coming']
    },
    'luxury-apartments-hinjewadi': {
        title: 'Luxury Apartments in Hinjewadi | Kolte Patil Life Republic',
        description: 'Ultra-luxury 3 & 4 BHK apartments in Hinjewadi Pune. Premium living at Kolte Patil Life Republic township.',
        keywords: 'luxury apartments hinjewadi, premium flats hinjewadi pune, luxury homes life republic',
        infraScore: 96, rentalYield: '5.2% - 5.8%', commutePhase1: '10 mins',
        highlights: ['Premium specifications', 'Private clubhouse access', 'Concierge services']
    },
    'new-launch-projects-hinjewadi': {
        title: 'New Launch Projects in Hinjewadi 2026 | Kolte Patil Life Republic',
        description: 'Latest new launch residential projects in Hinjewadi Pune 2026. Kolte Patil Life Republic Echoes & Duet.',
        keywords: 'new launch projects hinjewadi 2026, upcoming projects hinjewadi, new flats hinjewadi',
        infraScore: 92, rentalYield: '6.0% - 7.0%', commutePhase1: '10 mins',
        highlights: ['Pre-launch pricing advantage', 'Hafeez Contractor design', 'Early bird discounts']
    },
    'under-construction-flats-hinjewadi': {
        title: 'Under Construction Flats in Hinjewadi | Life Republic Pune',
        description: 'Under construction 2 & 3 BHK flats in Hinjewadi Pune with best prices. Kolte Patil Life Republic township.',
        keywords: 'under construction flats hinjewadi, ongoing projects hinjewadi pune',
        infraScore: 91, rentalYield: '5.8% - 6.5%', commutePhase1: '10 mins',
        highlights: ['Construction-linked payment plans', 'RERA registered', 'Track record of timely delivery']
    },
    'flats-near-rajiv-gandhi-infotech-park': {
        title: 'Flats Near Rajiv Gandhi Infotech Park Hinjewadi | Life Republic',
        description: 'Premium flats near Rajiv Gandhi IT Park Hinjewadi. Walk to work from Kolte Patil Life Republic township.',
        keywords: 'flats near rajiv gandhi infotech park, apartments near hinjewadi it park',
        infraScore: 95, rentalYield: '6.0% - 6.8%', commutePhase1: '5 mins',
        highlights: ['5 min to IT Park', 'Walk-to-work lifestyle', 'High rental demand from IT professionals']
    },
    'flats-near-mann-hinjewadi': {
        title: 'Flats Near Mann Hinjewadi | Kolte Patil Life Republic Pune',
        description: 'Explore premium flats near Mann village Hinjewadi. Kolte Patil Life Republic offers best connectivity.',
        keywords: 'flats near mann hinjewadi, property near mann pune, apartments mann hinjewadi',
        infraScore: 89, rentalYield: '5.5% - 6.2%', commutePhase1: '12 mins',
        highlights: ['Upcoming infrastructure development', 'Green corridor', 'Value appreciation zone']
    },
    'flats-near-maan-hinjewadi': {
        title: 'Flats Near Maan Hinjewadi Pune | Life Republic Township',
        description: 'Affordable and luxury flats near Maan village Hinjewadi Pune in Kolte Patil Life Republic.',
        keywords: 'flats near maan hinjewadi, property near maan pune',
        infraScore: 89, rentalYield: '5.5% - 6.2%', commutePhase1: '12 mins',
        highlights: ['Ring Road proximity', 'Emerging growth hub', 'Township infrastructure']
    },
    'property-in-hinjewadi-phase-3': {
        title: 'Property in Hinjewadi Phase 3 | Kolte Patil Life Republic',
        description: 'Best property options near Hinjewadi Phase 3 Pune. Kolte Patil Life Republic township with premium amenities.',
        keywords: 'property hinjewadi phase 3, flats near hinjewadi phase 3 pune',
        infraScore: 93, rentalYield: '6.0% - 7.0%', commutePhase1: '15 mins',
        highlights: ['Phase 3 IT corridor access', 'Upcoming metro station', 'High growth potential']
    },
    'flats-near-wakad-hinjewadi-road': {
        title: 'Flats Near Wakad Hinjewadi Road | Life Republic Pune',
        description: 'Premium flats on Wakad-Hinjewadi corridor. Kolte Patil Life Republic offers best township living.',
        keywords: 'flats near wakad hinjewadi road, apartments wakad hinjewadi pune',
        infraScore: 92, rentalYield: '5.8% - 6.5%', commutePhase1: '15 mins',
        highlights: ['Wakad social infrastructure', 'Dual road connectivity', 'Commercial hub proximity']
    },
    'kolte-patil-life-republic-price': {
        title: 'Life Republic Hinjewadi Price Sheet & Sectors 2026',
        description: 'Updated price sheet and sector breakdown for Kolte Patil Life Republic Hinjewadi. Premium 2, 3 & 4 BHK flats starting ₹78L*–₹79L* with RERA payment plans.',
        keywords: 'kolte patil life republic price, life republic price list 2026, life republic hinjewadi price',
        infraScore: 97, rentalYield: '5.5% - 7.0%', commutePhase1: '10 mins',
        highlights: ['Verified pricing from ₹78L to ₹3.5Cr*', 'Flexible payment plans', 'Home loan pre-approved']
    },
    'kolte-patil-life-republic-reviews': {
        title: 'Kolte Patil Life Republic Reviews | 4.9★ Pros & Cons',
        description: 'Verified reviews for Kolte Patil Life Republic Hinjewadi from 20,000+ residents: construction quality, Anisha School, Spine Road commute & balanced pros/cons.',
        keywords: 'kolte patil life republic reviews, life republic hinjewadi review, life republic pune feedback',
        infraScore: 96, rentalYield: '6.2% - 7.1%', commutePhase1: '5–10 mins',
        highlights: ['20,000+ residents living across 16 sectors', 'Operational Anisha Global School & Fire Station', 'Proven 90%–95% completed sector occupancy']
    },
    'kolte-patil-life-republic-master-plan': {
        title: 'Kolte Patil Life Republic Master Plan | 390-Acre Map',
        description: 'Explore the 390-acre master plan of Kolte Patil Life Republic Hinjewadi across all 16 residential sectors, 150-ft Spine Road & 3.5-acre Urban Park.',
        keywords: 'life republic master plan, kolte patil hinjewadi master plan, life republic layout plan',
        infraScore: 97, rentalYield: '6.2% - 7.1%', commutePhase1: '5–10 mins',
        highlights: ['390+ acres integrated township', '16 residential sectors (R1 to R34)', '70% open landscaped greens & Urban Park']
    },
    'flats-in-hinjewadi-under-60-lakhs': {
        title: 'Budget 2 BHK Benchmark Near Hinjewadi | Life Republic',
        description: 'No 1 BHK flats exist inside Life Republic; smart 2 BHK apartments start ₹78L*–₹79L* (Duet R34 & Resale Universe) near Hinjewadi IT Park.',
        keywords: 'flats in hinjewadi budget, 2 bhk near hinjewadi price, kolte patil life republic entry price',
        infraScore: 92, rentalYield: '6.2% - 7.1%', commutePhase1: '8–10 mins',
        highlights: ['Verified 2 BHK entry from ₹78L*–₹79L* (Zero 1 BHKs)', 'Duet Sector R34 smart 2 BHK layouts', 'Township amenities & school included']
    },
    'flats-in-hinjewadi-under-80-lakhs': {
        title: 'Flats in Hinjewadi Under 80 Lakhs | Duet Life Republic',
        description: 'Smart 2 BHK flats in Hinjewadi from ₹78L*–₹79L* at Kolte Patil Life Republic Duet (Sector R34) & Universe resale with full township amenities.',
        keywords: 'flats hinjewadi under 80 lakhs, 2 bhk under 80 lakhs hinjewadi pune, duet r34',
        infraScore: 93, rentalYield: '6.2% - 7.1%', commutePhase1: '8 mins',
        highlights: ['Duet Sector R34 2 BHK Eterna from ₹79L*', 'Completed resale Universe / ORO benchmarks ~₹78L*', 'Best value integrated township near Phase 1']
    },
    'flats-in-hinjewadi-under-1-crore': {
        title: 'Flats in Hinjewadi Under 1 Crore | Life Republic Pune',
        description: 'Spacious 2 & 3 BHK flats in Hinjewadi under ₹1 Crore at Kolte Patil Life Republic township.',
        keywords: 'flats hinjewadi under 1 crore, apartments hinjewadi below 1 crore pune',
        infraScore: 93, rentalYield: '5.5% - 6.2%', commutePhase1: '10 mins',
        highlights: ['Large 2 & 3 BHK options', 'Premium specifications', 'Community living']
    },
    'township-in-hinjewadi-pune': {
        title: 'Township in Hinjewadi Pune | Kolte Patil Life Republic 390 Acres',
        description: 'Largest integrated township in Hinjewadi Pune - Kolte Patil Life Republic. 390 acres, 30+ sectors.',
        keywords: 'township hinjewadi pune, integrated township hinjewadi, life republic township',
        infraScore: 98, rentalYield: '5.5% - 7.0%', commutePhase1: '10 mins',
        highlights: ['Largest township in Pune West', '390 acres master-planned', 'Self-sustaining city within a city']
    },
    'rera-approved-flats-hinjewadi': {
        title: 'RERA Approved Flats in Hinjewadi Pune | Life Republic',
        description: 'All RERA approved and compliant flats in Hinjewadi at Kolte Patil Life Republic. 100% legal transparency.',
        keywords: 'rera approved flats hinjewadi, rera registered projects hinjewadi pune',
        infraScore: 97, rentalYield: '5.5% - 6.5%', commutePhase1: '10 mins',
        highlights: ['100% RERA compliant', 'Clear title properties', 'Kolte Patil trusted brand']
    },
    'flats-near-pimpri-chinchwad': {
        title: 'Flats Near Pimpri Chinchwad | Life Republic Hinjewadi',
        description: 'Premium flats near PCMC in Kolte Patil Life Republic Hinjewadi. Best connectivity to industrial belt.',
        keywords: 'flats near pimpri chinchwad, apartments near pcmc hinjewadi pune',
        infraScore: 88, rentalYield: '5.5% - 6.2%', commutePhase1: '20 mins',
        highlights: ['PCMC industrial belt access', 'Affordable pricing', 'Metro line connectivity']
    },
    'flats-near-baner-pune': {
        title: 'Flats Near Baner Pune | Kolte Patil Life Republic Hinjewadi',
        description: 'Premium flats near Baner at Kolte Patil Life Republic. Township living at Baner-adjacent pricing.',
        keywords: 'flats near baner pune, apartments near baner hinjewadi, property baner pune',
        infraScore: 90, rentalYield: '5.2% - 5.8%', commutePhase1: '20 mins',
        highlights: ['Baner lifestyle access', 'Better value than Baner', 'Township ecosystem advantage']
    },
    'flats-near-balewadi-pune': {
        title: 'Flats Near Balewadi Pune | Life Republic Township Hinjewadi',
        description: 'Luxury flats near Balewadi at Kolte Patil Life Republic Hinjewadi. Premium township living.',
        keywords: 'flats near balewadi pune, property near balewadi hinjewadi',
        infraScore: 89, rentalYield: '5.2% - 5.8%', commutePhase1: '18 mins',
        highlights: ['Balewadi High Street access', 'Sports infrastructure', 'Premium social circle']
    },
    'investment-property-hinjewadi-pune': {
        title: 'Best Investment Property in Hinjewadi Pune 2026 | Life Republic',
        description: 'Top investment opportunities in Hinjewadi Pune. Kolte Patil Life Republic offers highest ROI potential.',
        keywords: 'investment property hinjewadi, best investment hinjewadi pune 2026, real estate investment pune',
        infraScore: 95, rentalYield: '6.0% - 7.5%', commutePhase1: '10 mins',
        highlights: ['18% YoY appreciation', 'Rental yield up to 7.5%', 'Metro-driven value surge']
    },
    'nri-property-investment-pune': {
        title: 'NRI Property Investment in Pune | Kolte Patil Life Republic',
        description: 'Best NRI-friendly property investment in Pune. Kolte Patil Life Republic offers hassle-free ownership.',
        keywords: 'nri property investment pune, nri flats pune, overseas indian property hinjewadi',
        infraScore: 94, rentalYield: '5.5% - 7.0%', commutePhase1: '10 mins',
        highlights: ['NRI-friendly documentation', 'Rental management services', 'USD/INR arbitrage opportunity']
    },
    'smart-homes-hinjewadi-pune': {
        title: 'Smart Homes in Hinjewadi Pune | Kolte Patil Life Republic Qrious',
        description: 'Tech-enabled smart homes in Hinjewadi Pune. Kolte Patil Life Republic Qrious with Planet App.',
        keywords: 'smart homes hinjewadi pune, tech enabled flats hinjewadi, iot homes pune',
        infraScore: 93, rentalYield: '5.8% - 6.5%', commutePhase1: '10 mins',
        highlights: ['Planet App integration', 'IoT-enabled living', 'Smart security systems']
    },
    'row-houses-hinjewadi-pune': {
        title: 'Row Houses in Hinjewadi Pune | Life Republic 24K Espada',
        description: 'Exclusive row houses in Hinjewadi Pune. Kolte Patil Life Republic 24K Espada & Sound of Soul.',
        keywords: 'row houses hinjewadi pune, villa row houses hinjewadi, premium row houses pune',
        infraScore: 96, rentalYield: '4.5% - 5.5%', commutePhase1: '10 mins',
        highlights: ['Private gardens', 'Ultra-luxury specifications', 'Exclusive 24K Club access']
    },
    'penthouse-in-hinjewadi': {
        title: 'Penthouse in Hinjewadi Pune | Kolte Patil Life Republic',
        description: 'Exclusive penthouses in Hinjewadi Pune at Kolte Patil Life Republic. Sky-high luxury living.',
        keywords: 'penthouse hinjewadi pune, luxury penthouse hinjewadi, top floor apartments pune',
        infraScore: 95, rentalYield: '4.5% - 5.5%', commutePhase1: '10 mins',
        highlights: ['Panoramic township views', 'Private terrace', 'Ultra-premium specifications']
    },
    'flats-near-mumbai-pune-expressway': {
        title: 'Flats Near Mumbai Pune Expressway | Life Republic Hinjewadi',
        description: 'Premium flats near Mumbai-Pune Expressway at Kolte Patil Life Republic Hinjewadi township.',
        keywords: 'flats near mumbai pune expressway, apartments near expressway hinjewadi',
        infraScore: 93, rentalYield: '5.5% - 6.5%', commutePhase1: '12 mins',
        highlights: ['12 min to Expressway', 'Mumbai weekend connectivity', 'Dual-city lifestyle']
    },
    'flats-near-hinjewadi-metro-station': {
        title: 'Flats Near Hinjewadi Metro Station | Life Republic Pune',
        description: 'Flats near upcoming Hinjewadi Metro station. Kolte Patil Life Republic township Pune.',
        keywords: 'flats near hinjewadi metro, apartments hinjewadi metro station pune',
        infraScore: 96, rentalYield: '6.5% - 7.5%', commutePhase1: '5 mins',
        highlights: ['Metro station within 2 km', 'Highest appreciation potential', 'Transit-oriented development']
    },
    'gated-community-hinjewadi-pune': {
        title: 'Gated Community in Hinjewadi Pune | Life Republic Township',
        description: 'Best gated community in Hinjewadi Pune. Kolte Patil Life Republic 390-acre secure township.',
        keywords: 'gated community hinjewadi pune, secure township hinjewadi, gated society pune',
        infraScore: 97, rentalYield: '5.5% - 6.5%', commutePhase1: '10 mins',
        highlights: ['Multi-tier security', '24/7 CCTV surveillance', 'Gated township with controlled access']
    },
    'family-flats-hinjewadi': {
        title: 'Best Family Flats in Hinjewadi Pune | Life Republic Township',
        description: 'Family-friendly flats in Hinjewadi with schools, parks, and sports. Kolte Patil Life Republic.',
        keywords: 'family flats hinjewadi, family apartments pune, kid friendly township hinjewadi',
        infraScore: 96, rentalYield: '5.5% - 6.2%', commutePhase1: '10 mins',
        highlights: ['Anisha Global School inside', '40+ sports amenities', 'Safe play zones for kids']
    },
    'resale-flats-life-republic': {
        title: 'Resale Flats in Life Republic Hinjewadi | Best Deals 2026',
        description: 'Find the best resale flats in Kolte Patil Life Republic Hinjewadi Pune. Verified listings.',
        keywords: 'resale flats life republic, second hand flats life republic hinjewadi, resale property pune',
        infraScore: 95, rentalYield: '5.8% - 6.5%', commutePhase1: '10 mins',
        highlights: ['Ready-to-move options', 'Established community', 'Proven appreciation history']
    },
    'rental-flats-life-republic-hinjewadi': {
        title: 'Rental Flats in Life Republic Hinjewadi | Top Rentals 2026',
        description: 'Best rental flats in Kolte Patil Life Republic Hinjewadi. Fully furnished and semi-furnished.',
        keywords: 'rental flats life republic, rent flats hinjewadi, life republic rent apartments',
        infraScore: 95, rentalYield: '6.0% - 7.5%', commutePhase1: '10 mins',
        highlights: ['High rental demand', 'IT professional tenant base', 'Premium rental yields']
    },
    'kolte-patil-hinjewadi-pune': {
        title: 'Kolte Patil Hinjewadi Pune | Life Republic Site',
        description: 'Kolte Patil Developers Hinjewadi Pune. Life Republic - largest 390-acre integrated township.',
        keywords: 'kolte patil hinjewadi, kolte patil pune, kolte patil life republic hinjewadi',
        infraScore: 98, rentalYield: '5.5% - 7.0%', commutePhase1: '10 mins',
        highlights: ['Kolte Patil trusted legacy', '30+ years in Pune real estate', 'BSE-listed developer']
    },
    'sector-r3-life-republic': {
        title: 'Sector R3 (3rd Avenue) Life Republic Hinjewadi',
        description: 'Explore Sector R3 (3rd Avenue, MahaRERA P52100016987) at Kolte Patil Life Republic Marunji—completed 2 & 3 BHK family cluster steps from Crimson Anisha Global School.',
        keywords: 'sector r3 life republic, 3rd avenue sector r3, kolte patil 3rd avenue hinjewadi, 2 bhk sector r3',
        infraScore: 96, rentalYield: '6.3% - 7.0%', commutePhase1: '6 mins',
        highlights: ['Completed Sector R3 occupied community (MahaRERA P52100016987)', '2–4 minute walk to Crimson Anisha Global School & retail plaza', 'Compare R3 ready stock alongside active launches in Canvas R5 & Aros R13']
    },
    'sector-r22-life-republic': {
        title: 'Atmos Sector R22 Life Republic Hinjewadi | Modern 2 & 3 BHK',
        description: 'Discover Atmos in Sector R22 at Kolte Patil Life Republic Hinjewadi Pune. Contemporary 2 & 3 BHK apartments with high-speed connectivity to IT Park.',
        keywords: 'sector r22 life republic, atmos sector r22, kolte patil atmos hinjewadi',
        infraScore: 96, rentalYield: '6.2% - 7.0%', commutePhase1: '6 mins',
        highlights: ['6 mins to Hinjewadi Phase 1 IT Park', 'Clubhouse Atmos with infinity edge pool', 'Dec 2028 possession with flexible payment plans']
    },
    'sector-r13-life-republic': {
        title: 'Aros Sector R13 Life Republic Hinjewadi | Premium 2 & 3 BHK',
        description: 'Aros in Sector R13 at Kolte Patil Life Republic Hinjewadi. Premium 2 & 3 BHK residences with world-class sports amenities and central park access.',
        keywords: 'sector r13 life republic, aros sector r13, kolte patil aros hinjewadi',
        infraScore: 95, rentalYield: '5.8% - 6.5%', commutePhase1: '8 mins',
        highlights: ['Direct access to 3.5-acre Central Park', 'Olympic-size swimming pool and sports hub', 'Vastu-compliant layouts with high natural ventilation']
    },
    'sector-r10-life-republic': {
        title: 'Universe Sector R10 Life Republic Hinjewadi | Smart 2 BHK',
        description: 'Smart tech residences at Universe Sector R10 Kolte Patil Life Republic Hinjewadi. Space-optimized 2 BHK apartments designed with Planet Smart City tech.',
        keywords: 'sector r10 life republic, universe sector r10, kolte patil universe hinjewadi',
        infraScore: 94, rentalYield: '6.5% - 7.2%', commutePhase1: '8 mins',
        highlights: ['Planet Smart City IoT technology integration', 'Highest rental yield in township for young IT professionals', 'Compact zero-wastage functional floor plans']
    },
    'sector-r17a-life-republic': {
        title: 'Echoes Sector R31 Life Republic Hinjewadi | New Launch',
        description: 'Latest new launch phase Echoes at Sector R31 Kolte Patil Life Republic Hinjewadi. Meticulously planned 2 & 2.5 BHK apartments across 5.89 acres.',
        keywords: 'echoes sector r31, kolte patil echoes hinjewadi, new launch life republic',
        infraScore: 95, rentalYield: '6.0% - 6.8%', commutePhase1: '7 mins',
        highlights: ['New launch early bird price advantage', '40+ modern lifestyle and wellness amenities', 'Dec 2030 possession with construction-linked milestones']
    },
    'sector-r31-life-republic': {
        title: '24K Espada Sector R31 Life Republic | Ultra-Luxury Row Houses',
        description: '24K Espada at Kolte Patil Life Republic Hinjewadi Pune. Ultra-luxury 4 & 5 BHK row houses in Sector R31 with private terraces and 24K bespoke concierge services.',
        keywords: 'sector r31 life republic, 24k espada life republic, luxury row houses hinjewadi',
        infraScore: 99, rentalYield: '5.0% - 5.5%', commutePhase1: '8 mins',
        highlights: ['Rare low-density villa and row-house enclave in Sector R31', 'Private elevators, garden decks, and multi-car parking', 'Exclusive 24K brand craftsmanship and bespoke finishes']
    },
    'sector-r2-life-republic': {
        title: 'Qrious Sector R14 Life Republic Hinjewadi | Smart Tech Homes',
        description: 'Qrious at Sector R14 Kolte Patil Life Republic Hinjewadi. Smart 2 & 3 BHK apartments adjacent to high-street retail boulevard and community plaza.',
        keywords: 'sector r14 life republic, qrious sector r14, kolte patil qrious hinjewadi',
        infraScore: 95, rentalYield: '6.0% - 6.8%', commutePhase1: '7 mins',
        highlights: ['Integrated high-density retail boulevard in Sector R14', 'Home automation enabled smart residences', 'Immediate access to primary township gate and 150-ft Spine Road']
    },
    'sector-r34-life-republic': {
        title: 'Duet Sector R34 Life Republic Hinjewadi | Space-Efficient 2 BHK',
        description: 'Duet at Sector R34 Kolte Patil Life Republic Hinjewadi. Space-efficient smart 2 BHK homes with low maintenance and direct connectivity.',
        keywords: 'sector r34 life republic, duet sector r34, kolte patil duet hinjewadi',
        infraScore: 93, rentalYield: '6.2% - 7.0%', commutePhase1: '8 mins',
        highlights: ['High-efficiency 2 BHK spatial configurations in Sector R34', 'Low maintenance overhead with dedicated clubhouse', 'Dec 2030 possession with flexible builder payment schemes']
    },
    'sector-r17-life-republic': {
        title: 'Nora Sector R17B Life Republic Hinjewadi | Bungalow Plots',
        description: 'Build your bespoke bungalow at Nora Sector R17B Kolte Patil Life Republic Hinjewadi. Exclusive gated plots with underground utility infrastructure.',
        keywords: 'sector r17b life republic, nora plots hinjewadi, bungalow plots life republic',
        infraScore: 96, rentalYield: '4.5% - 5.2%', commutePhase1: '8 mins',
        highlights: ['100% clear title NA bungalow plots in Sector R17B', 'Build-to-suit architectural freedom adhering to township design code', 'Underground power cables, water supply, and wide internal paved avenues']
    },
    'sector-r5-life-republic': {
        title: 'Canvas Sector R5 Life Republic Hinjewadi | Ultra-Luxury 3 & 4 BHK',
        description: 'Canvas in Sector R5 at Kolte Patil Life Republic Hinjewadi. Ultra-luxury 3, 3.5 & 4 BHK residences in 40-storey towers walking distance to Crimson Anisha Global School.',
        keywords: 'sector r5 life republic, canvas sector r5, kolte patil canvas hinjewadi',
        infraScore: 98, rentalYield: '5.5% - 6.2%', commutePhase1: '8 mins',
        highlights: ['Iconic 40-storey high-rise towers in Sector R5', 'Expansive 3, 3.5 & 4 BHK layouts up to 1,850 sq.ft.', 'Direct walkability to Anisha Global School & 150-ft Spine Road']
    },
    'flats-in-hinjewadi-phase-1': {
        title: 'Premium Flats in Hinjewadi Phase 1 | Life Republic',
        description: 'Explore 2, 3 & 4 BHK flats near Hinjewadi Phase 1 IT Park inside Kolte Patil Life Republic 390-acre township in Marunji, Pune.',
        keywords: 'flats in hinjewadi phase 1, 2 bhk near phase 1 hinjewadi, life republic hinjewadi phase 1',
        infraScore: 96, rentalYield: '6.2% - 7.1%', commutePhase1: '5 mins',
        highlights: ['4.5 km from Rajiv Gandhi Infotech Park Phase 1', 'Operational 150-ft Spine Road commute corridor', 'MahaRERA verified clusters starting ₹78 Lakhs*']
    },
    'apartments-near-rajiv-gandhi-it-park': {
        title: 'Apartments Near Rajiv Gandhi IT Park | Life Republic',
        description: 'Walk-to-work luxury apartments near Rajiv Gandhi IT Park Hinjewadi inside Kolte Patil Life Republic integrated township.',
        keywords: 'apartments near rajiv gandhi it park, flats near infosys wipro hinjewadi',
        infraScore: 95, rentalYield: '6.2% - 7.0%', commutePhase1: '6 mins',
        highlights: ['Seamless access to Infosys, Wipro & TCS campuses', 'Clubhouses, co-working pods & high-speed fiber backbone', 'Multiple 2, 2.5, 3 & 4 BHK floor plans']
    },
    'luxury-homes-in-pune-west': {
        title: 'Luxury Homes in Pune West | Kolte Patil Life Republic',
        description: 'Discover ultra-luxury 3 & 4 BHK sky residences, 24K Espada row houses & signature villas in Pune West at Kolte Patil Life Republic.',
        keywords: 'luxury homes in pune west, luxury flats hinjewadi baner wakad, 24k espada',
        infraScore: 97, rentalYield: '5.2% - 6.0%', commutePhase1: '8 mins',
        highlights: ['390-acre integrated green master plan', 'Hafeez Contractor design & 24K luxury finishes', '3.5-acre Urban Park & private club privileges']
    },
    'ready-possession-flats-in-hinjewadi': {
        title: 'Ready Possession Flats in Hinjewadi | Life Republic',
        description: 'OC-received and near-possession 2 & 3 BHK resale and ready flats in Kolte Patil Life Republic Hinjewadi (First Avenue, Arezo, ORO Avenue, i-Towers).',
        keywords: 'ready possession flats in hinjewadi, ready to move life republic, oc received flats hinjewadi',
        infraScore: 97, rentalYield: '6.4% - 7.2%', commutePhase1: '6 mins',
        highlights: ['Zero GST impact on OC-received resale stock', 'Immediate rental yield ₹22,000–₹42,000/month', '20,000+ residents living in a functioning township']
    },
    'affordable-housing-hinjewadi': {
        title: 'Value & Smart 2 BHK Housing in Hinjewadi | Life Republic',
        description: 'High-value smart 2 BHK apartments in Hinjewadi Pune at Arezo R16, Duet R34, Universe R10 & Qrious R14 inside Kolte Patil Life Republic.',
        keywords: 'affordable housing hinjewadi, smart 2 bhk life republic, value flats hinjewadi pune',
        infraScore: 93, rentalYield: '6.5% - 7.2%', commutePhase1: '8 mins',
        highlights: ['Zero-wastage carpet layouts starting ₹78 Lakhs*', 'Access to 390-acre township school & retail hubs', 'Strong tenant demand from IT engineers']
    },
    'gated-community-pune': {
        title: 'Best Gated Community in Pune West | Life Republic Township',
        description: 'Experience Pune West’s premier 390-acre integrated gated community with 24/7 security, captive water/solar utility, and Anisha Global School.',
        keywords: 'gated community pune, integrated township hinjewadi, kolte patil gated township',
        infraScore: 98, rentalYield: '6.0% - 7.0%', commutePhase1: '6 mins',
        highlights: ['Multi-tier township perimeter security & fire station', '2.5 MLD water management & 750 kW solar grid', 'Traffic-calmed avenues & 4km jogging loop']
    },
    'residential-projects-near-wakad': {
        title: 'Residential Projects Near Wakad | Kolte Patil Life Republic',
        description: 'Upgrade from standalone Wakad buildings to the 390-acre Kolte Patil Life Republic township just 10–12 mins via Marunji–Wakad Link Road.',
        keywords: 'residential projects near wakad, flats near wakad hinjewadi, kolte patil wakad corridor',
        infraScore: 95, rentalYield: '6.0% - 6.8%', commutePhase1: '7 mins',
        highlights: ['12 mins from Wakad Phoenix Mall of the Millennium', 'Bigger carpet areas & 70% open landscaped greens', 'Upcoming Metro Line 3 & PMRDA Ring Road upside']
    },
    'investment-properties-pune': {
        title: 'High-ROI Investment Properties in Pune | Life Republic',
        description: 'Data-backed 2026 investment guide to Kolte Patil Life Republic Hinjewadi: 6.2%–7.2% rental yields, Metro Line 3 catalyst, and MahaRERA clusters.',
        keywords: 'investment properties pune, hinjewadi real estate roi, kolte patil investment hinjewadi',
        infraScore: 97, rentalYield: '6.2% - 7.2%', commutePhase1: '6 mins',
        highlights: ['Backed by 450,000+ Hinjewadi IT Park workforce', 'Dual-engine returns: high rent + 11–14% CAGR', 'Dedicated NRI desk & FEMA repatriation support']
    },
    'sector-r7-life-republic': {
        title: 'Sector R7 Life Republic Hinjewadi | i-Towers 2 & 3 BHK',
        description: 'Explore Sector R7 at Kolte Patil Life Republic Marunji—home to i-Towers smart residences (MahaRERA P52100022154) right beside the 5-acre township sports complex.',
        keywords: 'sector r7 life republic, i towers r7 hinjewadi, life republic r7 marunji',
        infraScore: 96, rentalYield: '6.3% - 7.0%', commutePhase1: '6 mins',
        highlights: ['Direct walkable frontage to Life Republic Sports Park & Cricket Arena', 'Ready community living with strong IT tenant occupancy under P52100022154', 'Minutes from Crimson Anisha Global School and 150-ft Spine Road']
    },
    '7th-avenue-life-republic': {
        title: '7th Avenue Life Republic Marunji | Sports Zone Precinct',
        description: 'Discover 7th Avenue at Kolte Patil Life Republic Hinjewadi connecting Sector R7 towers to campus schools, landscaped boulevards, and retail conveniences.',
        keywords: '7th avenue life republic, sector r7 boulevard, life republic 7th avenue',
        infraScore: 95, rentalYield: '6.2% - 6.9%', commutePhase1: '6 mins',
        highlights: ['Traffic-calmed pedestrian corridor linking R7 residential pockets to Anisha School', 'High livability score with ready convenience stores, clinics & bus shelters', 'Seamless internal Spine link toward Hinjewadi Phase 1 IT hubs']
    },
    'sector-r9-life-republic': {
        title: 'Sector R9 Life Republic | ORO Avenue 2 BHK Residences',
        description: 'Sector R9 in Kolte Patil Life Republic houses completed ORO Avenue (MahaRERA P52100017116) smart 2 BHK homes near the Marunji gateway with 0% GST resale appeal.',
        keywords: 'sector r9 life republic, oro avenue r9 hinjewadi, 2 bhk sector r9',
        infraScore: 95, rentalYield: '6.5% - 7.2%', commutePhase1: '5 mins',
        highlights: ['Occupied Sector R9 cluster eligible for 0% construction GST on resale', 'Zero 1 BHK in sector; family-centric 2 BHK homes attracting immediate Hinjewadi tenants', 'Close proximity to primary township entry gate and 150-ft Spine shops']
    },
    'sector-r16-life-republic': {
        title: 'Sector R16 Life Republic | Arezo Ready Family Precinct',
        description: 'Explore Sector R16 at Kolte Patil Life Republic Marunji—housing completed Arezo 2 BHK homes (MahaRERA P52100018539) bordered by lush township avenues.',
        keywords: 'sector r16 life republic, arezo sector r16, life republic r16 marunji',
        infraScore: 96, rentalYield: '6.3% - 7.0%', commutePhase1: '6 mins',
        highlights: ['Completed Sector R16 community backed by active CHS governance & mature greenery', 'Walkable access to Central Urban Park trails and Crimson Anisha Global School', 'Compare R16 ready units alongside Echoes R31 & Duet R34 new launches']
    },
    '16th-avenue-life-republic': {
        title: '16th Avenue Life Republic | Arezo Park Trail Corridor',
        description: '16th Avenue inside Kolte Patil Life Republic links Sector R16 residences (P52100009640) to botanical green walkways, jogging tracks, and central township parks.',
        keywords: '16th avenue life republic, sector r16 avenue, life republic 16th avenue',
        infraScore: 95, rentalYield: '6.2% - 6.8%', commutePhase1: '7 mins',
        highlights: ['Registered Sixteenth Avenue Phase P52100009640 alongside R16 family enclave', 'Quiet park-facing pedestrian loops separated from heavy highway traffic', 'Short internal ride to Hinjewadi Phase 1 & Phase 2 IT campuses']
    },
    '17th-avenue-life-republic': {
        title: '17th Avenue Life Republic | Sound of Soul & Nora Villas',
        description: '17th Avenue spans Kolte Patil Life Republic’s low-density villa and bungalow plot belt connecting Sector R17-A Sound of Soul row houses and Sector R17-B Nora plots.',
        keywords: '17th avenue life republic, sector r17 villas, life republic 17th avenue',
        infraScore: 97, rentalYield: '5.6% - 6.4%', commutePhase1: '8 mins',
        highlights: ['Low-density internal boulevard reserved for 4 BHK row homes & villa plots', 'Wide landscaped setbacks bordering protected Marunji valley greens', 'Shared 390-acre security grid, 24x7 fire station & internal K-12 schooling']
    },
    'sector-r17b-life-republic': {
        title: 'Sector R17-B Life Republic | Nora NA Bungalow Plots',
        description: 'Sector R17-B in Kolte Patil Life Republic offers Nora PMRDA-sanctioned NA bungalow plots (MahaRERA P52100022278) with underground utilities and clear 7/12 title.',
        keywords: 'sector r17b life republic, nora plots r17b, bungalow plots marunji hinjewadi',
        infraScore: 96, rentalYield: 'Long-Term Land Equity', commutePhase1: '8 mins',
        highlights: ['Gated NA plots registered under MahaRERA P52100022278 with road & power infra', 'Adjacent to ready 4 BHK Sound of Soul row houses in Sector R17-A', 'High land-scarcity upside ahead of PMRDA Ring Road commissioning']
    },
    '22nd-avenue-life-republic': {
        title: '22nd Avenue Life Republic | Atmos Sector R22 Corridor',
        description: '22nd Avenue anchors Sector R22 at Kolte Patil Life Republic—serving Atmos 2, 2.5 & 3 BHK nature-deck sky towers (MahaRERA P52100051765) in Marunji–Hinjewadi.',
        keywords: '22nd avenue life republic, atmos sector r22, life republic 22nd avenue',
        infraScore: 97, rentalYield: '6.2% - 7.0%', commutePhase1: '6 mins',
        highlights: ['Flagship R22 avenue housing modern sky towers with Dec 2028 target handover', 'Dedicated EV bays, tree-shaded promenade & 50+ township amenities', 'Direct Spine Road departure toward Hinjewadi Phase 1 & Metro Line 3']
    },
    'flats-on-hinjewadi-marunji-kasarsai-road': {
        title: 'Hinjewadi Marunji Kasarsai Road | Life Republic Survey 74',
        description: 'Explore homes on Hinjewadi–Marunji–Kasarsai Road anchored by Kolte Patil Life Republic at Survey No. 74, Taluka Mulshi—connecting IT Park Ph 1 to the Ring Road.',
        keywords: 'hinjewadi marunji kasarsai road flats, survey 74 marunji, life republic road',
        infraScore: 97, rentalYield: '6.3% - 7.1%', commutePhase1: '5 mins',
        highlights: ['Official campus frontage housing Life Republic Experience Centre (Survey No. 74)', 'Direct western growth bridge between Hinjewadi Ph 1–2 and Kasarsai / PMRDA Ring Road', '2–4 BHK apartments, 4–5 BHK row villas & NA plots across 16 RERA sectors']
    }
};

// All expanded PSEO slugs for sitemap generation
export const pseoSlugs = Object.keys(pseoRegistry);
