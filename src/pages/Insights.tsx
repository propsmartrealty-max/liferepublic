import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ChevronRight, TrendingUp } from 'lucide-react';
import { INSIGHTS_DATA } from '../data/market-reports';
import { SEO } from '../components/seo/SEO';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';
import { buildArticleImageAlt } from '../lib/image-seo';

const Insights = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const collectionSchema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Pune Real Estate Insights & Market Research Reports | Kolte Patil Life Republic',
        url: 'https://life-republic.in/market-reports',
        description: 'Data-driven real estate research studies, active cluster comparisons, Metro Line 3 impact analyses, and NRI guides for Kolte Patil Life Republic Hinjewadi.',
        mainEntity: {
            '@type': 'ItemList',
            itemListElement: INSIGHTS_DATA.map((rep, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: rep.title,
                url: `https://life-republic.in/market-reports/${rep.slug}`
            }))
        }
    };

    return (
        <div className="bg-[#050505] min-h-screen text-white pt-4 pb-20">
            <SEO 
                title="Pune Real Estate Insights & Market Trends | Life Republic"
                description="Expert analysis on the Pune real estate market, Hinjewadi property trends, Metro Line 3 impact, and ROI metrics for Kolte Patil Life Republic."
                canonical="/market-reports"
                schema={collectionSchema}
            />
            
            <div className="container mx-auto px-4 lg:px-8">
                <div className="max-w-4xl mb-16">
                    <div 
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-bold uppercase tracking-widest text-white/70 mb-6"
                    >
                        <TrendingUp size={16} className="text-white" />
                        Market Intelligence ({INSIGHTS_DATA.length} Research Reports)
                    </div>
                    <h1 
                        className="text-5xl md:text-7xl font-sans font-bold mb-6 tracking-tight"
                    >
                        Pune Real Estate <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">
                            Market Insights.
                        </span>
                    </h1>
                    <p 
                        className="text-xl text-gray-300 font-light"
                    >
                        Data-driven analysis, infrastructure updates, all-16 cluster comparisons, and investment strategies for Kolte Patil Life Republic and the Hinjewadi IT corridor.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {INSIGHTS_DATA.map((article) => (
                        <div key={article.id}>
                            <Link to={`/market-reports/${article.slug}`} className="group block h-full bg-[#0A0A0A] border border-white/10 rounded-3xl overflow-hidden hover:border-white/30 transition-all duration-500 hover:-translate-y-2">
                                <div className="relative h-64 overflow-hidden">
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all z-10" />
                                    <img 
                                        src={article.image} 
                                        alt={buildArticleImageAlt(article.title, article.category)}
                                        loading="lazy"
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                                    />
                                    <div className="absolute top-4 left-4 z-20">
                                        <span className="px-3 py-1 bg-black/60 backdrop-blur-md border border-white/20 rounded-full text-xs font-bold uppercase tracking-widest text-white">
                                            {article.category}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-8">
                                    <div className="flex items-center gap-4 text-xs text-gray-300 font-bold uppercase tracking-widest mb-4">
                                        <div className="flex items-center gap-1.5">
                                            <Calendar size={14} />
                                            {article.date}
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <Clock size={14} />
                                            {article.readTime}
                                        </div>
                                    </div>
                                    <h2 className="text-2xl font-bold mb-4 line-clamp-3 group-hover:text-gray-300 transition-colors">
                                        {article.title}
                                    </h2>
                                    <p className="text-gray-300 mb-8 line-clamp-3 font-light text-sm">
                                        {article.excerpt}
                                    </p>
                                    <div className="flex items-center text-sm font-bold uppercase tracking-widest text-[#E5C07B] group-hover:translate-x-2 transition-transform">
                                        Read Article <ChevronRight size={16} className="ml-1" />
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>

                <div className="mt-16">
                    <EcosystemDirectory
                        theme="dark"
                        heading="Featured Clusters Across Hinjewadi's 390-Acre Township"
                        subheading="Explore active launches and ready-to-move projects cited in our West Pune property market and Metro Line 3 reports."
                    />
                </div>
            </div>
        </div>
    );
};

export default Insights;
