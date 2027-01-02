import React from 'react';
import { SEO } from '../components/seo/SEO';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';
import { SERPDirectAnswerCard } from '../components/seo/SERPDirectAnswerCard';
import { EditorialTrustBanner } from '../components/seo/EditorialTrustBanner';
import { generateFAQSchema } from '../utils/schemaGenerator';
import { Link } from 'react-router-dom';
import { MapPin, Car, Building2, Milestone, Info } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { InfraTracker } from '../components/sections/InfraTracker';
import { SectorLinkMesh } from '../components/sections/SectorLinkMesh';

const locationNodes = [
    {
        title: "IT Hubs & Workspaces",
        nodes: [
            { name: "Hinjewadi Phase 1", distance: "4.5 km", time: "10 Mins" },
            { name: "Hinjewadi Phase 2", distance: "6.0 km", time: "12 Mins" },
            { name: "Hinjewadi Phase 3", distance: "7.5 km", time: "15 Mins" },
            { name: "Rajiv Gandhi Infotech Park", distance: "5.0 km", time: "10 Mins" }
        ],
        icon: Building2
    },
    {
        title: "Transit & Expressways",
        nodes: [
            { name: "Mumbai-Pune Expressway", distance: "8.0 km", time: "15 Mins" },
            { name: "Pune Metro Line 3", distance: "2.0 km", time: "5 Mins" },
            { name: "Pune Airport (PNQ)", distance: "26 km", time: "55 Mins" },
            { name: "Pune Railway Station", distance: "20 km", time: "45 Mins" }
        ],
        icon: Car
    },
    {
        title: "Education & Healthcare",
        nodes: [
            { name: "Anisha Global School", distance: "Inside", time: "Walk" },
            { name: "Ruby Hall Clinic", distance: "6.5 km", time: "15 Mins" },
            { name: "LifePoint Hospital", distance: "7.0 km", time: "18 Mins" },
            { name: "Symbiosis University", distance: "11 km", time: "25 Mins" }
        ],
        icon: Milestone
    }
];

const connectivityFaqs = [
    {
        question: "How far is Kolte Patil Life Republic from Hinjewadi Phase 1, 2, 3 and Pune Metro Line 3?",
        answer: "Kolte Patil Life Republic (Survey No. 74, Marunji) is ~4.5 km (8–10 mins) from Rajiv Gandhi Infotech Park Phase 1, ~6 km from Phase 2, ~7.5 km from Phase 3, ~2 km from the upcoming Pune Metro Line 3 station alignment, and ~8 km from the Mumbai–Pune Expressway."
    },
    {
        question: "Does the PMRDA 110m Ring Road connect directly to Life Republic Marunji?",
        answer: "Yes, the western alignment of the PMRDA 110-meter Ring Road passes adjacent to the Marunji–Nere corridor, creating high-speed bypass access toward Wakad, Punawale, Chakan, and the Mumbai–Pune Expressway."
    }
];

