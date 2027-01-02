import React from 'react';
import { Trees, Users, ShieldCheck, School, Wind, Zap, ArrowUpRight } from 'lucide-react';
import { SEO } from '../components/seo/SEO';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';
import { SERPDirectAnswerCard } from '../components/seo/SERPDirectAnswerCard';
import { EditorialTrustBanner } from '../components/seo/EditorialTrustBanner';
import { generateFAQSchema } from '../utils/schemaGenerator';

const lifestyleFaqs = [
    {
        question: "What daily lifestyle and educational facilities operate inside Kolte Patil Life Republic?",
        answer: "Over 20,000 residents inside Kolte Patil Life Republic share operational K-12 Crimson Anisha Global School, a 3.5-acre Central Urban Park, Crimson Clubhouse, Olympic swimming pools, 7,700+ trees, 45+ parks, jogging corridors, and convenience retail high streets along the 150-ft Spine Road."
    },
    {
        question: "Is Kolte Patil Life Republic suitable for families with children and senior citizens?",
        answer: "Yes. Vehicle-free podium zones, walkable internal avenues, on-campus K-12 schooling, multi-tier biometric security, an on-site township fire station, and 70% green open spaces support all age groups."
    }
];

const volumes = [
    {
        id: 'education',
        title: 'Volume I: Academic Genesis',
        subtitle: 'The 400m Learning Radius',
        desc: 'Within Kolte Patil Life Republic, Crimson Anisha Global School operates inside the secured campus so children walk or cycle safely without navigating city highway traffic.',
        metrics: ['400m to Anisha Global', 'CBSE / IGCSE Curriculum', '5-Acre Sports Matrix'],
        icon: School,
        img: '/images/aerial-sunset.webp',
    },
    {
        id: 'leisure',
        title: 'Volume II: Atmospheric Leisure',
        subtitle: 'The 7,700-Tree Bio-Filter',
        desc: 'Designed around a 3.5-acre Central Urban Park and 70% open landscapes, residents enjoy shaded jogging trails, landscaped gardens, and cleaner Marunji air.',
        metrics: ['7,700+ Native Trees', '12+ Theme Gardens', '3.5 Acre Urban Park Hub'],
        icon: Trees,
        img: '/images/aerial-sunset.webp',
    },
    {
        id: 'community',
        title: 'Volume III: Social Synthesis',
        subtitle: '20,000+ Converging Residents',
        desc: 'Spanning ready avenues (First Avenue, ORO Avenue, Arezo, i-Towers, Universe) through active new launches (Echoes, Duet, Qrious, Atmos, Aros, Canvas), neighbors share sports clubs, festivals, and high-street retail along the 150-ft Spine Road.',
        metrics: ['20,000+ Township Residents', '45+ Parks & Courts', '150-ft Retail Spine Road'],
        icon: Users,
        img: '/images/aerial-sunset.webp',
    }
];

