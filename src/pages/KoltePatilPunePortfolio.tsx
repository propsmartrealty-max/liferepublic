import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Building2, CheckCircle2, Compass, Layers, MapPin, Search, ShieldCheck } from 'lucide-react';
import { SEO } from '../components/seo/SEO';
import { SERPDirectAnswerCard } from '../components/seo/SERPDirectAnswerCard';
import { EditorialTrustBanner } from '../components/seo/EditorialTrustBanner';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';
import { ALL_ECOSYSTEM_PROJECTS } from '../data/ecosystem-content';
import {
    KOLTE_PATIL_PUNE_PORTFOLIO,
    LIFE_REPUBLIC_PRECINCTS,
    PUNE_67_MICRO_MARKETS,
    PUNE_INFRASTRUCTURE_PROJECTS,
    PUNE_ZONE_SUMMARIES,
    type KoltePatilPuneProject,
    type PuneRegionalZone,
} from '../data/pune-real-estate-strategy';

const ZONE_FILTERS: ('All Pune Zones' | PuneRegionalZone)[] = [
    'All Pune Zones',
    'Pune West',
    'PCMC',
    'Pune East',
    'Pune South',
    'Pune North & Central',
];

const ASSET_FILTERS: ('All Asset Classes' | KoltePatilPuneProject['assetType'])[] = [
    'All Asset Classes',
    'Township',
    'Residential',
    'Row houses',
    'Commercial',
];

