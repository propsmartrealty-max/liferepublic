import React from 'react';
import { Link } from 'react-router-dom';
import { seoClusters } from '../data/seo-clusters';
import { ArrowRight } from 'lucide-react';
import { SEO } from '../components/seo/SEO';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';

export const InsightsLanding: React.FC = () => {
    const categories = [
        { title: 'Configurations', data: seoClusters.configurations },
        { title: 'Top Locations', data: seoClusters.locations },
        { title: 'Market Themes', data: seoClusters.themes },
    ];

    return (
        <div className="bg-[#08090C] min-h-[75vh] pt-8 pb-20 text-white">
            <SEO
                title="Pune Real Estate Insights & Cluster Guides | Kolte Patil Life Republic"
                description="Explore configuration breakdowns, Hinjewadi–Marunji location analyses, Metro Line 3 impact, and investment insights across all 16 Kolte Patil Life Republic sectors."
                canonical="/insights"
                breadcrumbItems={[
                    { name: 'Home', item: '/' },
                    { name: 'Insights', item: '/insights' },
                ]}
            />

            <div className="container mx-auto px-4 max-w-7xl">
                <div className="max-w-4xl mx-auto text-center mb-14 pt-6">
                    <span className="text-[#E5C07B] text-xs font-bold uppercase tracking-widest block mb-3">
                        Market Knowledge Hub
                    </span>
                    <h1 className="text-4xl md:text-5xl font-sans font-bold text-white mb-5">
                        Kolte Patil Life Republic &amp; Hinjewadi Insights
                    </h1>
                    <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                        Deep dives into residential configurations, micro-market price momentum, Metro Line 3 transit gains, and all 16 sectors across West Pune&apos;s 390-acre township.
                    </p>
                </div>

                <div className="space-y-16">
                    {categories.map((category) => (
                        <div key={category.title}>
                            <h2 className="text-2xl sm:text-3xl font-sans font-bold text-[#E5C07B] mb-6 pb-3 border-b border-white/15">
                                {category.title}
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {category.data.map((item) => (
                                    <Link
                                        key={item.slug}
                                        to={`/insights/${item.slug}`}
                                        className="group bg-[#12151C] border border-white/15 hover:border-[#E5C07B]/50 rounded-2xl p-6 shadow-sm transition-all duration-300 flex flex-col justify-between"
                                    >
                                        <div>
                                            <h3 className="text-lg font-bold text-white mb-2.5 group-hover:text-[#E5C07B] transition-colors">
                                                {item.name}
                                            </h3>
                                            <p className="text-sm text-gray-300 line-clamp-2 leading-relaxed">
                                                Explore verified MahaRERA sectors, pricing tiers, carpet ranges, and ROI analysis for {item.name.toLowerCase()}.
                                            </p>
                                        </div>
                                        <div className="mt-5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E5C07B]">
                                            Read Guide
                                            <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-16">
                <EcosystemDirectory
                    theme="dark"
                    heading="Explore All 16 Kolte Patil Life Republic Sectors"
                    subheading="Navigate from thematic insights directly to dedicated project floor plans, specification artifacts, and verified FAQs."
                />
            </div>
        </div>
    );
};