export const Lifestyle: React.FC = () => {
    return (
        <div className="bg-white text-[#202124]">
            <SEO
                title="Township Lifestyle & Community | Kolte Patil Life Republic"
                description="Experience the 15-minute township at Life Republic Hinjewadi. Integrated Anisha Global School, 7,700+ trees & 20,000+ residents across 390 acres."
                canonical="/lifestyle"
                schema={generateFAQSchema(lifestyleFaqs)}
            />

            <section className="py-16 bg-[#0a0a0a] text-white border-b border-white/10">
                <div className="container mx-auto px-4 max-w-6xl space-y-6">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-full text-xs font-bold text-[#E5C07B]">
                        <Wind size={15} />
                        <span>The 15-Minute Township Lifestyle · Hinjewadi</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-sans font-bold leading-tight">
                        Township Lifestyle at <span className="text-[#E5C07B]">Kolte Patil Life Republic, Hinjewadi</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 max-w-3xl leading-relaxed">
                        Synthesizing Anisha Global School, 7,700+ native trees, sports clubhouses, retail avenues, and 3.5-acre Urban Park into one walkable 390-acre community.
                    </p>
                    <SERPDirectAnswerCard
                        question="What Is Everyday Community Living Like Inside Kolte Patil Life Republic?"
                        answer="More than 20,000 residents across completed and active sectors share operational campus infrastructure inside the perimeter gates: walk-to-school access at Crimson Anisha Global School, the 3.5-acre Central Urban Park, multiple sector clubhouses, retail groceries, and 5–10 minute connectivity to Hinjewadi IT Park."
                        facts={[
                            { label: 'Active Residents', value: '20,000+ Citizens' },
                            { label: 'Native Green Canopy', value: '7,700+ Trees' },
                            { label: 'On-Campus School', value: 'Crimson Anisha Global' },
                            { label: 'Park & Open Space', value: '70% Open Reserves' },
                        ]}
                        primaryCta={{ label: 'Explore Township Amenities', to: '/amenities' }}
                        secondaryCta={{ label: 'See All 16 Clusters', to: '/projects' }}
                        theme="dark"
                    />
                    <EditorialTrustBanner category="Township Lifestyle & Community" theme="dark" />
                </div>
            </section>

            <section className="container mx-auto px-4 py-16 space-y-16 max-w-6xl">
                {volumes.map((vol, idx) => (
                    <article key={vol.id} className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-10 items-center`}>
                        <div className="lg:w-1/2">
                            <div className="aspect-[16/10] rounded-3xl overflow-hidden shadow-lg border border-gray-200 bg-[#151822]">
                                <img
                                    src={vol.img}
                                    alt={`${vol.title} (${vol.subtitle}) – Lifestyle Showcase at Kolte Patil Life Republic Hinjewadi, Pune`}
                                    loading="lazy"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                        <div className="lg:w-1/2 space-y-5">
                            <div className="flex items-center gap-4">
                                <div className="p-3.5 bg-amber-50 text-amber-800 rounded-2xl border border-amber-200">
                                    <vol.icon size={28} />
                                </div>
                                <div>
                                    <span className="text-xs font-bold uppercase tracking-wider text-amber-700 block">{vol.subtitle}</span>
                                    <h2 className="text-2xl md:text-3xl font-sans font-bold text-[#202124]">{vol.title}</h2>
                                </div>
                            </div>
                            <p className="text-base md:text-lg text-[#5F6368] leading-relaxed">{vol.desc}</p>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                {vol.metrics.map((m, i) => (
                                    <div key={i} className="p-4 bg-[#F8F9FA] rounded-xl border border-gray-200 flex items-center gap-2">
                                        <Zap size={16} className="text-amber-700 shrink-0" />
                                        <span className="text-xs font-bold text-[#202124]">{m}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </article>
                ))}
            </section>

            <section className="py-16 bg-[#F8F9FA] border-y border-gray-200">
                <div className="container mx-auto px-4 text-center max-w-5xl space-y-10">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-sans font-bold text-[#202124] mb-4">Join the Republic Community</h2>
                        <p className="text-[#5F6368] max-w-2xl mx-auto">Schedule a guided township tour across Sectors R1–R34, Anisha Global School, Crimson Clubhouse, and sample residences.</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { label: 'Active Citizens', val: '20,000+', icon: Users },
                            { label: 'Parks & Avenues', val: '45+', icon: Trees },
                            { label: 'Native Trees', val: '7,700+', icon: Wind },
                            { label: 'Township Scale', val: '390+ Acres', icon: Zap }
                        ].map((stat, i) => (
                            <div key={i} className="p-6 bg-white rounded-2xl border border-gray-200 space-y-2">
                                <stat.icon size={24} className="text-amber-700 mx-auto" />
                                <div className="text-2xl md:text-3xl font-sans font-bold text-[#202124]">{stat.val}</div>
                                <div className="text-xs font-semibold text-[#5F6368]">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                    <div className="space-y-3">
                        <button
                            onClick={() => window.dispatchEvent(new CustomEvent('open-enquiry-modal', { detail: { project: 'Life Republic Township', type: 'Township Lifestyle & Tour' } }))}
                            className="bg-[#151822] text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-black transition-all shadow-lg inline-flex items-center gap-2"
                        >
                            Schedule Township Tour <ArrowUpRight size={18} />
                        </button>
                        <div className="flex items-center justify-center gap-2 text-xs text-[#5F6368] font-medium">
                            <ShieldCheck size={14} className="text-emerald-700" /> Official Kolte Patil Life Republic Advisory Desk (Sectors R1–R34)
                        </div>
                    </div>
                </div>
            </section>

            <section className="container mx-auto px-4 py-12">
                <EcosystemDirectory
                    theme="light"
                    heading="Explore Lifestyle Across All 16 Life Republic Sectors"
                    subheading="Compare high-rise towers, duet villas, 24K row houses, and boutique bungalow plots sharing Anisha Global School, the High Street retail promenade, and the 3.5-acre Urban Park."
                />
            </section>
        </div>
    );
};
