import { ALL_ECOSYSTEM_PROJECTS, type EcosystemProjectFAQ } from './ecosystem-content';

export interface FAQTopicPage {
    slug: string;
    title: string;
    shortLabel: string;
    category: 'Residential Clusters' | 'Villas & Plots' | 'Ready & Resale' | 'Township Pillars';
    sectorOrScope: string;
    summary: string;
    reraTag: string;
    priceRange: string;
    relatedProjectSlug?: string;
    relatedArtifactSlug?: string;
    relatedBlogSlug?: string;
    faqs: EcosystemProjectFAQ[];
}

function classifyClusterFaqCategory(tags: string[], status: string): FAQTopicPage['category'] {
    if (tags.includes('plot') || tags.includes('villa') || tags.includes('row-house')) {
        return 'Villas & Plots';
    }
    if (status === 'Ready to Move' || status === 'Sold Out / Resale') {
        return 'Ready & Resale';
    }
    return 'Residential Clusters';
}

const CLUSTER_FAQ_TOPICS: FAQTopicPage[] = ALL_ECOSYSTEM_PROJECTS.map((project) => ({
    slug: project.faqSlug,
    title: `${project.name} (${project.sector}) FAQs: Price, Floor Plans, Possession & MahaRERA`,
    shortLabel: `${project.name} FAQs`,
    category: classifyClusterFaqCategory(project.tags, project.status),
    sectorOrScope: `${project.sector} · ${project.typologyLabel}`,
    summary: `${project.idealFor} Verified answers on ${project.name} carpet sizes (${project.carpetRange}), ${project.price} pricing tier, ${project.possession} possession, and MahaRERA ID ${project.rera}.`,
    reraTag: project.rera,
    priceRange: project.price,
    relatedProjectSlug: project.slug,
    relatedArtifactSlug: project.artifactSlug,
    relatedBlogSlug: project.blogSlug,
    faqs: project.faqs,
}));

