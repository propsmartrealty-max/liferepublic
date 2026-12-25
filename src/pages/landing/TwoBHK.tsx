import React, { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { projectsRegistry } from '../../data/projects';
import type { Project } from '../../lib/types';
import { ProjectCard } from '../../components/ui/ProjectCard';
import { SEO } from '../../components/seo/SEO';
import { SERPDirectAnswerCard } from '../../components/seo/SERPDirectAnswerCard';
import { CostSheetClusterMatcher } from '../../components/tools/CostSheetClusterMatcher';
import { EcosystemDirectory } from '../../components/seo/EcosystemDirectory';
import { generateFAQSchema } from '../../utils/schemaGenerator';
import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, Target, Layout, ArrowUpRight, Calculator, Landmark, Shield } from 'lucide-react';

export const TwoBHK: React.FC = () => {
    const initialProjects = projectsRegistry.filter((p: Project) =>
        p.features.some((f: string) => f.includes('2 BHK')) ||
        p.category.includes('2 BHK') ||
        p.description.includes('2 BHK')
    );
    const [projects, setProjects] = useState<Project[]>(initialProjects);
    const [loading, setLoading] = useState(initialProjects.length === 0);

    useEffect(() => {
        const loadProjects = async () => {
            try {
                const data = await api.projects.getAll();
                const filtered = data.filter(p =>
                    p.features.some(f => f.includes('2 BHK')) ||
                    p.category.includes('2 BHK') ||
                    p.description.includes('2 BHK')
                );
                if (filtered.length > 0) setProjects(filtered);
            } catch (error) {
                console.error('Failed to load projects', error);
            } finally {
                setLoading(false);
            }
        };
        loadProjects();
    }, []);

    return (
        <div className="bg-transparent">
            <SEO
                title="2 BHK Flats in Hinjewadi | Life Republic ₹79L*–₹98L*"
                description="Explore 2 BHK flats at Kolte Patil Life Republic Hinjewadi from ₹78L*–₹98L*. Compare Duet R34, Echoes R31, Qrious R14, Aros R13 & Universe R10 with 6.4%–7.1% yield."
                keywords="2 bhk flats in hinjewadi, life republic 2bhk price, kolte patil 2bhk flats, duet r34, echoes r31, rental yield hinjewadi"
                canonical="/2-bhk-flats-in-hinjewadi"
                schema={generateFAQSchema([
                    {
                        question: 'What is the starting price of a 2 BHK flat in Kolte Patil Life Republic Hinjewadi?',
                        answer: 'New-launch 2 BHK flats start at ₹79 Lakhs* in Duet (Sector R34, 740–766 sq.ft.) and ₹85 Lakhs* in Echoes (Sector R31, 837–840 sq.ft.). Verified resale 2 BHKs in completed clusters start around ₹78 Lakhs*.'
                    },
                    {
                        question: 'Are 1 BHK flats available in Kolte Patil Life Republic?',
                        answer: 'No. Kolte Patil Life Republic has zero 1 BHK apartments; 2 BHK homes in Duet (R34) and Universe (R10 resale) are the entry residential configuration.'
                    }
                ])}
            />
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#F8F9FA] via-white to-[#FDF8EE] overflow-hidden border-b border-gray-200">
                <div className="container mx-auto px-4 relative z-20">
                    <div className="max-w-5xl">
                        <div className="inline-flex items-center gap-4 px-6 py-3 bg-accent/20 border border-accent/30 rounded-full mb-8">
                            <Sparkles size={16} className="rainbow-text-clip font-bold animate-pulse" />
                            <span className="text-[10px] font-bold tracking-tight font-semibold rainbow-text-clip font-bold">MahaRERA 2 BHK Township Residences</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-sans font-bold text-[#202124] mb-10 tracking-tighter leading-[0.95]">2 BHK Flats in <span className="rainbow-text-clip font-bold italic">Kolte Patil Life Republic,</span> Hinjewadi Pune</h1>
                        <p className="text-2xl md:text-3xl text-[#5F6368] max-w-4xl leading-relaxed font-medium">The Life Republic 2 BHK collection spans Sector R34 Duet, R31 Echoes, R14 Qrious, R13 Aros, and ready resale clusters engineered for Hinjewadi IT professionals and high-yield investors.</p>
                    </div>
                </div>
            </section>
            <div className="container mx-auto px-4 py-16">
                <div className="mb-12">
                    <SERPDirectAnswerCard
                        question="Which 2 BHK Cluster Fits Your Budget & Timeline in Life Republic?"
                        answer="Duet (Sector R34) offers the lowest active 2 BHK entry at ₹79 Lakhs* (740–766 sq.ft., Dec 2030), Echoes (Sector R31) provides larger 837–840 sq.ft. 2 BHKs from ₹85 Lakhs*, Aros (R13) targets earlier June 2028 handover from ₹92 Lakhs*, while completed Sector R10 Universe / R16 Arezo / R9 ORO offer immediate OC resale from ~₹78 Lakhs*."
                        facts={[
                            { label: 'Active Entry Price', value: '₹79L* (Duet R34)' },
                            { label: 'Carpet Spectrum', value: '560 – 840 sq.ft.' },
                            { label: 'Est. Monthly Rent', value: '₹26,000 – ₹36,000' },
                            { label: 'Gross Rental Yield', value: '6.2% – 7.1% p.a.' },
                        ]}
                        pros={[
                            'Backed by 450,000+ IT professionals across Hinjewadi Phase 1, 2 & 3',
                            'Zero 1 BHK supply ensures concentrated family & dual-income tenant quality'
                        ]}
                        considerations={[
                            'Under-construction launches carry 5% GST vs 0% GST in completed resale sectors',
                            'Compare 740 sq.ft. (Duet) vs 840 sq.ft. (Echoes) usable living width before booking'
                        ]}
                        primaryCta={{ label: 'Full 2 BHK Matrix Artifact', to: '/artifacts/kolte-patil-life-republic-all-16-projects-price-carpet-matrix-2026' }}
                        theme="light"
                    />
                </div>
                <div className="mb-16">
                    <CostSheetClusterMatcher defaultConfig="2bhk" theme="light" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-40">
                    {[
                        { title: 'Rental Yield Alpha', desc: 'Commanding 6.2%–7.1% gross yields driven by 450,000+ IT professionals in Hinjewadi.', icon: TrendingUp },
                        { title: 'Smart Efficiency', desc: 'Zero-wastage floor plans synthesized for hybrid-work and ergonomic living.', icon: Layout },
                        { title: 'Managed Protocols', desc: 'End-to-end rental management for absentee owners and NRI investors.', icon: Shield }
                    ].map((item, idx) => (
                        <div key={idx} className="p-12 bg-[#F8F9FA] rounded-[3.5rem] border border-white/20 hover:border-accent transition-all group shadow-sm">
                            <div className="w-16 h-16 bg-[#151822] border border-white/20 rounded-2xl flex items-center justify-center rainbow-text-clip font-bold mb-10 shadow-md group-hover:scale-110 transition-transform"><item.icon size={32} /></div>
                            <h3 className="text-2xl font-sans font-bold text-[#202124] mb-4 tracking-tight">{item.title}</h3>
                            <p className="text-lg text-[#5F6368] font-medium leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
                <div className="mb-40">
                    <div className="flex items-end justify-between mb-10 border-b border-white/20 pb-12">
                        <div className="max-w-2xl"><span className="text-[10px] font-bold rainbow-text-clip font-bold tracking-tight font-semibold mb-4 block">Volume Synthesis</span><h2 className="text-5xl md:text-5xl font-sans font-bold text-[#202124] tracking-tighter">The 2 BHK <span className="rainbow-text-clip font-bold italic">Portfolio.</span></h2></div>
                    </div>
                    {loading ? (<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">{[1, 2, 3].map(i => (<div key={i} className="bg-[#F8F9FA] rounded-[3.5rem] h-[500px] animate-pulse" />))}</div>) : (<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">{projects.map((project) => (<ProjectCard key={project.id} project={project} />))}</div>)}
                </div>
                <section className="mb-40 bg-white rounded-[5rem] p-16 md:p-32 text-[#202124] relative overflow-hidden group">
                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
                        <div className="lg:col-span-5 space-y-12">
                            <h2 className="text-5xl md:text-5xl font-sans font-bold tracking-tighter leading-tight">The Yield <br /><span className="rainbow-text-clip font-bold italic">Synthesis Delta.</span></h2>
                            <p className="text-2xl text-[#5F6368] leading-relaxed font-medium">A 2 BHK residence at Life Republic isn't just a home; it's a high-liquidity financial asset positioned at the epicenter of Pune's IT growth.</p>
                            <div className="p-8 bg-[#F8F9FA] rounded-[24px] border border-gray-200"><div className="flex items-center gap-4 rainbow-text-clip font-bold mb-3"><Target size={20} /><span className="text-[11px] font-bold tracking-tight font-semibold">Market Scarcity</span></div><p className="text-lg font-bold text-[#202124] tracking-tight font-semibold">Ready and near-possession 2 BHK inventory inside integrated Hinjewadi Phase 2–Marunji townships commands resilient IT-corridor demand.</p></div>
                        </div>
                        <div className="lg:col-span-7 bg-[#F8F9FA] rounded-[24px] p-12 md:p-20 border border-gray-200 shadow-2xl">
                            <div className="space-y-12">
                                <div className="flex items-center gap-8 p-8 bg-white rounded-[24px] border border-gray-200"><div className="p-5 bg-accent text-white rounded-2xl"><Calculator size={32} /></div><div><p className="text-[10px] font-bold text-[#5F6368] tracking-tight font-semibold mb-2">Gross Rental Yield Band</p><p className="text-4xl font-sans font-bold text-[#202124] tracking-tighter">6.2%–7.1% p.a.</p></div></div>
                                <div className="flex items-center gap-8 p-8 bg-white rounded-[24px] border border-gray-200"><div className="p-5 bg-gray-100 rainbow-text-clip font-bold rounded-2xl border border-accent/20"><Landmark size={32} /></div><div><p className="text-[10px] font-bold text-[#5F6368] tracking-tight font-semibold mb-2">Capital Appreciation Trajectory</p><p className="text-4xl font-sans font-bold rainbow-text-clip font-bold tracking-tighter">11%–14% YoY</p></div></div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="text-center">
                    <div className="max-w-5xl mx-auto p-20 bg-[#F8F9FA] rounded-[5rem] border border-white/20 shadow-inner relative overflow-hidden">
                        <h2 className="text-4xl md:text-5xl font-sans font-bold text-[#202124] mb-10 tracking-tighter">Secure Your <br /> <span className="rainbow-text-clip font-bold italic">Sovereign Asset.</span></h2>
                        <div className="flex flex-col md:flex-row gap-8 justify-center"><a href="/contact"><button className="bg-white text-[#202124] px-20 py-10 rounded-full font-bold text-2xl hover:bg-accent hover:text-[#202124] transition-all shadow-2xl flex items-center justify-center gap-4 group">Initiate Site Synthesis <ArrowUpRight size={32} /></button></a></div>
                        <p className="text-[10px] font-bold text-[#5F6368] tracking-tight font-semibold mt-16 block">Secure Yield Access Protocol v5.5</p>
                    </div>
                </section>

                <div className="bg-transparent">
                    <EcosystemDirectory
                        filterTag="2bhk"
                        theme="light"
                        heading="Compare 2 BHK Sectors & Complete Life Republic Ecosystem"
                        subheading="Evaluate every 2 BHK cluster inside Kolte Patil Life Republic — including Qrious, Echoes, Arezo, Duet, ORO Avenue, Atmos, and R10 sectors — alongside larger 3 BHK, 4 BHK, villa, and bungalow plot avenues."
                    />
                </div>
            </div>
        </div>
    );
};
