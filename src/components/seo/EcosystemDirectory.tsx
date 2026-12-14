import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Building2, CheckCircle2, Compass, Layers, MapPin, ShieldCheck } from 'lucide-react';
import {
    ALL_ECOSYSTEM_PROJECTS,
    ECOSYSTEM_HUB_LINKS,
    type EcosystemProjectProfile
} from '../../data/ecosystem-content';

interface EcosystemDirectoryProps {
    currentProjectId?: string;
    filterTag?: EcosystemProjectProfile['tags'][number];
    heading?: string;
    subheading?: string;
    showFullTable?: boolean;
    theme?: 'dark' | 'light';
}

/**
 * Deterministic SSR-safe internal link matrix and 16-project comparison table
 * connecting every cluster, sector, configuration, and township hub inside Kolte Patil Life Republic.
 */
export const EcosystemDirectory: React.FC<EcosystemDirectoryProps> = ({
    currentProjectId,
    filterTag,
    heading = 'Kolte Patil Life Republic Ecosystem: All 16 Residential Projects & Sectors',
    subheading = 'Explore every active launch, luxury high-rise, 24K row villa, and gated bungalow plot inside the 390-acre Kolte Patil Life Republic township in Hinjewadi, Pune.',
    showFullTable = true,
    theme = 'dark',
}) => {
    const isDark = theme === 'dark';

    const currentProject = currentProjectId
        ? ALL_ECOSYSTEM_PROJECTS.find(p => p.id === currentProjectId || p.slug === currentProjectId)
        : undefined;

    const highlightedSiblings: EcosystemProjectProfile[] = currentProject
        ? currentProject.siblingIds
              .map(sid => ALL_ECOSYSTEM_PROJECTS.find(p => p.id === sid))
              .filter((p): p is EcosystemProjectProfile => Boolean(p))
        : filterTag
            ? ALL_ECOSYSTEM_PROJECTS.filter(p => p.tags.includes(filterTag))
            : ALL_ECOSYSTEM_PROJECTS.filter(p => p.status === 'New Launch' || p.status === 'Active').slice(0, 6);

    const cardSurface = isDark
        ? 'bg-[#12151C] border border-white/15 hover:border-[#E5C07B]/50 text-white'
        : 'bg-white border border-gray-200 hover:border-amber-600/50 text-[#202124] shadow-sm';
    const mutedText = isDark ? 'text-gray-300' : 'text-gray-600';
    const subLabelText = isDark ? 'text-[#E5C07B]' : 'text-amber-700';
    const tableBorder = isDark ? 'border-white/10' : 'border-gray-200';
    const tableHeadBg = isDark ? 'bg-white/[0.06] text-[#E5C07B]' : 'bg-gray-100 text-[#202124]';
    const tableRowHover = isDark ? 'hover:bg-white/[0.03]' : 'hover:bg-gray-50';
    const hubSurface = isDark
        ? 'bg-[#12151C] border border-white/15 hover:border-[#E5C07B]/50 text-white'
        : 'bg-white border border-gray-200 hover:border-amber-600/50 text-[#202124] shadow-sm';

    return (
        <section
            aria-label="Kolte Patil Life Republic Ecosystem Directory"
            className={`py-14 px-4 sm:px-6 lg:px-8 border-t ${isDark ? 'bg-[#08090C] border-white/10 text-white' : 'bg-[#F8F9FA] border-gray-200 text-[#202124]'}`}
        >
            <div className="max-w-7xl mx-auto space-y-12">
                {/* Header */}
                <div className="max-w-4xl">
                    <div className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-3 ${subLabelText}`}>
                        <Compass size={14} />
                        <span>390-Acre Integrated Township Architecture</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight mb-4">
                        {heading}
                    </h2>
                    <p className={`text-base sm:text-lg leading-relaxed ${mutedText}`}>
                        {subheading}
                    </p>
                </div>

                {/* Contextual Sibling / Matching Projects */}
                {highlightedSiblings.length > 0 && (
                    <div className="space-y-5">
                        <h3 className={`text-xl sm:text-2xl font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-[#202124]'}`}>
                            <Building2 size={20} className={subLabelText} />
                            <span>
                                {currentProject
                                    ? `Compare ${currentProject.name} with Sibling Clusters in Life Republic Hinjewadi`
                                    : filterTag
                                        ? `Recommended ${filterTag.toUpperCase()} Clusters in Kolte Patil Life Republic`
                                        : 'Flagship Residential Clusters at Kolte Patil Life Republic'}
                            </span>
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                            {highlightedSiblings.map(item => (
                                <Link
                                    key={item.id}
                                    to={`/projects/${item.slug}`}
                                    className={`rounded-2xl p-5 flex flex-col justify-between transition-all ${cardSurface}`}
                                >
                                    <div className="space-y-2.5">
                                        <div className="flex items-center justify-between gap-2">
                                            <span className={`text-[11px] font-bold uppercase tracking-wider ${subLabelText}`}>
                                                {item.sector}
                                            </span>
                                            <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${isDark ? 'bg-white/10 text-gray-200' : 'bg-gray-100 text-gray-800'}`}>
                                                {item.status}
                                            </span>
                                        </div>
                                        <h4 className="text-lg font-bold leading-snug">{item.name}</h4>
                                        <p className={`text-xs font-medium ${mutedText}`}>{item.typologyLabel}</p>
                                        <p className={`text-xs leading-relaxed ${mutedText}`}>
                                            Carpet: {item.carpetRange} • Possession: {item.possession}
                                        </p>
                                    </div>
                                    <div className={`mt-4 pt-3 border-t ${tableBorder} flex items-center justify-between`}>
                                        <span className={`text-sm font-bold ${subLabelText}`}>{item.price}</span>
                                        <span className="inline-flex items-center gap-1 text-xs font-bold">
                                            View Floor Plans <ArrowUpRight size={14} />
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}

                {/* Master 16-Project Comparison Table */}
                {showFullTable && (
                    <div className="space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <h3 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
                                <Layers size={20} className={subLabelText} />
                                <span>Complete Portfolio Directory: All 16 Sectors &amp; MahaRERA Registry (2026)</span>
                            </h3>
                            <span className={`text-xs font-semibold flex items-center gap-1.5 ${subLabelText}`}>
                                <ShieldCheck size={14} /> Verified on maharera.maharashtra.gov.in
                            </span>
                        </div>
                        <div className={`overflow-x-auto rounded-2xl border ${tableBorder} ${isDark ? 'bg-[#0F1218]' : 'bg-white shadow-sm'}`}>
                            <table className="w-full text-left border-collapse min-w-[780px]">
                                <thead>
                                    <tr className={`border-b ${tableBorder} text-xs uppercase tracking-wider ${tableHeadBg}`}>
                                        <th className="py-3.5 px-4 font-bold">Project Cluster</th>
                                        <th className="py-3.5 px-4 font-bold">Sector</th>
                                        <th className="py-3.5 px-4 font-bold">Typology &amp; Carpet Area</th>
                                        <th className="py-3.5 px-4 font-bold">Indicative Price</th>
                                        <th className="py-3.5 px-4 font-bold">Possession / Status</th>
                                        <th className="py-3.5 px-4 font-bold">MahaRERA Reg.</th>
                                    </tr>
                                </thead>
                                <tbody className={`divide-y ${tableBorder} text-sm`}>
                                    {ALL_ECOSYSTEM_PROJECTS.map(proj => {
                                        const isCurrent = currentProject?.id === proj.id;
                                        return (
                                            <tr
                                                key={proj.id}
                                                className={`${tableRowHover} transition-colors ${isCurrent ? (isDark ? 'bg-[#E5C07B]/10' : 'bg-amber-50') : ''}`}
                                            >
                                                <td className="py-3 px-4 font-semibold">
                                                    <Link
                                                        to={`/projects/${proj.slug}`}
                                                        className={`hover:underline inline-flex items-center gap-1 ${subLabelText}`}
                                                    >
                                                        <span>{proj.name}</span>
                                                        {isCurrent && <span className="text-[10px] uppercase font-bold">(Viewing)</span>}
                                                    </Link>
                                                </td>
                                                <td className={`py-3 px-4 font-medium ${mutedText}`}>{proj.sector}</td>
                                                <td className="py-3 px-4">
                                                    <span className="font-medium block">{proj.typologyLabel}</span>
                                                    <span className={`text-xs ${mutedText}`}>{proj.carpetRange}</span>
                                                </td>
                                                <td className={`py-3 px-4 font-bold ${isDark ? 'text-white' : 'text-[#202124]'}`}>{proj.price}</td>
                                                <td className={`py-3 px-4 ${mutedText}`}>{proj.possession}</td>
                                                <td className={`py-3 px-4 font-mono text-xs ${mutedText}`}>{proj.rera}</td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Ecosystem Hubs & Configuration Links */}
                <div className="space-y-4">
                    <h3 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
                        <MapPin size={20} className={subLabelText} />
                        <span>Navigate the Kolte Patil Life Republic Hinjewadi Ecosystem</span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {ECOSYSTEM_HUB_LINKS.map(hub => (
                            <Link
                                key={hub.to}
                                to={hub.to}
                                className={`rounded-xl px-4 py-3 flex items-center justify-between gap-3 transition-all ${hubSurface}`}
                            >
                                <div className="min-w-0">
                                    <span className="text-sm font-semibold block truncate">{hub.label}</span>
                                    <span className={`text-[11px] font-medium block ${mutedText}`}>{hub.badge}</span>
                                </div>
                                <CheckCircle2 size={15} className={`shrink-0 ${subLabelText}`} />
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
