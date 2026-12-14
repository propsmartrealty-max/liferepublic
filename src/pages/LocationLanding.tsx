import React, { useEffect, useState } from 'react';
import { Navigation, Map, Zap, Target, BarChart3, Compass, ShieldCheck, Cpu, Network, ArrowUpRight, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import { ProjectCard } from '../components/ui/ProjectCard';
import { SEO } from '../components/seo/SEO';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';
import { generateLocationKeywords } from '../lib/seo-utils';
import { api } from '../services/api';
import type { Project } from '../lib/types';

interface LocationLandingProps {
    locationName: string;
    distance?: string;
    commuteTime?: string;
    slug: string;
}

export const LocationLanding: React.FC<LocationLandingProps> = ({ locationName, distance = '10-15 mins', commuteTime = '15 mins', slug }) => {
    const [featuredProjects, setFeaturedProjects] = useState<Project[]>([]);

    useEffect(() => {
        const loadProjects = async () => {
            try {
                const data = await api.projects.getFeatured(4);
                if (data && data.length > 0) {
                    setFeaturedProjects(data);
                }
            } catch (error) {
                console.error('Failed to load projects for location landing:', error);
            }
        };
        loadProjects();
    }, []);

    // SEO Synthesis v6.5
    const title = `Premium Residential Flats in ${locationName} | Life Republic 2026 Hub`;
    const description = `Seeking premium 2 & 3 BHK flats in ${locationName}? Explore Kolte Patil Life Republic. Just ${commuteTime} drive via the 150ft Spine Road. Superior ROI delta and 2026 Metro connectivity.`;
    const keywords = `${generateLocationKeywords(locationName)}, flats near Hinjewadi Phase 3, life republic vs ${locationName}, Hinjewadi Phase 3 growth 2026`;

    return (
        <div className="bg-transparent selection:bg-accent selection:text-[#202124]">
            <SEO
                title={title}
                description={description}
                keywords={keywords}
                canonical={`/location/${slug}`}
            />

            {/* Sovereign Location Hero v6.5 */}
            <section className="relative min-h-[70vh] py-16 flex items-center bg-[#0F172A] text-white overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/85 to-[#111827]/70 z-10"></div>
                <div className="absolute inset-0 bg-[url('/images/aerial-night.png')] bg-cover bg-center opacity-25 grayscale blur-[2px] scale-110"></div>
                <div className="absolute top-0 right-0 w-[1000px] h-full bg-accent/5 rounded-full blur-[200px] pointer-events-none -mr-96"></div>
                
                <div className="container mx-auto px-4 relative z-20">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.5, ease: "circOut" }}
                        className="max-w-6xl"
                    >
                        <div className="inline-flex items-center gap-6 px-8 py-3 bg-white/10 border border-white/20 rounded-full mb-8 backdrop-blur-3xl shadow-2xl">
                            <Target size={20} className="text-amber-300 animate-pulse" />
                            <span className="text-[12px] font-bold tracking-tight text-amber-300">Strategic Township Advantage · Hinjewadi West</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-sans font-bold text-white mb-8 leading-[1.02] tracking-tighter">
                            Kolte Patil Life Republic vs <span className="text-amber-300 italic">{locationName}</span>, Hinjewadi Pune
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-200 max-w-4xl mb-10 leading-relaxed font-medium">
                            Integrated 390-acre gated township living just {distance} from {locationName}, anchored by a 150-foot Spine Road and direct Pune Metro Line 3 access.
                        </p>
                        <div className="flex flex-wrap gap-6">
                            <button 
                                onClick={() => window.dispatchEvent(new CustomEvent('open-enquiry-modal'))}
                                className="bg-white text-[#202124] px-12 py-6 rounded-full font-bold text-xl shadow-2xl hover:bg-accent hover:text-[#202124] transition-all flex items-center gap-4 group"
                            >
                                Enquire Now <ArrowUpRight size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>
                            <a href="#matrix" className="bg-transparent border-2 border-white/40 text-white hover:bg-white/10 rounded-full px-12 py-6 font-bold text-xl flex items-center gap-4 transition-all group">
                                View Transit Matrix <BarChart3 size={24} className="group-hover:rotate-12 transition-transform" />
                            </a>
                        </div>
                    </motion.div>
                </div>
                
                <div className="absolute bottom-8 left-8 hidden lg:flex items-center gap-6 text-gray-300">
                    <div className="flex items-center gap-3"><Network size={18} className="text-amber-300" /><span className="text-[11px] font-bold tracking-tight">Pune Metro Line 3 Corridor</span></div>
                    <div className="flex items-center gap-3"><Globe size={18} /><span className="text-[11px] font-bold tracking-tight">Hinjewadi–Marunji Hub</span></div>
                </div>
            </section>

            {/* Commute Delta Matrix v6.5 */}
            <section id="matrix" className="py-64 bg-[#F8F9FA]/50 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-40 opacity-5 pointer-events-none">
                    <Compass size={400} className="text-[#202124] animate-spin-slow" />
                </div>
                
                <div className="container mx-auto px-4 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-32 items-center">
                        <div className="lg:col-span-5 space-y-16">
                            <div className="space-y-8">
                                <div className="inline-flex items-center gap-4 rainbow-text-clip font-bold font-bold mb-4">
                                    <Cpu size={24} />
                                    <span className="text-[12px] tracking-tight font-semibold">The Transit Synthesis</span>
                                </div>
                                <h2 className="text-5xl md:text-[4rem] lg:text-[5rem] font-sans font-bold text-[#202124] tracking-tighter leading-[0.85]">The Superior <br /><span className="rainbow-text-clip font-bold italic">Commute Delta.</span></h2>
                            </div>
                            <p className="text-2xl md:text-3xl text-[#5F6368] leading-relaxed font-medium italic">
                                standalone properties in {locationName} often lack dedicated infrastructure. Life Republic residents enjoy the 150ft Spine Road advantage, bypassing all local bottlenecks.
                            </p>
                            <div className="grid grid-cols-1 gap-8">
                                {[
                                    { icon: Map, title: "150ft Spine Road", desc: "Private high-velocity artery to Hinjewadi Phase 1 & 2." },
                                    { icon: Zap, title: "2026 Metro Sync", desc: "Immediate proximity to the upcoming Phase 3 station hub." },
                                    { icon: ShieldCheck, title: "Managed Infrastructure", desc: "Zero-latency private water and power grids for the 400-acre republic." }
                                ].map((item, i) => (
                                    <motion.div 
                                        key={i} 
                                        whileHover={{ x: 20 }}
                                        className="flex gap-8 p-10 bg-[#151822] border border-white/20 rounded-[3.5rem] border border-white/20 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] group hover:border-accent transition-all"
                                    >
                                        <div className="w-20 h-20 bg-accent/10 rainbow-text-clip font-bold rounded-[2rem] flex items-center justify-center group-hover:bg-accent group-hover:text-[#202124] transition-all shadow-inner">
                                            <item.icon size={36} strokeWidth={1.5} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-[#202124] text-2xl tracking-tight mb-2 italic">{item.title}</h4>
                                            <p className="text-base text-[#5F6368] font-medium leading-relaxed italic">"{item.desc}"</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                        
                        <div className="lg:col-span-7 bg-[#151822] border border-white/20 rounded-[5rem] p-16 md:p-24 shadow-[0_80px_160px_-40px_rgba(0,0,0,0.1)] border border-white/20 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-80 h-80 bg-accent/5 rounded-full -mr-40 -mt-40 blur-[100px] group-hover:scale-150 transition-transform duration-[3s]"></div>
                            <div className="flex items-center justify-between mb-10">
                                <h3 className="text-5xl font-sans font-bold text-[#202124] tracking-tighter italic">Sovereign Proximity Analysis</h3>
                                <div className="flex items-center gap-4 text-[11px] font-bold rainbow-text-clip font-bold tracking-tight font-semibold bg-accent/10 px-8 py-4 rounded-full border border-accent/20">
                                    <Navigation size={16} className="animate-pulse" /> Live Sync Active
                                </div>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="border-b border-white/20">
                                            <th className="pb-12 text-[12px] font-bold tracking-tight font-semibold text-[#5F6368]">Destination Hub</th>
                                            <th className="pb-12 text-[12px] font-bold tracking-tight font-semibold text-[#5F6368]">Standalone {locationName}</th>
                                            <th className="pb-12 text-[12px] font-bold tracking-tight font-semibold rainbow-text-clip font-bold">Life Republic Spine</th>
                                            <th className="pb-12 text-[12px] font-bold tracking-tight font-semibold text-[#5F6368]">Commute Delta</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {[
                                            { dest: "Hinjewadi Ph 1", fromLoc: "25 mins", fromLR: "10 mins", delta: "60% Faster" },
                                            { dest: "Metro Ph 3 Station", fromLoc: "15 mins", fromLR: "3 mins", delta: "Direct Corridor" },
                                            { dest: "Anisha Global School", fromLoc: "20 mins", fromLR: "1 min", delta: "Inside Township" },
                                            { dest: "Embassy Tech Zone", fromLoc: "30 mins", fromLR: "12 mins", delta: "Low Congestion" }
                                        ].map((row, i) => (
                                            <tr key={i} className="group/row hover:bg-[#F8F9FA]/80 transition-all">
                                                <td className="py-12 font-sans font-bold text-[#202124] text-4xl tracking-tighter italic">{row.dest}</td>
                                                <td className="py-12 text-[#5F6368] font-bold text-xl">{row.fromLoc}</td>
                                                <td className="py-12 text-[#202124] font-bold text-2xl flex items-center gap-4">
                                                    <div className="w-3 h-3 bg-accent rounded-full animate-pulse shadow-[0_0_15px_var(--accent)]"></div> {row.fromLR}
                                                </td>
                                                <td className="py-12 rainbow-text-clip font-bold font-bold italic text-xl tracking-tight">{row.delta}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Clusters Grid v6.5 */}
            <section id="projects" className="py-64 bg-white relative">
                <div className="container mx-auto px-4 text-center">
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}>
                        <span className="text-[11px] font-bold rainbow-text-clip font-bold tracking-tight font-semibold mb-6 block">Personalized Synthesis</span>
                        <h2 className="text-5xl md:text-[5rem] lg:text-[6rem] font-sans font-bold text-[#202124] mb-32 tracking-tighter leading-none italic">The Sovereign <span className="rainbow-text-clip font-bold">Clusters.</span></h2>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {featuredProjects.map((project) => (
                            <ProjectCard key={project.id} project={project} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Hyper-Local SEO Content v6.5 */}
            <section className="py-20 bg-white text-[#3C4043] text-lg md:text-xl leading-relaxed border-t border-gray-200 relative overflow-hidden">
                <div className="container mx-auto px-4 max-w-6xl text-center relative z-10 space-y-8">
                    <h3 className="text-3xl md:text-5xl font-sans font-bold text-[#202124] tracking-tighter italic">Property Market Overview: {locationName} vs Hinjewadi Township Living</h3>
                    <p className="font-medium">
                        Homebuyers evaluating <strong>2 BHK flats in {locationName}</strong> or <strong>3 BHK apartments near Hinjewadi IT Park</strong> increasingly choose Kolte Patil Life Republic for its 390-acre master-planned infrastructure, 150-foot central spine road, Anisha Global School, and 3.5-acre Urban Park.
                    </p>
                    <p className="font-medium">
                        Proximity to Pune Metro Line 3 stations, Wakad, Punawale, and Hinjewadi Phases 1–3 ensures resilient rental demand and long-term capital preservation compared to isolated standalone towers.
                    </p>
                </div>
            </section>

            <section className="py-12 bg-[#F8F9FA]">
                <div className="container mx-auto px-4">
                    <EcosystemDirectory
                        theme="light"
                        heading="Explore All 16 Residential Clusters Inside Kolte Patil Life Republic"
                        subheading="Compare carpet areas, RERA registrations, and possession dates across our integrated Hinjewadi township sectors."
                    />
                </div>
            </section>
            
            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes spin-slow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                .animate-spin-slow {
                    animation: spin-slow 15s linear infinite;
                }
            `}} />
        </div>
    );
};
