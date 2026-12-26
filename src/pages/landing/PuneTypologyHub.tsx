import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Building2, Compass, Layers, MapPin, Search, ShieldCheck } from 'lucide-react';
import { SEO } from '../../components/seo/SEO';
import { SERPDirectAnswerCard } from '../../components/seo/SERPDirectAnswerCard';
import { EditorialTrustBanner } from '../../components/seo/EditorialTrustBanner';
import { EcosystemDirectory } from '../../components/seo/EcosystemDirectory';
import { CostSheetClusterMatcher } from '../../components/tools/CostSheetClusterMatcher';
import { ALL_ECOSYSTEM_PROJECTS } from '../../data/ecosystem-content';
import {
    PUNE_67_MICRO_MARKETS,
    PUNE_TYPOLOGY_HUBS,
    PUNE_ZONE_SUMMARIES,
    type PuneRegionalZone,
} from '../../data/pune-real-estate-strategy';

interface PuneTypologyHubProps {
    bhk: '2bhk' | '3bhk' | '4bhk';
}

const ZONES: ('All Zones' | PuneRegionalZone)[] = [
    'All Zones',
    'Pune West',
    'PCMC',
    'Pune East',
    'Pune South',
    'Pune North & Central',
];

export const PuneTypologyHub: React.FC<PuneTypologyHubProps> = ({ bhk }) => {
    const config = PUNE_TYPOLOGY_HUBS[bhk];
    const [selectedZone, setSelectedZone] = useState<'All Zones' | PuneRegionalZone>('All Zones');
    const [localityFilter, setLocalityFilter] = useState('');

    const lifeRepublicMatches = useMemo(
        () =>
            config.lifeRepublicClusterIds
                .map((id) => ALL_ECOSYSTEM_PROJECTS.find((p) => p.id === id))
                .filter((p): p is (typeof ALL_ECOSYSTEM_PROJECTS)[number] => Boolean(p)),
        [config.lifeRepublicClusterIds]
    );

    const filteredMarkets = useMemo(() => {
        const q = localityFilter.trim().toLowerCase();
        return PUNE_67_MICRO_MARKETS.filter((m) => {
            const matchesZone = selectedZone === 'All Zones' || m.zone === selectedZone;
            const matchesText =
                !q ||
                `${m.name} ${m.zone} ${m.demandAnchor} ${m.koltePatilTouchpoints.join(' ')}`.toLowerCase().includes(q);
            return matchesZone && matchesText;
        });
    }, [selectedZone, localityFilter]);

    const groupedByZone = useMemo(
        () =>
            PUNE_ZONE_SUMMARIES.filter((z) => selectedZone === 'All Zones' || z.zone === selectedZone)
                .map((summary) => ({
                    ...summary,
                    localities: filteredMarkets.filter((m) => m.zone === summary.zone),
                }))
                .filter((g) => g.localities.length > 0),
        [filteredMarkets, selectedZone]
    );

    const bhkTagForMatcher = bhk === '2bhk' ? '2 BHK' : bhk === '3bhk' ? '3 BHK' : '4 BHK';

    const schemas: Record<string, unknown>[] = [
        {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            '@id': `https://life-republic.in${config.path}#collection`,
            name: config.h1,
            description: config.seoDescription,
            url: `https://life-republic.in${config.path}`,
            numberOfItems: lifeRepublicMatches.length + config.externalPortfolioHighlights.length,
        },
        {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            '@id': `https://life-republic.in${config.path}#faq`,
            mainEntity: config.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: faq.answer,
                },
            })),
        },
    ];

    return (
        <div className="min-h-screen bg-[#F8F9FA] text-[#202124] pt-6 pb-16">
            <SEO
                title={config.seoTitle}
                description={config.seoDescription}
                keywords={`${bhkTagForMatcher} flats in pune, ${bhkTagForMatcher} in pune west, kolte patil life republic ${bhkTagForMatcher}, ${bhkTagForMatcher} in hinjewadi wakad baner kharadi`}
                canonical={config.path}
                schema={schemas}
                breadcrumbItems={[
                    { name: 'Home', item: '/' },
                    { name: 'Pune Atlas', item: '/locations-directory' },
                    { name: config.shortLabel, item: config.path },
                ]}
            />

            <div className="container mx-auto px-4 max-w-7xl space-y-12">
                {/* Hero Header */}
                <header className="max-w-4xl mx-auto text-center space-y-4">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold uppercase tracking-wider">
                        <Compass size={14} />
                        <span>Pune-Wide {bhkTagForMatcher} Market Benchmark · 67 Localities</span>
                    </div>
                    <h1 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-[#202124]">
                        {config.h1}
                    </h1>
                    <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">{config.heroSummary}</p>

                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                        <Link
                            to="/2-bhk-flats-in-pune"
                            className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                                bhk === '2bhk'
                                    ? 'bg-[#202124] text-white border-[#202124]'
                                    : 'bg-white text-[#202124] border-gray-300 hover:border-amber-600'
                            }`}
                        >
                            2 BHK in Pune Hub
                        </Link>
                        <Link
                            to="/3-bhk-flats-in-pune"
                            className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                                bhk === '3bhk'
                                    ? 'bg-[#202124] text-white border-[#202124]'
                                    : 'bg-white text-[#202124] border-gray-300 hover:border-amber-600'
                            }`}
                        >
                            3 BHK in Pune Hub
                        </Link>
                        <Link
                            to="/4-bhk-flats-in-pune"
                            className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                                bhk === '4bhk'
                                    ? 'bg-[#202124] text-white border-[#202124]'
                                    : 'bg-white text-[#202124] border-gray-300 hover:border-amber-600'
                            }`}
                        >
                            4 BHK &amp; Villas in Pune Hub
                        </Link>
                        <Link
                            to="/locations-directory"
                            className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-100 text-amber-950 border border-amber-300 hover:bg-amber-200 transition-all"
                        >
                            All 67 Pune Localities Atlas →
                        </Link>
                    </div>
                </header>

                {/* KPI Grid */}
                <section aria-label="Pune Typology Key Specs" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 block">Configuration</span>
                        <span className="text-xl font-bold text-[#202124] mt-1 block">{bhkTagForMatcher} Pune Guide</span>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 block">Township Price Band</span>
                        <span className="text-xl font-bold text-[#202124] mt-1 block">{config.priceBand}</span>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 block">RERA Carpet Spectrum</span>
                        <span className="text-xl font-bold text-[#202124] mt-1 block">{config.carpetBand}</span>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 block">Micro-Market Scope</span>
                        <span className="text-xl font-bold text-[#202124] mt-1 block">All 67 Pune Localities</span>
                    </div>
                </section>

                <SERPDirectAnswerCard
                    theme="light"
                    question={config.answerQuestion}
                    answer={config.answerText}
                    facts={[
                        { label: 'Life Republic Anchor', value: config.priceBand },
                        { label: 'Carpet Sizing', value: config.carpetBand },
                        { label: 'Township Scale', value: '390+ Acres · Marunji–Hinjewadi' },
                        { label: 'Pune Coverage', value: 'West, PCMC, East, South & Central' },
                    ]}
                    pros={[
                        '150-ft internal Spine Road, Anisha Global School, and 2.5 MLD water treatment inside Life Republic gates',
                        'MahaRERA verified clusters alongside citywide Kolte-Patil Pune portfolio alternatives',
                    ]}
                    considerations={[
                        'Verify active tower inventory and exact MahaRERA numbers before executing an allotment',
                    ]}
                    primaryCta={{ label: 'Schedule Township Tour & Cost Sheet', to: '/life-republic-sales-office-hinjewadi' }}
                    secondaryCta={{ label: `Compare All ${bhkTagForMatcher} Township Sectors`, to: bhk === '2bhk' ? '/2-bhk-flats-in-hinjewadi' : bhk === '3bhk' ? '/3-bhk-flats-in-hinjewadi' : '/4-bhk-flats-in-hinjewadi' }}
                />

                {/* Matching Life Republic Flagship Clusters */}
                <section aria-label="Matching Kolte Patil Life Republic Clusters" className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200 pb-4">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-amber-800 block mb-1">
                                390-Acre Integrated Township Flagships · Hinjewadi–Marunji
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-bold text-[#202124]">
                                Verified {bhkTagForMatcher} Clusters Inside Kolte Patil Life Republic
                            </h2>
                        </div>
                        <Link to="/projects" className="text-sm font-bold text-amber-800 hover:underline shrink-0">
                            Compare All 16 Township Sectors →
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                        {lifeRepublicMatches.map((cluster) => (
                            <Link
                                key={cluster.id}
                                to={`/projects/${cluster.slug}`}
                                className="group border border-gray-200 hover:border-amber-600 rounded-2xl p-5 bg-[#F8F9FA]/70 flex flex-col justify-between gap-3 transition-all"
                            >
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between text-[11px] font-bold text-amber-800">
                                        <span>{cluster.sector}</span>
                                        <span>{cluster.status}</span>
                                    </div>
                                    <h3 className="text-lg font-bold text-[#202124] group-hover:text-amber-800">
                                        {cluster.name}
                                    </h3>
                                    <p className="text-xs text-[#4B5563]">{cluster.typologyLabel} · {cluster.carpetRange}</p>
                                    <p className="text-base font-bold text-[#202124]">{cluster.price}</p>
                                </div>
                                <div className="pt-3 border-t border-gray-200 text-[11px] text-[#5F6368] space-y-1">
                                    <div className="font-mono">RERA: {cluster.rera}</div>
                                    <div className="flex items-center justify-between font-bold text-amber-800 pt-1">
                                        <span>Possession: {cluster.possession}</span>
                                        <ArrowUpRight size={14} />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>

                {/* Other Pune Micro-Market Kolte Patil Options */}
                <section aria-label="Kolte Patil Pune Portfolio Alternatives" className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-amber-800 block mb-1">
                            Citywide Kolte-Patil Developments Across Pune
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-[#202124]">
                            Sibling {bhkTagForMatcher} Projects Across Pune West, PCMC, East &amp; South
                        </h2>
                        <p className="text-xs text-[#5F6368] mt-1">
                            Portfolio reference across Kolte-Patil Pune corridors. Verify active phase availability &amp; MahaRERA on{' '}
                            <Link to="/artifacts/kolte-patil-pune-real-estate-portfolio-24k-townships-commercial" className="text-amber-800 font-semibold hover:underline">
                                our Pune Portfolio Atlas
                            </Link>.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {config.externalPortfolioHighlights.map((ext) => (
                            <div key={ext.name} className="border border-gray-200 rounded-2xl p-4 bg-[#F8F9FA]/60 space-y-2">
                                <div className="flex items-center justify-between text-[11px] font-bold text-amber-800">
                                    <span>{ext.zone}</span>
                                    <Layers size={13} />
                                </div>
                                <h3 className="font-bold text-sm text-[#202124]">{ext.name}</h3>
                                <p className="text-xs text-[#374151] flex items-center gap-1">
                                    <MapPin size={12} /> {ext.locality}
                                </p>
                                <p className="text-[11px] text-[#5F6368]">{ext.config}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* All 67 Micro-Markets Interactive Cross-Shopping Matrix */}
                <section aria-label="Compare All 67 Pune Micro-Markets" className="space-y-6">
                    <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm space-y-4">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div>
                                <h2 className="text-2xl font-bold text-[#202124]">
                                    How Life Republic {bhkTagForMatcher} Homes Compare Across All 67 Pune Micro-Markets
                                </h2>
                                <p className="text-xs text-[#5F6368] mt-1">
                                    Search any Pune locality (Baner, Wakad, Kharadi, Kiwale, Kothrud, Undri, etc.) to inspect commute tradeoffs vs 390-acre Kolte Patil Life Republic.
                                </p>
                            </div>
                            <div className="relative w-full md:w-80">
                                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                                <input
                                    type="search"
                                    value={localityFilter}
                                    onChange={(e) => setLocalityFilter(e.target.value)}
                                    placeholder={`Filter any Pune locality for ${bhkTagForMatcher}...`}
                                    aria-label={`Filter Pune localities for ${bhkTagForMatcher}`}
                                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-300 bg-[#F8F9FA] text-xs text-[#202124] focus:outline-none focus:ring-2 focus:ring-amber-600"
                                />
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {ZONES.map((z) => (
                                <button
                                    key={z}
                                    type="button"
                                    onClick={() => setSelectedZone(z)}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                                        selectedZone === z ? 'bg-[#202124] text-white' : 'bg-gray-100 text-[#374151] hover:bg-gray-200'
                                    }`}
                                >
                                    {z}
                                </button>
                            ))}
                        </div>
                    </div>

                    {groupedByZone.map((group) => (
                        <div key={group.slug} className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm space-y-4">
                            <h3 className="text-lg sm:text-xl font-bold text-[#202124] flex items-center gap-2">
                                <Building2 size={18} className="text-amber-700" />
                                <span>{group.headline}</span>
                            </h3>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                                    <thead>
                                        <tr className="border-b border-gray-200 bg-[#F8F9FA] text-[#202124]">
                                            <th className="py-2.5 px-3 font-bold">Pune Micro-Market</th>
                                            <th className="py-2.5 px-3 font-bold">Local Employment / Anchor</th>
                                            <th className="py-2.5 px-3 font-bold">Commute vs Life Republic</th>
                                            <th className="py-2.5 px-3 font-bold">Matched {bhkTagForMatcher} Options</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {group.localities.map((loc) => (
                                            <tr key={loc.id} className="hover:bg-amber-50/30 align-top">
                                                <td className="py-2.5 px-3 font-bold text-[#202124] whitespace-nowrap">{loc.name}</td>
                                                <td className="py-2.5 px-3 text-[#374151]">{loc.demandAnchor}</td>
                                                <td className="py-2.5 px-3 text-[#4B5563] whitespace-nowrap">{loc.commuteVsLifeRepublic}</td>
                                                <td className="py-2.5 px-3 text-amber-900 font-medium">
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

                {/* Interactive Cost Sheet Cluster Matcher */}
                <CostSheetClusterMatcher defaultConfig={bhk} theme="light" />

                {/* Verified FAQs */}
                <section aria-label="Pune Typology FAQs" className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-5">
                    <div className="flex items-center gap-2 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                        <ShieldCheck size={16} />
                        <span>Verified Homebuyer Questions · {bhkTagForMatcher} in Pune</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {config.faqs.map((faq) => (
                            <div key={faq.question} className="p-5 rounded-2xl bg-[#F8F9FA] border border-gray-200 space-y-2">
                                <h3 className="font-bold text-base text-[#202124]">{faq.question}</h3>
                                <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <EditorialTrustBanner />
                <EcosystemDirectory filterTag={bhk} theme="light" />
            </div>
        </div>
    );
};

export default PuneTypologyHub;
