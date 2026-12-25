import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building, CheckCircle2, HelpCircle, MapPin, ShieldCheck, TrendingUp } from 'lucide-react';
import { ALL_ECOSYSTEM_PROJECTS } from '../../data/ecosystem-content';
import { EcosystemDirectory } from './EcosystemDirectory';
import { EditorialTrustBanner } from './EditorialTrustBanner';

interface ProjectDeepDiveContentProps {
    projectId: string;
    projectName: string;
    rera: string;
    sector?: string;
    canonicalSlug: string;
}

/**
 * Renders comprehensive SSR HTML intelligence, carpet-area comparisons, Hinjewadi ROI analysis,
 * project-specific FAQs, and full ecosystem cross-links for every cluster inside /projects/:slug.
 */
export const ProjectDeepDiveContent: React.FC<ProjectDeepDiveContentProps> = ({
    projectId,
    projectName,
    rera,
    sector,
    canonicalSlug,
}) => {
    const profile =
        ALL_ECOSYSTEM_PROJECTS.find(
            p =>
                p.slug === canonicalSlug ||
                p.id === projectId ||
                projectId.includes(p.id) ||
                p.name.toLowerCase().includes(projectName.toLowerCase())
        ) || ALL_ECOSYSTEM_PROJECTS[0];

    const primaryCategoryLink = profile.tags.includes('plot')
        ? { to: '/plots-in-hinjewadi', label: 'All Bungalow Plots in Life Republic' }
        : profile.tags.includes('row-house') || profile.tags.includes('villa')
            ? { to: '/row-houses-in-life-republic', label: 'All Luxury Row Houses & Villas' }
            : profile.tags.includes('3bhk')
                ? { to: '/3-bhk-flats-in-hinjewadi', label: 'Explore All 3 BHK Flats in Hinjewadi' }
                : { to: '/2-bhk-flats-in-hinjewadi', label: 'Explore All 2 BHK Flats in Hinjewadi' };

    return (
        <div className="bg-[#050505] text-white border-t border-white/10">
            <section className="max-w-7xl mx-auto px-4 lg:px-8 py-14 space-y-14">
                {/* Strategic Positioning & Ecosystem Context */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-7 space-y-5">
                        <span className="text-xs font-bold uppercase tracking-widest text-[#E5C07B] block">
                            Township Cluster Intelligence • {profile.sector}
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-white">
                            Why Choose {profile.name} Inside Kolte Patil Life Republic, Hinjewadi?
                        </h2>
                        <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
                            <strong className="text-white">{profile.name}</strong> ({sector || profile.sector}) is an integral residential cluster within the 390-acre{' '}
                            <Link to="/" className="text-[#E5C07B] hover:underline font-semibold">
                                Kolte Patil Life Republic Hinjewadi
                            </Link>{' '}
                            integrated township. {profile.idealFor}
                        </p>
                        <p className="text-gray-300 leading-relaxed text-base">
                            {profile.investmentThesis} Homeowners benefit seamlessly from operational township infrastructure including{' '}
                            <Link to="/township-guide" className="text-[#E5C07B] hover:underline">
                                Crimson Anisha Global School
                            </Link>
                            , the 150-ft arterial Spine Road, a 3.5-acre Central Urban Park, high-street retail, and a captive township fire station managed under{' '}
                            <Link to="/township-intelligence" className="text-[#E5C07B] hover:underline">
                                Life Republic Township Governance
                            </Link>
                            .
                        </p>

                        <div className="space-y-3 pt-2">
                            <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                <Building size={18} className="text-[#E5C07B]" />
                                <span>Key Architectural &amp; Lifestyle Specifications</span>
                            </h3>
                            <ul className="space-y-2.5">
                                {profile.architecturalNotes.map((note, idx) => (
                                    <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-300">
                                        <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                                        <span>{note}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Right Specification Card */}
                    <div className="lg:col-span-5 bg-[#12151C] border border-white/15 rounded-3xl p-7 space-y-6">
                        <div className="flex items-center justify-between border-b border-white/10 pb-4">
                            <div>
                                <span className="text-xs uppercase tracking-widest text-gray-400 block">MahaRERA Verified Profile</span>
                                <h3 className="text-xl font-bold text-white mt-1">{profile.name}</h3>
                            </div>
                            <ShieldCheck size={28} className="text-[#E5C07B]" />
                        </div>

                        <dl className="space-y-3.5 text-sm">
                            <div className="flex justify-between gap-4 border-b border-white/10 pb-2.5">
                                <dt className="text-gray-400">Township Sector</dt>
                                <dd className="font-semibold text-white text-right">{sector || profile.sector}</dd>
                            </div>
                            <div className="flex justify-between gap-4 border-b border-white/10 pb-2.5">
                                <dt className="text-gray-400">Configurations</dt>
                                <dd className="font-semibold text-white text-right">{profile.typologyLabel}</dd>
                            </div>
                            <div className="flex justify-between gap-4 border-b border-white/10 pb-2.5">
                                <dt className="text-gray-400">Carpet Area Band</dt>
                                <dd className="font-semibold text-white text-right">{profile.carpetRange}</dd>
                            </div>
                            <div className="flex justify-between gap-4 border-b border-white/10 pb-2.5">
                                <dt className="text-gray-400">Starting Price</dt>
                                <dd className="font-bold text-[#E5C07B] text-right">{profile.price}</dd>
                            </div>
                            <div className="flex justify-between gap-4 border-b border-white/10 pb-2.5">
                                <dt className="text-gray-400">Possession Target</dt>
                                <dd className="font-semibold text-white text-right">{profile.possession}</dd>
                            </div>
                            <div className="flex justify-between gap-4 border-b border-white/10 pb-2.5">
                                <dt className="text-gray-400">MahaRERA Number</dt>
                                <dd className="font-mono text-xs font-bold text-white text-right">{rera || profile.rera}</dd>
                            </div>
                            <div className="flex justify-between gap-4">
                                <dt className="text-gray-400">IT Corridor Access</dt>
                                <dd className="font-medium text-gray-200 text-right max-w-[230px]">{profile.connectivityHighlight}</dd>
                            </div>
                        </dl>

                        <div className="pt-2 flex flex-col gap-2.5">
                            <Link
                                to={primaryCategoryLink.to}
                                className="w-full py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold uppercase tracking-wider text-white flex items-center justify-between transition-colors"
                            >
                                <span>{primaryCategoryLink.label}</span>
                                <ArrowRight size={14} className="text-[#E5C07B]" />
                            </Link>
                            <Link
                                to="/location"
                                className="w-full py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold uppercase tracking-wider text-white flex items-center justify-between transition-colors"
                            >
                                <span>Hinjewadi Metro Line 3 &amp; Spine Connectivity</span>
                                <MapPin size={14} className="text-[#E5C07B]" />
                            </Link>
                            <Link
                                to="/amenities"
                                className="w-full py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold uppercase tracking-wider text-white flex items-center justify-between transition-colors"
                            >
                                <span>50+ Clubhouse &amp; 3.5-Acre Urban Park Amenities</span>
                                <TrendingUp size={14} className="text-[#E5C07B]" />
                            </Link>
                            <Link
                                to={`/artifacts/${profile.artifactSlug}`}
                                className="w-full py-3 px-4 rounded-xl bg-[#E5C07B]/10 hover:bg-[#E5C07B]/20 border border-[#E5C07B]/30 text-xs font-bold uppercase tracking-wider text-[#E5C07B] flex items-center justify-between transition-colors"
                            >
                                <span>{profile.name} Technical Spec Artifact</span>
                                <ArrowRight size={14} className="text-[#E5C07B]" />
                            </Link>
                            <Link
                                to={`/faqs/${profile.faqSlug}`}
                                className="w-full py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold uppercase tracking-wider text-white flex items-center justify-between transition-colors"
                            >
                                <span>All {profile.name} Buyer FAQs ({profile.faqs.length})</span>
                                <HelpCircle size={14} className="text-[#E5C07B]" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Project-Specific FAQ Block (Semantic visible Q&A HTML) */}
                <EditorialTrustBanner category="Project Specification" theme="dark" />
                {profile.faqs.length > 0 && (
                    <div className="space-y-6">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex items-center gap-2 text-[#E5C07B] text-xs font-bold uppercase tracking-widest">
                                <HelpCircle size={15} />
                                <span>Buyer Questions &amp; RERA Transparency</span>
                            </div>
                            <Link
                                to={`/faqs/${profile.faqSlug}`}
                                className="text-xs font-bold uppercase tracking-wider text-[#E5C07B] hover:underline inline-flex items-center gap-1"
                            >
                                <span>Open Full {profile.name} FAQ Hub</span>
                                <ArrowRight size={13} />
                            </Link>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-sans font-bold text-white">
                            Frequently Asked Questions About {profile.name}, Life Republic Hinjewadi
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {profile.faqs.map((faq, idx) => (
                                <div key={idx} className="bg-[#12151C] border border-white/15 rounded-2xl p-6 space-y-2.5">
                                    <h3 className="text-base font-bold text-white leading-snug">{faq.question}</h3>
                                    <p className="faq-answer text-sm text-gray-300 leading-relaxed">{faq.answer}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </section>

            {/* Sibling Project Comparison + All 16 Clusters & Ecosystem Hubs */}
            <EcosystemDirectory
                currentProjectId={profile.id}
                heading={`Explore All 16 Residential Projects in Kolte Patil Life Republic Hinjewadi`}
                subheading={`Compare ${profile.name} (${profile.sector}) against sister residential launches, ready-to-move avenues, villas, and bungalow plots across the 390-acre Life Republic ecosystem.`}
                theme="dark"
            />
        </div>
    );
};