export const ConnectivityHub: React.FC = () => {
    return (
        <div className="pt-4">
            <SEO 
                title="Connectivity & Distance Guide | Life Republic to Hinjewadi Phase 1, 2, 3"
                description="Connectivity guide for Kolte Patil Life Republic. Real-time distance data to Hinjewadi IT Park, Metro Line 3, Mumbai Expressway, and Marunji Road."
                keywords="Life Republic connectivity, Hinjewadi phase 1 distance, Life Republic to Mumbai Expressway, Pune Metro Line 3 Hinjewadi, Marunji road development"
                canonical="/connectivity"
                schema={generateFAQSchema(connectivityFaqs)}
            />
            
            {/* Sovereign Location Hero */}
            <section className="relative py-16 bg-[#0F172A] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/90 to-[#111827]/75 z-10"></div>
                <div className="absolute inset-0 bg-[url('/images/gallery/eros/master-layout.webp')] bg-cover bg-center opacity-20"></div>
                <div className="container mx-auto px-4 relative z-20 space-y-6">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 text-amber-300 font-bold rounded-full text-xs tracking-tight mb-6">
                            <MapPin size={14} /> Township Connectivity Ledger
                        </div>
                        <h1 className="text-4xl md:text-5xl font-sans font-bold text-white mb-6 leading-tight">
                            Strategic Connectivity &amp; Transit Guide for <br />
                            <span className="text-amber-300 font-bold">Kolte Patil Life Republic, Hinjewadi</span>
                        </h1>
                        <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-4">
                            Kolte Patil Life Republic is architected at the geographic center of Pune&apos;s West growth corridor, providing seamless access to the global IT hub and critical transit arteries.
                        </p>
                    </div>
                    <SERPDirectAnswerCard
                        question="What Are the Key Commute Distances from Kolte Patil Life Republic Marunji?"
                        answer="Situated along the 150-ft Marunji Spine corridor, Life Republic sits 4.5 km from Infosys/Wipro Phase 1 (~10 mins), 6 km from Phase 2 (~12 mins), 2 km from Metro Line 3 feeder access, and 8 km from the Mumbai–Pune Expressway Kiwale/Gahunje ramps."
                        facts={[
                            { label: 'IT Park Phase 1', value: '4.5 km / 10 Mins' },
                            { label: 'Metro Line 3 Feeder', value: '2.0 km / 5 Mins' },
                            { label: 'Mumbai Expressway', value: '8.0 km / 15 Mins' },
                            { label: 'Anisha Global School', value: 'Inside Campus' },
                        ]}
                        primaryCta={{ label: 'Pune Ring Road & Metro Hub', to: '/pune-real-estate-infrastructure' }}
                        secondaryCta={{ label: 'Sales Office Directions', to: '/life-republic-sales-office-hinjewadi' }}
                        theme="dark"
                    />
                    <EditorialTrustBanner category="Connectivity & Commute Guide" theme="dark" />
                </div>
            </section>

            {/* Distance Matrix */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {locationNodes.map((cat, idx) => (
                            <div
                                key={idx}
                                className="p-8 bg-[#F8F9FA] rounded-[2rem] border border-gray-200"
                            >
                                <div className="w-14 h-14 bg-[#151822] border border-white/20 rounded-2xl shadow-sm flex items-center justify-center text-[#E5C07B] font-bold mb-8">
                                    <cat.icon size={28} />
                                </div>
                                <h2 className="text-2xl font-bold text-[#202124] mb-8">{cat.title}</h2>
                                <div className="space-y-6">
                                    {cat.nodes.map((node, nIdx) => (
                                        <div key={nIdx} className="flex items-center justify-between group">
                                            <div>
                                                <div className="font-bold text-[#202124] transition-colors">{node.name}</div>
                                                <div className="text-xs text-[#5F6368] uppercase font-medium mt-1">{node.time} Drive</div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-lg font-sans font-bold text-[#202124]">{node.distance}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Infrastructure Tracker Integration */}
            <InfraTracker />

            {/* Connectivity Specific Content */}
            <section className="py-12 bg-[#F8F9FA]">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="bg-white border border-gray-200 p-12 rounded-[3.5rem] shadow-xl">
                            <h2 className="text-3xl font-sans font-bold text-[#202124] mb-8">Marunji–Hinjewadi Corridor Analysis</h2>
                            <div className="prose prose-lg text-[#5F6368]">
                                <p className="mb-6 leading-relaxed">
                                    The <strong>Marunji Road expansion</strong> connects Kolte Patil Life Republic across a 150-foot internal spine corridor, keeping inter-sector traffic smooth for 12,000+ families travelling toward Hinjewadi Phases 1–3, Wakad, and Baner.
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-10">
                                    <div className="p-6 bg-[#F8F9FA] rounded-2xl border border-gray-200">
                                        <h4 className="font-bold text-[#202124] mb-2 flex items-center gap-2">
                                            <Info size={18} className="rainbow-text-clip font-bold" /> Metro Impact
                                        </h4>
                                        <p className="text-sm text-[#5F6368] italic">Properties within 2–3 km of Pune Metro Line 3 Hinjewadi Stations benefit from rapid Shivajinagar corridor connectivity.</p>
                                    </div>
                                    <div className="p-6 bg-[#F8F9FA] rounded-2xl border border-gray-200">
                                        <h4 className="font-bold text-[#202124] mb-2 flex items-center gap-2">
                                            <Info size={18} className="text-[#202124]" /> Ring Road Link
                                        </h4>
                                        <p className="text-sm text-[#5F6368] italic">Direct access via the proposed PMRDA Ring Road strengthens inter-node connectivity toward Baner, Wakad, and the Mumbai–Pune Expressway.</p>
                                    </div>
                                </div>
                                <p className="leading-relaxed mb-6">
                                    For IT professionals, proximity to Hinjewadi Phase 1 and Phase 2 reduces daily peak-hour fatigue compared to outer residential corridors. Explore the <Link to="/location" className="font-semibold text-[#202124] underline">Location Overview</Link>, <Link to="/it-professionals-hinjewadi" className="font-semibold text-[#202124] underline">IT Commute Hub</Link>, and <Link to="/projects" className="font-semibold text-[#202124] underline">all 16 township clusters</Link>.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Semantic Mesh */}
            <div className="py-12 border-t border-white/20">
                <SectorLinkMesh />
            </div>

            {/* High Conversion Footer */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-4xl font-sans font-bold text-[#202124] mb-8">Optimize Your Commute</h2>
                    <p className="text-[#202124]/60 mb-12 max-w-xl mx-auto">Request a personalized route optimization map and see how much time you'll save living at Life Republic.</p>
                    <Button 
                        size="lg" 
                        variant="primary" 
                        className="rounded-full px-12 h-14"
                        onClick={() => window.dispatchEvent(new CustomEvent('open-enquiry-modal', { detail: { project: 'Life Republic Township', type: 'Commute & Route Analysis Request' } }))}
                    >
                        Request Route Analysis
                    </Button>
                </div>
            </section>

            <section className="py-12 bg-white">
                <div className="container mx-auto px-4">
                    <EcosystemDirectory
                        theme="light"
                        heading="Connected Residential Clusters at Kolte Patil Life Republic"
                        subheading="Every sector inside the township links directly to the 150-foot Spine Road and Marunji–Hinjewadi transit arteries."
                    />
                </div>
            </section>
        </div>
    );
};
