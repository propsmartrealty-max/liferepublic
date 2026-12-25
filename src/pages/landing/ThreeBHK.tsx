import React, { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { projectsRegistry } from '../../data/projects';
import type { Project } from '../../lib/types';
import { ProjectCard } from '../../components/ui/ProjectCard';
import { SEO } from '../../components/seo/SEO';
import { SERPDirectAnswerCard } from '../../components/seo/SERPDirectAnswerCard';
import { CostSheetClusterMatcher } from '../../components/tools/CostSheetClusterMatcher';
import { EcosystemDirectory } from '../../components/seo/EcosystemDirectory';
import { motion } from 'framer-motion';
import { Maximize, Layout, ShieldCheck, Zap, Sparkles, Target, ArrowUpRight, Building2 } from 'lucide-react';

export const ThreeBHK: React.FC = () => {
    const initialProjects = projectsRegistry.filter((p: Project) =>
        p.features.some((f: string) => f.includes('3 BHK')) ||
        p.category.includes('3 BHK') ||
        p.description.includes('3 BHK')
    );
    const [projects, setProjects] = useState<Project[]>(initialProjects);

    useEffect(() => {
        const loadProjects = async () => {
            try {
                const data = await api.projects.getAll();
                const filtered = data.filter(p =>
                    p.features.some(f => f.includes('3 BHK')) ||
                    p.category.includes('3 BHK')
                );
                if (filtered.length > 0) setProjects(filtered);
            } catch (error) {
                console.error('Failed to load projects', error);
            }
        };
        loadProjects();
    }, []);

    return (
        <div className="bg-transparent">
            <SEO
                title="3 BHK Flats in Hinjewadi | Kolte Patil Life Republic"
                description="Spacious 3 BHK luxury apartments in Kolte Patil Life Republic Hinjewadi. Large carpet areas, panoramic sundecks & world-class 390-acre township amenities."
                keywords="3 bhk flats in hinjewadi, life republic 3bhk, kolte patil township hinjewadi, luxury flats pune west, 3 bhk price hinjewadi"
                canonical="/3-bhk-flats-in-hinjewadi"
            />

            {/* Sovereign Hero */}
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#F8F9FA] via-white to-[#FDF8EE] overflow-hidden border-b border-gray-200">
                <div className="container mx-auto px-4 relative z-20">
                    <div className="max-w-5xl">
                        <div className="inline-flex items-center gap-4 px-6 py-3 bg-accent/20 border border-accent/30 rounded-full mb-8">
                            <Sparkles size={16} className="rainbow-text-clip font-bold animate-pulse" />
                            <span className="text-[10px] font-bold tracking-tight font-semibold rainbow-text-clip font-bold">The Premium Collection v5.5</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-sans font-bold text-[#202124] mb-10 tracking-tighter leading-[0.95]">
                            3 BHK Luxury Flats in <span className="rainbow-text-clip font-bold italic">Kolte Patil Life Republic,</span> Hinjewadi Pune
                        </h1>
                        <p className="text-2xl md:text-3xl text-[#5F6368] max-w-4xl leading-relaxed font-medium">
                            The Life Republic 3 BHK collection is engineered for those who demand uncompromising spatial depth, tectonic integrity, and atmospheric luxury.
                        </p>
                    </div>
                </div>
            </section>

            <div className="container mx-auto px-4 py-16">
                <div className="mb-12">
                    <SERPDirectAnswerCard
                        question="Which 3 BHK Cluster Matches Your Possession & Space Needs?"
                        answer="Atmos (Sector R22, from ₹1.15 Cr*) and Aros (Sector R13, 2028 handover) serve IT family upgraders prioritizing 1,007–1,176 sq.ft. carpets near the Urban Park. Canvas (Sector R5, from ₹1.59 Cr*, Dec 2030) delivers ultra-luxury 1,332–1,496 sq.ft. 3 BHKs in 40-storey towers."
                        facts={[
                            { label: 'Starting Price', value: '₹1.15 Cr* (Atmos R22)' },
                            { label: 'Canvas Flagship', value: '₹1.59 Cr* – ₹1.89 Cr*' },
                            { label: 'Carpet Band', value: '1,007 – 1,496 sq.ft.' },
                            { label: 'Est. Rent (3 BHK)', value: '₹36,000 – ₹65,000/mo' },
                        ]}
                        pros={[
                            'Walk-to-school access to Crimson Anisha Global School from Sector R5 & R13',
                            '3-side ventilation and generous deck layouts absent from tight standalone city towers'
                        ]}
                        considerations={[
                            'Compare 2028 delivery (Atmos/Aros/Qrious) vs Dec 2030 high-rise horizon (Canvas)'
                        ]}
                        primaryCta={{ label: 'Atmos vs Canvas Comparison', to: '/market-reports/kolte-patil-echoes-vs-duet-vs-qrious-vs-atmos-vs-aros-comparison' }}
                        theme="light"
                    />
                </div>
                <div className="mb-16">
                    <CostSheetClusterMatcher defaultConfig="3bhk" theme="light" />
                </div>
                {/* Spatial Monograph Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-40">
                    {[
                        { title: 'Volumetric Depth', desc: '10.5ft+ floor-to-ceiling heights for enhanced air-flow and natural illumination.', icon: Maximize },
                        { title: 'Tectonic Design', desc: '3-side open corner apartments ensuring 270-degree views across elite clusters.', icon: Layout },
                        { title: 'Sovereign Security', desc: 'Integrated smart-lock systems and 24/7 township QRT response infrastructure.', icon: ShieldCheck }
                    ].map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="p-12 bg-[#F8F9FA] rounded-[3.5rem] border border-white/20 hover:border-accent transition-all group shadow-sm hover:shadow-2xl hover:shadow-accent/5"
                        >
                            <div className="w-16 h-16 bg-[#151822] border border-white/20 rounded-2xl flex items-center justify-center rainbow-text-clip font-bold mb-10 shadow-md group-hover:scale-110 transition-transform">
                                <item.icon size={32} />
                            </div>
                            <h3 className="text-2xl font-sans font-bold text-[#202124] mb-4 tracking-tight">{item.title}</h3>
                            <p className="text-lg text-[#5F6368] font-medium leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Project Clusters */}
                <div className="mb-40">
                    <div className="flex items-end justify-between mb-10 border-b border-white/20 pb-12">
                        <div className="max-w-2xl">
                            <span className="text-[10px] font-bold rainbow-text-clip font-bold tracking-tight font-semibold mb-4 block">Active Synthesis</span>
                            <h2 className="text-5xl md:text-5xl font-sans font-bold text-[#202124] tracking-tighter">The 3 BHK <span className="rainbow-text-clip font-bold italic">Portfolio.</span></h2>
                        </div>
                        <div className="flex items-center gap-4 text-[10px] font-bold text-[#5F6368] tracking-tight font-medium bg-[#F8F9FA] px-6 py-3 rounded-full border border-white/20">
                            <Building2 size={14} className="rainbow-text-clip font-bold" /> {projects.length} Active Clusters
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project) => (
                            <ProjectCard key={project.id} project={project} />
                        ))}
                    </div>
                </div>

                {/* Sovereign Comparison Matrix */}
                <section className="mb-40 bg-white rounded-[5rem] p-16 md:p-32 text-[#202124] relative overflow-hidden group shadow-[0_80px_160px_-40px_rgba(0,0,0,0.4)]">
                    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[180px] pointer-events-none group-hover:scale-110 transition-all duration-1000"></div>
                    
                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
                        <div className="lg:col-span-5 space-y-12">
                            <div className="space-y-6">
                                <span className="text-[10px] font-bold rainbow-text-clip font-bold tracking-tight font-semibold">Spatial Intelligence</span>
                                <h2 className="text-5xl md:text-5xl font-sans font-bold tracking-tighter leading-tight">The Space <br /><span className="rainbow-text-clip font-bold italic">Synthesis Delta.</span></h2>
                            </div>
                            <p className="text-2xl text-[#5F6368] leading-relaxed font-medium">
                                Standalone 3 BHK units in Hinjewadi often compromise on peripheral depth. Life Republic's township infrastructure adds 390-acres of "Extended Living Room" to your private residence.
                            </p>
                            <div className="p-8 bg-[#F8F9FA] rounded-[24px] border border-gray-200 group-hover:bg-white transition-all">
                                <div className="flex items-center gap-4 rainbow-text-clip font-bold mb-3">
                                    <Target size={20} className="animate-pulse" />
                                    <span className="text-[11px] font-bold tracking-tight font-semibold">Growth Multiplier</span>
                                </div>
                                <p className="text-lg font-bold text-[#202124] tracking-tight font-semibold">3 BHKs in integrated townships appreciate 18% faster than standalone towers.</p>
                            </div>
                        </div>
                        
                        <div className="lg:col-span-7 bg-[#F8F9FA] rounded-[24px] p-12 md:p-20 border border-gray-200 shadow-2xl">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-gray-200">
                                        <th className="pb-10 text-[11px] font-bold tracking-tight font-semibold text-[#5F6368]">Technical Feature</th>
                                        <th className="pb-10 text-[11px] font-bold tracking-tight font-semibold text-[#5F6368]">Standalone Tower</th>
                                        <th className="pb-10 text-[11px] font-bold tracking-tight font-semibold rainbow-text-clip font-bold">Sovereign 3 BHK</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {[
                                        { f: "Air Integrity", s: "Blocked by Adjacent Wings", l: "3-Side Open Ventilation" },
                                        { f: "Road Width", s: "30-40ft Local Road", l: "150ft Sovereign Spine Road" },
                                        { f: "Security Tier", s: "Gate Guard Only", l: "Integrated Township QRT" },
                                        { f: "Amenity Depth", s: "Rooftop/Basement", l: "390 Acres of Managed Parks" }
                                    ].map((row, i) => (
                                        <tr key={i} className="group/row hover:bg-white transition-colors">
                                            <td className="py-8 font-sans font-bold text-[#202124] text-2xl tracking-tighter">{row.f}</td>
                                            <td className="py-8 text-[#5F6368] text-lg font-medium">{row.s}</td>
                                            <td className="py-8 rainbow-text-clip font-bold font-bold italic text-xl flex items-center gap-3">
                                                <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div> {row.l}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                {/* Final Call to Synthesis */}
                <section className="text-center">
                    <div className="max-w-5xl mx-auto p-20 bg-[#F8F9FA] rounded-[5rem] border border-white/20 shadow-inner relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-12 opacity-5">
                            <Zap size={100} />
                        </div>
                        <Zap size={64} className="rainbow-text-clip font-bold mx-auto mb-10 animate-pulse" />
                        <h2 className="text-4xl md:text-5xl font-sans font-bold text-[#202124] mb-10 tracking-tighter">Secure Your <br /> <span className="rainbow-text-clip font-bold italic">Sovereign Space.</span></h2>
                        <p className="text-2xl text-[#5F6368] font-medium leading-relaxed max-w-2xl mx-auto mb-8">
                            Join the elite collection of homeowners who demand tectonic permanence and global standards.
                        </p>
                        <div className="flex flex-col md:flex-row gap-8 justify-center">
                            <a href="/contact">
                                <button className="bg-white text-[#202124] px-20 py-10 rounded-full font-bold text-2xl hover:bg-accent hover:text-[#202124] transition-all shadow-2xl flex items-center justify-center gap-4 group">
                                    Initiate Site Synthesis 
                                    <ArrowUpRight size={32} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                                </button>
                            </a>
                        </div>
                        <p className="text-[10px] font-bold text-[#5F6368] tracking-tight font-semibold mt-16 block">Secure Ledger Access Protocol v5.5</p>
                    </div>
                </section>

                <div className="bg-transparent mt-12">
                    <EcosystemDirectory
                        filterTag="3bhk"
                        theme="light"
                        heading="Compare 3 BHK Sectors & Complete Life Republic Ecosystem"
                        subheading="Compare 3 BHK residences across Sector R10 Canvas, Atmos, Qrious, i-Towers Exente, Arezo, and 24K Espada alongside 2 BHK, 4 BHK, villa, and plot avenues in Hinjewadi."
                    />
                </div>
            </div>
        </div>
    );
};
