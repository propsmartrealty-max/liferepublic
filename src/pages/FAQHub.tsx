import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowRight,
    BookOpen,
    Building2,
    CheckCircle2,
    ChevronRight,
    HelpCircle,
    Search,
    ShieldCheck,
    Sparkles,
} from 'lucide-react';
import { SEO } from '../components/seo/SEO';
import { FAQ_TOPICS, type FAQTopicPage } from '../data/faq-encyclopedia';
import seoFaqs from '../data/seo-faqs.json';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';
import { generateFAQSchema } from '../utils/schemaGenerator';

const CATEGORIES: ('All' | FAQTopicPage['category'])[] = [
    'All',
    'Residential Clusters',
    'Villas & Plots',
    'Ready & Resale',
    'Township Pillars',
];

export const FAQHub: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState<'All' | FAQTopicPage['category']>('All');
    const [query, setQuery] = useState('');

    const filteredTopics = useMemo(() => {
        const q = query.trim().toLowerCase();
        return FAQ_TOPICS.filter((topic) => {
            if (activeCategory !== 'All' && topic.category !== activeCategory) return false;
            if (!q) return true;
            return (
                topic.title.toLowerCase().includes(q) ||
                topic.summary.toLowerCase().includes(q) ||
                topic.reraTag.toLowerCase().includes(q) ||
                topic.faqs.some(
                    (f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)
                )
            );
        });
    }, [activeCategory, query]);

    const totalQuestionsCount = useMemo(
        () => seoFaqs.length + FAQ_TOPICS.reduce((sum, t) => sum + t.faqs.length, 0),
        []
    );

    const faqSchema = useMemo(() => generateFAQSchema(seoFaqs), []);

    return (
        <div className="bg-[#08090C] min-h-screen text-white pt-6 pb-20">
            <SEO
                title="Kolte Patil Life Republic FAQs (16 Projects, Price, MahaRERA & Metro) | 2026 Encyclopedia"
                description="Complete verified FAQ encyclopedia for Kolte Patil Life Republic Hinjewadi and all 16 internal projects: Echoes, Canvas, Duet, Qrious, Atmos, Aros, 24K Espada, Sound of Soul, Nora Plots, prices, floor plans, possession, and MahaRERA."
                keywords="Kolte Patil Life Republic FAQ, Life Republic Hinjewadi questions, Echoes R31 FAQ, Canvas R5 FAQ, Duet R34 FAQ, Life Republic MahaRERA numbers, Life Republic price list 2026"
                canonical="/faqs"
                schema={faqSchema}
                breadcrumbItems={[
                    { name: 'Home', item: '/' },
                    { name: 'FAQ Encyclopedia', item: '/faqs' },
                ]}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
                {/* Header */}
                <header className="pt-8 space-y-5 max-w-4xl">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5C07B]/10 border border-[#E5C07B]/30 text-[#E5C07B] text-xs font-bold uppercase tracking-widest">
                        <HelpCircle size={14} />
                        <span>Verified Buyer &amp; RERA Encyclopedia · {totalQuestionsCount}+ Questions</span>
                    </div>
                    <h1 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-white leading-tight">
                        Kolte Patil Life Republic &amp; All 16 Project FAQs
                    </h1>
                    <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                        Browse dedicated question banks for every sector inside Hinjewadi&apos;s 390-acre integrated township—covering MahaRERA IDs, carpet sizes, 2 BHK to 5 BHK pricing, Metro Line 3 access, Crimson Anisha Global School, and NRI FEMA compliance.
                    </p>
                </header>

                {/* Filter & Search Bar */}
                <div className="bg-[#12151C] border border-white/15 rounded-2xl p-4 sm:p-5 space-y-4">
                    <div className="relative">
                        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search questions by project (Echoes, Canvas, Duet, 24K Espada, Nora) or topic (RERA, Metro, NRI, GST)..."
                            aria-label="Search Kolte Patil Life Republic FAQs"
                            className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#08090C] border border-white/15 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#E5C07B]"
                        />
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setActiveCategory(cat)}
                                className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                                    activeCategory === cat
                                        ? 'bg-[#E5C07B] text-[#08090C]'
                                        : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* 22 Dedicated Project & Topic FAQ Hub Directory */}
                <section aria-label="All Project and Township FAQ Knowledge Pages" className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                        <div>
                            <h2 className="text-2xl sm:text-3xl font-bold text-white">
                                Dedicated Project &amp; Topic FAQ Guides ({filteredTopics.length})
                            </h2>
                            <p className="text-sm text-gray-300 mt-1">
                                Select any residential cluster or township theme to open its complete question-and-answer page and RERA specification links.
                            </p>
                        </div>
                        <Link
                            to="/artifacts"
                            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E5C07B] hover:underline"
                        >
                            <span>View Technical Spec Artifacts</span>
                            <ArrowRight size={14} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {filteredTopics.map((topic) => (
                            <Link
                                key={topic.slug}
                                to={`/faqs/${topic.slug}`}
                                className="group bg-[#12151C] border border-white/15 hover:border-[#E5C07B]/50 rounded-2xl p-6 flex flex-col justify-between transition-all"
                            >
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#E5C07B]">
                                            {topic.category}
                                        </span>
                                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/10 text-gray-200">
                                            {topic.faqs.length} Q&amp;As
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-bold text-white group-hover:text-[#E5C07B] transition-colors leading-snug">
                                        {topic.shortLabel}
                                    </h3>
                                    <p className="text-xs text-gray-400 font-medium">{topic.sectorOrScope}</p>
                                    <p className="text-sm text-gray-300 line-clamp-3 leading-relaxed">
                                        {topic.summary}
                                    </p>
                                </div>
                                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                                    <span className="font-mono text-gray-300">{topic.reraTag}</span>
                                    <span className="inline-flex items-center gap-1 font-bold text-[#E5C07B]">
                                        Open FAQ Page <ChevronRight size={14} />
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>

                {/* Visible Master Township FAQ Encyclopedia (100% SSR HTML for Featured Snippets) */}
                <section aria-label="Core Township Questions and Answers" className="space-y-6 pt-4">
                    <div className="flex items-center gap-2 text-[#E5C07B] text-xs font-bold uppercase tracking-widest">
                        <ShieldCheck size={15} />
                        <span>Core Township Questions &amp; Featured Answers</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white">
                        Essential Kolte Patil Life Republic Hinjewadi Q&amp;A Matrix ({seoFaqs.length})
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {seoFaqs.map((item, idx) => (
                            <article
                                key={idx}
                                className="bg-[#12151C] border border-white/15 rounded-2xl p-6 space-y-2.5"
                            >
                                <h3 className="text-base sm:text-lg font-bold text-white leading-snug flex items-start gap-2">
                                    <CheckCircle2 size={17} className="text-emerald-400 shrink-0 mt-1" />
                                    <span>{item.question}</span>
                                </h3>
                                <p className="faq-answer text-sm text-gray-300 leading-relaxed pl-6">
                                    {item.answer}
                                </p>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Cross-Links to Research Pillars */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <Link
                        to="/artifacts"
                        className="bg-[#12151C] border border-white/15 hover:border-[#E5C07B]/50 rounded-2xl p-6 flex items-center justify-between gap-4"
                    >
                        <div className="space-y-1">
                            <span className="text-xs font-bold uppercase tracking-wider text-[#E5C07B] flex items-center gap-1.5">
                                <Sparkles size={13} /> Research Dossiers
                            </span>
                            <h3 className="text-lg font-bold text-white">26 Specification Artifacts</h3>
                            <p className="text-xs text-gray-300">Carpet tables, RERA ledgers &amp; floor comparisons.</p>
                        </div>
                        <ArrowRight size={18} className="text-[#E5C07B] shrink-0" />
                    </Link>
                    <Link
                        to="/media-center"
                        className="bg-[#12151C] border border-white/15 hover:border-[#E5C07B]/50 rounded-2xl p-6 flex items-center justify-between gap-4"
                    >
                        <div className="space-y-1">
                            <span className="text-xs font-bold uppercase tracking-wider text-[#E5C07B] flex items-center gap-1.5">
                                <BookOpen size={13} /> Editorial Hub
                            </span>
                            <h3 className="text-lg font-bold text-white">24 Township Blogs</h3>
                            <p className="text-xs text-gray-300">Cluster reviews, school life &amp; Metro updates.</p>
                        </div>
                        <ArrowRight size={18} className="text-[#E5C07B] shrink-0" />
                    </Link>
                    <Link
                        to="/market-reports"
                        className="bg-[#12151C] border border-white/15 hover:border-[#E5C07B]/50 rounded-2xl p-6 flex items-center justify-between gap-4"
                    >
                        <div className="space-y-1">
                            <span className="text-xs font-bold uppercase tracking-wider text-[#E5C07B] flex items-center gap-1.5">
                                <Building2 size={13} /> Valuation Studies
                            </span>
                            <h3 className="text-lg font-bold text-white">14 Market Reports</h3>
                            <p className="text-xs text-gray-300">Hinjewadi yield benchmarks &amp; ROI research.</p>
                        </div>
                        <ArrowRight size={18} className="text-[#E5C07B] shrink-0" />
                    </Link>
                </div>
            </div>

            <div className="mt-14">
                <EcosystemDirectory
                    theme="dark"
                    heading="All 16 Residential Clusters Inside Kolte Patil Life Republic Hinjewadi"
                    subheading="Compare active launches, ready possession residences, 24K row houses, and Nora gated plots backed by MahaRERA."
                />
            </div>
        </div>
    );
};

export default FAQHub;
