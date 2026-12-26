import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, Sparkles, Building2, MapPin, Tag, Compass } from 'lucide-react';
import { ALL_ECOSYSTEM_PROJECTS } from '../../data/ecosystem-content';

export const KeywordEcosystem: React.FC = () => {
    const [showExtendedSectors, setShowExtendedSectors] = useState(false);

    return (
        <section
            className="w-full border-t border-gray-200 bg-gray-50/60 py-10 px-4 sm:px-6 lg:px-8 text-xs text-gray-700 font-sans"
            aria-label="Kolte Patil Life Republic Township Directory"
        >
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-gray-200 gap-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-amber-500/10 text-amber-700 border border-amber-500/20">
                            <Sparkles size={18} />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-gray-900 tracking-wide uppercase">
                                Kolte Patil Life Republic 390-Acre Directory
                            </h3>
                            <p className="text-[11px] text-gray-600 mt-0.5">
                                Structured directory of all 16 MahaRERA sectors, technical specification artifacts, FAQs, and Marunji–Hinjewadi resources.
                            </p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={() => setShowExtendedSectors(!showExtendedSectors)}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-300 bg-white hover:bg-gray-100 text-gray-800 font-semibold transition-all shadow-sm"
                        aria-expanded={showExtendedSectors}
                    >
                        <span>{showExtendedSectors ? 'Hide Sector Spec Links' : 'Show All 16 Sector Spec & FAQ Links'}</span>
                        {showExtendedSectors ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>
                </div>

                {/* Clean, Non-Repetitive 4-Column Resource Architecture */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
                    {/* 1. Official Portal Hubs */}
                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-gray-900 font-bold uppercase tracking-wider text-[11px]">
                            <Building2 size={14} className="text-amber-700" />
                            <span>Official Research &amp; Guides</span>
                        </div>
                        <ul className="space-y-1.5 text-[11px] text-gray-700">
                            <li><Link to="/projects" className="hover:text-amber-700 hover:underline block">All 16 Township Clusters</Link></li>
                            <li><Link to="/locations-directory" className="hover:text-amber-700 hover:underline block font-semibold text-amber-800">Pune 67-Locality &amp; Portfolio Atlas</Link></li>
                            <li><Link to="/artifacts" className="hover:text-amber-700 hover:underline block">31 Technical Artifacts &amp; Spec Dossiers</Link></li>
                            <li><Link to="/faqs" className="hover:text-amber-700 hover:underline block">120+ Cluster &amp; Pune FAQs</Link></li>
                            <li><Link to="/media-center" className="hover:text-amber-700 hover:underline block">28 Township &amp; Pune Guides</Link></li>
                            <li><Link to="/market-reports" className="hover:text-amber-700 hover:underline block">17 Pune Market Reports</Link></li>
                            <li><Link to="/artifacts/life-republic-all-precincts-sectors-avenues-directory-2026" className="hover:text-amber-700 hover:underline block">Precincts &amp; Avenues (R7–R34)</Link></li>
                            <li><Link to="/life-republic-sales-office-hinjewadi" className="hover:text-amber-700 hover:underline block font-semibold text-amber-800">Sales Office &amp; Experience Centre (Mulshi)</Link></li>
                        </ul>
                    </div>

                    {/* 2. Flagship & Active Clusters */}
                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-gray-900 font-bold uppercase tracking-wider text-[11px]">
                            <Compass size={14} className="text-amber-700" />
                            <span>Active &amp; Signature Sectors</span>
                        </div>
                        <ul className="space-y-1.5 text-[11px] text-gray-700">
                            {ALL_ECOSYSTEM_PROJECTS.slice(0, 8).map((proj) => (
                                <li key={proj.id}>
                                    <Link to={`/projects/${proj.slug}`} className="hover:text-amber-700 hover:underline block">
                                        {proj.name} ({proj.sector}) · {proj.price}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* 3. Residential Configurations */}
                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-gray-900 font-bold uppercase tracking-wider text-[11px]">
                            <Tag size={14} className="text-amber-700" />
                            <span>Verified Configurations</span>
                        </div>
                        <ul className="space-y-1.5 text-[11px] text-gray-700">
                            <li><Link to="/2-bhk-flats-in-hinjewadi" className="hover:text-amber-700 hover:underline block">2 BHK &amp; 2.5 BHK Smart Flats (₹78L*+)</Link></li>
                            <li><Link to="/2-bhk-flats-in-pune" className="hover:text-amber-700 hover:underline block">2 BHK Flats Across 67 Pune Localities</Link></li>
                            <li><Link to="/3-bhk-flats-in-hinjewadi" className="hover:text-amber-700 hover:underline block">3 BHK Luxury Residences (₹1.15Cr*+)</Link></li>
                            <li><Link to="/3-bhk-flats-in-pune" className="hover:text-amber-700 hover:underline block">3 BHK Flats Across 67 Pune Localities</Link></li>
                            <li><Link to="/4-bhk-flats-in-hinjewadi" className="hover:text-amber-700 hover:underline block">4 BHK Sky Residences — Canvas R5</Link></li>
                            <li><Link to="/4-bhk-flats-in-pune" className="hover:text-amber-700 hover:underline block">4 BHK Flats &amp; Villas in Pune</Link></li>
                            <li><Link to="/row-houses-in-life-republic" className="hover:text-amber-700 hover:underline block">24K Espada 4 &amp; 5 BHK Row Villas</Link></li>
                            <li><Link to="/luxury-villas-near-hinjewadi" className="hover:text-amber-700 hover:underline block">Sound of Soul &amp; Signature Villas</Link></li>
                            <li><Link to="/plots-in-hinjewadi" className="hover:text-amber-700 hover:underline block">Nora NA Bungalow Plots (Sector R17B)</Link></li>
                            <li><Link to="/artifacts/kolte-patil-life-republic-all-16-projects-price-carpet-matrix-2026" className="hover:text-amber-700 hover:underline block">All-16 Carpet Area &amp; Cost Matrix</Link></li>
                        </ul>
                    </div>

                    {/* 4. Hinjewadi–Marunji Connectivity */}
                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-gray-900 font-bold uppercase tracking-wider text-[11px]">
                            <MapPin size={14} className="text-amber-700" />
                            <span>Location &amp; Transit</span>
                        </div>
                        <ul className="space-y-1.5 text-[11px] text-gray-700">
                            <li><Link to="/location/flats-near-hinjewadi" className="hover:text-amber-700 hover:underline block">Near Hinjewadi Phase 1 IT Park</Link></li>
                            <li><Link to="/location/flats-near-marunji" className="hover:text-amber-700 hover:underline block">Marunji–Kasarsai Road Gateway</Link></li>
                            <li><Link to="/location/flats-on-hinjewadi-marunji-kasarsai-road" className="hover:text-amber-700 hover:underline block">Hinjewadi–Marunji–Kasarsai Rd (Survey 74)</Link></li>
                            <li><Link to="/location/sector-r7-life-republic" className="hover:text-amber-700 hover:underline block">Sector R7 &amp; 7th Avenue Precinct</Link></li>
                            <li><Link to="/location/sector-r16-life-republic" className="hover:text-amber-700 hover:underline block">Sector R16 &amp; 16th Avenue Enclave</Link></li>
                            <li><Link to="/location/22nd-avenue-life-republic" className="hover:text-amber-700 hover:underline block">Sector R22 &amp; 22nd Avenue (Atmos)</Link></li>
                            <li><Link to="/location/flats-near-wakad" className="hover:text-amber-700 hover:underline block">Wakad Corridor Connectivity</Link></li>
                            <li><Link to="/location/flats-near-tathawade" className="hover:text-amber-700 hover:underline block">Tathawade Education Corridor</Link></li>
                            <li><Link to="/location/flats-near-punawale" className="hover:text-amber-700 hover:underline block">Punawale Expressway Link</Link></li>
                            <li><Link to="/connectivity" className="hover:text-amber-700 hover:underline block">150-ft Spine Road &amp; Metro Line 3</Link></li>
                            <li><Link to="/nri-investment-guide" className="hover:text-amber-700 hover:underline block">NRI &amp; FEMA Property Guide</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Expandable 16-Cluster Spec Dossier & FAQ Cross-Links */}
                {showExtendedSectors && (
                    <div className="mt-8 pt-6 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-[11px]">
                        {ALL_ECOSYSTEM_PROJECTS.map((proj) => (
                            <div key={proj.id} className="p-3 bg-white border border-gray-200 rounded-lg space-y-1">
                                <div className="font-bold text-gray-900">{proj.name} · {proj.sector}</div>
                                <div className="text-gray-600 font-mono text-[10px]">RERA: {proj.rera}</div>
                                <div className="flex flex-wrap gap-2 pt-1">
                                    <Link to={`/artifacts/${proj.artifactSlug}`} className="text-amber-700 hover:underline font-semibold">Spec Dossier</Link>
                                    <span className="text-gray-300">|</span>
                                    <Link to={`/faqs/${proj.faqSlug}`} className="text-gray-700 hover:underline font-semibold">Cluster FAQs</Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};
