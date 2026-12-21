import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/seo/SEO';
import {
    Calendar,
    ArrowRight,
    Newspaper,
    Building2,
    TrendingUp,
    Globe,
    ShieldCheck,
    BookOpen,
} from 'lucide-react';
import { ShareButtons } from '../components/ui/ShareButtons';
import { supabase } from '../lib/supabase';
import type { BlogPost } from '../lib/types';
import localBlogs from '../data/blogs.json';
import { buildArticleImageAlt } from '../lib/image-seo';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';

interface LocalBlogEntry extends Partial<BlogPost> {
    id: string;
    title: string;
    slug: string;
    date?: string;
    category?: string;
    image?: string;
    excerpt?: string;
    content: string;
    tags?: string[];
}

const BLOG_FILTERS = ['All', 'Project Review', 'Investment', 'Infrastructure', 'Lifestyle', 'Luxury', 'Smart Living'];

export const MediaCenter: React.FC = () => {
    const [posts, setPosts] = useState<LocalBlogEntry[]>(localBlogs as LocalBlogEntry[]);
    const [activeCategory, setActiveCategory] = useState<string>('All');
    const [error] = useState<string | null>(null);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const { data, error: sbErr } = await supabase
                    .from('posts')
                    .select('*')
                    .eq('published', true)
                    .order('published_at', { ascending: false });

                if (!sbErr && data && data.length > 0) {
                    const seenSlugs = new Set((localBlogs as LocalBlogEntry[]).map((b) => b.slug));
                    const extra = (data as LocalBlogEntry[]).filter((d) => !seenSlugs.has(d.slug));
                    setPosts([...(localBlogs as LocalBlogEntry[]), ...extra]);
                }
            } catch {
                setPosts(localBlogs as LocalBlogEntry[]);
            }
        };

        fetchPosts();
    }, []);

    const filteredPosts = useMemo(() => {
        if (activeCategory === 'All') return posts;
        return posts.filter((p) => (p.category || '').toLowerCase() === activeCategory.toLowerCase());
    }, [posts, activeCategory]);

    const formatDate = (dateString?: string) => {
        if (!dateString) return 'Dec 2026';
        const d = new Date(dateString);
        if (Number.isNaN(d.getTime())) return dateString;
        return d.toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const collectionSchema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        'name': 'Kolte Patil Life Republic Media Center & Editorial Blog Hub',
        'description': 'In-depth sector reviews, infrastructure analyses, and investment monographs for Kolte Patil Life Republic Hinjewadi.',
        'url': 'https://life-republic.in/media-center',
    };

    return (
        <div className="bg-[#08090C] min-h-screen text-white">
            <SEO
                title={`Kolte Patil Life Republic Media Center & ${localBlogs.length} Township Blogs | Hinjewadi Pune`}
                description="Read 24 detailed blogs covering every Kolte Patil Life Republic project (Echoes, Canvas, Duet, Qrious, Atmos, Aros, 24K Espada, Sound of Soul, Nora Plots), Metro Line 3, and Hinjewadi ROI."
                keywords="Kolte Patil Life Republic blog, Life Republic reviews Hinjewadi, Echoes R31 review, Canvas R5 blog, Hinjewadi Metro Line 3 impact"
                canonical="/media-center"
                schema={collectionSchema}
                breadcrumbItems={[
                    { name: 'Home', item: '/' },
                    { name: 'Media Center & Blogs', item: '/media-center' },
                ]}
            />

            {/* Header */}
            <section className="pt-16 pb-12 border-b border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                    <div className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-[#E5C07B]/10 border border-[#E5C07B]/30 rounded-full text-[#E5C07B] text-xs font-bold uppercase tracking-widest">
                        <Newspaper size={14} />
                        <span>Township Editorial Archive · {posts.length} Verified Guides</span>
                    </div>
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-sans font-bold text-white tracking-tight leading-tight max-w-4xl">
                        Kolte Patil Life Republic Media Center &amp; Sector Blogs
                    </h1>
                    <p className="text-base sm:text-lg text-gray-300 max-w-3xl leading-relaxed">
                        Cluster-by-cluster project reviews, MahaRERA title breakdowns, Pune Metro Line 3 transit analysis, Anisha Global School coverage, and Hinjewadi investment monographs across all 16 Life Republic sectors.
                    </p>

                    {/* Quick Sub-Hub Navigation */}
                    <div className="flex flex-wrap gap-3 pt-2">
                        <Link
                            to="/market-reports"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-colors"
                        >
                            <TrendingUp size={13} className="text-[#E5C07B]" /> Market Research Reports (14)
                        </Link>
                        <Link
                            to="/artifacts"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-colors"
                        >
                            <Building2 size={13} className="text-[#E5C07B]" /> Technical Spec Artifacts (26)
                        </Link>
                        <Link
                            to="/faqs"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-colors"
                        >
                            <Globe size={13} className="text-[#E5C07B]" /> 110+ Project &amp; RERA FAQs
                        </Link>
                    </div>
                </div>
            </section>

            {/* Filter Tabs & Articles Grid */}
            <section className="py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
                        <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
                            <BookOpen size={22} className="text-[#E5C07B]" />
                            <span>Showing {filteredPosts.length} Articles</span>
                        </h2>
                        <div className="flex flex-wrap gap-2">
                            {BLOG_FILTERS.map((cat) => (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => setActiveCategory(cat)}
                                    className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                                        activeCategory === cat
                                            ? 'bg-[#E5C07B] text-[#08090C]'
                                            : 'bg-[#12151C] text-gray-300 border border-white/15 hover:border-[#E5C07B]/50'
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    {error ? (
                        <div className="text-center py-12">
                            <ShieldCheck size={40} className="text-red-400 mx-auto mb-4" />
                            <p className="text-white font-bold text-lg">{error}</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredPosts.map((post) => (
                                <article
                                    key={post.id || post.slug}
                                    className="bg-[#12151C] border border-white/15 hover:border-[#E5C07B]/50 rounded-2xl overflow-hidden transition-all group flex flex-col"
                                >
                                    <Link to={`/media-center/${post.slug}`} className="relative block h-52 overflow-hidden bg-black">
                                        <img
                                            loading="lazy"
                                            src={post.image || '/images/home/master-township.webp'}
                                            alt={buildArticleImageAlt(post.title, post.tags?.[0] || post.category)}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-85 group-hover:opacity-100"
                                        />
                                        {post.category && (
                                            <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md text-[11px] font-bold text-[#E5C07B] border border-white/15">
                                                {post.category}
                                            </span>
                                        )}
                                    </Link>

                                    <div className="p-6 flex flex-col flex-grow">
                                        <div className="flex items-center gap-2 text-xs font-semibold text-[#E5C07B] mb-3">
                                            <Calendar size={13} />
                                            <span>{formatDate(post.published_at || post.date || post.created_at)}</span>
                                        </div>
                                        <Link to={`/media-center/${post.slug}`}>
                                            <h3 className="text-xl font-sans font-bold mb-3 text-white line-clamp-2 group-hover:text-[#E5C07B] transition-colors leading-snug">
                                                {post.title}
                                            </h3>
                                        </Link>
                                        <p className="text-sm text-gray-300 mb-6 flex-grow line-clamp-3 leading-relaxed">
                                            {post.excerpt || (post.content || '').replace(/[#*|]/g, '').slice(0, 140)}
                                        </p>

                                        <div className="flex items-center justify-between pt-4 border-t border-white/10">
                                            <Link
                                                to={`/media-center/${post.slug}`}
                                                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E5C07B] hover:underline"
                                            >
                                                <span>Read Article</span>
                                                <ArrowRight size={14} />
                                            </Link>
                                            <ShareButtons url={`/media-center/${post.slug}`} title={post.title} />
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <EcosystemDirectory
                theme="dark"
                heading="Explore All 16 Residential Projects Covered Across Our Blogs"
                subheading="Navigate directly from township research articles into MahaRERA project profiles, pricing tiers, and floor plans."
            />
        </div>
    );
};
