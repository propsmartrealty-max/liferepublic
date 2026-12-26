import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Building2, Compass, Layers, MapPin, Search, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { SEO } from '../components/seo/SEO';
import { SERPDirectAnswerCard } from '../components/seo/SERPDirectAnswerCard';
import { EditorialTrustBanner } from '../components/seo/EditorialTrustBanner';
import {
    detectBhkConfigIntent,
    GOOGLE_HELPFUL_CONTENT_GUARDRAILS,
    KOLTE_PATIL_PUNE_PORTFOLIO,
    LIFE_REPUBLIC_PRECINCTS,
    normalizeRealEstateQuery,
    PUNE_67_MICRO_MARKETS,
    PUNE_TYPOLOGY_HUBS,
    PUNE_ZONE_SUMMARIES,
    type KoltePatilPuneProject,
    type PuneRegionalZone,
} from '../data/pune-real-estate-strategy';
import { ALL_ECOSYSTEM_PROJECTS } from '../data/ecosystem-content';

const ZONE_OPTIONS: ('All Zones' | PuneRegionalZone)[] = [
    'All Zones',
    'Pune West',
    'PCMC',
    'Pune East',
    'Pune South',
    'Pune North & Central',
];

const ASSET_OPTIONS: ('All Assets' | KoltePatilPuneProject['assetType'])[] = [
    'All Assets',
    'Township',
    'Residential',
    'Row houses',
    'Commercial',
];

