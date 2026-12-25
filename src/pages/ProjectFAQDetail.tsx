import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
    ArrowLeft,
    ArrowRight,
    BookOpen,
    Building2,
    CheckCircle2,
    FileSpreadsheet,
    HelpCircle,
    ShieldCheck,
} from 'lucide-react';
import { SEO } from '../components/seo/SEO';
import { SERPDirectAnswerCard } from '../components/seo/SERPDirectAnswerCard';
import { EditorialTrustBanner } from '../components/seo/EditorialTrustBanner';
import { FAQ_TOPICS, getFaqTopicBySlug } from '../data/faq-encyclopedia';
import { formatSerpTitle } from '../data/editorial-eeat';
import { ALL_ECOSYSTEM_PROJECTS } from '../data/ecosystem-content';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';
import { generateFAQSchema } from '../utils/schemaGenerator';

export const ProjectFAQDetail: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const topic = slug ? getFaqTopicBySlug(slug) : undefined;

    if (!topic) {
        return <Navigate to="/faqs" replace />;
    }

    const matchedProject = topic.relatedProjectSlug
        ? ALL_ECOSYSTEM_PROJECTS.find((p) => p.slug === topic.relatedProjectSlug)
        : undefined;

    const canonicalPath = `/faqs/${topic.slug}`;
    const faqSchema = generateFAQSchema(topic.faqs);
    const siblingTopics = FAQ_TOPICS.filter((t) => t.slug !== topic.slug).slice(0, 6);
    const serpTitle = formatSerpTitle(topic.shortLabel, ' | Kolte Patil Life Republic');

    return (
        <div className="bg-[#08090C] min-h-screen text-white pt-6 pb-20">
            <SEO
                title={serpTitle}
                description={topic.summary}
                keywords={`${topic.shortLabel}, ${topic.sectorOrScope}, Kolte Patil Life Republic Hinjewadi, ${topic.reraTag}`}
                canonical={canonicalPath}
                schema={faqSchema}
                breadcrumbItems={[
                    { name: 'Home', item: '/' },
                    { name: 'FAQ Encyclopedia', item: '/faqs' },
                    { name: topic.shortLabel, item: canonicalPath },
                ]}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                {/* Back & Header */}
                <header className="pt-6 space-y-5 max-w-4xl">
                    <Link
                        to="/faqs"
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E5C07B] hover:underline"
                    >
                        <ArrowLeft size={14} /> All 22 FAQ Knowledge Guides
                    </Link>

                    <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5C07B]/10 border border-[#E5C07B]/30 text-[#E5C07B] text-xs font-bold uppercase tracking-wider">
                            <HelpCircle size={13} /> {topic.category}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-gray-200 text-xs font-semibold">
                            <ShieldCheck size={13} className="text-emerald-400" /> {topic.reraTag}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-gray-200 text-xs font-semibold">
                            {topic.priceRange}
                        </span>
                    </div>

                    <h1 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-white leading-tight">
                        {topic.title}
                    </h1>
                    <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                        {topic.summary}
                    </p>
                </header>

                <SERPDirectAnswerCard
                    question={topic.faqs[0]?.question || topic.title}
                    answer={topic.faqs[0]?.answer || topic.summary}
                    facts={[
                        { label: 'Scope', value: topic.sectorOrScope },
                        { label: 'MahaRERA / Metric', value: topic.reraTag },
                        { label: 'Price Band', value: topic.priceRange },
                        { label: 'Verified Q&As', value: `${topic.faqs.length} Answers` },
                    ]}
                    badge="People Also Ask · Featured Answer"
                    theme="dark"
                />

                <EditorialTrustBanner category={topic.category} theme="dark" />

                {/* Quick Cross-Navigation to Project Monograph, Specification Artifact & Editorial Review */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {matchedProject && (
                        <Link
                            to={`/projects/${matchedProject.slug}`}
                            className="bg-[#12151C] border border-white/15 hover:border-[#E5C07B]/60 rounded-2xl p-5 flex items-center justify-between gap-3 transition-colors"
                        >
                            <div>
                                <span className="text-[11px] font-bold uppercase tracking-wider text-[#E5C07B] flex items-center gap-1.5">
                                    <Building2 size={13} /> Official Cluster Page
                                </span>
                                <p className="text-base font-bold text-white mt-1">{matchedProject.name}</p>
                                <p className="text-xs text-gray-300 mt-0.5">
                                    {matchedProject.carpetRange} · {matchedProject.possession}
                                </p>
                            </div>
                            <ArrowRight size={16} className="text-[#E5C07B] shrink-0" />
                        </Link>
                    )}
                    {topic.relatedArtifactSlug && (
                        <Link
                            to={`/artifacts/${topic.relatedArtifactSlug}`}
                            className="bg-[#12151C] border border-white/15 hover:border-[#E5C07B]/60 rounded-2xl p-5 flex items-center justify-between gap-3 transition-colors"
                        >
                            <div>
                                <span className="text-[11px] font-bold uppercase tracking-wider text-[#E5C07B] flex items-center gap-1.5">
                                    <FileSpreadsheet size={13} /> Technical Dossier
                                </span>
                                <p className="text-base font-bold text-white mt-1">View Specification Artifact</p>
                                <p className="text-xs text-gray-300 mt-0.5">Full carpet matrix &amp; MahaRERA data</p>
                            </div>
                            <ArrowRight size={16} className="text-[#E5C07B] shrink-0" />
                        </Link>
                    )}
                    {topic.relatedBlogSlug && (
                        <Link
                            to={`/media-center/${topic.relatedBlogSlug}`}
                            className="bg-[#12151C] border border-white/15 hover:border-[#E5C07B]/60 rounded-2xl p-5 flex items-center justify-between gap-3 transition-colors"
                        >
                            <div>
                                <span className="text-[11px] font-bold uppercase tracking-wider text-[#E5C07B] flex items-center gap-1.5">
                                    <BookOpen size={13} /> Editorial Deep-Dive
                                </span>
                                <p className="text-base font-bold text-white mt-1">Read Full Review Article</p>
                                <p className="text-xs text-gray-300 mt-0.5">Investment thesis &amp; floor comparisons</p>
                            </div>
                            <ArrowRight size={16} className="text-[#E5C07B] shrink-0" />
                        </Link>
                    )}
                </div>

                {/* Primary Questions & Answers */}
                <section aria-label={topic.title} className="space-y-5">
                    <h2 className="text-2xl sm:text-3xl font-bold text-white">
                        Verified Questions &amp; Answers ({topic.faqs.length})
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {topic.faqs.map((faq, idx) => (
                            <article
                                key={idx}
                                className="bg-[#12151C] border border-white/15 rounded-2xl p-6 space-y-3"
                            >
                                <div className="text-[11px] font-mono uppercase tracking-wider text-[#E5C07B]">
                                    Q{idx + 1} · {topic.sectorOrScope}
                                </div>
                                <h3 className="text-base sm:text-lg font-bold text-white leading-snug flex items-start gap-2">
                                    <CheckCircle2 size={17} className="text-emerald-400 shrink-0 mt-1" />
                                    <span>{faq.question}</span>
                                </h3>
                                <p className="faq-answer text-sm text-gray-300 leading-relaxed pl-6">
                                    {faq.answer}
                                </p>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Related FAQ Pages */}
                <section aria-label="Related FAQ Topics" className="space-y-4">
                    <h2 className="text-xl sm:text-2xl font-bold text-white">
                        Explore More Kolte Patil Life Republic FAQ Guides
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {siblingTopics.map((sib) => (
                            <Link
                                key={sib.slug}
                                to={`/faqs/${sib.slug}`}
                                className="bg-[#12151C] border border-white/15 hover:border-[#E5C07B]/50 rounded-xl p-4 flex items-center justify-between gap-3"
                            >
                                <div className="min-w-0">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#E5C07B] block">
                                        {sib.category}
                                    </span>
                                    <span className="text-sm font-bold text-white block truncate mt-0.5">
                                        {sib.shortLabel}
                                    </span>
                                </div>
                                <ArrowRight size={15} className="text-[#E5C07B] shrink-0" />
                            </Link>
                        ))}
                    </div>
                </section>
            </div>

            <div className="mt-14">
                <EcosystemDirectory
                    currentProjectId={matchedProject?.id}
                    theme="dark"
                    heading="Compare All 16 Life Republic Sectors & Floor Plans"
                    subheading="Navigate directly across sister towers, villas, and bungalow plots inside Kolte Patil Life Republic Hinjewadi."
                />
            </div>
        </div>
    );
};

export default ProjectFAQDetail;
