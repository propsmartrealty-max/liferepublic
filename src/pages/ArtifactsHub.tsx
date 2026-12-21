import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowRight,
    Building2,
    FileSpreadsheet,
    HelpCircle,
    Layers,
    ShieldCheck,
    Table,
} from 'lucide-react';
import { SEO } from '../components/seo/SEO';
import { RESEARCH_ARTIFACTS, type ResearchArtifact } from '../data/artifacts';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';

const ARTIFACT_CATEGORIES: ('All' | ResearchArtifact['category'])[] = [
    'All',
    'Master Plan & Pricing',
    'MahaRERA & Legal',
    'Floor Plans & Specs',
    'ROI, Transit & NRI',
    'Project Dossiers',
];

export const ArtifactsHub: React.FC = () => {
    const [selectedCategory, setSelectedCategory] = useState<'All' | ResearchArtifact['category']>('All');

    const visibleArtifacts = useMemo(() => {
        if (selectedCategory === 'All') return RESEARCH_ARTIFACTS;
        return RESEARCH_ARTIFACTS.filter((a) => a.category === selectedCategory);
    }, [selectedCategory]);

    const itemListSchema = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'name': 'Kolte Patil Life Republic Hinjewadi Research Artifacts & Technical Dossiers',
        'numberOfItems': RESEARCH_ARTIFACTS.length,
        'itemListElement': RESEARCH_ARTIFACTS.map((item, idx) => ({
            '@type': 'ListItem',
            'position': idx + 1,
            'name': item.title,
            'url': `https://life-republic.in/artifacts/${item.slug}`,
        })),
    };

    return (
        <div className="bg-[#08090C] min-h-screen text-white pt-6 pb-20">
            <SEO
                title="Kolte Patil Life Republic Research Artifacts, Spec Sheets & RERA Matrices (26 Dossiers)"
                description="Explore 26 verified technical specification artifacts for Kolte Patil Life Republic Hinjewadi and all 16 internal projects: 390-acre master plan, 2026 price ledger, MahaRERA registry, carpet comparisons, and NRI checklists."
                keywords="Kolte Patil Life Republic artifacts, Life Republic price sheet 2026, Life Republic carpet comparison, MahaRERA numbers Life Republic, Echoes Canvas Duet spec sheet"
                canonical="/artifacts"
                schema={itemListSchema}
                breadcrumbItems={[
                    { name: 'Home', item: '/' },
                    { name: 'Research Artifacts', item: '/artifacts' },
                ]}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                <header className="pt-8 space-y-5 max-w-4xl">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5C07B]/10 border border-[#E5C07B]/30 text-[#E5C07B] text-xs font-bold uppercase tracking-widest">
                        <FileSpreadsheet size={14} />
                        <span>Technical Repository · {RESEARCH_ARTIFACTS.length} Verified HTML Artifacts</span>
                    </div>
                    <h1 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-white leading-tight">
                        Kolte Patil Life Republic Research Artifacts &amp; Spec Dossiers
                    </h1>
                    <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                        Structured comparative ledgers, MahaRERA registration audits, RERA carpet comparison tables, Metro Line 3 commute models, and individual project specification sheets for every residential cluster inside the 390-acre township.
                    </p>
                </header>

                {/* Filter Controls */}
                <div className="flex flex-wrap gap-2 bg-[#12151C] border border-white/15 rounded-2xl p-4">
                    {ARTIFACT_CATEGORIES.map((category) => (
                        <button
                            key={category}
                            type="button"
                            onClick={() => setSelectedCategory(category)}
                            className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                                selectedCategory === category
                                    ? 'bg-[#E5C07B] text-[#08090C]'
                                    : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Artifacts Grid */}
                <section aria-label="Technical Artifacts Directory" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {visibleArtifacts.map((artifact) => (
                        <Link
                            key={artifact.slug}
                            to={`/artifacts/${artifact.slug}`}
                            className="group bg-[#12151C] border border-white/15 hover:border-[#E5C07B]/60 rounded-2xl p-6 flex flex-col justify-between transition-all"
                        >
                            <div className="space-y-3">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#E5C07B] inline-flex items-center gap-1.5">
                                        <Table size={12} /> {artifact.category}
                                    </span>
                                    <span className="text-[11px] font-mono text-gray-300">
                                        {artifact.table.rows.length} rows
                                    </span>
                                </div>
                                <h2 className="text-lg font-bold text-white group-hover:text-[#E5C07B] transition-colors leading-snug">
                                    {artifact.shortTitle}
                                </h2>
                                <p className="text-sm text-gray-300 line-clamp-3 leading-relaxed">
                                    {artifact.summary}
                                </p>
                                <div className="grid grid-cols-2 gap-2 pt-2">
                                    {artifact.kpis.slice(0, 2).map((kpi) => (
                                        <div key={kpi.label} className="bg-white/[0.04] rounded-xl p-2.5 border border-white/10">
                                            <div className="text-[10px] uppercase tracking-wider text-gray-400">
                                                {kpi.label}
                                            </div>
                                            <div className="text-xs font-bold text-white mt-0.5 truncate">
                                                {kpi.value}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold">
                                <span className="text-gray-300 inline-flex items-center gap-1">
                                    <ShieldCheck size={13} className="text-emerald-400" /> Verified Data
                                </span>
                                <span className="text-[#E5C07B] inline-flex items-center gap-1">
                                    Open Artifact <ArrowRight size={14} />
                                </span>
                            </div>
                        </Link>
                    ))}
                </section>

                {/* Hub Cross-Links */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
                    <Link
                        to="/faqs"
                        className="bg-[#12151C] border border-white/15 hover:border-[#E5C07B]/50 rounded-2xl p-5 flex items-center justify-between gap-3"
                    >
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-[#E5C07B] flex items-center gap-1.5">
                                <HelpCircle size={13} /> Q&amp;A Knowledgebase
                            </span>
                            <p className="text-base font-bold text-white mt-1">110+ Project &amp; RERA FAQs</p>
                        </div>
                        <ArrowRight size={16} className="text-[#E5C07B]" />
                    </Link>
                    <Link
                        to="/projects"
                        className="bg-[#12151C] border border-white/15 hover:border-[#E5C07B]/50 rounded-2xl p-5 flex items-center justify-between gap-3"
                    >
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-[#E5C07B] flex items-center gap-1.5">
                                <Building2 size={13} /> Portfolio Gallery
                            </span>
                            <p className="text-base font-bold text-white mt-1">All 16 Township Sectors</p>
                        </div>
                        <ArrowRight size={16} className="text-[#E5C07B]" />
                    </Link>
                    <Link
                        to="/market-reports"
                        className="bg-[#12151C] border border-white/15 hover:border-[#E5C07B]/50 rounded-2xl p-5 flex items-center justify-between gap-3"
                    >
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-[#E5C07B] flex items-center gap-1.5">
                                <Layers size={13} /> Valuation Reports
                            </span>
                            <p className="text-base font-bold text-white mt-1">Hinjewadi Market Research</p>
                        </div>
                        <ArrowRight size={16} className="text-[#E5C07B]" />
                    </Link>
                </div>
            </div>

            <div className="mt-14">
                <EcosystemDirectory
                    theme="dark"
                    heading="Complete Portfolio Directory: All 16 Residential Clusters"
                    subheading="Cross-reference every artifact directly against live MahaRERA project specifications inside Kolte Patil Life Republic."
                />
            </div>
        </div>
    );
};

export default ArtifactsHub;
