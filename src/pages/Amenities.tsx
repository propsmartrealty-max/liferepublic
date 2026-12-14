import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import type { Amenity } from '../lib/types';
import { ICON_MAP } from '../lib/icons';
import { TOWNSHIP_AMENITIES_CATALOG } from '../data/ecosystem-content';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';
import { Building2, Compass, Dumbbell, GraduationCap, HeartHandshake, ShieldCheck, Star, Trees, Zap } from 'lucide-react';

import { SEO } from '../components/seo/SEO';

const CATEGORY_ICON_MAP = {
    Trees,
    Dumbbell,
    ShieldCheck,
    GraduationCap,
    Zap,
    Building2,
    Compass,
    HeartHandshake,
};

export const Amenities: React.FC = () => {
    const [amenities, setAmenities] = React.useState<Amenity[]>([]);

    React.useEffect(() => {
        const loadAmenities = async () => {
            try {
                const data = await api.amenities.getAll();
                if (data?.length > 0) setAmenities(data);
            } catch (error) {
                console.error('Failed to load amenities:', error);
            }
        };
        loadAmenities();
    }, []);

    // Fallback synchronous data so SSR & crawlers always render rich township amenities immediately
    const displayAmenities = amenities.length > 0 ? amenities : [
        { icon: 'Trees', title: "3.5-Acre Central Urban Park", description: "Lush botanical garden with 7,700+ native trees, reflection ponds, and meditation trails across the heart of Life Republic." },
        { icon: 'Dumbbell', title: "Crimson Clubhouse & Olympic Pool", description: "Multi-level township lifestyle club featuring Olympic-length swimming pool, squash/badminton courts, and fitness studios." },
        { icon: 'Music', title: "Anisha Global School & Academies", description: "Operational 4.5-acre ICSE/CBSE international school campus inside the gates alongside specialized cricket and tennis academies." },
        { icon: 'ShieldCheck', title: "Township Fire Station & 24x7 QRT", description: "Captive government-recognized fire station, 150-ft concrete Spine Road, CCTV monitoring, and multi-tier biometric security." },
    ];

    return (
        <div className="bg-[#F8F9FA]">
            <SEO
                title="Kolte Patil Life Republic Amenities | 390-Acre Master Township"
                description="Explore 50+ world-class lifestyle amenities at Kolte Patil Life Republic Hinjewadi: 3.5-acre Urban Park, Anisha Global School, sports clubs, swimming pool & high-street retail."
                keywords="Life Republic Amenities, Clubhouse in Hinjewadi, School in Life Republic, Integrated Township Amenities, Swimming Pool, Gymnasium, Parks in Hinjewadi, Gated Community Facilities"
                canonical="/amenities"
            />
            <section className="bg-[#0a0a0a] text-white pt-36 pb-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/images/gallery/clubhouse.webp')] bg-cover bg-center opacity-30"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-[#0a0a0a]"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl sm:text-5xl font-sans font-bold text-white mb-6"
                    >
                        Kolte Patil Life Republic Township Amenities, Hinjewadi
                    </motion.h1>
                    <p className="text-lg sm:text-xl max-w-3xl mx-auto text-gray-300 leading-relaxed">
                        50+ operational educational, ecological, sports, retail, and wellness amenities engineered across the 390-acre integrated township in Marunji, Hinjewadi, Pune.
                    </p>
                </div>
            </section>

            {/* Primary Amenity Pillars */}
            <section className="py-16 bg-white border-b border-gray-200">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mb-10">
                        <span className="text-xs font-bold uppercase tracking-widest text-amber-700 block mb-2">
                            Operational Self-Sustained Infrastructure
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-sans font-bold text-[#202124]">
                            Master-Planned Lifestyle Facilities for All 16 Residential Sectors
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {displayAmenities.map((item, index) => {
                            const IconComponent = ICON_MAP[item.icon as string] || Star;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-[#12151C] border border-white/15 p-7 rounded-2xl shadow-lg group"
                                >
                                    <div className="w-12 h-12 bg-[#E5C07B]/15 border border-[#E5C07B]/30 rounded-xl flex items-center justify-center mb-5 text-[#E5C07B]">
                                        <IconComponent size={24} />
                                    </div>
                                    <h3 className="text-xl font-bold font-sans text-white mb-3">{item.title}</h3>
                                    <p className="text-gray-300 leading-relaxed text-sm">{item.description}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Categorized Township Ecosystem Matrix */}
            <section className="py-16 bg-[#F8F9FA]">
                <div className="container mx-auto px-4 space-y-12">
                    <div className="max-w-3xl">
                        <h2 className="text-3xl font-sans font-bold text-[#202124] mb-3">
                            Sector-Wise Clubhouses, Green Reserves &amp; Civic Infrastructure
                        </h2>
                        <p className="text-gray-600 text-base leading-relaxed">
                            Every residential cluster—from{' '}
                            <Link to="/projects/kolte-patil-life-republic-echoes-new-launch-2-2-5-bhk-hinjewadi" className="text-amber-700 font-semibold hover:underline">
                                Echoes (Sector R31)
                            </Link>{' '}
                            and{' '}
                            <Link to="/projects/kolte-patil-life-republic-canvas-luxury-3-4-bhk-flats-hinjewadi" className="text-amber-700 font-semibold hover:underline">
                                Canvas (Sector R5)
                            </Link>{' '}
                            to{' '}
                            <Link to="/projects/kolte-patil-life-republic-duet-premium-2-bhk-flats-hinjewadi" className="text-amber-700 font-semibold hover:underline">
                                Duet (Sector R34)
                            </Link>{' '}
                            and{' '}
                            <Link to="/projects/kolte-patil-life-republic-24k-espada-ultra-luxury-row-houses-hinjewadi" className="text-amber-700 font-semibold hover:underline">
                                24K Espada Row Villas
                            </Link>
                            —connects seamlessly to the township&apos;s central spine infrastructure.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {TOWNSHIP_AMENITIES_CATALOG.map(cat => (
                            <div key={cat.category} className="bg-white border border-gray-200 rounded-2xl p-7 shadow-sm space-y-5">
                                <div>
                                    <span className="text-xs font-bold uppercase tracking-wider text-amber-700">{cat.sectorCoverage}</span>
                                    <h3 className="text-2xl font-bold text-[#202124] mt-1">{cat.category}</h3>
                                    <p className="text-sm text-gray-600 mt-2 leading-relaxed">{cat.summary}</p>
                                </div>
                                <div className="space-y-4 pt-2 border-t border-gray-100">
                                    {cat.items.map(item => {
                                        const Icon = CATEGORY_ICON_MAP[item.iconKey];
                                        return (
                                            <div key={item.name} className="flex items-start gap-4">
                                                <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0 text-amber-800">
                                                    <Icon size={20} />
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-[#202124] text-sm">{item.name}</h4>
                                                    <p className="text-xs text-gray-600 leading-relaxed mt-1">{item.detail}</p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <EcosystemDirectory
                theme="light"
                heading="Compare Amenities Across All 16 Life Republic Sectors & Projects"
                subheading="Browse floor plans, pricing, possession dates, and MahaRERA credentials across every residential enclave inside Kolte Patil Life Republic Hinjewadi."
            />
        </div>
    );
};
