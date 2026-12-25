import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '../../lib/types';
import { api } from '../../services/api';
import { projectsRegistry } from '../../data/projects';
import { ProjectCard } from '../../components/ui/ProjectCard';
import { SEO } from '../../components/seo/SEO';
import { SERPDirectAnswerCard } from '../../components/seo/SERPDirectAnswerCard';
import { CostSheetClusterMatcher } from '../../components/tools/CostSheetClusterMatcher';
import { EcosystemDirectory } from '../../components/seo/EcosystemDirectory';
import { ShieldCheck, TrendingUp, Target, Crown, ArrowUpRight, Landmark, Gem, Zap } from 'lucide-react';

export const FourBHK: React.FC = () => {
    const initialProjects = projectsRegistry.filter((p: Project) =>
        p.features.some((f: string) => f.includes('4 BHK') || f.includes('4 Bed')) ||
        p.title.includes('4 BHK') ||
        p.title.includes('24K') ||
        p.description.includes('4 BHK')
    );
    const [projects, setProjects] = useState<Project[]>(initialProjects);
    const [loading, setLoading] = useState(initialProjects.length === 0);

    useEffect(() => {
        const loadProjects = async () => {
            try {
                const data = await api.projects.getAll();
                const filtered = data.filter(p =>
                    p.features.some(f => f.includes('4 BHK') || f.includes('4 Bed')) ||
                    p.title.includes('24K') ||
                    p.description.includes('4 BHK')
                );

                if (filtered.length > 0) {
                    setProjects(filtered);
                }
            } catch (error) {
                console.error('Failed to load projects:', error);
            } finally {
                setLoading(false);
            }
        };
        loadProjects();
    }, []);

    return (
        <div className="bg-transparent">
            <SEO
                title="4 BHK Flats, Villas & Row Houses in Hinjewadi | Life Republic"
                description="Explore ultra-luxury 4 BHK flats, villas and row houses in Kolte Patil Life Republic Hinjewadi. 24K Espada, Sound of Soul & Canvas 4 BHK homes from ₹1.59 Cr*."
                keywords="4bhk in hinjewadi, 4bhk villa in hinjewadi, 4bhk bungalow in hinjewadi, luxury row houses pune, kolte patil life republic 24k espada"
                canonical="/4-bhk-flats-in-hinjewadi"
            />

            {/* Sovereign Hero */}
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#F8F9FA] via-white to-[#FDF8EE] overflow-hidden border-b border-gray-200">
                <div className="container mx-auto px-4 relative z-20 text-center">
                    <div>
                        <div className="inline-flex items-center gap-4 px-8 py-3 bg-accent/20 border border-accent/30 rounded-full mb-12 backdrop-blur-xl">
                            <Crown size={16} className="rainbow-text-clip font-bold animate-pulse" />
                            <span className="text-[10px] font-bold tracking-tight font-semibold rainbow-text-clip font-bold">The 24K Sovereign Monograph v5.5</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-sans font-bold text-[#202124] mb-10 tracking-tighter leading-[0.95]">
                            4 BHK Flats, Villas & Row Houses in <span className="rainbow-text-clip font-bold italic">Kolte Patil Life Republic,</span> Hinjewadi Pune
                        </h1>
                        <p className="text-2xl md:text-3xl text-[#5F6368] font-medium max-w-4xl mx-auto leading-relaxed">
                            Bespoke villas and row houses engineered for those who demand absolute spatial sovereignty within Hinjewadi's premier managed ecosystem.
                        </p>
                    </div>
                </div>
            </section>

            {/* Spatial Matrix */}
            <section className="py-16 bg-white relative overflow-hidden">
                <div className="container mx-auto px-4 space-y-12">
                    <SERPDirectAnswerCard
                        question="4 BHK Sky Flats vs Row Houses vs Villas Inside Life Republic"
                        answer="Large families choose between three distinct 4 BHK formats: Canvas (Sector R5) 4 BHK Mega sky flats (2,023 sq.ft., from ₹2.59 Cr*), Sound of Soul ready-to-move 4 BHK row houses (0% GST, ~₹2.90 Cr*), or 24K Espada 4 & 5 BHK ultra-luxury row villas (2,850–3,618 sq.ft., ₹3.40 Cr*–₹3.50 Cr*)."
                        facts={[
                            { label: 'Canvas 4 BHK Flat', value: '₹2.59 Cr* (2,023 sq.ft.)' },
                            { label: 'Sound of Soul Row', value: '₹2.90 Cr* (Ready / 0% GST)' },
                            { label: '24K Espada Villas', value: '₹3.40 Cr* (Sector R31)' },
                            { label: 'Signature Villas', value: '₹3.50 Cr* (Independent)' },
                        ]}
                        pros={[
                            'Extreme supply scarcity (<5% of township volume) protects HNI appreciation',
                            'Sound of Soul ready row houses qualify for 0% GST and immediate possession'
                        ]}
                        considerations={[
                            'Check plot/garden upkeep preferences when comparing sky 4 BHK (Canvas) vs multi-level row villa (Espada)'
                        ]}
                        primaryCta={{ label: 'Full 16-Sector Price Artifact', to: '/artifacts/kolte-patil-life-republic-all-16-projects-price-carpet-matrix-2026' }}
                        theme="light"
                    />
                    <CostSheetClusterMatcher defaultConfig="4bhk" theme="light" />
                </div>
                <div className="container mx-auto px-4 pt-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start">
                        <div className="lg:col-span-8">
                            <div className="mb-10">
                                <span className="text-[10px] font-bold rainbow-text-clip font-bold tracking-tight font-semibold mb-6 block">Structural Synthesis</span>
                                <h2 className="text-5xl md:text-5xl font-sans font-bold text-[#202124] mb-10 tracking-tighter">Spatial <br /><span className="rainbow-text-clip font-bold italic">Superiority.</span></h2>
                                <p className="text-2xl text-[#5F6368] font-medium leading-relaxed max-w-3xl">
                                    Owning a 4BHK at Life Republic is a statement of architectural and financial wisdom. Our villas (24K Espada, Sound of Soul) synthesize land ownership with the elite security of a managed township.
                                </p>
                            </div>

                            <AnimatePresence mode="wait">
                                {loading ? (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {[1, 2].map(i => (
                                            <div key={i} className="bg-[#F8F9FA] rounded-[24px] h-[600px] animate-pulse" />
                                        ))}
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {projects.map((project, idx) => (
                                            <motion.div
                                                key={project.id}
                                                initial={{ opacity: 0, y: 50 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: idx * 0.1 }}
                                            >
                                                <ProjectCard project={project} />
                                            </motion.div>
                                        ))}
                                    </div>
                                )}
                            </AnimatePresence>
                        </div>

                        <div className="lg:col-span-4 sticky top-40">
                            <div className="bg-white rounded-[24px] p-16 text-[#202124] relative overflow-hidden group shadow-[0_60px_120px_-30px_rgba(0,0,0,0.4)] border border-white/20">
                                <div className="absolute top-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-[100px] pointer-events-none group-hover:scale-125 transition-transform duration-1000"></div>
                                <Gem size={64} className="rainbow-text-clip font-bold mb-12 group-hover:rotate-12 transition-transform" />
                                <h3 className="text-4xl font-sans font-bold mb-12 tracking-tighter">Bespoke <br />Privileges.</h3>
                                <ul className="space-y-10">
                                    {[
                                        { icon: ShieldCheck, text: "Gated Land Sovereignty" },
                                        { icon: Target, text: "Direct Spine Road Access" },
                                        { icon: TrendingUp, text: "High Yield 24K Standards" },
                                        { icon: Landmark, text: "Managed Villa Protocols" }
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-center gap-6 group/item">
                                            <div className="w-14 h-14 bg-[#F8F9FA] rounded-2xl flex items-center justify-center rainbow-text-clip font-bold group-hover/item:bg-accent group-hover/item:text-[#202124] transition-all shadow-inner border border-gray-200">
                                                <item.icon size={28} />
                                            </div>
                                            <span className="text-[11px] font-bold text-[#202124]/80 tracking-tight font-semibold group-hover/item:text-[#202124] transition-colors">{item.text}</span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-16">
                                    <button 
                                        onClick={() => window.dispatchEvent(new CustomEvent('open-sovereign-concierge', { detail: { project: '4BHK Ultra-Luxury Tour' } }))}
                                        className="w-full bg-[#202124] border border-gray-800 text-white py-8 rounded-full font-bold text-xl hover:bg-accent hover:text-[#202124] transition-all flex items-center justify-center gap-4 group shadow-2xl"
                                    >
                                        Request Private Tour 
                                        <ArrowUpRight size={24} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                                    </button>
                                </div>
                            </div>

                            {/* Financial Superiority Matrix */}
                            <div className="mt-16 p-12 bg-[#F8F9FA] rounded-[24px] border border-white/20 shadow-inner group">
                                <h4 className="text-[11px] font-bold text-[#202124] tracking-tight font-semibold mb-10 flex items-center gap-3">
                                    <TrendingUp size={20} className="rainbow-text-clip font-bold animate-pulse" /> Financial Scarcity Delta
                                </h4>
                                <div className="space-y-10">
                                    <div className="flex justify-between items-center group/stat">
                                        <span className="text-[10px] text-[#5F6368] font-bold tracking-tight font-semibold">Villa Appreciation</span>
                                        <span className="text-2xl font-sans font-bold rainbow-text-clip font-bold">+15% YoY</span>
                                    </div>
                                    <div className="flex justify-between items-center group/stat">
                                        <span className="text-[10px] text-[#5F6368] font-bold tracking-tight font-semibold">Inventory Scarcity</span>
                                        <span className="text-2xl font-sans font-bold rainbow-text-clip font-bold">Tier 1</span>
                                    </div>
                                    <div className="w-full h-px bg-gray-200 opacity-60"></div>
                                    <div className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-gray-200">
                                        <Zap size={16} className="rainbow-text-clip font-bold mt-1 shrink-0" />
                                        <p className="text-[10px] text-[#5F6368] font-medium leading-relaxed italic">
                                            *4BHK clusters at Life Republic are limited to <span className="text-[#202124] font-bold">5% of total inventory</span>, ensuring extreme long-term value preservation.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="container mx-auto px-4 pb-20">
                <div className="bg-transparent">
                    <EcosystemDirectory
                        filterTag="4bhk"
                        theme="light"
                        heading="Explore 4 BHK Villas, Row Houses & Complete Life Republic Ecosystem"
                        subheading="Browse ultra-low-density 24K Espada Row Houses, Sound of Soul Villas, 24K Manor 4 BHK residences, Sector R10 Canvas, and every township residential avenue across 390 acres."
                    />
                </div>
            </section>
        </div>
    );
};
