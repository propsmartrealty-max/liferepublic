import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { getInsightData } from '../data/insights';
import { generateArticleSchema } from '../utils/schemaGenerator';
import { ChevronRight, Calendar, Tag } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { SEO } from '../components/seo/SEO';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';

export const InsightDetail: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const article = slug ? getInsightData(slug) : null;

    if (!article) {
        return <Navigate to="/insights" replace />;
    }

    return (
        <div className="bg-surface min-h-[75vh] pt-4 pb-24">
            <SEO
                title={article.title}
                description={article.excerpt}
                canonical={`/insights/${article.slug}`}
                type="article"
                schema={generateArticleSchema({
                    title: article.title,
                    description: article.excerpt,
                    slug: article.slug,
                    date: article.publishDate
                })}
                breadcrumbItems={[
                    { name: 'Home', item: '/' },
                    { name: 'Insights', item: '/insights' },
                    { name: article.title, item: `/insights/${article.slug}` }
                ]}
            />

            <div className="container mx-auto px-4">
                {/* Breadcrumbs */}
                <div className="flex items-center gap-2 text-xs font-bold tracking-tight font-medium text-[#5F6368] mb-12 overflow-x-auto whitespace-nowrap pb-2">
                    <Link to="/" className="hover:rainbow-text-clip font-bold transition-colors">Home</Link>
                    <ChevronRight size={12} />
                    <Link to="/insights" className="hover:rainbow-text-clip font-bold transition-colors">Insights</Link>
                    <ChevronRight size={12} />
                    <span className="text-[#E5C07B]">{article.title}</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Main Content */}
                    <div className="lg:col-span-8">
                        <header className="mb-12">
                            <span className="rainbow-text-clip font-bold text-xs font-bold tracking-tight font-semibold block mb-4">
                                {article.category}
                            </span>
                            <h1 className="text-4xl md:text-5xl font-sans font-bold text-[#E5C07B] mb-6 leading-tight">
                                {article.title}
                            </h1>
                            <div className="flex items-center gap-6 text-sm text-[#202124]">
                                <div className="flex items-center gap-2">
                                    <Calendar size={16} className="rainbow-text-clip font-bold" />
                                    <span>{new Date(article.publishDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                                </div>
                            </div>
                        </header>

                        {/* Article Content */}
                        <article 
                            className="prose prose-lg prose-headings:font-sans prose-headings:text-[#E5C07B] prose-p:text-[#202124] prose-a:rainbow-text-clip font-bold hover:prose-a:rainbow-text-clip font-bold-dark max-w-none mb-12"
                            dangerouslySetInnerHTML={{ __html: article.content }}
                        />

                        {/* Tags */}
                        <div className="flex flex-wrap gap-3 mt-12 pt-8 border-t border-white/20">
                            {article.tags.map(tag => (
                                <div key={tag} className="flex items-center gap-2 px-4 py-2 bg-white border border-white/20 rounded-full text-xs font-bold text-[#5F6368]">
                                    <Tag size={12} className="rainbow-text-clip font-bold" />
                                    {tag}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-4">
                        <div className="sticky top-32 space-y-8">
                            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-200 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-[100%] pointer-events-none"></div>
                                <h3 className="text-2xl font-sans font-bold text-[#202124] mb-2">Interested in {article.title.split('|')[0].trim()}?</h3>
                                <p className="text-sm text-[#5F6368] mb-6">Schedule a virtual tour or get the latest unit price sheet and MahaRERA details.</p>
                                <Button 
                                    className="w-full shadow-lg" 
                                    onClick={() => window.dispatchEvent(new CustomEvent('open-enquiry-modal'))}
                                >
                                    Request Callback
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-16">
                    <EcosystemDirectory
                        theme="light"
                        heading="Explore All 16 Kolte Patil Life Republic Clusters & Guides"
                        subheading="Move from buyer research directly into active residential clusters, MahaRERA schedules, and Hinjewadi configuration hubs."
                    />
                </div>
            </div>
        </div>
    );
};
