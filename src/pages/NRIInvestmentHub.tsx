import React from 'react';
import { SEO } from '../components/seo/SEO';
import { SERPDirectAnswerCard } from '../components/seo/SERPDirectAnswerCard';
import { EditorialTrustBanner } from '../components/seo/EditorialTrustBanner';
import { CostSheetClusterMatcher } from '../components/tools/CostSheetClusterMatcher';
import { Globe, ShieldCheck, Landmark, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { InvestmentLedger } from '../components/sections/InvestmentLedger';
import { YieldCalculator } from '../components/tools/YieldCalculator';
import { ProjectComparison } from '../components/sections/ProjectComparison';
import { SectorLinkMesh } from '../components/sections/SectorLinkMesh';
import { generateFAQSchema } from '../utils/schemaGenerator';

const nriFAQs = [
    {
        question: "Can NRIs buy property in Kolte Patil Life Republic?",
        answer: "Yes, NRIs can legally purchase residential property in Life Republic under FEMA guidelines. Repatriation of sale proceeds is allowed for up to two residential properties."
    },
    {
        question: "What are the tax benefits for NRI investors in Pune real estate?",
        answer: "NRIs can claim tax deductions under Section 80C for principal repayment and Section 24 for interest on home loans. 20% TDS applies to long-term capital gains, which can be adjusted via indexation."
    },
    {
        question: "Does Life Republic provide property management for global owners?",
        answer: "Yes, the township offers 'Planet App' integration for remote monitoring and professional property management services for rental pickups and maintenance."
    }
];

export const NRIInvestmentHub: React.FC = () => {
    return (
        <div className="pt-4">
            <SEO 
                title="NRI Property Investment Guide Pune | Life Republic"
                description="The definitive investment portal for NRIs and global investors at Kolte Patil Life Republic Hinjewadi. Access FEMA repatriation rules, rental yields & MahaRERA ledgers."
                keywords="NRI investment Pune, buy property in Hinjewadi from USA, Life Republic ROI, Pune real estate for NRIs, FEMA repatriation rules property India"
                canonical="/nri-investment-guide"
                schema={generateFAQSchema(nriFAQs)}
            />
            
            {/* Global Authority Hero */}
            <section className="relative py-16 bg-white overflow-hidden">
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <span className="px-6 py-2 bg-amber-50 text-amber-900 font-bold rounded-full text-xs tracking-tight mb-6 inline-block border border-amber-200">
                        Global Investors Portal · FEMA &amp; NRE Compliant
                    </span>
                    <h1 className="text-4xl md:text-5xl font-sans font-bold text-[#202124] mb-6 leading-tight">
                        NRI Property Investment Guide:{' '}
                        <span className="text-amber-700">Kolte Patil Life Republic, Hinjewadi</span>
                    </h1>
                    <p className="text-[#5F6368] text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-10">
                        Verified FEMA acquisition workflows, 6.2%–7.1% gross Hinjewadi IT rental yields, NRE/NRO repatriation rules, and MahaRERA escrow safety for US, UAE, UK, Singapore &amp; European NRIs.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
                        <Button variant="primary" size="lg" className="rounded-full px-10" onClick={() => document.getElementById('ledger')?.scrollIntoView({ behavior: 'smooth' })}>
                            View Performance Ledger
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            className="rounded-full px-10 border-gray-300 text-[#202124] hover:bg-gray-100"
                            onClick={() => window.dispatchEvent(new CustomEvent('open-enquiry-modal', { detail: { project: 'Life Republic NRI Desk', type: 'NRI Brochure & FEMA Dossier' } }))}
                        >
                            Download NRI Guide PDF
                        </Button>
                    </div>
                    <div className="max-w-5xl mx-auto text-left space-y-4">
                        <SERPDirectAnswerCard
                            question="How Do NRIs & OCIs Buy Property in Kolte Patil Life Republic Hinjewadi Pune?"
                            answer="NRIs and OCIs can freely purchase residential flats (Duet 2 BHK ₹79L*, Echoes ₹85L*, Atmos ₹1.15 Cr*, Canvas ₹1.59 Cr*), row houses (24K Espada ₹3.40 Cr*), and NA bungalow plots (Nora ₹1.80 Cr*) without prior RBI approval via NRE/NRO inward remittance. Up to two residential properties' sale proceeds are repatriable under FEMA."
                            facts={[
                                { label: 'Currency Entry', value: '₹79L* (~$94k USD / ~345k AED)' },
                                { label: 'Rental Yield Band', value: '6.2% – 7.1% (450k+ IT Base)' },
                                { label: 'Stamp Duty Rebate', value: '6% Female / 7% Male Co-Owner' },
                                { label: 'Remote PoA Support', value: 'Embassy POA + Virtual Tour' },
                            ]}
                            primaryCta={{ label: 'Explore NRI FEMA Corner', to: '/nri-corner' }}
                            secondaryCta={{ label: 'See All 16 Sectors', to: '/projects' }}
                            theme="light"
                        />
                        <EditorialTrustBanner category="NRI Investment & FEMA Guide" theme="light" />
                    </div>
                </div>
            </section>

            {/* Interactive Stamp Duty & Cost Sheet */}
            <section className="container mx-auto px-4 pb-10">
                <CostSheetClusterMatcher defaultConfig="3bhk" theme="light" />
            </section>

            {/* Yield Analytics */}
            <YieldCalculator />

            {/* Historical Performance */}
            <div id="ledger">
                <InvestmentLedger />
            </div>

            {/* Comparison Hub */}
            <ProjectComparison />

            {/* NRI Trust Elements */}
            <section className="py-12 bg-white border-t border-white/20">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-4">
                            <div className="w-16 h-16 bg-[#F8F9FA] rounded-2xl flex items-center justify-center text-[#202124]">
                                <Landmark size={32} />
                            </div>
                            <h3 className="text-2xl font-bold text-[#202124]">Repatriation Ease</h3>
                            <p className="text-[#5F6368] leading-relaxed">
                                Seamless capital repatriation as per FEMA guidelines. Our dedicated NRI desk assists with PIS account management and NRE/NRO compliance.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <div className="w-16 h-16 bg-[#F8F9FA] rounded-2xl flex items-center justify-center text-[#202124]">
                                <ShieldCheck size={32} />
                            </div>
                            <h3 className="text-2xl font-bold text-[#202124]">Digital Governance</h3>
                            <p className="text-[#5F6368] leading-relaxed">
                                Monitor your investment from anywhere in the world. Virtual site visits, e-registration, and real-time construction tracking via the Planet App.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <div className="w-16 h-16 bg-[#F8F9FA] rounded-2xl flex items-center justify-center text-[#202124]">
                                <Globe size={32} />
                            </div>
                            <h3 className="text-2xl font-bold text-[#202124]">Global Connectivity</h3>
                            <p className="text-[#5F6368] leading-relaxed">
                                Strategically located for global ease. 15 mins to Mumbai-Pune Expressway and proximity to upcoming Pune Metro nodes.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-12 bg-accent relative overflow-hidden">
                <div className="container mx-auto px-4 text-center relative z-10">
                    <h2 className="text-4xl md:text-5xl font-sans font-bold text-[#202124] mb-8">Ready to Expand Your Portfolio?</h2>
                    <p className="text-[#202124]/60 max-w-2xl mx-auto mb-12 text-lg">
                        Schedule a one-on-one virtual consultation with our NRI investment strategists. Available across all time zones.
                    </p>
                    <Button 
                        variant="secondary" 
                        size="lg" 
                        className="rounded-full px-12 h-14 text-base shadow-xl"
                        onClick={() => window.dispatchEvent(new CustomEvent('open-enquiry-modal', { detail: { project: 'Life Republic NRI Desk', type: 'NRI Virtual Consultation & Walkthrough' } }))}
                    >
                        Request Virtual Tour <ArrowRight size={20} className="ml-3" />
                    </Button>
                </div>
            </section>

            <SectorLinkMesh />
        </div>
    );
};