const PILLAR_FAQ_TOPICS: FAQTopicPage[] = [
    {
        slug: 'maharera-numbers-and-legal-approvals',
        title: 'Kolte Patil Life Republic MahaRERA Registration Numbers & Legal Approvals FAQ',
        shortLabel: 'MahaRERA & Legal FAQs',
        category: 'Township Pillars',
        sectorOrScope: 'All 16 Township Sectors · RERA Compliance',
        summary: 'Verified MahaRERA project IDs, NA land title clarity, PMRDA integrated township sanction, bank APF approvals, and authorized sales agent verification.',
        reraTag: 'Agent ID: A0321262401295',
        priceRange: 'All Clusters',
        relatedArtifactSlug: 'kolte-patil-life-republic-maharera-compliance-title-registry',
        faqs: [
            {
                question: 'Is the entire 390-acre Kolte Patil Life Republic township MahaRERA approved?',
                answer: 'Yes. Every launched residential sector inside Kolte Patil Life Republic holds its own independent MahaRERA project registration under PMRDA Integrated Township sanction rules, verifiable publicly on the MahaRERA Maharashtra Portal.'
            },
            {
                question: 'What is the authorized MahaRERA agent registration associated with the Life Republic digital desk?',
                answer: 'The authorized MahaRERA real estate registration ID is A0321262401295, ensuring RERA-compliant price sheets, allotment guidance, and zero-brokerage primary sales coordination.'
            },
            {
                question: 'What are the MahaRERA registration numbers for active new launches in 2026?',
                answer: 'Echoes (Sector R31): PM1261012502409 · Canvas (Sector R5): P52100077008 · Duet (Sector R34): P52100079424 · Qrious (Sector R14): P52100079623 · Atmos (Sector R22): P52100051765 · Aros (Sector R13): P52100047921 · Nora Plots (Sector R17B): P52100022278.'
            },
            {
                question: 'Do Nora Bungalow Plots carry non-agricultural (NA) legal clearance?',
                answer: 'Yes. Nora (Sector R17B, MahaRERA P52100022278) consists of demarcated, PMRDA-sanctioned non-agricultural (NA) residential bungalow plots with clear 7/12 extracts and pre-laid underground utilities.'
            },
            {
                question: 'Which banks have Approved Project Financial (APF) ties with Life Republic?',
                answer: 'All active sectors hold pre-approved home loan sanctions with State Bank of India (SBI), HDFC Bank, ICICI Bank, Axis Bank, Kotak Mahindra Bank, and Bajaj Housing Finance.'
            },
            {
                question: 'How does MahaRERA protect buyer payments in under-construction clusters?',
                answer: 'Under RERA escrow mandates, 70% of customer collections must remain Ring-Fenced in dedicated RERA project accounts and are drawn strictly against engineer-certified construction milestones.'
            }
        ]
    },
    {
        slug: 'price-list-payment-plans-stamp-duty',
        title: 'Kolte Patil Life Republic Price List, Payment Plans, GST & Stamp Duty FAQs (2026)',
        shortLabel: 'Pricing & Payment FAQs',
        category: 'Township Pillars',
        sectorOrScope: '2 BHK to 5 BHK Estates · Cost Sheet Rules',
        summary: 'Detailed breakdown of unit pricing from ₹78L* to ₹3.50 Cr*, flexi construction-linked schedules, Maharashtra stamp duty slabs, registration fee cap, and ready vs under-construction GST.',
        reraTag: '₹78L* – ₹3.50 Cr*',
        priceRange: '2 BHK to 5 BHK',
        relatedArtifactSlug: 'kolte-patil-life-republic-all-16-projects-price-carpet-matrix-2026',
        faqs: [
            {
                question: 'What is the minimum and maximum residential budget inside Kolte Patil Life Republic?',
                answer: '2 BHK apartments start around ₹78 Lakhs*–₹79 Lakhs* in Duet and ready resale sectors (₹85L* in Echoes, ₹89L* in Qrious). 3 BHK homes span ₹1.15 Cr*–₹1.89 Cr* across Atmos, Aros, Qrious, and Canvas, while 24K Espada and Signature Villas range from ₹2.90 Cr* to ₹3.50 Cr*.'
            },
            {
                question: 'Are 1 BHK apartments sold inside Life Republic Hinjewadi?',
                answer: 'No. Zero 1 BHK apartments exist in Kolte Patil Life Republic; the township exclusively plans 2 BHK, 2.5 BHK, 3 BHK, 3.5 BHK, 4 BHK residences, 4–5 BHK row villas, and bungalow plots.'
            },
            {
                question: 'What GST applies to flats inside Life Republic?',
                answer: 'Under-construction residential apartments above ₹45L carry 5% GST without input tax credit. Completed OC-received clusters such as Sound of Soul, First Avenue, 3rd Avenue, ORO Avenue, i-Towers, and Arezo attract 0% GST.'
            },
            {
                question: 'What is the Pune stamp duty and registration fee for Marunji / Mulshi properties?',
                answer: 'In Marunji (Taluka Mulshi), standard Maharashtra stamp duty is ~7% for male owners (6% for eligible female sole-owner registrations under state concession norms), plus capped ₹30,000 registration charges.'
            },
            {
                question: 'Are flexible payment structures available for 2028–2030 launches?',
                answer: 'Yes. Standard CLP (Construction-Linked Payment) slabs as well as promotional launch plans such as structured milestone-weighted schedules can be requested from the official sales desk.'
            },
            {
                question: 'What additional charges should buyers budget beyond base agreement value?',
                answer: 'Budget for applicable GST, stamp duty & registration, floor-rise / PLC (park/corner view if chosen), society corpus fund, club development fee, and advance maintenance deposit as itemized on the official Cost Sheet.'
            }
        ]
    },
    {
        slug: 'pune-metro-line-3-and-spine-road-connectivity',
        title: 'Pune Metro Line 3, 150-ft Spine Road & Hinjewadi Commute FAQs',
        shortLabel: 'Metro & Transit FAQs',
        category: 'Township Pillars',
        sectorOrScope: 'Hinjewadi Phase 1–3 · PMRDA Ring Road',
        summary: 'Exact driving distances, shuttle logistics, Metro Line 3 interchange access, PMRDA 110m Ring Road corridor, and IT campus commute times.',
        reraTag: '4.5 km to IT Ph 1',
        priceRange: 'Transit Impact',
        relatedArtifactSlug: 'kolte-patil-life-republic-pune-metro-line-3-ring-road-transit-artifact',
        faqs: [
            {
                question: 'How long does it take to reach Infosys, TCS, Wipro, and Cognizant from Life Republic?',
                answer: 'Hinjewadi Phase 1 gateways sit just ~4.5 km (8–12 minutes) via the internal 150-ft concrete Spine Road; Phase 2 Embassy Tech Zone takes 12–15 minutes and Phase 3 Sahyadri Park takes ~15–18 minutes.'
            },
            {
                question: 'Where are the closest Pune Metro Line 3 stations to Kolte Patil Life Republic?',
                answer: 'The nearest elevated stations on the 23.2 km Hinjewadi–Shivajinagar Line 3 corridor sit along Hinjewadi Phase 1 (Shivaji Chowk / Wipro Circle) and Megapolis Circle within ~4 km / 5–8 minutes via feeder transit.'
            },
            {
                question: 'How does the PMRDA 110-meter Ring Road improve connectivity to Mumbai and PCMC?',
                answer: 'The Western orbital leg of the PMRDA 110m Ring Road intersects near Marunji–Kasarsai, allowing residents to bypass internal Wakad bottlenecks and join the Mumbai–Pune Expressway (Gahunje exit) in 12–15 minutes.'
            },
            {
                question: 'How far is Pune International Airport and Shivajinagar Railway Station?',
                answer: 'Via Aundh–Wakad/BRT routes and operational Metro Line 3 interchanges, Shivajinagar sits ~17–19 km away while Pune International Airport (Lohegaon) is ~27–30 km away.'
            },
            {
                question: 'Are corporate company buses and internal campus shuttles operational?',
                answer: 'Yes. Major IT employers run dedicated bus pickups around the Main Gate Spine Road promenade alongside app-based cabs and auto stands operating seamlessly throughout campus hours.'
            }
        ]
    },
    {
        slug: 'anisha-global-school-clubhouses-and-amenities',
        title: 'Anisha Global School, Fire Station, Clubhouses & 3.5-Acre Park FAQs',
        shortLabel: 'School & Amenities FAQs',
        category: 'Township Pillars',
        sectorOrScope: 'Campus Life · 20,000+ Citizens',
        summary: 'Verified guide to operational campus education, sports academies, Crimson clubs, zero-liquid-discharge sustainability systems, and 24x7 fire & security governance.',
        reraTag: '50+ Campus Amenities',
        priceRange: '70% Open Greens',
        relatedArtifactSlug: 'kolte-patil-life-republic-master-plan-390-acre-sector-map',
        faqs: [
            {
                question: 'Is Crimson Anisha Global School already operational inside Life Republic?',
                answer: 'Yes. Crimson Anisha Global School occupies an operational 4.5-acre campus inside Life Republic, offering CBSE/ICSE K–12 curricula within safe pedestrian distance of every residential sector.'
            },
            {
                question: 'Does the township truly operate its own captive fire station?',
                answer: 'Yes. Life Republic maintains an on-campus government-recognized fire station alongside high-rise fire-tender access roads, sprinkler networks, and 24x7 Quick Response Teams.'
            },
            {
                question: 'Are residents allowed to use both cluster clubhouses and the Central Urban Park?',
                answer: 'Residents receive dedicated access to their cluster amenities (e.g., Canvas 21,000 sq.ft. podium club, Echoes/Duet rooftop clubs) in addition to campus-wide access across the 3.5-acre Central Urban Park and 4 km jogging spine.'
            },
            {
                question: 'What grocery, medical, and banking conveniences are open inside campus gates?',
                answer: 'The High Street retail belt inside Life Republic houses daily supermarkets, diagnostic clinics, pharmacies, salons, cafés, ATMs, and co-working lounges serving 12,500+ settled families.'
            },
            {
                question: 'How does Life Republic handle water recycling and backup power?',
                answer: 'The township operates a 2.5 MLD Zero-Liquid-Discharge Sewage Treatment Plant recycling water for campus landscaping, rainwater harvesting recharge wells, 750 kW common solar arrays, and DG power backup.'
            }
        ]
    },
    {
        slug: 'nri-fema-home-loans-and-repatriation',
        title: 'NRI & OCI Home Buying, FEMA Rules, Power of Attorney & Repatriation FAQs',
        shortLabel: 'NRI Buyer FAQs',
        category: 'Township Pillars',
        sectorOrScope: 'US · UAE · UK · Singapore · Europe Investors',
        summary: 'Complete FEMA compliance guide for Non-Resident Indians investing in Life Republic apartments, 24K row houses, and Nora NA bungalow plots.',
        reraTag: 'FEMA / NRE / NRO Compliant',
        priceRange: '$92K – $425K Equiv.',
        relatedArtifactSlug: 'kolte-patil-life-republic-nri-fema-home-loan-tax-checklist',
        faqs: [
            {
                question: 'Can NRIs and OCI cardholders legally buy flats and NA plots in Life Republic?',
                answer: 'Yes. Under FEMA regulations, NRIs and OCIs may freely purchase residential flats, 24K Espada row houses, villas, and NA residential plots such as Nora Sector R17B in Kolte Patil Life Republic (only agricultural land requires separate rules).'
            },
            {
                question: 'Which Indian bank accounts must NRIs use for property payments?',
                answer: 'Payments can be remitted cleanly via inward wire transfer from overseas or debited directly from an NRE, NRO, or FCNR account maintained with an authorized dealer Indian bank.'
            },
            {
                question: 'Can an NRI sign property registration using Power of Attorney without flying to Pune?',
                answer: 'Yes. NRIs routinely execute an Embassy/Consulate-attested Special Power of Attorney (PoA) in favor of a trusted India-based family member, adjudicated locally in Pune for agreement execution.'
            },
            {
                question: 'Are home loans available to NRIs for Kolte Patil Life Republic sectors?',
                answer: 'Yes. SBI Global NRI, HDFC, ICICI NRI, and Axis Bank finance up to 75–80% LTV for salaried NRIs in the US, UAE, UK, Singapore, Europe, and Australia.'
            },
            {
                question: 'How does repatriation of rental income and sale proceeds work for NRIs?',
                answer: 'Current rental income is freely repatriable after TDS deductions, while sale proceeds of properties acquired via NRE inward remittance are repatriable up to original foreign exchange brought in (or up to USD 1 million/year via NRO under Form 15CA/15CB rules).'
            }
        ]
    },
    {
        slug: 'resale-rental-yields-and-roi-hinjewadi',
        title: 'Rental Yields, Tenant Demand, Capital Appreciation & Resale FAQs (Life Republic)',
        shortLabel: 'ROI & Rental FAQs',
        category: 'Township Pillars',
        sectorOrScope: 'Investor Yield Telemetry · 2016–2026+',
        summary: 'Data-driven FAQ examining 6.4–7.1% gross 2 BHK yields, 11–14% annualized capital appreciation drivers, tenant turnaround speed, and exit liquidity across Marunji–Hinjewadi.',
        reraTag: '5.5% – 7.1% Yield',
        priceRange: '₹26K–₹1.4L Monthly Rent',
        relatedArtifactSlug: 'kolte-patil-life-republic-rental-yield-capital-appreciation-model',
        faqs: [
            {
                question: 'Which cluster delivers the highest rental yield percentage in Life Republic?',
                answer: '2 BHK configurations across The Universe (R10), Duet (R34), ORO Avenue (R9), and Qrious (R14) achieve the strongest percentage rental yield (typically 6.4%–7.1% gross) due to constant tenant demand from 450,000+ Hinjewadi IT professionals.'
            },
            {
                question: 'How quickly do 2 BHK and 3 BHK flats get rented out in Life Republic?',
                answer: 'Verified landlord listings inside occupied township sectors see rapid occupancy turnaround (typically under 10–20 days) because tenants value campus security, shuttles, and internal retail over isolated standalone Marunji towers.'
            },
            {
                question: 'Why do 3 BHK and 4 BHK homes deliver superior capital appreciation vs 2 BHKs?',
                answer: 'Hybrid tech work patterns among senior engineering leads and dual-income families have boosted post-2022 demand for 3 BHKs (Atmos, Aros, Canvas) and 4 BHK row villas (24K Espada, Sound of Soul), which face limited new-supply competition.'
            },
            {
                question: 'What infrastructure catalysts are driving 2026–2030 price appreciation in Marunji?',
                answer: 'Commissioning of Pune Metro Line 3 (Hinjewadi–Shivajinagar), widening of the PMRDA 110m Ring Road corridor, and Mahalunge–Hinjewadi–Wakad IT expansion directly uplift township per-sq-ft valuations.'
            },
            {
                question: 'Can buyers purchase verified ready resale units or lease units directly via the campus?',
                answer: 'Yes. Completed sectors (First Avenue, 3rd Avenue, Arezo, ORO Avenue, i-Towers, Universe, Sound of Soul) maintain active secondary transaction liquidity while investors compare them against early-stage payment flexibility in Echoes, Duet, Qrious, Atmos, and Canvas.'
            }
        ]
    },
    {
        slug: 'pune-micro-markets-west-east-south-pcmc',
        title: 'Pune Real Estate Micro-Markets FAQ: West Pune, PCMC, East, South & Central',
        shortLabel: 'Pune Micro-Markets FAQ',
        category: 'Township Pillars',
        sectorOrScope: '67 Pune Localities · 5 Regional Zones',
        summary: 'Verified buyer answers comparing all major Pune real estate micro-markets—Hinjewadi, Marunji, Wakad, Baner, Bavdhan, Bhugaon, Kiwale, Kharadi, Wagholi, Sinhgad Road, Katraj, and Undri.',
        reraTag: 'Multi-Zone Pune MahaRERA Compliance',
        priceRange: 'Life Republic ₹78L* – ₹3.50 Cr*',
        relatedProjectSlug: 'kolte-patil-life-republic-duet-premium-2-bhk-flats-hinjewadi',
        relatedArtifactSlug: 'kolte-patil-pune-real-estate-portfolio-24k-townships-commercial',
        relatedBlogSlug: 'pune-real-estate-micro-market-master-guide-west-east-south-pcmc',
        faqs: [
            {
                question: 'How should IT professionals choose between Hinjewadi–Marunji, Baner–Wakad, and Kharadi–Wagholi in Pune?',
                answer: 'Choose West Pune (Marunji–Hinjewadi–Wakad–Baner) if your workplace sits inside Rajiv Gandhi Infotech Park or Balewadi High Street, where Kolte Patil Life Republic reduces daily commutes to 5–15 minutes. Choose East Pune (Kharadi–Wagholi–Viman Nagar) when working in EON IT Park, WTC, or Magarpatta.'
            },
            {
                question: 'Why compare Marunji, Maan, Nere, Kasarsai, and Jambhe against Punawale and Tathawade?',
                answer: 'While Punawale and Tathawade host smaller standalone society plots bordering the bypass highway, Marunji hosts the 390-acre integrated Kolte Patil Life Republic township with a 150-ft Spine Road, internal school, 2.5 MLD water treatment, and direct PMRDA Ring Road frontage along the Hinjewadi–Kasarsai belt.'
            },
            {
                question: 'Which PCMC micro-markets offer strong Metro and Expressway connectivity?',
                answer: 'Pimpri, Chinchwad, Pimple Saudagar, Rahatani, and Pimple Gurav benefit from Pune Metro Purple Line and Nashik Phata corridors, while Kiwale, Ravet, Mamurdi, Dehu Road, and Tathawade anchor immediate Mumbai–Pune Expressway access.'
            },
            {
                question: 'What defines South and Central Pune residential markets like Sinhgad Road, Katraj, Undri, and Shivajinagar?',
                answer: 'South Pune (Sinhgad Road, Vadgaon Budruk, Nanded City, Katraj, Undri, NIBM Road) serves families seeking riverside or forest-hill tranquility along the NH-48 bypass, while Central hubs (Shivajinagar, Model Colony, Deccan Gymkhana, Camp) connect all three Pune Metro corridors at Civil Court interchange.'
            }
        ]
    },
    {
        slug: 'kolte-patil-pune-portfolio-and-life-republic-precincts',
        title: 'Kolte Patil Pune Portfolio & Life Republic Precincts (R7–R34, Avenues) FAQ',
        shortLabel: 'Pune Portfolio & Precincts',
        category: 'Township Pillars',
        sectorOrScope: 'All 25 Pune Portfolio Assets & 14 Life Republic Precincts',
        summary: 'Clarity on 1 BHK vs 2 BHK availability, external Pune Kolte-Patil developments, commercial offices (City Vista, City Avenue), and internal Life Republic Sector/Avenue naming.',
        reraTag: 'Verify Individual Project on MahaRERA',
        priceRange: 'Verify Phase Pricing per Project',
        relatedProjectSlug: 'kolte-patil-life-republic-atmos-modern-2-3-bhk-flats-hinjewadi',
        relatedArtifactSlug: 'life-republic-all-precincts-sectors-avenues-directory-2026',
        relatedBlogSlug: 'kolte-patil-pune-legacy-life-republic-24k-ivy-little-earth-commercial',
        faqs: [
            {
                question: 'Are 1 BHK flats available in Kolte Patil Life Republic or only in other Pune projects?',
                answer: 'Zero 1 BHK flats exist inside Kolte Patil Life Republic Hinjewadi—entry homes begin at 2 BHK (₹78L*–₹79L* via Universe resale or Duet Sector R34). Across external Kolte-Patil Pune communities such as Three Jewels Moonstone (Katraj), IVY Estate (Wagholi), Western Avenue (Wakad), or Centria, 1 BHK units existed in specific phases and should be verified individually.'
            },
            {
                question: 'What are Sector R7, 7th Avenue, Sector R9, Sector R16, 16th Avenue, R17-B, and 22nd Avenue inside Life Republic?',
                answer: 'They are internal precinct codes and boulevards inside the 390-acre Life Republic master plan: Sector R7 / 7th Avenue maps to i-Towers, Sector R9 to ORO Avenue, Sector R16 / 16th Avenue to Arezo, Sector R17-A to Sound of Soul row houses, Sector R17-B / 17th Avenue to Nora bungalow plots, and Sector R22 / 22nd Avenue to Atmos sky towers.'
            },
            {
                question: 'Which commercial Kolte Patil projects serve investors in Kharadi and Wakad?',
                answer: 'City Vista serves Kharadi’s EON IT Park commercial belt, City Avenue anchors highway-frontage offices and retail in Wakad (MahaRERA P52100003760), and Florence covers commercial/mixed-use pockets. Always verify current lease or unit availability directly with the official sales desk.'
            },
            {
                question: 'How do 24K Altura, 24K Sereno, 24K Stargaze, and 24K Espada compare across Pune?',
                answer: '24K Altura and 24K Sereno serve Baner high-rise luxury buyers, 24K Manor / Atria / Opula anchor Pimple Nilakh, 24K Stargaze overlooks Bavdhan hills, and 24K Espada inside Life Republic Hinjewadi delivers 4 & 5 BHK row villa estates within a 390-acre township.'
            }
        ]
    }
];

export const FAQ_TOPICS: FAQTopicPage[] = [...CLUSTER_FAQ_TOPICS, ...PILLAR_FAQ_TOPICS];

export const getFaqTopicBySlug = (slug: string): FAQTopicPage | undefined => {
    const clean = slug.toLowerCase();
    return FAQ_TOPICS.find(
        (t) =>
            t.slug.toLowerCase() === clean ||
            t.relatedProjectSlug?.toLowerCase() === clean ||
            t.slug.toLowerCase().startsWith(clean + '-')
    );
};
