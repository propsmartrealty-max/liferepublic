import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { getInsightData } from '../data/insights';
import { generateArticleSchema } from '../utils/schemaGenerator';
import { ChevronRight, Calendar, Tag } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { SEO } from '../components/seo/SEO';
import { SERPDirectAnswerCard } from '../components/seo/SERPDirectAnswerCard';
import { EditorialTrustBanner } from '../components/seo/EditorialTrustBanner';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';
import { formatSerpTitle, VERIFIED_CONTENT_LABEL } from '../data/editorial-eeat';

export const InsightDetail: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const article = slug ? getInsightData(slug) : null;

    if (!article) {
        return <Navigate to="/insights" replace />;
    }

    const serpTitle = formatSerpTitle(article.title.split('|')[0].trim(), ' | Life Republic');

    return (
        <div className="bg-[#F8F9FA] text-[#202124] min-h-[75vh] pt-8 pb-20">
            <SEO
                title={serpTitle}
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

            <div className="container mx-auto px-4 max-w-7xl space-y-8">
                {/* Breadcrumbs */}
                <div className="flex items-center gap-2 text-xs font-bold tracking-tight text-[#5F6368] overflow-x-auto whitespace-nowrap pb-2">
                    <Link to="/" className="hover:text-amber-700 transition-colors">Home</Link>
                    <ChevronRight size={12} />
                    <Link to="/insights" className="hover:text-amber-700 transition-colors">Insights</Link>
                    <ChevronRight size={12} />
                    <span className="text-amber-700">{article.title}</span>
                </div>

                <SERPDirectAnswerCard
                    question={`Verified Overview: ${article.title.split('|')[0].trim()}`}
                    answer={article.excerpt}
                    facts={[
                        { label: 'Category', value: article.category },
                        { label: 'Township Scale', value: '390+ Acres · 16 Sectors' },
                        { label: 'Price Spectrum', value: '₹78L* – ₹3.50 Cr*' },
                        { label: 'Updated', value: VERIFIED_CONTENT_LABEL },
                    ]}
                    badge="Hinjewadi Buyer Intelligence · 2026"
                    theme="light"
                />

                <EditorialTrustBanner category={article.category} theme="light" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-10 border border-gray-200 shadow-sm">
                        <header className="mb-8 border-b border-gray-200 pb-6">
                            <span className="text-amber-700 text-xs font-bold uppercase tracking-widest block mb-3">
                                {article.category}
                            </span>
                            <h1 className="text-3xl md:text-4xl font-sans font-bold text-[#202124] mb-4 leading-tight">
                                {article.title}
                            </h1>
                            <div className="flex items-center gap-6 text-sm text-[#5F6368]">
                                <div className="flex items-center gap-2">
                                    <Calendar size={16} className="text-amber-700" />
                                    <span>Audited: {VERIFIED_CONTENT_LABEL}</span>
                                </div>
                            </div>
                        </header>

                        {/* Article Content */}
                        <article 
                            className="prose prose-lg max-w-none prose-headings:font-sans prose-headings:text-[#202124] prose-p:text-[#374151] prose-li:text-[#374151] prose-strong:text-[#111827] prose-a:text-amber-700 prose-a:font-semibold hover:prose-a:underline mb-10"
                            dangerouslySetInnerHTML={{ __html: article.content }}
                        />

                        {/* Tags */}
                        <div className="flex flex-wrap gap-3 pt-6 border-t border-gray-200">
                            {article.tags.map(tag => (
                                <div key={tag} className="flex items-center gap-2 px-4 py-2 bg-[#F8F9FA] border border-gray-200 rounded-full text-xs font-bold text-[#374151]">
                                    <Tag size={12} className="text-amber-700" />
                                    {tag}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-4">
                        <div className="sticky top-28 space-y-6">
                            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-bl-[100%] pointer-events-none"></div>
                                <h2 className="text-2xl font-sans font-bold text-[#202124] mb-2">Interested in {article.title.split('|')[0].trim()}?</h2>
                                <p className="text-sm text-[#5F6368] mb-6 leading-relaxed">Schedule a virtual tour or receive official floor plans, unit cost sheets, and MahaRERA documents.</p>
                                <Button 
                                    className="w-full shadow-md" 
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
