import React, { useEffect, useState } from 'react';
import { Navigation, Map, Zap, Target, BarChart3, Compass, ShieldCheck, Cpu, Network, ArrowUpRight, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import { ProjectCard } from '../components/ui/ProjectCard';
import { SEO } from '../components/seo/SEO';
import { SERPDirectAnswerCard } from '../components/seo/SERPDirectAnswerCard';
import { EditorialTrustBanner } from '../components/seo/EditorialTrustBanner';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';
import { generateLocationKeywords } from '../lib/seo-utils';
import { formatSerpTitle } from '../data/editorial-eeat';
import { projectsRegistry } from '../data/projects';
import { api } from '../services/api';
import type { Project } from '../lib/types';

interface LocationLandingProps {
    locationName: string;
    distance?: string;
    commuteTime?: string;
    slug: string;
}

export const LocationLanding: React.FC<LocationLandingProps> = ({ locationName, distance = '10-15 mins', commuteTime = '15 mins', slug }) => {
    const [featuredProjects, setFeaturedProjects] = useState<Project[]>(() => (projectsRegistry as unknown as Project[]).slice(0, 4));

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

    const title = formatSerpTitle(`Flats Near ${locationName} Pune`, ' | Life Republic Hinjewadi');
    const description = `Compare 2 & 3 BHK flats near ${locationName} inside 390-acre Kolte Patil Life Republic (${commuteTime} drive). Starting ₹79L* with Crimson Anisha School & Metro Line 3.`;
    const keywords = `${generateLocationKeywords(locationName)}, flats near Hinjewadi Phase 3, life republic vs ${locationName}, Marunji Pune`;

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
                <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#0a0a0a] z-10"></div>
                
                <div className="container mx-auto px-4 relative z-20">
                    <div className="max-w-6xl">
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
                    </div>
                </div>
                
                <div className="absolute bottom-8 left-8 hidden lg:flex items-center gap-6 text-gray-300">
                    <div className="flex items-center gap-3"><Network size={18} className="text-amber-300" /><span className="text-[11px] font-bold tracking-tight">Pune Metro Line 3 Corridor</span></div>
                    <div className="flex items-center gap-3"><Globe size={18} /><span className="text-[11px] font-bold tracking-tight">Hinjewadi–Marunji Hub</span></div>
                </div>
            </section>

            {/* Commute Delta Matrix v6.5 */}
            <section id="matrix" className="py-20 bg-[#F8F9FA] relative overflow-hidden">
                <div className="container mx-auto px-4 mb-14 space-y-6">
                    <SERPDirectAnswerCard
                        question={`Why Compare ${locationName} Standalone Towers With 390-Acre Life Republic?`}
                        answer={`Situated ${distance} from ${locationName}, Kolte Patil Life Republic provides a 390-acre integrated gated community with 150-ft Spine Road access, Crimson Anisha Global School, a 3.5-acre Central Urban Park, and 2.5 MLD water management—outperforming narrow standalone plots in ${locationName} for family safety and 6.2%–7.1% 2 BHK tenant demand.`}
                        facts={[
                            { label: `Distance to ${locationName}`, value: distance },
                            { label: 'Starting Price', value: '₹79L* (Duet R34)' },
                            { label: 'Township Scale', value: '390+ Acres · 16 Sectors' },
                            { label: 'Gross 2 BHK Yield', value: '6.2% – 7.1% p.a.' },
                        ]}
                        primaryCta={{ label: 'Full 16-Cluster Price Matrix', to: '/artifacts/kolte-patil-life-republic-all-16-projects-price-carpet-matrix-2026' }}
                        theme="light"
                    />
                    <EditorialTrustBanner category="Connectivity & Valuation" theme="light" />
                </div>
                <div className="container mx-auto px-4 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                        <div className="lg:col-span-5 space-y-10">
                            <div className="space-y-4">
                                <div className="inline-flex items-center gap-3 text-amber-800 font-bold mb-2">
                                    <Cpu size={20} />
                                    <span className="text-xs uppercase tracking-wider">Corridor Transit Comparison</span>
                                </div>
                                <h2 className="text-4xl md:text-5xl font-sans font-bold text-[#202124] tracking-tight leading-tight">The Commute &amp; Civic Delta</h2>
                            </div>
                            <p className="text-lg md:text-xl text-[#5F6368] leading-relaxed font-medium">
                                Standalone projects in {locationName} often depend on narrow municipal lanes and external water tankers. Life Republic integrates a 150-ft Spine Road and captive township utilities.
                            </p>
                            <div className="grid grid-cols-1 gap-4">
                                {[
                                    { icon: Map, title: "150-ft Concrete Spine Road", desc: "Dedicated arterial avenue connecting Marunji directly toward Hinjewadi Phase 1 & 2." },
                                    { icon: Zap, title: "Metro Line 3 Feeder Corridor", desc: "~5–8 minute feeder reach toward upcoming Phase 1 and Megapolis elevated stations." },
                                    { icon: ShieldCheck, title: "Managed 390-Acre Infrastructure", desc: "Operational STP, solar lighting grid, fire station, and 70% green open landscape." }
                                ].map((item, i) => (
                                    <div
                                        key={i}
                                        className="flex gap-5 p-6 bg-white rounded-3xl border border-gray-200 shadow-sm"
                                    >
                                        <div className="w-14 h-14 bg-amber-50 text-amber-800 rounded-2xl flex items-center justify-center shrink-0 border border-amber-200">
                                            <item.icon size={26} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-[#202124] text-lg mb-1">{item.title}</h3>
                                            <p className="text-sm text-[#5F6368] leading-relaxed">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="lg:col-span-7 bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-200 relative overflow-hidden">
                            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                                <h3 className="text-2xl sm:text-3xl font-sans font-bold text-[#202124]">Commute &amp; Liveability Comparison</h3>
                                <div className="flex items-center gap-2 text-xs font-bold text-amber-800 bg-amber-50 px-4 py-2 rounded-full border border-amber-200">
                                    <Navigation size={14} /> Audited Corridor Telemetry
                                </div>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b border-gray-200 text-xs uppercase tracking-wider text-[#5F6368]">
                                            <th className="pb-4 font-bold">Destination Hub</th>
                                            <th className="pb-4 font-bold">Standalone {locationName}</th>
                                            <th className="pb-4 font-bold text-amber-800">Life Republic Spine</th>
                                            <th className="pb-4 font-bold">Advantage</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200 text-sm">
                                        {[
                                            { dest: "Hinjewadi Ph 1 IT Park", fromLoc: "20–30 mins", fromLR: "5–10 mins", delta: "Direct Spine Feeder" },
                                            { dest: "Metro Line 3 Station", fromLoc: "15–20 mins", fromLR: "5–8 mins", delta: "Rapid Feeder Route" },
                                            { dest: "K–12 Global School", fromLoc: "Off-Campus", fromLR: "Walkable Inside Gates", delta: "No Highway Crossing" },
                                            { dest: "Open Green & Fire Safety", fromLoc: "Plot Podium Only", fromLR: "3.5-Acre Park + Fire Station", delta: "390-Acre Governance" }
                                        ].map((row, i) => (
                                            <tr key={i} className="hover:bg-[#F8F9FA] transition-colors">
                                                <td className="py-4 pr-3 font-bold text-[#202124]">{row.dest}</td>
                                                <td className="py-4 pr-3 text-[#5F6368]">{row.fromLoc}</td>
                                                <td className="py-4 pr-3 text-[#202124] font-semibold">{row.fromLR}</td>
                                                <td className="py-4 text-emerald-800 font-bold">{row.delta}</td>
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
            <section id="projects" className="py-20 bg-white relative">
                <div className="container mx-auto px-4 text-center">
                    <div className="mb-12">
                        <span className="text-xs font-bold uppercase tracking-wider text-amber-800 mb-3 block">Township Portfolio</span>
                        <h2 className="text-3xl md:text-5xl font-sans font-bold text-[#202124] tracking-tight">Recommended Clusters Near {locationName}</h2>
                    </div>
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
