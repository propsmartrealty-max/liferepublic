import React from 'react';
import { motion } from 'framer-motion';
import { SEO } from '../components/seo/SEO';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';
import { Link } from 'react-router-dom';
import { Zap, School, Shield, Car } from 'lucide-react';
import townshipData from '../data/township_kb.json';
import { Button } from '../components/ui/Button';

export const TownshipIntelligence: React.FC = () => {
    const { township } = townshipData;

    return (
        <div className="pt-4 pb-20 bg-transparent">
            <SEO 
                title="Township Intelligence | Kolte Patil Life Republic"
                description="Explore the infrastructure, connectivity, and community intelligence of Kolte Patil Life Republic, Hinjewadi. The definitive guide to Pune's most integrated township."
                canonical="/township-intelligence"
            />

            <div className="container mx-auto px-4">
                {/* Header Section */}
                <div className="max-w-4xl mb-10">
                    <motion.span 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rainbow-text-clip font-bold text-[10px] font-bold tracking-tight font-semibold block mb-6"
                    >
                        The Masterplan Intelligence
                    </motion.span>
                    <h1 className="text-4xl md:text-5xl font-sans font-bold text-[#202124] mb-10 leading-[1.1]">
                        Kolte Patil Life Republic Township Intelligence: <br />390-Acre Integrated Ecosystem, Hinjewadi
                    </h1>
                    <p className="text-[#5F6368] text-xl font-light leading-relaxed max-w-2xl">
                        A systemic breakdown of Life Republic's 390-acre digital and physical infrastructure. Designed for high-velocity urban life with tranquil ecological buffers.
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-32">
                    {[
                        { label: 'Total Area', value: township.total_area },
                        { label: 'Residents', value: township.total_residents },
                        { label: 'Connectivity', value: '150ft Spine' },
                        { label: 'Ecological', value: '3.5A Park' }
                    ].map((stat, idx) => (
                        <motion.div 
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="border-l border-white/20 pl-8"
                        >
                            <span className="text-[#5F6368] text-[10px] font-bold tracking-tight font-medium block mb-2">{stat.label}</span>
                            <span className="text-3xl font-sans font-bold text-[#202124]">{stat.value}</span>
                        </motion.div>
                    ))}
                </div>

                {/* Intelligence Modules */}
                <div className="space-y-40">
                    {/* Module 1: Infrastructure */}
                    <section className="flex flex-col lg:flex-row gap-20 items-center">
                        <div className="lg:w-1/2">
                            <div className="aspect-video bg-[#151822] rounded-[2rem] overflow-hidden relative shadow-2xl">
                                <img loading="lazy" src="/images/gallery/eros/master-layout.webp" alt="Kolte Patil Life Republic Township 150ft Spine Road, Schools & Urban Infrastructure Master Layout Map, Hinjewadi Pune" className="absolute inset-0 w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-white/20 mix-blend-multiply"></div>
                            </div>
                        </div>
                        <div className="lg:w-1/2">
                            <h2 className="text-4xl font-sans font-bold text-[#202124] mb-8">Infrastructure <br />Neural Network</h2>
                            <div className="space-y-8">
                                {township.key_infrastructure.map((infra, idx) => (
                                    <div key={idx} className="flex gap-6 items-start">
                                        <div className="w-12 h-12 bg-[#E5C07B]/20 rounded-2xl flex items-center justify-center flex-shrink-0 rainbow-text-clip font-bold">
                                            {infra.type === 'School' && <School size={20} />}
                                            {infra.type === 'Emergency' && <Shield size={20} />}
                                            {infra.type === 'Infrastructure' && <Zap size={20} />}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-[#202124] text-lg mb-1">{infra.name}</h4>
                                            <p className="text-[#5F6368] text-sm leading-relaxed">{infra.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Module 2: Connectivity Distance Matrix */}
                    <section className="bg-white rounded-[24px] p-12 md:p-24 text-[#202124] relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-[50%] h-full bg-transparent/5 skew-x-12 translate-x-20"></div>
                        
                        <div className="relative z-10">
                            <h2 className="text-4xl font-sans font-bold mb-8">Velocity Matrix</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div>
                                    <h3 className="rainbow-text-clip font-bold text-[10px] font-bold tracking-tight font-medium mb-8 border-b border-white/20 pb-4">Major Nodes</h3>
                                    <div className="space-y-6">
                                        {Object.entries(township.connectivity).map(([key, val], idx) => (
                                            <div key={idx} className="flex justify-between items-center group">
                                                <span className="text-[#202124]/60 capitalize group-hover:text-[#202124] transition-colors">{key.replace(/_/g, ' ')}</span>
                                                <span className="font-bold rainbow-text-clip font-bold">{val}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h3 className="rainbow-text-clip font-bold text-[10px] font-bold tracking-tight font-medium mb-8 border-b border-white/20 pb-4">Medical Response</h3>
                                    <div className="space-y-6">
                                        {township.hospitals_nearby.map((hosp, idx) => (
                                            <div key={idx} className="flex justify-between items-center group">
                                                <span className="text-[#202124]/60 group-hover:text-[#202124] transition-colors">{hosp.name}</span>
                                                <span className="font-bold rainbow-text-clip font-bold">{hosp.distance}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-[#F8F9FA] rounded-3xl p-8 border border-gray-200">
                                    <Car size={32} className="rainbow-text-clip font-bold mb-6" />
                                    <h4 className="text-xl font-bold text-[#202124] mb-4">Upcoming Mobility</h4>
                                    <p className="text-[#5F6368] text-sm leading-relaxed mb-6">
                                        Integration with the upcoming Hinjewadi-Shivajinagar Metro Line will reduce commute times toward Wakad, Baner, and Shivajinagar across West Pune.
                                    </p>
                                    <Link to="/connectivity-hub" className="block">
                                        <Button variant="outline" className="w-full border-gray-300 text-[#202124] hover:bg-gray-100">
                                            View Road Network
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                <div className="mt-16 rounded-[28px] border border-gray-200 bg-white p-8 md:p-10 mb-12">
                    <h2 className="text-2xl md:text-3xl font-sans font-bold text-[#202124] mb-4">
                        Self-Sustaining Civic Governance Across All Township Sectors
                    </h2>
                    <p className="text-[#5F6368] leading-relaxed mb-4">
                        Kolte Patil Life Republic operates as a unified 390-acre civic framework in Hinjewadi–Marunji, combining a 2.5 MLD water management and treatment network, a 750 kW solar offset system, underground utilities, Anisha Global School, fire station infrastructure, and the 3.5-acre Urban Park. Rather than buying an isolated building, homeowners share landscaped internal avenues linking 2 BHK, 3 BHK, 4 BHK, villa, row house, and bungalow plot sectors.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <Link to="/amenities" className="text-sm font-semibold text-[#202124] underline">Explore Township Amenities</Link>
                        <Link to="/sustainability" className="text-sm font-semibold text-[#202124] underline">Sustainability &amp; ESG Data</Link>
                        <Link to="/location" className="text-sm font-semibold text-[#202124] underline">Hinjewadi Location Analysis</Link>
                    </div>
                </div>

                <EcosystemDirectory
                    theme="light"
                    heading="All 16 Township Sectors & Housing Clusters"
                    subheading="Navigate directly from township infrastructure intelligence to every active and legacy sector within Kolte Patil Life Republic."
                />
            </div>
        </div>
    );
};

export default TownshipIntelligence;
