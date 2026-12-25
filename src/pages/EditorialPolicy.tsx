import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, FileCheck2, Calculator, BookOpen, Scale, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SEO } from '../components/seo/SEO';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';
import {
    AUTHORIZED_RERA_AGENT_ID,
    EDITORIAL_AUTHORS,
    MAHARERA_PORTAL_URL,
    VERIFIED_CONTENT_LABEL,
} from '../data/editorial-eeat';

export const EditorialPolicy: React.FC = () => {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        'name': 'Editorial Standards & MahaRERA Verification Methodology | Life Republic',
        'description': 'How our research team audits MahaRERA IDs, RERA carpet areas, indicative cost sheets, stamp duty rates, and Marunji–Hinjewadi transit metrics.',
        'url': 'https://life-republic.in/editorial-policy',
        'dateModified': '2026-12-23',
        'inLanguage': 'en-IN',
    };

    return (
        <div className="bg-[#08090C] min-h-screen text-white pt-8 pb-20">
            <SEO
                title="Editorial Standards & MahaRERA Methodology | Life Republic"
                description="Transparent verification standards for Kolte Patil Life Republic Hinjewadi data: MahaRERA portal checks, RERA carpet definitions, GST, stamp duty & cost sheets."
                canonical="/editorial-policy"
                schema={schema}
                breadcrumbItems={[
                    { name: 'Home', item: '/' },
                    { name: 'Editorial & RERA Methodology', item: '/editorial-policy' },
                ]}
            />

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                <header className="pt-8 space-y-5">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                        <ShieldCheck size={14} />
                        <span>E-E-A-T &amp; Buyer Protection Charter · Updated {VERIFIED_CONTENT_LABEL}</span>
                    </div>
                    <h1 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-white leading-tight">
                        Editorial Standards &amp; MahaRERA Verification Methodology
                    </h1>
                    <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                        Real estate purchases involve significant multi-decade capital commitments. Every specification, starting price, carpet dimension, and possession schedule published across{' '}
                        <strong className="text-white">life-republic.in</strong> follows a documented verification pipeline maintained under authorized MahaRERA registration{' '}
                        <span className="font-mono text-[#E5C07B]">{AUTHORIZED_RERA_AGENT_ID}</span>.
                    </p>
                </header>

                {/* Pillar Grid */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-[#12151C] border border-white/15 rounded-3xl p-7 space-y-3">
                        <div className="flex items-center gap-2 text-[#E5C07B] text-xs font-bold uppercase tracking-wider">
                            <FileCheck2 size={16} /> 1. Primary Source Grounding
                        </div>
                        <h2 className="text-xl font-bold text-white">MahaRERA Sanction &amp; Carpet Verification</h2>
                        <p className="text-sm text-gray-300 leading-relaxed">
                            Wing-level registration numbers (such as <span className="font-mono">PM1261012502409</span> for Echoes R31, <span className="font-mono">P52100077008</span> for Canvas R5, and <span className="font-mono">P52100079424</span> for Duet R34) and RERA carpet ranges exclude arbitrary super-built-up inflation. Buyers can cross-check any registration directly on{' '}
                            <a href={MAHARERA_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="text-[#E5C07B] underline">
                                maharera.maharashtra.gov.in
                            </a>
                            .
                        </p>
                    </div>

                    <div className="bg-[#12151C] border border-white/15 rounded-3xl p-7 space-y-3">
                        <div className="flex items-center gap-2 text-[#E5C07B] text-xs font-bold uppercase tracking-wider">
                            <Calculator size={16} /> 2. Cost Sheet &amp; Statutory Transparency
                        </div>
                        <h2 className="text-xl font-bold text-white">Agreement Value vs All-Inclusive Outgo</h2>
                        <p className="text-sm text-gray-300 leading-relaxed">
                            Indicative starting prices marked with <span className="font-bold text-white">*</span> represent base agreement consideration bands. Our cost-sheet guides itemize Mulshi/Marunji statutory taxes: ~7% male / ~6% female sole-owner Maharashtra Stamp Duty, ₹30,000 registration cap, 5% under-construction GST, or 0% GST on OC-completed sectors.
                        </p>
                    </div>

                    <div className="bg-[#12151C] border border-white/15 rounded-3xl p-7 space-y-3">
                        <div className="flex items-center gap-2 text-[#E5C07B] text-xs font-bold uppercase tracking-wider">
                            <Scale size={16} /> 3. Zero 1 BHK Disclosure &amp; Anti-Bait Pledge
                        </div>
                        <h2 className="text-xl font-bold text-white">Honest Configuration &amp; Trade-Off Reporting</h2>
                        <p className="text-sm text-gray-300 leading-relaxed">
                            Unlike generic property portals that advertise fictional &ldquo;1 BHK flats&rdquo; to harvest leads, we state explicitly across search guides, FAQs, and AI responses that Kolte Patil Life Republic starts at 2 BHK residences. Every buyer comparison lists both key advantages and objective trade-offs (timeline, density, or GST).
                        </p>
                    </div>

                    <div className="bg-[#12151C] border border-white/15 rounded-3xl p-7 space-y-3">
                        <div className="flex items-center gap-2 text-[#E5C07B] text-xs font-bold uppercase tracking-wider">
                            <BookOpen size={16} /> 4. Distance &amp; Yield Measurement
                        </div>
                        <h2 className="text-xl font-bold text-white">Verified Commute &amp; Rental Benchmarks</h2>
                        <p className="text-sm text-gray-300 leading-relaxed">
                            Road distances (~4.5 km to Hinjewadi Phase 1, ~8.5 km to Gahunje Expressway exit) reflect drivable Marunji–Spine Road telemetry rather than straight-line map radius. Rental ranges reflect active occupied township lease comps across First Avenue, ORO Avenue, The Universe, and Arezo.
                        </p>
                    </div>
                </section>

                {/* Research & Editorial Leads */}
                <section className="space-y-5">
                    <h2 className="text-2xl sm:text-3xl font-sans font-bold text-white">
                        Township Research &amp; Fact-Checking Desks
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {Object.values(EDITORIAL_AUTHORS).map((lead) => (
                            <article key={lead.id} className="bg-[#12151C] border border-white/15 rounded-2xl p-6 space-y-3">
                                <div>
                                    <h3 className="text-lg font-bold text-white">{lead.name}</h3>
                                    <p className="text-xs font-semibold text-[#E5C07B] mt-0.5">{lead.role}</p>
                                    <p className="text-[11px] text-gray-400 mt-1">{lead.credentials}</p>
                                </div>
                                <p className="text-xs text-gray-300 leading-relaxed">{lead.verificationScope}</p>
                                <div className="flex flex-wrap gap-1.5 pt-1">
                                    {lead.specialization.map((tag) => (
                                        <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-300">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Related Governance Links */}
                <section className="bg-[#12151C] border border-white/15 rounded-3xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
                    <div className="space-y-1">
                        <h2 className="text-lg font-bold text-white flex items-center gap-2">
                            <CheckCircle2 size={18} className="text-emerald-400" /> Verify Live Project Ledgers
                        </h2>
                        <p className="text-sm text-gray-300">
                            Inspect our complete MahaRERA matrix or request a tower-level cost sheet from the Marunji Experience Centre.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <Link
                            to="/artifacts/kolte-patil-life-republic-maharera-compliance-title-registry"
                            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#E5C07B] text-[#08090C] text-xs font-bold hover:bg-white transition-colors"
                        >
                            <span>MahaRERA Compliance Artifact</span>
                            <ArrowRight size={13} />
                        </Link>
                        <Link
                            to="/life-republic-sales-office-hinjewadi"
                            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/10 text-white text-xs font-bold hover:bg-white/20 transition-colors"
                        >
                            <span>Sales Office Directions</span>
                        </Link>
                    </div>
                </section>
            </div>

            <div className="mt-14">
                <EcosystemDirectory
                    theme="dark"
                    heading="All 16 MahaRERA-Verified Clusters Audited Under This Standard"
                    subheading="Compare active new launches, 2028–2030 deliveries, ready OC sectors, row houses, villas, and bungalow plots."
                />
            </div>
        </div>
    );
};

export default EditorialPolicy;
