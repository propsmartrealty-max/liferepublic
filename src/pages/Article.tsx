import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
    Calendar,
    Clock,
    ChevronLeft,
    User,
    Share2,
    ArrowRight,
    FileSpreadsheet,
    HelpCircle,
    Building2,
    CheckCircle2,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { INSIGHTS_DATA } from '../data/market-reports';
import { SEO } from '../components/seo/SEO';
import { SERPDirectAnswerCard } from '../components/seo/SERPDirectAnswerCard';
import { EditorialTrustBanner } from '../components/seo/EditorialTrustBanner';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';
import { formatSerpTitle, resolveAuthorForCategory, VERIFIED_CONTENT_DATE } from '../data/editorial-eeat';
import { buildArticleImageAlt } from '../lib/image-seo';
import { generateFAQSchema } from '../utils/schemaGenerator';

const Article = () => {
    const { slug } = useParams();
    const article = INSIGHTS_DATA.find((a) => a.slug === slug);
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    if (!article) {
        return (
            <div className="min-h-screen bg-[#050505] flex items-center justify-center text-white">
                <SEO
                    title="Article Not Found | Kolte Patil Life Republic"
                    description="The requested market report could not be located. Explore all Pune West & Hinjewadi real estate market reports."
                    canonical="/market-reports"
                    noindex={true}
                />
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
                    <Link
                        to="/market-reports"
                        className="text-white/70 hover:text-white transition-colors border-b border-white/20 pb-1"
                    >
                        Return to Market Reports
                    </Link>
                </div>
            </div>
        );
    }

    const canonicalPath = `/market-reports/${article.slug}`;
    const fullUrl = `https://life-republic.in${canonicalPath}`;
    const authorProfile = resolveAuthorForCategory(article.category);
    const wordCount = (article.content || '').replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length;
    const serpTitle = formatSerpTitle(article.title, ' | Life Republic');

    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        '@id': `${fullUrl}#article`,
        'headline': article.title,
        'description': article.excerpt,
        'image': {
            '@type': 'ImageObject',
            'url': article.image.startsWith('http') ? article.image : `https://life-republic.in${article.image}`,
            'caption': buildArticleImageAlt(article.title, article.category),
        },
        'url': fullUrl,
        'datePublished': article.date,
        'dateModified': VERIFIED_CONTENT_DATE,
        'inLanguage': 'en-IN',
        'isAccessibleForFree': true,
        'wordCount': wordCount,
        'articleSection': article.category,
        'author': {
            '@type': 'Person',
            'name': authorProfile.name,
            'jobTitle': authorProfile.role,
            'knowsAbout': authorProfile.specialization,
            'worksFor': { '@id': 'https://life-republic.in/#organization' },
        },
        'reviewedBy': { '@id': 'https://life-republic.in/#organization' },
        'publisher': {
            '@id': 'https://life-republic.in/#organization',
        },
        'mainEntityOfPage': {
            '@type': 'WebPage',
            '@id': fullUrl,
        },
    };

    const schemas: Record<string, unknown>[] = [
        articleSchema,
        ...(article.faqs && article.faqs.length > 0 ? [generateFAQSchema(article.faqs)] : []),
    ];

    const relatedReports = INSIGHTS_DATA.filter((r) => r.slug !== article.slug).slice(0, 3);

    return (
        <div className="bg-[#050505] min-h-screen text-white pb-20">
            <SEO
                title={serpTitle}
                description={article.excerpt}
                canonical={canonicalPath}
                image={article.image}
                imageAlt={buildArticleImageAlt(article.title, article.category)}
                type="article"
                schema={schemas}
                breadcrumbItems={[
                    { name: 'Home', item: '/' },
                    { name: 'Market Reports', item: '/market-reports' },
                    { name: article.title, item: canonicalPath },
                ]}
            />

            {/* Reading Progress Bar */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#E5C07B] to-amber-500 origin-left z-50"
                style={{ scaleX }}
            />

            {/* Hero Image */}
            <div className="relative h-[55vh] md:h-[62vh] w-full mt-16 md:mt-0">
                <div className="absolute inset-0 bg-black/65 z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/50 to-transparent z-10" />
                <img
                    src={article.image}
                    alt={buildArticleImageAlt(article.title, article.category)}
                    className="w-full h-full object-cover"
                />

                <div className="absolute bottom-0 left-0 right-0 z-20 pb-12 md:pb-16">
                    <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
                        <Link
                            to="/market-reports"
                            className="inline-flex items-center gap-2 text-[#E5C07B] hover:underline transition-colors text-xs font-bold uppercase tracking-widest mb-6"
                        >
                            <ChevronLeft size={16} /> All {INSIGHTS_DATA.length} Market Reports
                        </Link>

                        <div className="mb-4 inline-block px-3.5 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-widest border border-white/20 text-[#E5C07B]">
                            {article.category}
                        </div>

                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-sans tracking-tight mb-6 leading-tight text-white">
                            {article.title}
                        </h1>

                        <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-gray-300 font-semibold">
                            <div className="flex items-center gap-2">
                                <User size={15} className="text-[#E5C07B]" />
                                {article.author}
                            </div>
                            <div className="flex items-center gap-2">
                                <Calendar size={15} className="text-[#E5C07B]" />
                                {article.date}
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock size={15} className="text-[#E5C07B]" />
                                {article.readTime}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Article Content */}
            <div className="container mx-auto px-4 lg:px-8 max-w-4xl pt-10 space-y-12">
                <SERPDirectAnswerCard
                    question={`Executive Research Summary: ${article.category}`}
                    answer={article.excerpt}
                    facts={[
                        { label: 'Analyst', value: authorProfile.name },
                        { label: 'Published / Audit', value: article.date },
                        { label: 'Read Depth', value: article.readTime },
                        { label: 'Verification', value: 'MahaRERA & Sub-Registrar' },
                    ]}
                    badge={`${article.category} · Market Report`}
                    theme="dark"
                />
                <EditorialTrustBanner category={article.category} author={authorProfile} theme="dark" />
                {(article.relatedArtifactSlug || article.relatedFaqSlug || article.relatedProjectSlug) && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {article.relatedArtifactSlug && (
                            <Link
                                to={`/artifacts/${article.relatedArtifactSlug}`}
                                className="bg-[#12151C] border border-white/15 hover:border-[#E5C07B]/50 rounded-2xl p-4 flex items-center justify-between gap-2"
                            >
                                <div>
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#E5C07B] flex items-center gap-1">
                                        <FileSpreadsheet size={12} /> Spec Artifact
                                    </span>
                                    <span className="text-xs font-bold text-white mt-0.5 block">Open Data Ledger</span>
                                </div>
                                <ArrowRight size={14} className="text-[#E5C07B] shrink-0" />
                            </Link>
                        )}
                        {article.relatedFaqSlug && (
                            <Link
                                to={`/faqs/${article.relatedFaqSlug}`}
                                className="bg-[#12151C] border border-white/15 hover:border-[#E5C07B]/50 rounded-2xl p-4 flex items-center justify-between gap-2"
                            >
                                <div>
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#E5C07B] flex items-center gap-1">
                                        <HelpCircle size={12} /> Topic Q&amp;A
                                    </span>
                                    <span className="text-xs font-bold text-white mt-0.5 block">Browse Related FAQs</span>
                                </div>
                                <ArrowRight size={14} className="text-[#E5C07B] shrink-0" />
                            </Link>
                        )}
                        {article.relatedProjectSlug && (
                            <Link
                                to={`/projects/${article.relatedProjectSlug}`}
                                className="bg-[#12151C] border border-white/15 hover:border-[#E5C07B]/50 rounded-2xl p-4 flex items-center justify-between gap-2"
                            >
                                <div>
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#E5C07B] flex items-center gap-1">
                                        <Building2 size={12} /> Flagship Sector
                                    </span>
                                    <span className="text-xs font-bold text-white mt-0.5 block">View Floor Plans</span>
                                </div>
                                <ArrowRight size={14} className="text-[#E5C07B] shrink-0" />
                            </Link>
                        )}
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-1 hidden lg:block">
                        <div className="sticky top-32 flex flex-col gap-6 items-center">
                            <button
                                type="button"
                                onClick={() => {
                                    if (typeof navigator !== 'undefined' && navigator.share) {
                                        navigator.share({ title: article.title, url: fullUrl }).catch(() => {});
                                    }
                                }}
                                className="p-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-colors"
                                aria-label="Share Market Report"
                                title="Share Article"
                            >
                                <Share2 size={18} />
                            </button>
                        </div>
                    </div>

                    <div className="lg:col-span-11">
                        <article className="prose prose-invert prose-lg max-w-none prose-headings:font-sans prose-headings:font-bold prose-a:text-[#E5C07B] prose-table:border prose-table:border-white/15 prose-th:bg-white/10 prose-th:p-3 prose-td:p-3 prose-img:rounded-2xl">
                            <ReactMarkdown remarkPlugins={[remarkGfm]}>{article.content}</ReactMarkdown>
                        </article>

                        {article.faqs && article.faqs.length > 0 && (
                            <section aria-label="Report Questions" className="mt-12 pt-8 border-t border-white/10 space-y-4">
                                <h2 className="text-2xl font-bold text-white">Key Buyer &amp; Investor Questions</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {article.faqs.map((faq, idx) => (
                                        <div key={idx} className="bg-[#12151C] border border-white/15 rounded-2xl p-5 space-y-2">
                                            <h3 className="text-sm sm:text-base font-bold text-white flex items-start gap-2">
                                                <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                                                <span>{faq.question}</span>
                                            </h3>
                                            <p className="faq-answer text-sm text-gray-300 leading-relaxed pl-6">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                                    <User size={22} className="text-[#E5C07B]" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Written by</p>
                                    <p className="font-bold text-base text-white">{article.author}</p>
                                </div>
                            </div>
                            <Link
                                to="/market-reports"
                                className="px-7 py-3.5 bg-[#E5C07B] text-[#050505] hover:bg-white rounded-full font-bold uppercase tracking-wider text-xs transition-all text-center w-full md:w-auto"
                            >
                                View All Market Reports
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Sibling Reports */}
                <section aria-label="More Market Reports" className="pt-8 border-t border-white/10 space-y-4">
                    <h2 className="text-xl sm:text-2xl font-bold text-white">Related Hinjewadi Valuation Studies</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {relatedReports.map((rel) => (
                            <Link
                                key={rel.slug}
                                to={`/market-reports/${rel.slug}`}
                                className="bg-[#12151C] border border-white/15 hover:border-[#E5C07B]/50 rounded-2xl p-5 flex flex-col justify-between gap-3"
                            >
                                <span className="text-[11px] font-bold uppercase tracking-wider text-[#E5C07B]">
                                    {rel.category}
                                </span>
                                <h3 className="text-sm font-bold text-white line-clamp-2">{rel.title}</h3>
                                <span className="text-xs font-bold text-[#E5C07B] inline-flex items-center gap-1">
                                    Read Report <ArrowRight size={13} />
                                </span>
                            </Link>
                        ))}
                    </div>
                </section>
            </div>

            <div className="mt-16">
                <EcosystemDirectory
                    theme="dark"
                    heading="Explore Kolte Patil Life Republic Clusters Referenced in This Report"
                    subheading="Review live MahaRERA registrations, carpet areas, and configuration availability across Hinjewadi's 390-acre integrated township."
                />
            </div>
        </div>
    );
};

export default Article;
