import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { SEO } from '../components/seo/SEO';
import { SERPDirectAnswerCard } from '../components/seo/SERPDirectAnswerCard';
import { EditorialTrustBanner } from '../components/seo/EditorialTrustBanner';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';
import { formatSerpTitle, resolveAuthorForCategory, VERIFIED_CONTENT_DATE } from '../data/editorial-eeat';
import {
    Calendar,
    ArrowLeft,
    ArrowRight,
    User,
    Clock,
    Sparkles,
    Target,
    ChevronRight,
    Building2,
    FileSpreadsheet,
    HelpCircle,
    CheckCircle2,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { ShareButtons } from '../components/ui/ShareButtons';
import { supabase } from '../lib/supabase';
import type { BlogPost } from '../lib/types';
import localBlogs from '../data/blogs.json';
import { buildArticleImageAlt } from '../lib/image-seo';
import { generateFAQSchema } from '../utils/schemaGenerator';

interface EnrichedLocalBlog extends Partial<BlogPost> {
    id: string;
    title: string;
    slug: string;
    date?: string;
    author?: string;
    category?: string;
    image?: string;
    excerpt?: string;
    content: string;
    tags?: string[];
    relatedProjectSlug?: string;
    relatedArtifactSlug?: string;
    relatedFaqSlug?: string;
    faqs?: { question: string; answer: string }[];
}

export const BlogPostPage: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const initialPost = (localBlogs as EnrichedLocalBlog[]).find((b) => b.slug === slug) || null;
    const initialRelated = (localBlogs as EnrichedLocalBlog[]).filter((b) => b.slug !== slug).slice(0, 3);
    const [post, setPost] = useState<EnrichedLocalBlog | null>(initialPost);
    const [related, setRelated] = useState<EnrichedLocalBlog[]>(initialRelated);
    const [loading, setLoading] = useState(!initialPost);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const localPost = (localBlogs as EnrichedLocalBlog[]).find((b) => b.slug === slug) || null;
        if (localPost) {
            setPost(localPost);
            setRelated((localBlogs as EnrichedLocalBlog[]).filter((b) => b.slug !== slug).slice(0, 3));
            setError(null);
            setLoading(false);
            return;
        }

        const fetchPost = async () => {
            if (!slug) return;
            try {
                const { data, error: sbErr } = await supabase
                    .from('posts')
                    .select('*')
                    .eq('slug', slug)
                    .single();

                if (sbErr || !data) {
                    throw new Error('Post not found locally or in DB');
                }

                const postData = data as EnrichedLocalBlog;
                setPost(postData);

                const { data: relatedData } = await supabase
                    .from('posts')
                    .select('*')
                    .eq('published', true)
                    .neq('slug', slug)
                    .limit(3);

                if (relatedData && relatedData.length > 0) {
                    setRelated(relatedData as EnrichedLocalBlog[]);
                } else {
                    setRelated((localBlogs as EnrichedLocalBlog[]).filter((b) => b.slug !== slug).slice(0, 3));
                }
            } catch (err: any) {
                console.error('Error fetching post:', err.message);
                setError('Failed to load post. It may have been removed or does not exist.');
            } finally {
                setLoading(false);
            }
        };

        fetchPost();
    }, [slug]);

    const formatDate = (dateString?: string) => {
        if (!dateString) return '';
        const parsed = new Date(dateString);
        if (Number.isNaN(parsed.getTime())) return dateString;
        return parsed.toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    if (loading) {
        return (
            <div className="min-h-[75vh] bg-white flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (error || !post) {
        return (
            <div className="min-h-[75vh] pt-4 flex flex-col items-center justify-center text-center px-4">
                <SEO
                    title="Article Not Found | Kolte Patil Life Republic"
                    description="Explore all Kolte Patil Life Republic Hinjewadi blogs, residential reviews, and township monographs."
                    canonical="/media-center"
                    noindex={true}
                />
                <h1 className="text-4xl font-sans font-bold text-[#202124] mb-4">Article Not Found</h1>
                <p className="text-[#5F6368] mb-8 max-w-md">{error || 'The requested article could not be retrieved.'}</p>
                <Link to="/media-center">
                    <Button variant="primary" className="rounded-full px-8">Return to Media Center</Button>
                </Link>
            </div>
        );
    }

    const displayDate = post.published_at || post.date || post.created_at || '2026-12-19';
    const canonicalPath = `/media-center/${post.slug}`;
    const fullUrl = `https://life-republic.in${canonicalPath}`;
    const isRawHtml = /^\s*<(?:p|div|section|h[1-6]|ul|ol|table)\b/i.test(post.content || '');
    const postImageUrl = post.image
        ? (post.image.startsWith('http') ? post.image : `https://life-republic.in${post.image}`)
        : 'https://life-republic.in/images/home/master-township.webp';

    const authorProfile = resolveAuthorForCategory(post.category);
    const wordCount = (post.content || '').replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length;
    const serpTitle = formatSerpTitle(post.title, ' | Life Republic');

    const blogPostingSchema = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        '@id': `${fullUrl}#blogposting`,
        'headline': post.title,
        'description': post.meta_description || post.excerpt || post.title,
        'image': {
            '@type': 'ImageObject',
            'url': postImageUrl,
            'caption': buildArticleImageAlt(post.title, post.tags?.[0] || post.category),
        },
        'url': fullUrl,
        'datePublished': displayDate,
        'dateModified': VERIFIED_CONTENT_DATE,
        'inLanguage': 'en-IN',
        'isAccessibleForFree': true,
        'wordCount': wordCount,
        'articleSection': post.category || 'Township Guide',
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
        blogPostingSchema,
        ...(post.faqs && post.faqs.length > 0 ? [generateFAQSchema(post.faqs)] : []),
    ];

    return (
        <div className="bg-white">
            <SEO
                title={serpTitle}
                description={post.meta_description || post.excerpt || post.content.substring(0, 160)}
                keywords={post.tags?.join(', ') || 'kolte patil life republic, real estate blog, hinjewadi real estate'}
                canonical={canonicalPath}
                image={post.image}
                imageAlt={buildArticleImageAlt(post.title, post.tags?.[0] || post.category)}
                type="article"
                schema={schemas}
                breadcrumbItems={[
                    { name: 'Home', item: '/' },
                    { name: 'Media Center', item: '/media-center' },
                    { name: post.title, item: canonicalPath },
                ]}
            />

            {/* Editorial Header */}
            <header className="relative pt-12 pb-20 bg-[#0A0C12] text-white overflow-hidden border-b border-white/10">
                {post.image && (
                    <div className="absolute inset-0 opacity-20">
                        <img
                            loading="lazy"
                            src={post.image}
                            alt={buildArticleImageAlt(post.title, post.tags?.[0] || post.category)}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0C12]/80 via-[#0A0C12]/85 to-[#0A0C12]" />
                    </div>
                )}

                <div className="container mx-auto px-4 relative z-20">
                    <div className="max-w-4xl mx-auto">
                        <Link
                            to="/media-center"
                            className="inline-flex items-center text-[#E5C07B] font-bold hover:underline mb-8 transition-colors text-xs uppercase tracking-wider"
                        >
                            <ArrowLeft size={15} className="mr-2" /> Back to All {(localBlogs as unknown[]).length} Township Blogs
                        </Link>

                        <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-gray-300 mb-5">
                            {post.category && (
                                <span className="px-3 py-1 rounded-full bg-[#E5C07B]/15 border border-[#E5C07B]/35 text-[#E5C07B] uppercase tracking-wider text-[11px] font-bold">
                                    {post.category}
                                </span>
                            )}
                            <span className="flex items-center gap-1.5">
                                <Calendar size={14} className="text-[#E5C07B]" /> {formatDate(displayDate)}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <User size={14} className="text-[#E5C07B]" /> {post.author || 'Life Republic Advisory'}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Clock size={14} className="text-[#E5C07B]" /> {Math.max(3, Math.ceil((post.content || '').length / 700))} MIN READ
                            </span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold text-white mb-6 leading-tight tracking-tight">
                            {post.title}
                        </h1>

                        {post.tags && post.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {post.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="bg-white/10 text-gray-200 border border-white/15 px-3 py-1 rounded-full text-xs font-medium"
                                    >
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </header>

            <article className="relative bg-white -mt-8 rounded-t-[2rem] z-30 border-t border-gray-200">
                <div className="max-w-4xl mx-auto px-6 py-12 space-y-10">
                    <SERPDirectAnswerCard
                        question={`Key Takeaways: ${post.category || 'Kolte Patil Life Republic Guide'}`}
                        answer={post.meta_description || post.excerpt || post.title}
                        facts={[
                            { label: 'Topic Focus', value: post.category || 'Township' },
                            { label: 'Author Desk', value: authorProfile.name },
                            { label: 'Reading Scope', value: `${wordCount} Words` },
                            { label: 'MahaRERA Reg.', value: 'A0321262401295' },
                        ]}
                        badge="Editorial Brief · Hinjewadi 2026"
                        theme="light"
                    />
                    <EditorialTrustBanner category={post.category} author={authorProfile} theme="light" />
                    {/* Quick Cross-Navigation Strip for Featured Cluster */}
                    {(post.relatedProjectSlug || post.relatedArtifactSlug || post.relatedFaqSlug) && (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#F8F9FA] p-4 rounded-2xl border border-gray-200">
                            {post.relatedProjectSlug && (
                                <Link
                                    to={`/projects/${post.relatedProjectSlug}`}
                                    className="bg-white rounded-xl p-3.5 border border-gray-200 hover:border-amber-600/50 transition-colors flex items-center justify-between gap-2"
                                >
                                    <div>
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 flex items-center gap-1">
                                            <Building2 size={12} /> Cluster Monograph
                                        </span>
                                        <span className="text-xs font-bold text-[#202124] mt-0.5 block">
                                            Explore Project &amp; Floor Plans
                                        </span>
                                    </div>
                                    <ArrowRight size={14} className="text-amber-700 shrink-0" />
                                </Link>
                            )}
                            {post.relatedArtifactSlug && (
                                <Link
                                    to={`/artifacts/${post.relatedArtifactSlug}`}
                                    className="bg-white rounded-xl p-3.5 border border-gray-200 hover:border-amber-600/50 transition-colors flex items-center justify-between gap-2"
                                >
                                    <div>
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 flex items-center gap-1">
                                            <FileSpreadsheet size={12} /> Spec Dossier
                                        </span>
                                        <span className="text-xs font-bold text-[#202124] mt-0.5 block">
                                            Open Technical Artifact
                                        </span>
                                    </div>
                                    <ArrowRight size={14} className="text-amber-700 shrink-0" />
                                </Link>
                            )}
                            {post.relatedFaqSlug && (
                                <Link
                                    to={`/faqs/${post.relatedFaqSlug}`}
                                    className="bg-white rounded-xl p-3.5 border border-gray-200 hover:border-amber-600/50 transition-colors flex items-center justify-between gap-2"
                                >
                                    <div>
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 flex items-center gap-1">
                                            <HelpCircle size={12} /> Buyer Q&amp;A
                                        </span>
                                        <span className="text-xs font-bold text-[#202124] mt-0.5 block">
                                            Read Sector FAQs
                                        </span>
                                    </div>
                                    <ArrowRight size={14} className="text-amber-700 shrink-0" />
                                </Link>
                            )}
                        </div>
                    )}

                    {/* Proper Markdown or HTML Rendering */}
                    <div className="prose prose-lg max-w-none prose-headings:font-sans prose-headings:text-[#202124] prose-headings:font-bold prose-p:text-[#3C4043] prose-p:leading-relaxed prose-li:text-[#3C4043] prose-strong:text-[#202124] prose-table:border prose-table:border-gray-200 prose-th:bg-gray-100 prose-th:p-3 prose-td:p-3 prose-a:text-amber-700 prose-a:font-semibold">
                        {isRawHtml ? (
                            <div dangerouslySetInnerHTML={{ __html: post.content }} />
                        ) : (
                            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                {post.content}
                            </ReactMarkdown>
                        )}
                    </div>

                    {/* Article Embedded Buyer FAQs */}
                    {post.faqs && post.faqs.length > 0 && (
                        <section aria-label="Article Frequently Asked Questions" className="pt-8 border-t border-gray-200 space-y-4">
                            <h2 className="text-2xl font-sans font-bold text-[#202124]">
                                Frequently Asked Questions
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {post.faqs.map((faq, idx) => (
                                    <div key={idx} className="bg-[#F8F9FA] border border-gray-200 rounded-2xl p-5 space-y-2">
                                        <h3 className="text-sm sm:text-base font-bold text-[#202124] flex items-start gap-2">
                                            <CheckCircle2 size={16} className="text-emerald-700 shrink-0 mt-0.5" />
                                            <span>{faq.question}</span>
                                        </h3>
                                        <p className="faq-answer text-sm text-[#3C4043] leading-relaxed pl-6">
                                            {faq.answer}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-[#F8F9FA] border border-gray-200 text-[#202124] rounded-full flex items-center justify-center">
                                <Target size={22} />
                            </div>
                            <div>
                                <p className="text-[#202124] font-bold">{post.author || 'Life Republic Media Desk'}</p>
                                <p className="text-xs text-[#5F6368] font-medium tracking-wider uppercase">Kolte Patil Life Republic Advisory</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-xs font-semibold text-[#5F6368]">Share Article</span>
                            <ShareButtons url={canonicalPath} title={post.title} />
                        </div>
                    </div>
                </div>
            </article>

            {/* Related Insights */}
            {related.length > 0 && (
                <section className="py-12 bg-[#F8F9FA] border-t border-gray-200">
                    <div className="container mx-auto px-4">
                        <div className="max-w-4xl mx-auto">
                            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-2 block">Complementary Reading</span>
                            <h2 className="text-2xl md:text-4xl font-sans font-bold text-[#202124] mb-8">
                                Related Kolte Patil Life Republic Guides
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {related.map((item) => (
                                    <Link key={item.id} to={`/media-center/${item.slug}`} className="group">
                                        <div className="bg-white rounded-2xl border border-gray-200 p-6 h-full flex flex-col hover:border-amber-600/50 transition-all shadow-sm">
                                            <div className="text-xs font-semibold text-amber-700 mb-3">
                                                {formatDate(item.published_at || item.date)}
                                            </div>
                                            <h3 className="text-base font-sans font-bold text-[#202124] mb-4 line-clamp-2 group-hover:text-amber-700 transition-colors">
                                                {item.title}
                                            </h3>
                                            <div className="mt-auto flex items-center gap-1.5 text-xs font-bold text-[#202124]">
                                                Read Guide <ChevronRight size={14} />
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Final CTA & Full Portfolio Directory */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-4 text-center mb-12">
                    <div className="max-w-3xl mx-auto bg-[#0A0C12] text-white rounded-3xl p-10 md:p-14 shadow-xl">
                        <Sparkles size={36} className="text-[#E5C07B] mx-auto mb-4" />
                        <h2 className="text-2xl md:text-4xl font-sans font-bold text-white mb-4">
                            Compare All 16 Clusters Inside Life Republic
                        </h2>
                        <p className="text-gray-300 text-base mb-8 leading-relaxed">
                            Inspect verified RERA specification artifacts, carpet comparisons, or schedule an official site tour at Marunji, Hinjewadi.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link to="/artifacts" className="bg-[#E5C07B] text-[#0A0C12] px-7 py-3.5 rounded-full font-bold text-sm hover:bg-white transition-colors">
                                Open Spec Artifacts
                            </Link>
                            <Link to="/faqs" className="bg-white/10 border border-white/20 text-white px-7 py-3.5 rounded-full font-bold text-sm hover:bg-white/20 transition-colors">
                                Read 110+ Cluster FAQs
                            </Link>
                        </div>
                    </div>
                </div>
                <EcosystemDirectory
                    theme="light"
                    heading="Explore Kolte Patil Life Republic Residential Clusters"
                    subheading="Connect editorial updates directly to MahaRERA-registered towers, row houses, villas, and bungalow plots inside Hinjewadi's 390-acre township."
                />
            </section>
        </div>
    );
};
