import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Building2, Compass, ShieldCheck, Train, Zap, Layers } from 'lucide-react';
import { SEO } from '../components/seo/SEO';
import { SERPDirectAnswerCard } from '../components/seo/SERPDirectAnswerCard';
import { EditorialTrustBanner } from '../components/seo/EditorialTrustBanner';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';
import {
    PUNE_67_MICRO_MARKETS,
    PUNE_INFRASTRUCTURE_PROJECTS,
    PUNE_ZONE_SUMMARIES,
} from '../data/pune-real-estate-strategy';

export const PuneInfrastructureHub: React.FC = () => {
    const schemas: Record<string, unknown>[] = [
        {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            '@id': 'https://life-republic.in/pune-real-estate-infrastructure#collection',
            name: 'Pune Real Estate Infrastructure & Connectivity Blueprint for Kolte Patil Projects',
            description:
                'Detailed infrastructure guide covering Pune Metro Line 3, PMRDA 110m Ring Road, Mumbai–Pune Expressway Missing Link, Rajiv Gandhi Infotech Park, Kharadi EON IT, and Life Republic’s 390-acre civic grid.',
            url: 'https://life-republic.in/pune-real-estate-infrastructure',
            numberOfItems: PUNE_INFRASTRUCTURE_PROJECTS.length,
        },
        {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
                {
                    '@type': 'Question',
                    name: 'How does Pune Metro Line 3 benefit Kolte Patil Life Republic and Hinjewadi projects?',
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'Pune Metro Line 3 connects Hinjewadi Phase 3 (Megapolis) via Phase 1, Wakad, Balewadi, Baner, and University Chowk to Shivajinagar Civil Court. Stations near Hinjewadi Phase 1 and Shivaji Chowk sit roughly 4.2 km from Kolte Patil Life Republic via the 150-ft Spine Road, slashing Baner–Shivajinagar commute friction.',
                    },
                },
                {
                    '@type': 'Question',
                    name: 'Why is the PMRDA 110m Ring Road important for Marunji–Hinjewadi real estate?',
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'The western alignment of the PMRDA 110-meter Ring Road passes near the Marunji–Nere–Kasarsai belt bordering Hinjewadi West, diverting heavy inter-city transit away from IT Park junctions while seamlessly linking Life Republic and Kiwale with Bavdhan, Sinhgad Road, and Chakan.',
                    },
                },
                {
                    '@type': 'Question',
                    name: 'What self-sustained infrastructure operates inside Kolte Patil Life Republic Township?',
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'Unlike standalone single-building plots, Kolte Patil Life Republic maintains operational 390+ acre civic infrastructure: 150-ft arterial Spine Road, operational Crimson Anisha Global School, captive Government-Recognized Fire Station, 3.5-acre Urban Park, 5-acre Sports Complex, 2.5 MLD water treatment, and 750 kW common solar power.',
                    },
                },
            ],
        },
    ];

    return (
        <div className="bg-[#F8F9FA] text-[#202124] pt-6 pb-20">
            <SEO
                title="Pune Real Estate Infrastructure | Metro & Ring Road"
                description="Comprehensive analysis of Pune Metro Line 3, PMRDA 110m Ring Road, Expressway Missing Link, IT SEZs, Airport terminal & self-sustained Life Republic township civic infrastructure."
                canonical="/pune-real-estate-infrastructure"
                image="/images/home/slider-1.webp"
                imageAlt="Pune Metro Line 3 and 150-ft Spine Road Infrastructure connecting Kolte Patil Life Republic Hinjewadi"
                schema={schemas}
                breadcrumbItems={[
                    { name: 'Home', item: '/' },
                    { name: 'Connectivity', item: '/connectivity' },
                    { name: 'Pune Real Estate Infrastructure', item: '/pune-real-estate-infrastructure' },
                ]}
            />

            <div className="container mx-auto px-4 md:px-6 max-w-7xl space-y-12">
                {/* Hero Banner */}
                <section className="rounded-3xl bg-[#151822] text-white p-8 sm:p-12 border border-white/10 shadow-xl space-y-6">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                        <Train size={14} /> Metro · Ring Road · Expressway · Campus Civic Grid
                    </span>

                    <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
                        Pune Real Estate Infrastructure Blueprint: Metro Line 3, Ring Road &amp; Township Growth Corridors
                    </h1>

                    <p className="text-base sm:text-lg text-white/80 max-w-4xl leading-relaxed">
                        Capital appreciation and daily livability across <strong>Kolte Patil Life Republic (Hinjewadi)</strong> and Kolte-Patil’s <strong>24 Pune projects</strong> are driven directly by synchronized public transit and on-campus civic utilities. Inspect every road, metro, aviation, SEZ, and township water/power catalyst shaping Pune real estate through 2035.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                        <div className="rounded-2xl overflow-hidden border border-white/15 bg-black/40">
                            <img
                                src="/images/home/slider-1.webp"
                                loading="lazy"
                                width="640"
                                height="320"
                                alt="Pune Metro Line 3 Hinjewadi to Shivajinagar rapid transit corridor boosting West Pune real estate valuations"
                                className="w-full h-48 object-cover"
                            />
                            <div className="p-3.5 text-xs text-white/80 font-medium">
                                Pune Metro Line 3 (Hinjewadi Phase 3 – Baner – Civil Court Rapid Corridor)
                            </div>
                        </div>
                        <div className="rounded-2xl overflow-hidden border border-white/15 bg-black/40">
                            <img
                                src="/images/home/master-township.webp"
                                loading="lazy"
                                width="640"
                                height="320"
                                alt="150-ft Spine Road, Crimson Anisha Global School, and 3.5-Acre Urban Park civic infrastructure inside Life Republic"
                                className="w-full h-48 object-cover"
                            />
                            <div className="p-3.5 text-xs text-white/80 font-medium">
                                Self-Sustained 390-Acre On-Campus Roads, Water Grid, School &amp; Fire Station
                            </div>
                        </div>
                    </div>
                </section>

                <SERPDirectAnswerCard
                    theme="light"
                    badge="Infrastructure & Transit Synthesis · 2026–2035"
                    question="Which Major Pune Infrastructure Projects Drive Value for Kolte Patil Life Republic & Pune Estates?"
                    answer="Seven core catalysts shape Pune valuations: (1) Pune Metro Line 3 (~4.2 km from Life Republic), (2) PMRDA 110m Ring Road western alignment through Marunji–Nere–Kasarsai, (3) Mumbai–Pune Expressway Missing Link near Gahunje/Kiwale, (4) Rajiv Gandhi Infotech Park Phases 1–3 (~4.5 km), (5) Aqua Line & Kharadi–EON–Wagholi IT axis, (6) Pune Airport New Terminal & PCMC Purple Line, and (7) Life Republic's operational 150-ft Spine Road, Crimson School, and 2.5 MLD zero-discharge campus utilities."
                    facts={[
                        { label: 'Metro Line 3 Distance', value: '~4.2 km via 150-ft Spine Rd' },
                        { label: 'Hinjewadi IT Phase 1', value: '~4.5 km / 10 Mins Drive' },
                        { label: 'Expressway Exit', value: '~8.5 km (Gahunje / Kiwale)' },
                        { label: 'Micro-Markets Mapped', value: `${PUNE_67_MICRO_MARKETS.length} Corridors Across 5 Zones` },
                    ]}
                    primaryCta={{ label: 'View All 24 Kolte Patil Pune Projects', to: '/kolte-patil-projects-pune' }}
                    secondaryCta={{ label: 'Book VIP Site Visit', to: '/life-republic-sales-office-hinjewadi' }}
                />

                <EditorialTrustBanner theme="light" category="Infrastructure & Metro Connectivity" />

                {/* 7 Core Infrastructure Cards */}
                <section className="space-y-6">
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-[#202124]">
                            7 Strategic Infrastructure Drivers Transforming Pune &amp; Hinjewadi
                        </h2>
                        <p className="text-sm text-[#5F6368] mt-1">
                            Corridor engineering benchmarks, project status, and direct mapping to Kolte-Patil developments.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {PUNE_INFRASTRUCTURE_PROJECTS.map((item) => (
                            <article
                                key={item.id}
                                id={item.id}
                                className="rounded-2xl bg-white border border-gray-200 p-6 shadow-sm space-y-3"
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold">
                                        {item.category}
                                    </span>
                                    <span className="text-xs font-semibold text-emerald-700">{item.status}</span>
                                </div>
                                <h3 className="text-xl font-bold text-[#202124]">{item.name}</h3>
                                <p className="text-xs font-semibold text-[#5F6368] flex items-center gap-1.5">
                                    <Compass size={13} /> Corridor: {item.corridor}
                                </p>
                                <p className="text-sm text-[#3C4043] leading-relaxed">{item.impactSummary}</p>
                                <div className="pt-3 border-t border-gray-100 space-y-1.5 text-xs">
                                    <div className="font-semibold text-[#202124]">
                                        Affected Projects: <span className="font-normal text-[#4B5563]">{item.connectedKoltePatilProjects.join(' · ')}</span>
                                    </div>
                                    <div className="font-semibold text-emerald-800">{item.commuteImpact}</div>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Regional Growth Drivers Summary */}
                <section className="rounded-3xl bg-white border border-gray-200 p-6 sm:p-10 shadow-sm space-y-6">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#202124]">
                        Zone-by-Zone Infrastructure Matrix Across All 5 Pune Regions
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {PUNE_ZONE_SUMMARIES.map((zone) => (
                            <div key={zone.slug} className="rounded-2xl bg-[#F8F9FA] border border-gray-200 p-5 space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold uppercase tracking-wider text-amber-800">{zone.zone}</span>
                                    <Building2 size={15} className="text-[#5F6368]" />
                                </div>
                                <h3 className="text-base font-bold text-[#202124]">{zone.headline}</h3>
                                <ul className="space-y-1.5 text-xs text-[#4B5563]">
                                    {zone.growthDrivers.map((drv, idx) => (
                                        <li key={idx} className="flex items-start gap-1.5">
                                            <Zap size={12} className="text-amber-700 shrink-0 mt-0.5" />
                                            <span>{drv}</span>
                                        </li>
                                    ))}
                                </ul>
                                <Link
                                    to={`/market-reports/${zone.reportSlug}`}
                                    className="inline-flex items-center gap-1 text-xs font-bold text-[#151822] hover:underline pt-1"
                                >
                                    Read {zone.zone} Report <ArrowUpRight size={13} />
                                </Link>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Deep Internal Navigation */}
                <section className="rounded-3xl bg-[#151822] text-white p-8 sm:p-10 space-y-5">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                        <ShieldCheck size={15} /> Verify Clusters Before Investing
                    </div>
                    <h2 className="text-2xl font-bold">Connect Infrastructure Advantages to Your Ideal Residence</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs font-bold">
                        <Link to="/kolte-patil-projects-pune" className="p-3.5 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-between">
                            All 24 Pune Projects <ArrowUpRight size={14} />
                        </Link>
                        <Link to="/locations-directory" className="p-3.5 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-between">
                            67-Locality Atlas <ArrowUpRight size={14} />
                        </Link>
                        <Link to="/connectivity" className="p-3.5 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-between">
                            Township Connectivity <ArrowUpRight size={14} />
                        </Link>
                        <Link to="/township-intelligence" className="p-3.5 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-between">
                            Campus Civic Specs <Layers size={14} />
                        </Link>
                    </div>
                </section>

                <EcosystemDirectory theme="light" />
            </div>
        </div>
    );
};

export default PuneInfrastructureHub;