const LocationsDirectory: React.FC = () => {
    const [selectedZone, setSelectedZone] = useState<'All Zones' | PuneRegionalZone>('All Zones');
    const [selectedAsset, setSelectedAsset] = useState<'All Assets' | KoltePatilPuneProject['assetType']>('All Assets');
    const [searchTerm, setSearchTerm] = useState('');

    const detectedBhk = useMemo(() => detectBhkConfigIntent(searchTerm), [searchTerm]);

    const filteredMicroMarkets = useMemo(() => {
        const cleanQuery = normalizeRealEstateQuery(searchTerm)
            .replace(/\b\d+(?:\.\d+)?\s*bhk\b/g, '')
            .replace(/\b(in|near|pune|flats|flat|homes|apartment|apartments)\b/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
        return PUNE_67_MICRO_MARKETS.filter((item) => {
            const matchesZone = selectedZone === 'All Zones' || item.zone === selectedZone;
            const matchesSearch =
                !cleanQuery ||
                `${item.name} ${item.zone} ${item.demandAnchor} ${item.koltePatilTouchpoints.join(' ')}`
                    .toLowerCase()
                    .includes(cleanQuery);
            return matchesZone && matchesSearch;
        });
    }, [selectedZone, searchTerm]);

    const groupedByZone = useMemo(() => {
        return PUNE_ZONE_SUMMARIES.filter((z) => selectedZone === 'All Zones' || z.zone === selectedZone)
            .map((summary) => ({
                ...summary,
                localities: filteredMicroMarkets.filter((m) => m.zone === summary.zone),
            }))
            .filter((group) => group.localities.length > 0);
    }, [filteredMicroMarkets, selectedZone]);

    const filteredPortfolio = useMemo(() => {
        const cleanQuery = normalizeRealEstateQuery(searchTerm)
            .replace(/\b\d+(?:\.\d+)?\s*bhk\b/g, '')
            .replace(/\b(in|near|pune|flats|flat|homes|apartment|apartments)\b/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
        return KOLTE_PATIL_PUNE_PORTFOLIO.filter((proj) => {
            const matchesAsset = selectedAsset === 'All Assets' || proj.assetType === selectedAsset;
            const matchesZone = selectedZone === 'All Zones' || proj.zone === selectedZone;
            const matchesSearch =
                !cleanQuery ||
                `${proj.name} ${proj.microMarket} ${proj.configurations} ${proj.zone}`.toLowerCase().includes(cleanQuery) ||
                (detectedBhk ? proj.configurations.toLowerCase().includes(detectedBhk.replace('bhk', ' ')) : true);
            return matchesAsset && matchesZone && matchesSearch;
        });
    }, [selectedAsset, selectedZone, searchTerm, detectedBhk]);

    const directorySchema: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Pune Real Estate Micro-Market & Kolte Patil Portfolio Atlas (2026)',
        description:
            'Comprehensive, zero-spam Pune real estate micro-market benchmark covering 67 Pune localities across 5 regional zones, 16 Life Republic RERA sectors, 14 township precincts, and 24 external Pune Kolte-Patil developments.',
        url: 'https://life-republic.in/locations-directory',
        numberOfItems: PUNE_67_MICRO_MARKETS.length + KOLTE_PATIL_PUNE_PORTFOLIO.length,
    };

    return (
        <div className="min-h-screen bg-[#F8F9FA] text-[#202124] pt-6 pb-20">
            <SEO
                title="Pune Micro-Markets & Kolte Patil Portfolio Atlas | 2026"
                description="Explore all 67 Pune real estate micro-markets (Pune West, PCMC, East, South, Central), 14 Life Republic precincts, and Kolte-Patil Pune residential & commercial assets with MahaRERA verification."
                keywords="Pune real estate micro markets, Kolte Patil Pune projects, Life Republic Hinjewadi sectors, Pune West PCMC East South property atlas, 24K Pune luxury"
                canonical="/locations-directory"
                schema={[directorySchema]}
                breadcrumbItems={[
                    { name: 'Home', item: '/' },
                    { name: 'Pune Micro-Market & Portfolio Atlas', item: '/locations-directory' },
                ]}
            />

            <div className="container mx-auto px-4 max-w-7xl space-y-12">
                {/* Header */}
                <header className="max-w-4xl mx-auto text-center space-y-4">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold uppercase tracking-wider">
                        <Compass size={14} />
                        <span>Verified Pune Real Estate Intelligence (2026)</span>
                    </div>
                    <h1 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-[#202124]">
                        Pune Real Estate Micro-Market &amp; Kolte Patil Portfolio Atlas
                    </h1>
                    <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
                        Zero doorway spam. Explore structured, verifiable data across{' '}
                        <strong>67 Pune micro-markets</strong> (Pune West, PCMC, Pune East, Pune South &amp; North/Central),{' '}
                        <strong>14 Life Republic precincts</strong>, and <strong>Kolte-Patil’s entire Pune portfolio</strong>{' '}
                        across townships, 24K luxury towers, and commercial hubs.
                    </p>
                </header>

                {/* KPI Strip */}
                <section aria-label="Pune Strategy Coverage Summary" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                        { label: 'Pune Micro-Markets', value: '67 Localities', detail: '5 Regional Corridors' },
                        { label: 'Life Republic Township', value: '16 RERA Sectors', detail: '390+ Acres · 2 BHK+ (No 1 BHK)' },
                        { label: 'Life Republic Precincts', value: '14 Sectors & Avenues', detail: 'R7–R34 & 1st–22nd Ave' },
                        { label: 'Pune Portfolio Assets', value: `${KOLTE_PATIL_PUNE_PORTFOLIO.length} Entries`, detail: '24K, Residential & Commercial' },
                    ].map((stat) => (
                        <div key={stat.label} className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 block">
                                {stat.label}
                            </span>
                            <span className="text-2xl font-bold text-[#202124] mt-1 block">{stat.value}</span>
                            <span className="text-xs text-[#5F6368] mt-1 block">{stat.detail}</span>
                        </div>
                    ))}
                </section>

                <SERPDirectAnswerCard
                    theme="light"
                    question="How Do Pune’s 5 Real Estate Corridors & Kolte-Patil Developments Compare in 2026?"
                    answer="West Pune (22 micro-markets anchored by Hinjewadi Phases 1–3, Marunji, Wakad, Baner & Bavdhan) leads IT employment absorption via the 390-acre Kolte Patil Life Republic township (2–4 BHK homes & row villas from ₹78L*–₹79L*) and 24K luxury developments. PCMC (15 belts) excels for Expressway and MIDC commutes via Little Earth (Kiwale) and Crown (Moshi), while Pune East (Kharadi EON IT, Wagholi IVY/Tuscan, City Vista Commercial) and Pune South/Central (The Reserve, Three Jewels Moonstone, Centria) serve eastern tech and residential end-users."
                    facts={[
                        { label: 'Active Flagship', value: 'Life Republic (390+ Acres)' },
                        { label: 'Life Republic Entry', value: '2 BHK ₹78L*–₹79L* (Zero 1 BHK)' },
                        { label: 'Commercial Hubs', value: 'City Vista · City Avenue · Florence' },
                        { label: 'Compliance Policy', value: 'Zero Doorway Spam · Verified RERA' },
                    ]}
                    pros={[
                        'All 67 Pune micro-markets evaluated by actual transit, employment hubs, and township civic infra',
                        'Clear separation between active Life Republic RERA IDs and citywide Kolte-Patil portfolio references',
                    ]}
                    considerations={[
                        'External Pune developments require individual phase & MahaRERA verification before booking',
                    ]}
                    primaryCta={{ label: 'Explore All 16 Life Republic Sectors', to: '/projects' }}
                    secondaryCta={{
                        label: 'Read West & PCMC 37-Locality Report',
                        to: '/market-reports/pune-west-pcmc-37-micro-market-real-estate-outlook-2026',
                    }}
                />

                {/* Section 1: Life Republic 14 Precincts & Avenues */}
                <section aria-label="Life Republic Precincts and Avenues" className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200 pb-5">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-amber-800 block mb-1">
                                Internal Township Architecture · Survey No. 74 Marunji
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-bold text-[#202124]">
                                All 14 Kolte Patil Life Republic Sectors, Avenues &amp; Corridors
                            </h2>
                        </div>
                        <Link
                            to="/artifacts/life-republic-all-precincts-sectors-avenues-directory-2026"
                            className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-800 hover:underline shrink-0"
                        >
                            <span>Full Precinct Mapping Dossier</span>
                            <ArrowUpRight size={16} />
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {LIFE_REPUBLIC_PRECINCTS.map((precinct) => (
                            <Link
                                key={precinct.slug}
                                to={precinct.targetPath}
                                className="group border border-gray-200 hover:border-amber-600 rounded-2xl p-4 bg-[#F8F9FA]/70 hover:bg-amber-50/40 transition-all flex flex-col justify-between gap-2"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="font-bold text-base text-[#202124] group-hover:text-amber-800">
                                            {precinct.term}
                                        </span>
                                        <ArrowUpRight size={16} className="text-gray-400 group-hover:text-amber-700 shrink-0" />
                                    </div>
                                    <span className="text-xs font-semibold text-amber-800 block mt-0.5">
                                        {precinct.mappedSectors}
                                    </span>
                                    <p className="text-xs text-[#4B5563] mt-2 leading-relaxed">{precinct.description}</p>
                                </div>
                                <span className="text-[11px] font-semibold text-[#374151] pt-2 border-t border-gray-200/80">
                                    Clusters: {precinct.primaryClusters.join(', ')}
                                </span>
                            </Link>
                        ))}
                    </div>
                </section>

                {/* Interactive Filter Controls */}
                <section aria-label="Filter Pune Micro-Markets and Kolte Patil Projects" className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm space-y-5">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="relative flex-1 max-w-xl">
                            <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                            <input
                                type="search"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Filter 67 Pune localities or projects (e.g., Baner, Kharadi, Little Earth, 24K, Kiwale, R7)..."
                                aria-label="Filter Pune localities and projects"
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 bg-[#F8F9FA] text-sm text-[#202124] focus:outline-none focus:ring-2 focus:ring-amber-600"
                            />
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {ZONE_OPTIONS.map((z) => (
                                <button
                                    key={z}
                                    type="button"
                                    onClick={() => setSelectedZone(z)}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                        selectedZone === z
                                            ? 'bg-[#202124] text-white'
                                            : 'bg-gray-100 text-[#374151] hover:bg-gray-200'
                                    }`}
                                >
                                    {z}
                                </button>
                            ))}
                        </div>
                    </div>
                    {detectedBhk && (
                        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="text-xs text-[#202124]">
                                <strong>{PUNE_TYPOLOGY_HUBS[detectedBhk].shortLabel}:</strong> Showing Pune micro-markets &amp; Life Republic{' '}
                                {detectedBhk.replace('bhk', ' BHK')} clusters ({PUNE_TYPOLOGY_HUBS[detectedBhk].priceBand}).
                            </div>
                            <Link
                                to={PUNE_TYPOLOGY_HUBS[detectedBhk].path}
                                className="px-3.5 py-1.5 rounded-lg bg-[#202124] text-white text-xs font-bold shrink-0 hover:bg-amber-800 transition-colors"
                            >
                                Open Dedicated {detectedBhk.replace('bhk', ' BHK')} in Pune Hub →
                            </Link>
                        </div>
                    )}
                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-gray-100">
                        <span className="text-xs font-bold text-[#5F6368] mr-2 flex items-center gap-1">
                            <Layers size={14} /> Portfolio Asset Filter:
                        </span>
                        {ASSET_OPTIONS.map((asset) => (
                            <button
                                key={asset}
                                type="button"
                                onClick={() => setSelectedAsset(asset)}
                                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                                    selectedAsset === asset
                                        ? 'bg-amber-700 text-white'
                                        : 'bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100'
                                }`}
                            >
                                {asset}
                            </button>
                        ))}
                    </div>
                </section>

                {/* Section 2: Kolte Patil Pune Portfolio (24 Projects + Commercial) */}
                <section aria-label="Kolte Patil Pune Portfolio Matrix" className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200 pb-5">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-amber-800 block mb-1">
                                Citywide Developer Footprint · Residential &amp; Commercial
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-bold text-[#202124]">
                                Kolte-Patil Pune Portfolio Matrix ({filteredPortfolio.length} Matching Assets)
                            </h2>
                        </div>
                        <Link
                            to="/artifacts/kolte-patil-pune-real-estate-portfolio-24k-townships-commercial"
                            className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-800 hover:underline shrink-0"
                        >
                            <span>Open Full Portfolio Research Artifact</span>
                            <ArrowUpRight size={16} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {filteredPortfolio.map((proj) => (
                            <article
                                key={proj.id}
                                className="border border-gray-200 rounded-2xl p-5 bg-[#F8F9FA]/60 flex flex-col justify-between gap-3"
                            >
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-900 text-[11px] font-bold">
                                            {proj.assetType}
                                        </span>
                                        <span className="text-[11px] font-semibold text-[#5F6368]">{proj.zone}</span>
                                    </div>
                                    <h3 className="text-lg font-bold text-[#202124]">{proj.name}</h3>
                                    <p className="text-xs font-semibold text-amber-900 flex items-center gap-1">
                                        <MapPin size={13} /> {proj.microMarket}
                                    </p>
                                    <p className="text-xs text-[#374151] leading-relaxed">{proj.summary}</p>
                                </div>
                                <div className="pt-3 border-t border-gray-200 space-y-2 text-xs">
                                    <div>
                                        <strong className="text-[#202124]">Config Notes:</strong>{' '}
                                        <span className="text-[#4B5563]">{proj.configurations}</span>
                                    </div>
                                    <div className="text-[11px] text-[#5F6368]">
                                        {proj.verifiedRera ? `MahaRERA: ${proj.verifiedRera}. ` : ''}
                                        {proj.verificationNote}
                                    </div>
                                    <Link
                                        to={proj.recommendedPath}
                                        className="inline-flex items-center gap-1 font-bold text-amber-800 hover:underline pt-1"
                                    >
                                        <span>View Corridor &amp; Verification Guide</span>
                                        <ArrowUpRight size={14} />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Section 3: All 67 Pune Micro-Markets Grouped by Zone */}
                <section aria-label="67 Pune Micro-Markets Regional Atlas" className="space-y-8">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-amber-800 block mb-1">
                                Complete Pune Geography · {filteredMicroMarkets.length} of 67 Micro-Markets Shown
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-bold text-[#202124]">
                                Pune Regional Micro-Market Encyclopedia
                            </h2>
                        </div>
                        <div className="flex flex-wrap gap-3 text-xs font-bold">
                            <Link
                                to="/market-reports/pune-west-pcmc-37-micro-market-real-estate-outlook-2026"
                                className="px-3.5 py-2 rounded-xl bg-white border border-gray-300 text-[#202124] hover:border-amber-600"
                            >
                                West &amp; PCMC 37-Locality Report →
                            </Link>
                            <Link
                                to="/market-reports/pune-east-south-central-30-micro-market-corridors-report-2026"
                                className="px-3.5 py-2 rounded-xl bg-white border border-gray-300 text-[#202124] hover:border-amber-600"
                            >
                                East, South &amp; Central 30-Locality Report →
                            </Link>
                        </div>
                    </div>

                    {groupedByZone.map((group) => (
                        <div key={group.slug} className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                            <div className="border-b border-gray-200 pb-5 space-y-2">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                                    <h3 className="text-xl sm:text-2xl font-bold text-[#202124] flex items-center gap-2">
                                        <Building2 size={22} className="text-amber-700 shrink-0" />
                                        <span>{group.headline}</span>
                                    </h3>
                                    <Link
                                        to={`/market-reports/${group.reportSlug}`}
                                        className="text-xs font-bold text-amber-800 hover:underline shrink-0"
                                    >
                                        Read {group.articleTitle} →
                                    </Link>
                                </div>
                                <p className="text-sm text-[#4B5563]">{group.subheadline}</p>
                                <div className="flex flex-wrap gap-2 pt-2">
                                    {group.growthDrivers.map((drv) => (
                                        <span
                                            key={drv}
                                            className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200"
                                        >
                                            <CheckCircle2 size={12} className="text-emerald-700 shrink-0" />
                                            {drv}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                                    <thead>
                                        <tr className="border-b border-gray-200 text-[#202124] bg-[#F8F9FA]">
                                            <th className="py-3 px-3 font-bold">Micro-Market</th>
                                            <th className="py-3 px-3 font-bold">Demand Anchor</th>
                                            <th className="py-3 px-3 font-bold">Infrastructure &amp; Transit</th>
                                            <th className="py-3 px-3 font-bold">Vs Life Republic (Hinjewadi)</th>
                                            <th className="py-3 px-3 font-bold">Kolte-Patil Touchpoints</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {group.localities.map((loc) => (
                                            <tr key={loc.id} id={loc.id} className="hover:bg-amber-50/30 align-top">
                                                <td className="py-3 px-3 font-bold text-[#202124] whitespace-nowrap">
                                                    {loc.name}
                                                </td>
                                                <td className="py-3 px-3 text-[#374151]">{loc.demandAnchor}</td>
                                                <td className="py-3 px-3 text-[#4B5563]">{loc.infrastructureProfile}</td>
                                                <td className="py-3 px-3 text-[#374151] whitespace-nowrap">
                                                    {loc.commuteVsLifeRepublic}
                                                </td>
                                                <td className="py-3 px-3 text-amber-900 font-medium">
                                                    {loc.koltePatilTouchpoints.join(' · ')}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ))}
                </section>

                {/* Active Life Republic Clusters Cross-Link Strip */}
                <section aria-label="Active Life Republic Cluster Links" className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-5">
                    <h2 className="text-xl sm:text-2xl font-bold text-[#202124]">
                        Explore All 16 Active &amp; Completed Life Republic Township Clusters
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {ALL_ECOSYSTEM_PROJECTS.map((cluster) => (
                            <Link
                                key={cluster.id}
                                to={`/projects/${cluster.slug}`}
                                className="p-3.5 rounded-xl border border-gray-200 hover:border-amber-600 bg-[#F8F9FA]/70 flex items-center justify-between gap-2 text-xs font-bold text-[#202124] hover:text-amber-800 transition-all"
                            >
                                <span>
                                    {cluster.name} ({cluster.sector}) · {cluster.price}
                                </span>
                                <ArrowUpRight size={14} className="shrink-0" />
                            </Link>
                        ))}
                    </div>
                </section>

                {/* Google Helpful Content & Anti-Spam Policy Guardrails */}
                <section aria-label="Content Quality & MahaRERA Standards" className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
                    <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                        <ShieldCheck size={18} />
                        <span>Google Helpful Content, Anti-Spam &amp; MahaRERA Disclosure Standards</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {GOOGLE_HELPFUL_CONTENT_GUARDRAILS.map((g) => (
                            <div key={g.rule} className="p-4 rounded-2xl bg-[#F8F9FA] border border-gray-200 space-y-1.5">
                                <h3 className="text-sm font-bold text-[#202124]">{g.rule}</h3>
                                <p className="text-xs text-[#4B5563] leading-relaxed">{g.detail}</p>
                            </div>
                        ))}
                    </div>
                    <div className="flex flex-wrap gap-4 pt-2 text-xs font-bold text-amber-800">
                        <Link to="/editorial-policy" className="hover:underline">Editorial &amp; Verification Policy →</Link>
                        <Link to="/faqs/pune-micro-markets-west-east-south-pcmc" className="hover:underline">Pune Micro-Markets FAQ →</Link>
                        <Link to="/faqs/kolte-patil-pune-portfolio-and-life-republic-precincts" className="hover:underline">Pune Portfolio &amp; Precincts FAQ →</Link>
                        <Link to="/media-center/pune-real-estate-micro-market-master-guide-west-east-south-pcmc" className="hover:underline">Pune Master Editorial Guide →</Link>
                    </div>
                </section>

                <EditorialTrustBanner />
            </div>
        </div>
    );
};

export default LocationsDirectory;
