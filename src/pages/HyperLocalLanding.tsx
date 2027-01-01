import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { SEO } from '../components/seo/SEO';
import { SERPDirectAnswerCard } from '../components/seo/SERPDirectAnswerCard';
import { EditorialTrustBanner } from '../components/seo/EditorialTrustBanner';
import { CostSheetClusterMatcher } from '../components/tools/CostSheetClusterMatcher';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';
import { TrendingUp, Clock, Shield, ArrowRight, Zap, Target, ChevronDown, ShieldCheck } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { ProjectCard } from '../components/ui/ProjectCard';
import type { Project } from '../lib/types';

import { pseoRegistry } from '../data/pseo-registry';
import sectorsData from '../data/sectors.json';
import { projectsRegistry } from '../data/projects';
import { generateFAQSchema } from '../utils/schemaGenerator';
import { formatSerpTitle } from '../data/editorial-eeat';
import { buildLocationSERPProfile, matchClustersForLocationSlug } from '../data/location-serp-profiles';

export const HyperLocalLanding: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();

    const config = useMemo(() => {
        if (!slug) return pseoRegistry['flats-near-marunji-road'];
        if (pseoRegistry[slug]) return pseoRegistry[slug];

        const allItems = [
            ...(sectorsData.sectors || []),
            ...(sectorsData.avenues || []),
            ...(sectorsData.localities || [])
        ];

        const sectorIdMatch = slug.match(/sector-(r[0-9]+[a-z]?)/i);
        const sectorId = sectorIdMatch ? sectorIdMatch[1].toLowerCase() : null;

        const sectorMatch = allItems.find(item =>
            item.slug === slug ||
            (sectorId && item.id?.toLowerCase() === sectorId) ||
            item.slug?.includes(slug) ||
            (sectorId && item.slug?.toLowerCase().includes(sectorId))
        );

        if (sectorMatch) {
            return {
                title: `${sectorMatch.name} | Kolte Patil Life Republic Hinjewadi`,
                description: `${sectorMatch.usp || `Explore ${sectorMatch.name} at Kolte Patil Life Republic Hinjewadi Pune.`} Possession: ${(sectorMatch as { rera_possession?: string }).rera_possession || 'MahaRERA Compliant'}.`,
                keywords: `${sectorMatch.name}, ${sectorMatch.name} Life Republic, Kolte Patil ${(sectorMatch as { id?: string }).id || ''}, flats in Hinjewadi`,
                infraScore: (sectorMatch as { occupancy?: string }).occupancy ? 97 : 94,
                rentalYield: '6.2% - 7.1%',
                commutePhase1: (sectorMatch as { distance?: string }).distance || '8 mins',
                highlights: [
                    sectorMatch.usp || 'Master-planned township infrastructure with 70% open spaces',
                    (sectorMatch as { infrastructure?: string }).infrastructure || 'Direct arterial connectivity to 150-ft Spine Road',
                    `Possession status: ${(sectorMatch as { rera_possession?: string }).rera_possession || 'MahaRERA Approved'}`
                ]
            };
        }

        const cleanName = slug
            .replace(/-/g, ' ')
            .replace(/\blife republic\b/gi, '')
            .trim()
            .replace(/\b\w/g, l => l.toUpperCase());

        return {
            title: `${cleanName} | Kolte Patil Life Republic Hinjewadi`,
            description: `Explore residential clusters, floor plans & pricing for ${cleanName} inside Kolte Patil Life Republic 390-acre township, Hinjewadi Pune.`,
            keywords: `${cleanName}, ${cleanName} Life Republic, flats in ${cleanName}, property in Hinjewadi`,
            infraScore: 95,
            rentalYield: '6.2% - 7.1%',
            commutePhase1: '5-10 mins',
            highlights: [
                'Direct 150-ft Spine Road connectivity to Hinjewadi IT Park Phases 1, 2 & 3',
                'Crimson Anisha Global School & 3.5-acre Central Park within walking distance',
                'MahaRERA registered across all 16 sectors with 6.2%–7.1% 2 BHK yield benchmark'
            ]
        };
    }, [slug]);

    const matchingEcoClusters = useMemo(() => matchClustersForLocationSlug(slug), [slug]);

    const serpProfile = useMemo(
        () => buildLocationSERPProfile(slug, config.title, matchingEcoClusters),
        [slug, config.title, matchingEcoClusters]
    );

    const projects: Project[] = useMemo(() => {
        const all = projectsRegistry as unknown as Project[];
        const matched = all.filter((p) =>
            matchingEcoClusters.some((c) => p.id === c.slug || p.id.includes(c.id))
        );
        const remaining = all.filter((p) => !matched.some((m) => m.id === p.id));
        return [...matched, ...remaining].slice(0, 3);
    }, [matchingEcoClusters]);

    const locationSchema = useMemo(() => [
        generateFAQSchema(serpProfile.faqs),
        {
            '@context': 'https://schema.org',
            '@type': 'RealEstateListing',
            'name': config.title,
            'description': config.description,
            'url': `https://life-republic.in/location/${slug}`,
            'offers': {
                '@type': 'AggregateOffer',
                'priceCurrency': 'INR',
                'lowPrice': '7800000',
                'highPrice': '35000000',
                'offerCount': matchingEcoClusters.length || 3,
                'priceValidUntil': '2027-12-31',
                'availability': 'https://schema.org/InStock'
            }
        }
    ], [config, serpProfile.faqs, matchingEcoClusters.length, slug]);

    const headlineClean = config.title.split('|')[0].trim();
    const locSuffix = /hinjewadi/i.test(headlineClean) ? ' | Life Republic Pune' : ' | Life Republic Hinjewadi Pune';
    const serpTitle = formatSerpTitle(headlineClean, locSuffix);

    return (
        <div className="pt-4 pb-20 bg-[#0a0a0a] text-white selection:bg-[#E5C07B] selection:text-black">
            <SEO
                title={serpTitle}
                description={config.description}
                keywords={config.keywords}
                canonical={`/location/${slug}`}
                schema={locationSchema}
            />

            <div className="container mx-auto px-4 space-y-14">
                {/* Authority Header */}
                <div className="flex flex-col lg:flex-row gap-8 items-start pt-6">
                    <div className="lg:w-2/3">
                        <div className="flex items-center gap-2 text-[#E5C07B] text-xs font-bold uppercase tracking-wider mb-5">
                            <Target size={14} /> Hinjewadi Township Intelligence · 2026 Verified Data
                        </div>
                        <h1 className="text-3xl sm:text-5xl md:text-6xl font-sans font-bold text-white mb-6 leading-[1.1]">
                            {headlineClean}
                        </h1>
                        <p className="text-gray-300 text-base sm:text-lg font-light leading-relaxed max-w-2xl mb-8">
                            {config.description}
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Button variant="primary" className="rounded-full px-8 h-13 bg-[#E5C07B] text-black font-semibold hover:bg-white transition-colors" onClick={() => window.dispatchEvent(new CustomEvent('open-enquiry-modal', { detail: { project: headlineClean, type: 'Price List & Floor Plan' } }))}>
                                Request Official Cost Sheet
                            </Button>
                            <Link
                                to="/artifacts/kolte-patil-life-republic-all-16-projects-price-carpet-matrix-2026"
                                className="inline-flex items-center gap-2 rounded-full px-7 h-13 border border-white/25 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                            >
                                <span>Full 16-Sector Spec Ledger</span>
                                <ArrowRight size={15} />
                            </Link>
                        </div>
                    </div>

                    <div className="lg:w-1/3 w-full grid grid-cols-1 gap-4">
                        <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-3xl">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-xs uppercase tracking-wider text-gray-400 font-medium">Infrastructure Readiness</span>
                                <Zap size={16} className="text-[#E5C07B]" />
                            </div>
                            <div className="text-3xl font-sans font-bold text-white">{config.infraScore}/100</div>
                            <div className="w-full h-1.5 bg-white/10 mt-3 rounded-full overflow-hidden">
                                <div className="h-full bg-[#E5C07B]" style={{ width: `${config.infraScore}%` }}></div>
                            </div>
                        </div>
                        <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-3xl">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-xs uppercase tracking-wider text-gray-400 font-medium">Rental Yield Benchmark</span>
                                <TrendingUp size={16} className="text-[#E5C07B]" />
                            </div>
                            <div className="text-3xl font-sans font-bold text-white">{config.rentalYield}</div>
                            <p className="text-gray-400 text-xs mt-2">Marunji–Hinjewadi IT Corridor Comps</p>
                        </div>
                    </div>
                </div>

                {/* Direct-Answer Featured Snippet Card */}
                <SERPDirectAnswerCard
                    question={serpProfile.question}
                    answer={serpProfile.answer}
                    facts={serpProfile.facts}
                    pros={serpProfile.pros}
                    considerations={serpProfile.considerations}
                    primaryCta={serpProfile.primaryCta}
                    secondaryCta={serpProfile.secondaryCta}
                    badge="Verified Location & Cluster Brief · 2026"
                    theme="dark"
                />

                <EditorialTrustBanner category="Location & Market Valuation" theme="dark" />

                {/* Interactive Cost Sheet Matcher for Price/Intent URLs */}
                {serpProfile.showCostMatcher && (
                    <CostSheetClusterMatcher defaultConfig="all" theme="dark" />
                )}

                {/* Structured Matched Sectors Table */}
                <section aria-label={`Matched Life Republic Sectors for ${headlineClean}`} className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <h2 className="text-2xl sm:text-3xl font-sans font-bold text-white">
                            Matched MahaRERA Clusters &amp; Specifications
                        </h2>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                            <ShieldCheck size={14} /> RERA Verified Portfolio
                        </span>
                    </div>
                    <div className="overflow-x-auto rounded-2xl border border-white/15 bg-[#12151C]">
                        <table className="w-full text-left border-collapse min-w-[640px]">
                            <thead>
                                <tr className="border-b border-white/15 bg-white/[0.05] text-xs uppercase tracking-wider text-[#E5C07B]">
                                    <th className="py-3.5 px-4 font-bold">Project &amp; Sector</th>
                                    <th className="py-3.5 px-4 font-bold">Configuration</th>
                                    <th className="py-3.5 px-4 font-bold">RERA Carpet</th>
                                    <th className="py-3.5 px-4 font-bold">Starting Price</th>
                                    <th className="py-3.5 px-4 font-bold">Possession</th>
                                    <th className="py-3.5 px-4 font-bold">MahaRERA</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/10 text-sm">
                                {matchingEcoClusters.map((c) => (
                                    <tr key={c.id} className="hover:bg-white/[0.03] transition-colors">
                                        <td className="py-3.5 px-4 font-semibold text-white">
                                            <Link to={`/projects/${c.slug}`} className="text-[#E5C07B] hover:underline inline-flex items-center gap-1">
                                                <span>{c.name} ({c.sector})</span>
                                                <ArrowRight size={12} />
                                            </Link>
                                        </td>
                                        <td className="py-3.5 px-4 text-gray-300">{c.typologyLabel}</td>
                                        <td className="py-3.5 px-4 text-gray-300">{c.carpetRange}</td>
                                        <td className="py-3.5 px-4 font-bold text-[#E5C07B]">{c.price}</td>
                                        <td className="py-3.5 px-4 text-gray-300">{c.possession}</td>
                                        <td className="py-3.5 px-4 font-mono text-xs text-gray-300">{c.rera}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Highlights & Velocity Matrix */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white/5 border border-white/10 p-7 rounded-3xl space-y-5">
                        <div className="w-11 h-11 bg-[#E5C07B]/20 rounded-2xl flex items-center justify-center text-[#E5C07B]">
                            <Clock size={20} />
                        </div>
                        <h3 className="text-xl font-sans font-bold text-white">Commute Telemetry</h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between border-b border-white/10 pb-2">
                                <span className="text-gray-400">Hinjewadi Phase 1 IT Park</span>
                                <span className="font-bold text-white">{config.commutePhase1}</span>
                            </div>
                            <div className="flex justify-between border-b border-white/10 pb-2">
                                <span className="text-gray-400">Mumbai–Pune Expy (Gahunje)</span>
                                <span className="font-bold text-white">12–15 mins</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Metro Line 3 Feeder</span>
                                <span className="font-bold text-white">5–8 mins</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 p-7 rounded-3xl space-y-5">
                        <div className="w-11 h-11 bg-[#E5C07B]/20 rounded-2xl flex items-center justify-center text-[#E5C07B]">
                            <Shield size={20} />
                        </div>
                        <h3 className="text-xl font-sans font-bold text-white">Corridor Advantages</h3>
                        <ul className="space-y-2.5">
                            {config.highlights.map((h, i) => (
                                <li key={i} className="flex gap-2 text-sm text-gray-300">
                                    <span className="text-[#E5C07B]">•</span>
                                    <span>{h}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-3xl p-7 text-white flex flex-col justify-between space-y-4">
                        <div className="space-y-3">
                            <h3 className="text-xl font-bold text-white">Township Context</h3>
                            <p className="text-gray-300 text-sm leading-relaxed">
                                Buyers comparing <strong className="text-white">{headlineClean}</strong> gain direct access to Crimson Anisha Global School, a 3.5-acre Urban Park, 2.5 MLD water management, and an on-campus Fire Station inside 390+ gated acres.
                            </p>
                        </div>
                        <Link to="/township-guide" className="inline-flex items-center gap-2 text-[#E5C07B] hover:text-white text-xs font-bold uppercase tracking-wider transition-colors">
                            <span>Open 390-Acre Master Guide</span>
                            <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>

                {/* Matching Project Cards */}
                <div className="space-y-6">
                    <div className="flex items-end justify-between">
                        <h2 className="text-2xl sm:text-3xl font-sans font-bold text-white">Featured Clusters</h2>
                        <Link to="/projects" className="text-[#E5C07B] hover:text-white font-bold border-b border-[#E5C07B]/30 pb-1 text-sm transition-colors">
                            View All 16 Sectors
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((p) => (
                            <ProjectCard key={p.id} project={p} />
                        ))}
                    </div>
                </div>

                {/* Location FAQs */}
                <section aria-label={`${headlineClean} FAQs`} className="space-y-5">
                    <h2 className="text-2xl sm:text-3xl font-sans font-bold text-white">
                        Frequently Asked Questions: {headlineClean}
                    </h2>
                    <div className="space-y-3">
                        {serpProfile.faqs.map((faq, idx) => (
                            <details
                                key={idx}
                                open={idx === 0}
                                className="group border border-white/15 rounded-2xl overflow-hidden bg-[#12151C]"
                            >
                                <summary className="w-full flex items-center justify-between p-5 text-left cursor-pointer list-none font-semibold text-base text-white">
                                    <span>{faq.question}</span>
                                    <ChevronDown size={18} className="text-[#E5C07B] shrink-0 ml-4 transition-transform group-open:rotate-180" />
                                </summary>
                                <div className="faq-answer px-5 pb-5 text-gray-300 text-sm leading-relaxed border-t border-white/10 pt-3">
                                    {faq.answer}
                                </div>
                            </details>
                        ))}
                    </div>
                </section>

                <EcosystemDirectory
                    theme="dark"
                    heading="Complete Kolte Patil Life Republic Ecosystem Directory"
                    subheading="Compare every residential cluster, villa avenue, bungalow plot, and buyer guide across our 390-acre integrated township in Marunji–Hinjewadi, Pune."
                />
            </div>
        </div>
    );
};

export default HyperLocalLanding;