export const KoltePatilPunePortfolio: React.FC = () => {
    const [zoneFilter, setZoneFilter] = useState<'All Pune Zones' | PuneRegionalZone>('All Pune Zones');
    const [assetFilter, setAssetFilter] = useState<'All Asset Classes' | KoltePatilPuneProject['assetType']>('All Asset Classes');
    const [query, setQuery] = useState('');

    const filteredPortfolio = useMemo(() => {
        const clean = query.trim().toLowerCase();
        return KOLTE_PATIL_PUNE_PORTFOLIO.filter((proj) => {
            const matchesZone = zoneFilter === 'All Pune Zones' || proj.zone === zoneFilter;
            const matchesAsset = assetFilter === 'All Asset Classes' || proj.assetType === assetFilter;
            const matchesQuery =
                !clean ||
                `${proj.name} ${proj.microMarket} ${proj.zone} ${proj.configurations} ${proj.summary} ${proj.verifiedRera || ''}`
                    .toLowerCase()
                    .includes(clean);
            return matchesZone && matchesAsset && matchesQuery;
        });
    }, [zoneFilter, assetFilter, query]);

    const schemas: Record<string, unknown>[] = [
        {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            '@id': 'https://life-republic.in/kolte-patil-projects-pune#collection',
            name: 'Kolte Patil Projects in Pune | Complete Portfolio, 24K Series & Life Republic',
            description:
                'Complete guide to all 24 Kolte Patil projects across Pune West, PCMC, Pune East & South—anchored by the 390-acre Life Republic Hinjewadi township, 24K Baner/Bavdhan/Pimple Nilakh residences, Little Earth Kiwale, Kharadi City Vista & Wagholi IVY.',
            url: 'https://life-republic.in/kolte-patil-projects-pune',
            numberOfItems: KOLTE_PATIL_PUNE_PORTFOLIO.length + ALL_ECOSYSTEM_PROJECTS.length,
        },
        {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Kolte Patil Pune Real Estate Portfolio Directory',
            itemListElement: KOLTE_PATIL_PUNE_PORTFOLIO.map((proj, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: `${proj.name} (${proj.microMarket})`,
                url: `https://life-republic.in${proj.recommendedPath}`,
            })),
        },
        {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
                {
                    '@type': 'Question',
                    name: 'Which are the top Kolte Patil residential and commercial projects across Pune?',
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'Kolte Patil Developers’ Pune portfolio spans its flagship 390-acre Life Republic township in Hinjewadi (16 residential sectors from ₹78L*–₹3.50 Cr*), 24K luxury towers in Baner (24K Altura, 24K Sereno), Pimple Nilakh (24K Manor, Atria, Opula), Bavdhan (24K Stargaze), Little Earth in Kiwale, Crown in Moshi (P52100020978), Green Olive & Western Avenue in Hinjewadi–Wakad, Tuscan Parkland & IVY in Kharadi–Wagholi, Three Jewels Moonstone, The Reserve & Centria in South Pune, plus City Avenue Wakad (P52100003760) & City Vista Kharadi commercial hubs.',
                    },
                },
                {
                    '@type': 'Question',
                    name: 'How many residential sectors are inside Kolte Patil Life Republic Hinjewadi?',
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'Kolte Patil Life Republic spans 16 residential sectors across 390+ acres in Marunji–Hinjewadi, including Canvas (R5), Echoes (R31), Duet (R34), Qrious (R14), Atmos (R22), Aros (R13), 24K Espada, Sound of Soul, Nora Bungalow Plots, Signature Villas, The Universe, Arezo, ORO Avenue, i-Towers, First Avenue, and 3rd Avenue.',
                    },
                },
                {
                    '@type': 'Question',
                    name: 'How should Pune homebuyers verify MahaRERA status across external Kolte Patil projects?',
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'Every active Life Republic sector lists its verified MahaRERA ID directly on its project page (e.g., Echoes PM1261012502409, Duet P52100079424, Canvas P52100077008). For non-township or legacy Kolte Patil projects across Baner, Kharadi, Wagholi, or South Pune, buyers should verify active phase status on maharera.maharashtra.gov.in and koltepatil.com alongside authorized partner disclosures (RERA Agent A0321262401295).',
                    },
                },
            ],
        },
    ];

    return (
        <div className="bg-[#F8F9FA] text-[#202124] pt-6 pb-20">
            <SEO
                title="Kolte Patil Projects in Pune | All 24 Townships & 24K"
                description="Explore all 24 Kolte Patil Pune projects & 16 Life Republic Hinjewadi clusters across Pune West, PCMC, Kharadi, Wagholi, Baner & South Pune with MahaRERA context & infrastructure links."
                canonical="/kolte-patil-projects-pune"
                image="/images/home/master-layout-full.jpg"
                imageAlt="Kolte Patil Projects in Pune Master Portfolio Map anchored by 390-Acre Life Republic Hinjewadi"
                schema={schemas}
                breadcrumbItems={[
                    { name: 'Home', item: '/' },
                    { name: 'Kolte Patil Projects in Pune', item: '/kolte-patil-projects-pune' },
                ]}
            />

            <div className="container mx-auto px-4 md:px-6 max-w-7xl space-y-12">
                {/* Header */}
                <section className="rounded-3xl bg-[#151822] text-white p-8 sm:p-12 border border-white/10 shadow-xl space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                            <Building2 size={14} /> Listed Developer Portfolio · NSE: KOLTEPATIL
                        </span>
                        <span className="text-xs font-semibold text-white/70">
                            {KOLTE_PATIL_PUNE_PORTFOLIO.length} Pune Projects · {ALL_ECOSYSTEM_PROJECTS.length} Life Republic Clusters · {PUNE_67_MICRO_MARKETS.length} Pune Zones
                        </span>
                    </div>

                    <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
                        Kolte Patil Projects in Pune: Complete Portfolio, 24K Luxury &amp; Life Republic Township
                    </h1>

                    <p className="text-base sm:text-lg text-white/80 max-w-4xl leading-relaxed">
                        From Pune’s benchmark <strong>390+ acre Kolte Patil Life Republic township</strong> in Hinjewadi–Marunji to ultra-luxury <strong>24K couture towers</strong> in Baner, Pimple Nilakh, and Bavdhan, <strong>Little Earth Kiwale</strong>, East Pune hubs in Kharadi &amp; Wagholi, and South Pune riverfront enclaves—compare every Kolte-Patil Pune residential and commercial destination in one verified guide.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                        <div className="rounded-2xl overflow-hidden border border-white/15 bg-black/40">
                            <img
                                src="/images/home/master-layout-full.jpg"
                                loading="lazy"
                                width="480"
                                height="270"
                                alt="Kolte Patil Life Republic 390-Acre Master Layout Plan in Hinjewadi Pune anchoring West Pune growth"
                                className="w-full h-40 object-cover"
                            />
                            <div className="p-3 text-xs text-white/80 font-medium">Flagship 390-Acre Life Republic Masterplan (Pune West)</div>
                        </div>
                        <div className="rounded-2xl overflow-hidden border border-white/15 bg-black/40">
                            <img
                                src="/images/gallery/clubhouse.webp"
                                loading="lazy"
                                width="480"
                                height="270"
                                alt="Kolte Patil Crimson Clubhouse and Sports Amenities serving 20,000+ Pune residents"
                                className="w-full h-40 object-cover"
                            />
                            <div className="p-3 text-xs text-white/80 font-medium">Township Clubhouses, Sports Arena &amp; Crimson School</div>
                        </div>
                        <div className="rounded-2xl overflow-hidden border border-white/15 bg-black/40">
                            <img
                                src="/images/home/overview-img.jpg"
                                loading="lazy"
                                width="480"
                                height="270"
                                alt="Kolte Patil Pune 24K Couture Homes and High-Rise Skyline Architecture near IT Parks"
                                className="w-full h-40 object-cover"
                            />
                            <div className="p-3 text-xs text-white/80 font-medium">24K Luxury &amp; Multi-Zone Pune Portfolio Connectivity</div>
                        </div>
                    </div>
                </section>

                {/* SERP Answer Box & E-E-A-T */}
                <SERPDirectAnswerCard
                    theme="light"
                    badge="Verified 2026 Pune Portfolio Overview"
                    question="What Are All Major Kolte Patil Projects Across Pune & Life Republic?"
                    answer="Kolte-Patil Developers operates 24 major residential, township, 24K luxury, row-house, and commercial landmarks across Pune. Its flagship is the 390-acre Life Republic township in Marunji–Hinjewadi (16 active and delivered clusters from ₹78L* 2 BHKs to ₹3.50 Cr* villas), complemented by 24K Altura & Sereno (Baner), 24K Manor/Atria/Opula (Pimple Nilakh), 24K Stargaze (Bavdhan), Little Earth (Kiwale), Crown (Moshi), Tuscan Parkland & City Vista (Kharadi), IVY Estate (Wagholi), City Avenue (Wakad), and The Reserve, Three Jewels Moonstone & Centria in South Pune."
                    facts={[
                        { label: 'Flagship Township', value: 'Life Republic (390+ Acres, 16 Clusters)' },
                        { label: 'Entry 2 BHK Price', value: '₹78L* – ₹85L* (Zero 1 BHK in LR)' },
                        { label: '24K Couture Series', value: 'Baner, Bavdhan, Pimple Nilakh, Hinjewadi' },
                        { label: 'Regional Zones', value: 'West, PCMC, East, South, Central Pune' },
                    ]}
                    primaryCta={{ label: 'Explore All 16 Life Republic Sectors', to: '/projects' }}
                    secondaryCta={{ label: 'View Pune Infrastructure Impact', to: '/pune-real-estate-infrastructure' }}
                />

                <EditorialTrustBanner theme="light" category="Pune Portfolio & Investment Intelligence" />

                {/* Interactive Pune Portfolio Explorer */}
                <section className="rounded-3xl bg-white border border-gray-200 p-6 sm:p-10 shadow-sm space-y-6">
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                        <div>
                            <h2 className="text-2xl sm:text-3xl font-bold text-[#202124]">
                                All {KOLTE_PATIL_PUNE_PORTFOLIO.length} Kolte Patil Projects Across Pune
                            </h2>
                            <p className="text-sm text-[#5F6368] mt-1">
                                Filter by Pune regional zone, asset class (Township, 24K Luxury, Residential, Row Houses, Commercial), or RERA ID.
                            </p>
                        </div>

                        <div className="relative w-full lg:w-80">
                            <Search size={16} className="absolute left-3.5 top-3 text-gray-400" />
                            <input
                                type="search"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search Baner, Kharadi, 24K, Kiwale..."
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F8F9FA] border border-gray-300 text-sm text-[#202124] focus:outline-none focus:border-gray-700"
                            />
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {ZONE_FILTERS.map((zone) => (
                            <button
                                key={zone}
                                type="button"
                                onClick={() => setZoneFilter(zone)}
                                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                                    zoneFilter === zone
                                        ? 'bg-[#151822] text-white'
                                        : 'bg-[#F1F3F4] text-[#3C4043] hover:bg-gray-200'
                                }`}
                            >
                                {zone}
                            </button>
                        ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {ASSET_FILTERS.map((asset) => (
                            <button
                                key={asset}
                                type="button"
                                onClick={() => setAssetFilter(asset)}
                                className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                                    assetFilter === asset
                                        ? 'border-[#151822] bg-amber-50 text-[#202124]'
                                        : 'border-gray-200 bg-white text-[#5F6368] hover:border-gray-400'
                                }`}
                            >
                                {asset}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {filteredPortfolio.map((proj) => (
                            <article
                                key={proj.id}
                                id={proj.id}
                                className="rounded-2xl border border-gray-200 bg-[#F8F9FA] p-5 flex flex-col justify-between gap-4 hover:border-gray-400 transition-colors"
                            >
                                <div className="space-y-2.5">
                                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider">
                                        <span className="text-amber-800">{proj.zone}</span>
                                        <span className="px-2 py-0.5 rounded bg-white border border-gray-200 text-[#3C4043]">
                                            {proj.assetType}
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-bold text-[#202124] leading-snug">{proj.name}</h3>
                                    <p className="text-xs font-semibold text-[#5F6368] flex items-center gap-1.5">
                                        <MapPin size={13} className="shrink-0" /> {proj.microMarket}
                                    </p>
                                    <p className="text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-1.5">
                                        {proj.configurations}
                                    </p>
                                    <p className="text-xs text-[#4B5563] leading-relaxed">{proj.summary}</p>
                                </div>

                                <div className="space-y-2 pt-3 border-t border-gray-200">
                                    {proj.verifiedRera && (
                                        <div className="text-[11px] font-mono text-[#202124] flex items-center gap-1">
                                            <ShieldCheck size={13} className="text-emerald-700 shrink-0" />
                                            <span className="truncate">RERA: {proj.verifiedRera}</span>
                                        </div>
                                    )}
                                    <p className="text-[11px] text-[#5F6368]">{proj.verificationNote}</p>
                                    <Link
                                        to={proj.recommendedPath}
                                        className="inline-flex items-center gap-1 text-xs font-bold text-[#151822] hover:underline"
                                    >
                                        Inspect Dossier &amp; Specs <ArrowUpRight size={14} />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Pune Infrastructure Linkage */}
                <section className="rounded-3xl bg-white border border-gray-200 p-6 sm:p-10 shadow-sm space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <h2 className="text-2xl sm:text-3xl font-bold text-[#202124]">
                                Pune Infrastructure Catalysts Powering Kolte Patil Developments
                            </h2>
                            <p className="text-sm text-[#5F6368] mt-1">
                                How Pune Metro Lines 1–3, PMRDA 110m Ring Road, and Expressway Missing Link raise livability across Pune corridors.
                            </p>
                        </div>
                        <Link
                            to="/pune-real-estate-infrastructure"
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#151822] text-white text-xs font-bold hover:opacity-90 shrink-0"
                        >
                            Full Pune Infrastructure Guide <ArrowUpRight size={14} />
                        </Link>
                    </div>

                    <div className="overflow-x-auto rounded-2xl border border-gray-200">
                        <table className="w-full text-left text-xs sm:text-sm border-collapse">
                            <thead>
                                <tr className="bg-[#151822] text-white">
                                    <th className="p-3.5">Infrastructure Project</th>
                                    <th className="p-3.5">Corridor</th>
                                    <th className="p-3.5">Connected Kolte Patil Assets</th>
                                    <th className="p-3.5">Commute / Value Impact</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {PUNE_INFRASTRUCTURE_PROJECTS.map((inf) => (
                                    <tr key={inf.id} className="hover:bg-gray-50">
                                        <td className="p-3.5 font-bold text-[#202124]">{inf.name}</td>
                                        <td className="p-3.5 text-[#4B5563]">{inf.corridor}</td>
                                        <td className="p-3.5 text-[#202124] font-medium">{inf.connectedKoltePatilProjects.join(', ')}</td>
                                        <td className="p-3.5 text-emerald-800 font-semibold">{inf.commuteImpact}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Life Republic Precincts Matrix */}
                <section className="rounded-3xl bg-white border border-gray-200 p-6 sm:p-10 shadow-sm space-y-6">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#202124]">
                        Internal Sectors &amp; Avenues Inside Kolte Patil Life Republic (R1–R34)
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {LIFE_REPUBLIC_PRECINCTS.map((pr) => (
                            <Link
                                key={pr.slug}
                                to={pr.targetPath}
                                className="rounded-2xl border border-gray-200 bg-[#F8F9FA] p-4 hover:border-gray-500 transition-colors space-y-1.5"
                            >
                                <div className="text-xs font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1">
                                    <Layers size={12} /> {pr.mappedSectors}
                                </div>
                                <h3 className="font-bold text-sm text-[#202124]">{pr.term}</h3>
                                <p className="text-xs text-[#5F6368]">{pr.primaryClusters.join(', ')}</p>
                            </Link>
                        ))}
                    </div>
                </section>

                {/* Regional Hubs Links */}
                <section className="rounded-3xl bg-[#151822] text-white p-8 sm:p-10 space-y-6">
                    <h2 className="text-2xl font-bold">Compare Configurations Across All 67 Pune Micro-Markets</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Link to="/2-bhk-flats-in-pune" className="rounded-2xl bg-white/5 border border-white/15 p-5 hover:bg-white/10 transition-colors">
                            <div className="text-xs font-bold uppercase text-amber-300 mb-1">From ₹78L* · Smart Living</div>
                            <div className="text-lg font-bold flex items-center justify-between">
                                2 BHK Flats in Pune <ArrowUpRight size={16} />
                            </div>
                        </Link>
                        <Link to="/3-bhk-flats-in-pune" className="rounded-2xl bg-white/5 border border-white/15 p-5 hover:bg-white/10 transition-colors">
                            <div className="text-xs font-bold uppercase text-amber-300 mb-1">₹92L* – ₹2.25Cr* · Sky Towers</div>
                            <div className="text-lg font-bold flex items-center justify-between">
                                3 BHK Flats in Pune <ArrowUpRight size={16} />
                            </div>
                        </Link>
                        <Link to="/4-bhk-flats-in-pune" className="rounded-2xl bg-white/5 border border-white/15 p-5 hover:bg-white/10 transition-colors">
                            <div className="text-xs font-bold uppercase text-amber-300 mb-1">24K Villas, Plots &amp; 4 BHK</div>
                            <div className="text-lg font-bold flex items-center justify-between">
                                4 BHK &amp; Villas in Pune <ArrowUpRight size={16} />
                            </div>
                        </Link>
                    </div>
                    <div className="flex flex-wrap gap-3 text-xs text-white/75 pt-2">
                        {PUNE_ZONE_SUMMARIES.map((z) => (
                            <span key={z.slug} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10">
                                <CheckCircle2 size={12} className="text-emerald-400" /> {z.zone} ({z.reportSlug.includes('37') ? 'West/PCMC Report' : 'East/South Report'})
                            </span>
                        ))}
                        <Link to="/locations-directory" className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-400 text-black font-bold">
                            <Compass size={12} /> Open Full 67-Locality Atlas
                        </Link>
                    </div>
                </section>

                <EcosystemDirectory theme="light" />
            </div>
        </div>
    );
};

export default KoltePatilPunePortfolio;
