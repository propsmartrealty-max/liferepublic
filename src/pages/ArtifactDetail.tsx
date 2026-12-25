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
    Printer,
    ShieldCheck,
} from 'lucide-react';
import { SEO } from '../components/seo/SEO';
import { SERPDirectAnswerCard } from '../components/seo/SERPDirectAnswerCard';
import { EditorialTrustBanner } from '../components/seo/EditorialTrustBanner';
import { RESEARCH_ARTIFACTS, getArtifactBySlug } from '../data/artifacts';
import { formatSerpTitle, resolveAuthorForCategory, VERIFIED_CONTENT_DATE } from '../data/editorial-eeat';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';
import { generateFAQSchema } from '../utils/schemaGenerator';

export const ArtifactDetail: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const artifact = slug ? getArtifactBySlug(slug) : undefined;

    if (!artifact) {
        return <Navigate to="/artifacts" replace />;
    }

    const canonicalPath = `/artifacts/${artifact.slug}`;
    const fullUrl = `https://life-republic.in${canonicalPath}`;
    const authorProfile = resolveAuthorForCategory(artifact.category);

    const techArticleSchema = {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        '@id': `${fullUrl}#article`,
        'headline': artifact.title,
        'description': artifact.summary,
        'datePublished': artifact.updatedDate,
        'dateModified': VERIFIED_CONTENT_DATE,
        'inLanguage': 'en-IN',
        'isAccessibleForFree': true,
        'author': {
            '@type': 'Person',
            'name': authorProfile.name,
            'jobTitle': authorProfile.role,
            'knowsAbout': authorProfile.specialization,
            'worksFor': { '@id': 'https://life-republic.in/#organization' },
        },
        'reviewedBy': { '@id': 'https://life-republic.in/#organization' },
        'publisher': { '@id': 'https://life-republic.in/#organization' },
        'mainEntityOfPage': { '@type': 'WebPage', '@id': fullUrl },
    };

    const datasetSchema = {
        '@context': 'https://schema.org',
        '@type': 'Dataset',
        'name': artifact.table.caption,
        'description': artifact.summary,
        'url': fullUrl,
        'license': 'https://life-republic.in/editorial-policy',
        'creator': { '@id': 'https://life-republic.in/#organization' },
    };

    const schemas: Record<string, unknown>[] = [
        techArticleSchema,
        datasetSchema,
        ...(artifact.faqs.length > 0 ? [generateFAQSchema(artifact.faqs)] : []),
    ];

    const relatedArtifacts = RESEARCH_ARTIFACTS.filter((a) => a.slug !== artifact.slug).slice(0, 6);
    const serpTitle = formatSerpTitle(artifact.shortTitle, ' | Life Republic Hinjewadi');

    return (
        <div className="bg-[#08090C] min-h-screen text-white pt-6 pb-20">
            <SEO
                title={serpTitle}
                description={artifact.summary}
                keywords={`${artifact.shortTitle}, Kolte Patil Life Republic Hinjewadi, ${artifact.category}, MahaRERA A0321262401295`}
                canonical={canonicalPath}
                schema={schemas}
                breadcrumbItems={[
                    { name: 'Home', item: '/' },
                    { name: 'Research Artifacts', item: '/artifacts' },
                    { name: artifact.shortTitle, item: canonicalPath },
                ]}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                {/* Header & Actions */}
                <header className="pt-6 space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <Link
                            to="/artifacts"
                            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E5C07B] hover:underline"
                        >
                            <ArrowLeft size={14} /> All {RESEARCH_ARTIFACTS.length} Research Artifacts
                        </Link>
                        <div className="flex flex-wrap items-center gap-3 print:hidden">
                            <button
                                type="button"
                                onClick={() => window.print()}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-white transition-colors"
                            >
                                <Printer size={14} /> Print / Save Dossier PDF
                            </button>
                            <button
                                type="button"
                                onClick={() =>
                                    window.dispatchEvent(
                                        new CustomEvent('open-enquiry-modal', {
                                            detail: { project: artifact.shortTitle, type: 'Official Cost Sheet & Spec PDF' },
                                        })
                                    )
                                }
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E5C07B] text-[#08090C] text-xs font-bold hover:bg-white transition-colors"
                            >
                                Request Official Cost Sheet
                            </button>
                        </div>
                    </div>

                    <div className="space-y-4 max-w-4xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E5C07B]/10 border border-[#E5C07B]/30 text-[#E5C07B] text-xs font-bold uppercase tracking-wider">
                            <FileSpreadsheet size={13} />
                            <span>{artifact.category} · Updated {artifact.updatedDate}</span>
                        </div>
                        <h1 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-white leading-tight">
                            {artifact.title}
                        </h1>
                        <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                            {artifact.summary}
                        </p>
                    </div>

                    <SERPDirectAnswerCard
                        question={`Quick Summary: ${artifact.shortTitle}`}
                        answer={artifact.summary}
                        facts={artifact.kpis}
                        badge={`${artifact.category} · Audited Spec`}
                        theme="dark"
                    />

                    <EditorialTrustBanner category={artifact.category} author={authorProfile} theme="dark" />
                </header>

                {/* Primary Structured Data Artifact Table */}
                <section aria-label={artifact.table.caption} className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <h2 className="text-xl sm:text-2xl font-bold text-white">
                            {artifact.table.caption}
                        </h2>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                            <ShieldCheck size={14} /> MahaRERA Verified Telemetry
                        </span>
                    </div>

                    <div className="overflow-x-auto rounded-2xl border border-white/15 bg-[#12151C]">
                        <table className="w-full text-left border-collapse min-w-[680px]">
                            <thead>
                                <tr className="border-b border-white/15 bg-white/[0.05] text-xs uppercase tracking-wider text-[#E5C07B]">
                                    {artifact.table.headers.map((header) => (
                                        <th key={header} className="py-3.5 px-4 font-bold">
                                            {header}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/10 text-sm">
                                {artifact.table.rows.map((row, rIdx) => (
                                    <tr key={rIdx} className="hover:bg-white/[0.03] transition-colors">
                                        {row.cells.map((cell, cIdx) => (
                                            <td
                                                key={cIdx}
                                                className={`py-3.5 px-4 ${
                                                    cIdx === 0 ? 'font-semibold text-white' : 'text-gray-300'
                                                }`}
                                            >
                                                {cIdx === 0 && row.href ? (
                                                    <Link
                                                        to={row.href}
                                                        className="text-[#E5C07B] hover:underline inline-flex items-center gap-1"
                                                    >
                                                        <span>{cell}</span>
                                                        <ArrowRight size={12} />
                                                    </Link>
                                                ) : (
                                                    cell
                                                )}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Analytical Sections + Cross Links */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-8 space-y-8">
                        {artifact.sections.map((section) => (
                            <section
                                key={section.heading}
                                className="bg-[#12151C] border border-white/15 rounded-2xl p-6 sm:p-8 space-y-4"
                            >
                                <h2 className="text-xl sm:text-2xl font-bold text-white">
                                    {section.heading}
                                </h2>
                                {section.paragraphs.map((p, idx) => (
                                    <p key={idx} className="text-gray-300 text-base leading-relaxed">
                                        {p}
                                    </p>
                                ))}
                                {section.bullets && section.bullets.length > 0 && (
                                    <ul className="space-y-2.5 pt-2">
                                        {section.bullets.map((bullet, idx) => (
                                            <li
                                                key={idx}
                                                className="flex items-start gap-2.5 text-sm text-gray-200"
                                            >
                                                <CheckCircle2
                                                    size={16}
                                                    className="text-emerald-400 shrink-0 mt-0.5"
                                                />
                                                <span>{bullet}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </section>
                        ))}
                    </div>

                    <aside className="lg:col-span-4 space-y-4">
                        <div className="bg-[#12151C] border border-white/15 rounded-2xl p-6 space-y-4">
                            <h2 className="text-lg font-bold text-white">Direct Connected Resources</h2>
                            {artifact.relatedProjectSlug && (
                                <Link
                                    to={`/projects/${artifact.relatedProjectSlug}`}
                                    className="block p-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors"
                                >
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#E5C07B] flex items-center gap-1.5">
                                        <Building2 size={13} /> Project Monograph &amp; Floor Plans
                                    </span>
                                    <p className="text-sm font-bold text-white mt-1 inline-flex items-center gap-1">
                                        Open Full Cluster Page <ArrowRight size={13} />
                                    </p>
                                </Link>
                            )}
                            {artifact.relatedFaqSlug && (
                                <Link
                                    to={`/faqs/${artifact.relatedFaqSlug}`}
                                    className="block p-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors"
                                >
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#E5C07B] flex items-center gap-1.5">
                                        <HelpCircle size={13} /> Verified Questions &amp; Answers
                                    </span>
                                    <p className="text-sm font-bold text-white mt-1 inline-flex items-center gap-1">
                                        Open Cluster FAQ Guide <ArrowRight size={13} />
                                    </p>
                                </Link>
                            )}
                            {artifact.relatedBlogSlug && (
                                <Link
                                    to={`/media-center/${artifact.relatedBlogSlug}`}
                                    className="block p-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors"
                                >
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#E5C07B] flex items-center gap-1.5">
                                        <BookOpen size={13} /> In-Depth Editorial Review
                                    </span>
                                    <p className="text-sm font-bold text-white mt-1 inline-flex items-center gap-1">
                                        Read Editorial Analysis <ArrowRight size={13} />
                                    </p>
                                </Link>
                            )}
                        </div>
                    </aside>
                </div>

                {/* Artifact FAQs */}
                {artifact.faqs.length > 0 && (
                    <section aria-label="Specification Artifact FAQs" className="space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-bold text-white">
                            Frequently Asked Questions ({artifact.shortTitle})
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {artifact.faqs.map((faq, idx) => (
                                <article
                                    key={idx}
                                    className="bg-[#12151C] border border-white/15 rounded-2xl p-6 space-y-2.5"
                                >
                                    <h3 className="text-base font-bold text-white">{faq.question}</h3>
                                    <p className="faq-answer text-sm text-gray-300 leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </section>
                )}

                {/* Related Artifacts */}
                <section aria-label="Related Research Artifacts" className="space-y-4">
                    <h2 className="text-xl sm:text-2xl font-bold text-white">
                        More Kolte Patil Life Republic Specification Artifacts
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {relatedArtifacts.map((rel) => (
                            <Link
                                key={rel.slug}
                                to={`/artifacts/${rel.slug}`}
                                className="bg-[#12151C] border border-white/15 hover:border-[#E5C07B]/50 rounded-xl p-4 flex items-center justify-between gap-3"
                            >
                                <div className="min-w-0">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#E5C07B] block">
                                        {rel.category}
                                    </span>
                                    <span className="text-sm font-bold text-white block truncate mt-0.5">
                                        {rel.shortTitle}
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
                    theme="dark"
                    heading="Explore All 16 Residential Projects in Kolte Patil Life Republic Hinjewadi"
                    subheading="Move directly from specification sheets into verified floor plans, site galleries, and MahaRERA profiles."
                />
            </div>
        </div>
    );
};

export default ArtifactDetail;
