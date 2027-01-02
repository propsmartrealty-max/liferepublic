import React from 'react';
import { SEO } from '../components/seo/SEO';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';
import { SERPDirectAnswerCard } from '../components/seo/SERPDirectAnswerCard';
import { EditorialTrustBanner } from '../components/seo/EditorialTrustBanner';
import { generateFAQSchema } from '../utils/schemaGenerator';
import { Link } from 'react-router-dom';
import { Zap, School, Shield, Car } from 'lucide-react';
import townshipData from '../data/township_kb.json';
import { Button } from '../components/ui/Button';

const intelFaqs = [
    {
        question: "What smart civic infrastructure is operational inside Kolte Patil Life Republic?",
        answer: "Kolte Patil Life Republic features a 150-ft concrete Spine Road, operational Crimson Anisha Global School, a dedicated township fire station, a 3.5-acre Urban Park with 7,700+ native trees, a 2.5 MLD water treatment & STP grid, and a 750 kW solar offset network serving 20,000+ residents."
    },
    {
        question: "How many sectors and avenues does Kolte Patil Life Republic encompass?",
        answer: "Across 390+ contiguous acres in Marunji–Hinjewadi, the township spans 16 residential clusters across Sectors R1 through R34, connected internally by named landscaped avenues without crossing public highways."
    }
];

export const TownshipIntelligence: React.FC = () => {
    const { township } = townshipData;

    return (
        <div className="pt-4 pb-20 bg-white">
            <SEO 
                title="Township Intelligence | Kolte Patil Life Republic"
                description="Explore the infrastructure, connectivity, and community intelligence of Kolte Patil Life Republic, Hinjewadi. The definitive guide to Pune's most integrated township."
                canonical="/township-intelligence"
                schema={generateFAQSchema(intelFaqs)}
            />

            <div className="container mx-auto px-4">
                {/* Header Section */}
                <div className="max-w-5xl mb-10">
                    <span className="text-amber-700 text-xs font-bold uppercase tracking-wider block mb-3">
                        Masterplan &amp; Civic Infrastructure Ledger
                    </span>
                    <h1 className="text-3xl md:text-5xl font-sans font-bold text-[#202124] mb-6 leading-[1.15]">
                        Kolte Patil Life Republic Township Intelligence: 390-Acre Integrated Ecosystem, Hinjewadi
                    </h1>
                    <p className="text-[#5F6368] text-lg md:text-xl leading-relaxed max-w-3xl mb-8">
                        A systemic breakdown of Life Republic&apos;s 390-acre civic and digital infrastructure across 16 MahaRERA-verified sectors in Marunji–Hinjewadi, Pune.
                    </p>
                    <SERPDirectAnswerCard
                        question="What Makes Life Republic's 390-Acre Infrastructure Different from Standalone Hinjewadi Societies?"
                        answer="Unlike 2–5 acre standalone societies sharing congested public roads, Kolte Patil Life Republic integrates 16 sectors via an internal 150-ft Spine Road alongside operational Crimson Anisha Global School, a dedicated township fire station, 2.5 MLD water treatment & STP grid, 750 kW solar, and a 3.5-acre Urban Park."
                        facts={[
                            { label: 'Campus Area', value: township.total_area },
                            { label: 'Resident Base', value: township.total_residents },
                            { label: 'Arterial Road', value: '150-ft Internal Spine' },
                            { label: 'Green Reserve', value: '70% Open / 3.5A Park' },
                        ]}
                        primaryCta={{ label: 'Full 390-Acre Monograph', to: '/township-guide' }}
                        secondaryCta={{ label: 'MahaRERA Compliance Ledger', to: '/projects' }}
                        theme="light"
                    />
                    <div className="mt-4">
                        <EditorialTrustBanner category="Township Civic Infrastructure" theme="light" />
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
                    {[
                        { label: 'Total Area', value: township.total_area },
                        { label: 'Residents', value: township.total_residents },
                        { label: 'Connectivity', value: '150ft Spine' },
                        { label: 'Ecological', value: '3.5A Park' }
                    ].map((stat, idx) => (
                        <div 
                            key={idx}
                            className="border-l-2 border-amber-600 bg-[#F8F9FA] p-5 rounded-r-2xl"
                        >
                            <span className="text-[#5F6368] text-xs font-bold uppercase tracking-wider block mb-1">{stat.label}</span>
                            <span className="text-2xl sm:text-3xl font-sans font-bold text-[#202124]">{stat.value}</span>
                        </div>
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
                                    <Link to="/connectivity" className="block">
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
