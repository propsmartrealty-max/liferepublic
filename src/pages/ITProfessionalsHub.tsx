import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Laptop, Wifi, Clock, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { SEO } from '../components/seo/SEO';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';

export const ITProfessionalsHub: React.FC = () => {
    return (
        <div className="pt-4">
            <SEO
                title="Premium Homes for IT Professionals in Hinjewadi | Life Republic"
                description="Discover Kolte Patil Life Republic: The ultimate 390-acre township designed for IT professionals in Pune. Walk to work, enjoy 40+ amenities, and maximize your ROI."
                keywords="Flats for IT Professionals Pune, Hinjewadi IT Park flats, Life Republic near TCS, Walk to work homes Hinjewadi"
                canonical="/it-professionals-hinjewadi"
            />

            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center bg-[#0F172A] overflow-hidden">
                <div className="absolute inset-0">
                    <img loading="lazy" src="/images/projects/1718284587atmosb.webp" alt="Aerial Skyline of Kolte Patil Life Republic 390-Acre Smart Township near Hinjewadi IT Park, Pune" className="w-full h-full object-cover opacity-35" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/85 to-[#111827]/50" />
                </div>
                
                <div className="container mx-auto px-6 relative z-10">
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl space-y-8"
                    >
                        <span className="text-amber-300 text-sm font-bold tracking-tight block">
                            Rajiv Gandhi IT Park · Hinjewadi Phase 1, 2 &amp; 3
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-sans font-bold text-white tracking-tighter leading-[1.08]">
                            Flats for IT Professionals in <span className="text-amber-300 italic">Kolte Patil Life Republic,</span> Hinjewadi Pune
                        </h1>
                        <p className="text-xl text-gray-200 leading-relaxed font-medium">
                            Designed for engineers and technology leaders working across Hinjewadi Phase 1, Phase 2, and Phase 3. Reduce daily commute time inside a 390-acre integrated township.
                        </p>
                        <div className="pt-8 flex flex-wrap gap-6">
                            <Button size="lg" className="rounded-full px-10 py-6 font-bold tracking-tight font-medium text-xs shadow-2xl" onClick={() => window.dispatchEvent(new CustomEvent('open-enquiry-modal'))}>
                                Download ROI Report
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Strategic Advantage */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div className="text-center mb-8">
                        <span className="text-[10px] font-bold rainbow-text-clip font-bold tracking-tight font-semibold block mb-4">Strategic Location</span>
                        <h2 className="text-4xl md:text-5xl font-sans font-bold text-[#202124] tracking-tighter">Minutes from <br /><span className="rainbow-text-clip font-bold italic">Innovation.</span></h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: Briefcase, time: "5 Mins", location: "Hinjewadi Phase 1", desc: "TCS, Infosys, Wipro Campuses" },
                            { icon: Laptop, time: "10 Mins", location: "Hinjewadi Phase 2", desc: "Embassy Tech Zone, Quadron" },
                            { icon: Clock, time: "15 Mins", location: "Hinjewadi Phase 3", desc: "Megapolis, Tech Mahindra" },
                            { icon: TrendingUp, time: "Walkable", location: "Upcoming Metro", desc: "Seamless connectivity to Pune City" }
                        ].map((item, idx) => (
                            <motion.div 
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="p-8 bg-[#F8F9FA] rounded-[24px] border border-white/20 hover:shadow-2xl hover:bg-[#151822] border border-white/20 transition-all duration-300 group"
                            >
                                <div className="w-16 h-16 bg-[#151822] border border-white/20 rounded-2xl flex items-center justify-center rainbow-text-clip font-bold shadow-lg group-hover:bg-accent group-hover:text-[#202124] transition-colors mb-8">
                                    <item.icon size={28} />
                                </div>
                                <h3 className="text-4xl font-sans font-bold text-[#202124] mb-2">{item.time}</h3>
                                <p className="text-lg font-bold text-[#E5C07B] mb-2">{item.location}</p>
                                <p className="text-sm text-[#5F6368] font-medium">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Tech-Enabled Living */}
            <section className="py-12 bg-white text-[#202124] rounded-[24px] mx-4 lg:mx-12 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
                <div className="container mx-auto px-6 relative z-10">
                    <div className="flex flex-col lg:flex-row gap-20 items-center">
                        <div className="lg:w-1/2 space-y-10">
                            <span className="text-[10px] font-bold rainbow-text-clip font-bold tracking-tight font-semibold block">Smart Homes</span>
                            <h2 className="text-4xl md:text-5xl font-sans font-bold tracking-tighter leading-tight">
                                Engineered for <br /><span className="rainbow-text-clip font-bold italic">Digital Nomads.</span>
                            </h2>
                            <p className="text-xl text-[#5F6368] font-medium leading-relaxed">
                                Experience 40+ lifestyle amenities including dedicated co-working hubs, high-speed fiber connectivity, and smart home automation natively built into your living space.
                            </p>
                            <ul className="space-y-4">
                                {[
                                    "Dedicated co-working spaces with high-speed Wi-Fi",
                                    "Smart home automation (lighting, security, climate)",
                                    "Electric Vehicle (EV) charging stations in every cluster",
                                    "24/7 power backup and enterprise-grade security"
                                ].map((feature, idx) => (
                                    <li key={idx} className="flex items-center gap-4 text-gray-300 font-medium">
                                        <Wifi size={18} className="rainbow-text-clip font-bold" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="lg:w-1/2">
                            <div className="grid grid-cols-2 gap-4">
                                <img loading="lazy" src="/images/gallery/clubhouse.webp" alt="Crimson Clubhouse & Co-Working Hub for Tech Professionals at Life Republic Hinjewadi, Pune" className="rounded-3xl w-full h-64 object-cover" />
                                <img loading="lazy" src="/images/project/gallery/1747221661duet-interior-1.jpg" alt="Smart Automation 2 BHK Residence Interior Showcase at Kolte Patil Life Republic Hinjewadi, Pune" className="rounded-3xl w-full h-64 object-cover mt-12" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-12 bg-white text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl md:text-5xl font-sans font-bold text-[#202124] mb-8">Ready to upgrade your lifestyle?</h2>
                    <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto font-medium">
                        Join thousands of IT professionals who have already made Life Republic their home.
                    </p>
                    <div className="flex justify-center gap-6">
                        <Button size="lg" className="rounded-full px-12 py-6 font-bold tracking-tight font-medium text-sm shadow-2xl" onClick={() => window.dispatchEvent(new CustomEvent('open-enquiry-modal'))}>
                            Schedule a VIP Tour
                        </Button>
                        <Link to="/projects">
                            <Button variant="outline" size="lg" className="rounded-full px-12 py-6 font-bold tracking-tight font-medium text-sm">
                                View Projects
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            <section className="py-12 bg-[#F8F9FA]">
                <div className="container mx-auto px-6">
                    <EcosystemDirectory
                        theme="light"
                        heading="IT-Corridor Residential Clusters at Kolte Patil Life Republic"
                        subheading="Compare commute-friendly 2 BHK & 3 BHK smart residences alongside spacious 4 BHK luxury homes, row houses, villas, and plots near Infosys, Wipro, and TCS Hinjewadi."
                    />
                </div>
            </section>
        </div>
    );
};
