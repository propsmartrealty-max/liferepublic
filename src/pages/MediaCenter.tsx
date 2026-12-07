import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SEO } from '../components/seo/SEO';
import { Calendar, ArrowRight, Play, Newspaper, Sparkles, Building2, TrendingUp, Globe, ShieldCheck } from 'lucide-react';
import { ShareButtons } from '../components/ui/ShareButtons';
import { supabase } from '../lib/supabase';
import type { BlogPost } from '../lib/types';
import localBlogs from '../data/blogs.json';
import { buildArticleImageAlt } from '../lib/image-seo';

export const MediaCenter: React.FC = () => {
    const [posts, setPosts] = useState<BlogPost[]>(localBlogs as any);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const { data, error } = await supabase
                    .from('posts')
                    .select('*')
                    .eq('published', true)
                    .order('published_at', { ascending: false });

                if (error || !data || data.length === 0) {
                    console.log('Falling back to highly optimized local SEO blogs');
                    setPosts(localBlogs as any);
                } else {
                    // Combine DB posts with local SEO posts
                    setPosts([...data, ...localBlogs] as any);
                }
            } catch (err: any) {
                console.error('Error fetching posts:', err.message);
                setPosts(localBlogs as any);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    const formatDate = (dateString?: string) => {
        if (!dateString) return '';
        return new Date(dateString).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <div className="bg-transparent">
            <SEO
                title="Sovereign Media Center | Press & Milestones | Life Republic"
                description="Access the Life Republic Media Center. 2026 construction updates, architectural monographs, and resident stories from Pune's 390-acre township."
                keywords="Life Republic News, Construction Updates Hinjewadi, Hinjewadi Metro Update 2026, Kolte Patil Life Republic Blog"
                canonical="/media-center"
            />

            {/* Sovereign Hero */}
            <section className="relative pt-40 pb-32 bg-white overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-secondary z-10"></div>
                <div className="absolute inset-0 bg-[url('/images/aerial-sunset.png')] bg-cover bg-center opacity-30 grayscale blur-[2px]"></div>
                
                <div className="container mx-auto px-4 relative z-20 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                    >
                        <div className="inline-flex items-center gap-4 px-6 py-3 bg-accent/20 border border-accent/30 rounded-full mb-12 backdrop-blur-xl">
                            <Newspaper size={16} className="rainbow-text-clip font-bold" />
                            <span className="text-[10px] font-bold tracking-tight font-semibold rainbow-text-clip font-bold">Sovereign Archive v5.5</span>
                        </div>
                        <h1 className="text-5xl md:text-9xl font-sans font-bold text-[#202124] mb-10 tracking-tighter leading-none">
                            The Media <br /> <span className="rainbow-text-clip font-bold italic text-5xl md:text-[5rem] lg:text-[6rem]">Nexus.</span>
                        </h1>
                        <p className="text-2xl text-[#5F6368] font-medium max-w-3xl mx-auto leading-relaxed">
                            Synthesizing the structural evolution of Pune's premier township. Access the definitive monograph of our 2026 Hinjewadi transformation.
                        </p>
                    </motion.div>
                </div>

                {/* Sovereign News Ticker */}
                <div className="absolute bottom-0 left-0 w-full bg-transparent/5 backdrop-blur-3xl border-t border-white/20 py-6 z-20 overflow-hidden">
                    <div className="flex animate-marquee whitespace-nowrap">
                        {[
                            "METRO LINE 3: Ph 3 Structural Synthesis at 92% Completion",
                            "SPINE ROAD: 150ft High-Velocity Backbone Fully Operational",
                            "ATMOS CLUSTER: Final Structural Milestone Targeted for Q4 2025",
                            "LIFE REPUBLIC: 12,000+ Citizens Now Part of the Monograph",
                            "QRIOUS SMART HOMES: Neural Integration Phase 1 Commencing"
                        ].map((news, i) => (
                            <span key={`news-ticker-${i}`} className="text-[11px] font-bold rainbow-text-clip font-bold tracking-tight font-semibold mx-16 flex items-center gap-4 group">
                                <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div> {news}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 bg-[#F8F9FA]/30">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row items-end justify-between mb-8 gap-8 border-b border-white/20 pb-12">
                        <div className="max-w-2xl">
                            <span className="text-[10px] font-bold rainbow-text-clip font-bold tracking-tight font-semibold mb-4 block">Feed</span>
                            <h2 className="text-4xl md:text-5xl font-sans font-bold text-[#202124] tracking-tighter">Architectural Insights.</h2>
                        </div>
                        <div className="flex gap-6">
                            {[
                                { label: 'Press Releases', icon: Globe },
                                { label: 'Construction', icon: Building2 },
                                { label: 'Market ROI', icon: TrendingUp }
                            ].map((tab, i) => (
                                <button key={i} className="flex items-center gap-3 px-6 py-3 bg-white border border-white/20 rounded-full text-[10px] font-bold tracking-tight font-medium text-[#202124] hover:border-accent transition-all shadow-sm">
                                    <tab.icon size={14} className="rainbow-text-clip font-bold" /> {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {loading ? (
                        <div className="flex items-center justify-center py-16">
                            <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
                        </div>
                    ) : error ? (
                        <div className="text-center py-16">
                            <ShieldCheck size={48} className="text-red-400 mx-auto mb-6" />
                            <p className="text-[#202124] font-bold text-xl font-sans">{error}</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {posts.map((post, idx) => (
                                <motion.article
                                    key={post.id}
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="bg-[#151822] border border-white/20 rounded-[24px] overflow-hidden border border-white/20 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] transition-all group flex flex-col"
                                >
                                    <Link to={`/media-center/${post.slug}`} className="relative block h-80 overflow-hidden bg-gray-200">
                                        <div className="absolute inset-0 bg-white/30 group-hover:bg-transparent transition-all z-10"></div>
                                        <img loading="lazy"
                                            src={post.image || '/images/aerial-sunset.png'}
                                            alt={buildArticleImageAlt(post.title, post.tags?.[0])}
                                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                                        />
                                        <div className="absolute bottom-8 left-8 flex items-center gap-3 px-4 py-2 bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 text-[#202124] z-20">
                                            <Play size={16} fill="currentColor" />
                                            <span className="text-[10px] font-bold tracking-tight font-medium">View Monograph</span>
                                        </div>
                                    </Link>
                                    
                                    <div className="p-12 flex flex-col flex-grow">
                                        <div className="flex items-center gap-3 text-[10px] font-bold rainbow-text-clip font-bold tracking-tight font-semibold mb-6">
                                            <Calendar size={12} />
                                            {formatDate(post.published_at || post.created_at)}
                                        </div>
                                        <Link to={`/media-center/${post.slug}`}>
                                            <h2 className="text-3xl font-sans font-bold mb-6 text-[#202124] line-clamp-2 hover:rainbow-text-clip font-bold transition-colors leading-tight tracking-tighter">{post.title}</h2>
                                        </Link>
                                        <p className="text-[#5F6368] mb-10 flex-grow line-clamp-3 font-medium leading-relaxed text-lg">{post.excerpt || post.content.substring(0, 150)}...</p>
                                        
                                        <div className="flex items-center justify-between pt-10 border-t border-white/20">
                                            <Link to={`/media-center/${post.slug}`}>
                                                <button className="flex items-center gap-3 text-[10px] font-bold text-[#202124] tracking-tight font-semibold group/btn">
                                                    Read Full Thesis 
                                                    <ArrowRight size={16} className="rainbow-text-clip font-bold group-hover/btn:translate-x-2 transition-transform" />
                                                </button>
                                            </Link>
                                            <ShareButtons
                                                url={`/media-center/${post.slug}`}
                                                title={post.title}
                                            />
                                        </div>
                                    </div>
                                </motion.article>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Newsletter CTA */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="bg-white rounded-[24px] p-16 md:p-32 text-center relative overflow-hidden group shadow-2xl">
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none group-hover:scale-110 transition-transform duration-1000"></div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="relative z-10"
                        >
                            <Sparkles size={64} className="rainbow-text-clip font-bold mx-auto mb-10 animate-pulse" />
                            <h2 className="text-4xl md:text-5xl font-sans font-bold text-[#202124] mb-10 tracking-tighter">Subscribe to the <br /><span className="rainbow-text-clip font-bold italic">Sovereign Pulse.</span></h2>
                            <p className="text-[#5F6368] text-2xl mb-8 max-w-2xl mx-auto font-medium leading-relaxed">
                                Join 12,000+ citizens and investors. Receive direct architectural insights and 2026 infrastructure synthesis once a month.
                            </p>
                            <div className="flex flex-col md:flex-row gap-6 max-w-2xl mx-auto">
                                <input type="email" placeholder="Sovereign Email Address" className="flex-1 bg-[#151822] border border-white/20/5 border border-white/20 rounded-full px-10 py-6 text-[#202124] placeholder-gray-500 focus:outline-none focus:border-accent font-bold text-lg" />
                                <button className="bg-accent text-[#202124] px-16 py-6 rounded-full font-bold text-lg hover:bg-white hover:text-[#202124] transition-all shadow-xl shadow-accent/20">
                                    Join the Nexus
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};
