import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, ArrowRight, CheckCircle2, ArrowLeftRight } from 'lucide-react';
import { CLUSTER_SUMMARIES } from '../../data/sectors-summary';

interface CostSheetClusterMatcherProps {
    defaultConfig?: 'all' | '2bhk' | '3bhk' | '4bhk' | 'row-house' | 'plot';
    initialBudgetLakhs?: number;
    currentClusterId?: string;
    theme?: 'dark' | 'light';
}

const BUDGET_PRESETS = [
    { label: '₹79L* (Duet 2 BHK)', agreementLakhs: 79, filter: '2bhk' as const },
    { label: '₹85L* (Echoes 2 BHK)', agreementLakhs: 85, filter: '2bhk' as const },
    { label: '₹1.05 Cr* (Echoes 2.5 BHK)', agreementLakhs: 105, filter: '2bhk' as const },
    { label: '₹1.15 Cr* (Atmos 3 BHK)', agreementLakhs: 115, filter: '3bhk' as const },
    { label: '₹1.59 Cr* (Canvas 3 BHK)', agreementLakhs: 159, filter: '3bhk' as const },
    { label: '₹2.59 Cr* (Canvas 4 BHK)', agreementLakhs: 259, filter: '4bhk' as const },
    { label: '₹3.40 Cr* (24K Espada)', agreementLakhs: 340, filter: 'row-house' as const },
];

function formatInr(lakhs: number): string {
    if (lakhs >= 100) {
        return `₹${(lakhs / 100).toFixed(2)} Cr`;
    }
    return `₹${lakhs.toFixed(2)} L`;
}

/**
 * Interactive Cost Sheet, Stamp Duty, GST & Cluster Matcher.
 * Designed for high buyer utility (statutory tax clarity in Mulshi/Marunji)
 * and strong engagement signals across pricing and configuration hubs.
 */
export const CostSheetClusterMatcher: React.FC<CostSheetClusterMatcherProps> = ({
    defaultConfig = 'all',
    initialBudgetLakhs,
    currentClusterId,
    theme = 'dark',
}) => {
    const isDark = theme === 'dark';
    const initialBudget =
        typeof initialBudgetLakhs === 'number' && initialBudgetLakhs >= 75 && initialBudgetLakhs <= 360
            ? Math.round(initialBudgetLakhs / 5) * 5
            : defaultConfig === '3bhk'
              ? 115
              : defaultConfig === '4bhk'
                ? 259
                : defaultConfig === 'row-house'
                  ? 340
                  : defaultConfig === 'plot'
                    ? 180
                    : 85;

    const [agreementLakhs, setAgreementLakhs] = useState<number>(initialBudget);
    const [configFilter, setConfigFilter] = useState<typeof defaultConfig>(defaultConfig);
    const [isFemaleOwner, setIsFemaleOwner] = useState<boolean>(true);
    const [isReadyOC, setIsReadyOC] = useState<boolean>(false);
    const defaultPrimary =
        CLUSTER_SUMMARIES.find((c) => currentClusterId && (c.id === currentClusterId || currentClusterId.includes(c.id))) ||
        CLUSTER_SUMMARIES[0];
    const defaultPeer =
        CLUSTER_SUMMARIES.find((c) => c.id !== defaultPrimary.id && c.tags.some((t) => defaultPrimary.tags.includes(t))) ||
        CLUSTER_SUMMARIES[2];
    const [compareClusterId, setCompareClusterId] = useState<string>(defaultPeer.id);

    const taxBreakdown = useMemo(() => {
        const stampDutyRate = isFemaleOwner ? 0.06 : 0.07;
        const gstRate = isReadyOC ? 0 : 0.05;
        const stampDuty = agreementLakhs * stampDutyRate;
        const gst = agreementLakhs * gstRate;
        const registration = 0.30; // Capped Rs 30,000 in Maharashtra
        const totalEst = agreementLakhs + stampDuty + gst + registration;
        const estDownPayment = agreementLakhs * 0.2;
        const loanPrincipal = agreementLakhs * 0.8;
        const monthlyRate = 8.5 / 12 / 100;
        const tenureMonths = 240;
        const emiRupees = Math.round(
            (loanPrincipal * 100000 * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
                (Math.pow(1 + monthlyRate, tenureMonths) - 1)
        );
        return {
            stampDutyRate,
            gstRate,
            stampDuty,
            gst,
            registration,
            totalEst,
            estDownPayment,
            emiRupees,
        };
    }, [agreementLakhs, isFemaleOwner, isReadyOC]);

    const matchedClusters = useMemo(() => {
        return CLUSTER_SUMMARIES.filter((p) => {
            if (isReadyOC && p.status !== 'Ready to Move' && p.status !== 'Sold Out / Resale') {
                return false;
            }
            if (configFilter === 'all') return true;
            if (configFilter === 'row-house') return p.tags.includes('row-house') || p.tags.includes('villa');
            return p.tags.includes(configFilter);
        }).slice(0, 4);
    }, [configFilter, isReadyOC]);

    return (
        <section
            aria-label="Interactive Life Republic Cost Sheet and Cluster Matcher"
            className={`rounded-3xl border p-6 sm:p-8 space-y-6 ${
                isDark
                    ? 'bg-[#12151C] border-white/15 text-white'
                    : 'bg-white border-gray-200 text-[#202124] shadow-sm'
            }`}
        >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-5 border-current/10">
                <div>
                    <div
                        className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider mb-1 ${
                            isDark ? 'text-[#E5C07B]' : 'text-amber-700'
                        }`}
                    >
                        <Calculator size={14} />
                        <span>Interactive 2026 Cost Sheet &amp; Cluster Matcher</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-sans font-bold">
                        Calculate Stamp Duty, GST &amp; All-In Outgo (Marunji / Hinjewadi)
                    </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                    {[
                        { id: 'all' as const, label: 'All Units' },
                        { id: '2bhk' as const, label: '2 & 2.5 BHK' },
                        { id: '3bhk' as const, label: '3 BHK' },
                        { id: '4bhk' as const, label: '4 BHK' },
                        { id: 'row-house' as const, label: 'Row Villas' },
                        { id: 'plot' as const, label: 'Plots' },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setConfigFilter(tab.id)}
                            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                                configFilter === tab.id
                                    ? isDark
                                        ? 'bg-[#E5C07B] text-[#08090C]'
                                        : 'bg-[#202124] text-white'
                                    : isDark
                                      ? 'bg-white/5 text-gray-300 border border-white/10 hover:bg-white/10'
                                      : 'bg-gray-100 text-[#3C4043] hover:bg-gray-200'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Controls */}
                <div className="lg:col-span-6 space-y-5">
                    <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm font-semibold">
                            <span>Indicative Agreement Value</span>
                            <span className={isDark ? 'text-[#E5C07B] text-base font-bold' : 'text-amber-800 text-base font-bold'}>
                                {formatInr(agreementLakhs)}
                            </span>
                        </div>
                        <input
                            type="range"
                            min={75}
                            max={360}
                            step={5}
                            value={agreementLakhs}
                            aria-label="Agreement Value in Lakhs INR"
                            onChange={(e) => setAgreementLakhs(Number(e.target.value))}
                            className="w-full accent-amber-500 cursor-pointer"
                        />
                        <div className="flex flex-wrap gap-1.5 pt-1">
                            {BUDGET_PRESETS.map((preset) => (
                                <button
                                    key={preset.label}
                                    type="button"
                                    onClick={() => {
                                        setAgreementLakhs(preset.agreementLakhs);
                                        setConfigFilter(preset.filter);
                                    }}
                                    className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                                        agreementLakhs === preset.agreementLakhs
                                            ? isDark
                                                ? 'border-[#E5C07B] bg-[#E5C07B]/15 text-[#E5C07B]'
                                                : 'border-amber-700 bg-amber-50 text-amber-900'
                                            : isDark
                                              ? 'border-white/10 text-gray-300 hover:bg-white/5'
                                              : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                                    }`}
                                >
                                    {preset.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <button
                            type="button"
                            onClick={() => setIsFemaleOwner(!isFemaleOwner)}
                            className={`p-3.5 rounded-2xl border text-left transition-colors cursor-pointer ${
                                isFemaleOwner
                                    ? isDark
                                        ? 'border-emerald-500/40 bg-emerald-500/10'
                                        : 'border-emerald-300 bg-emerald-50'
                                    : isDark
                                      ? 'border-white/10 bg-white/[0.03]'
                                      : 'border-gray-200 bg-gray-50'
                            }`}
                        >
                            <span className="text-[10px] font-bold uppercase tracking-wider block opacity-75">
                                Stamp Duty Tier (Mulshi)
                            </span>
                            <span className="text-sm font-bold block mt-0.5">
                                {isFemaleOwner ? 'Female Owner (~6%)' : 'Standard Male (~7%)'}
                            </span>
                        </button>

                        <button
                            type="button"
                            onClick={() => setIsReadyOC(!isReadyOC)}
                            className={`p-3.5 rounded-2xl border text-left transition-colors cursor-pointer ${
                                isReadyOC
                                    ? isDark
                                        ? 'border-emerald-500/40 bg-emerald-500/10'
                                        : 'border-emerald-300 bg-emerald-50'
                                    : isDark
                                      ? 'border-white/10 bg-white/[0.03]'
                                      : 'border-gray-200 bg-gray-50'
                            }`}
                        >
                            <span className="text-[10px] font-bold uppercase tracking-wider block opacity-75">
                                Construction GST Status
                            </span>
                            <span className="text-sm font-bold block mt-0.5">
                                {isReadyOC ? 'OC Ready / Resale (0% GST)' : 'New Launch / UC (5% GST)'}
                            </span>
                        </button>
                    </div>
                </div>

                {/* Output Summary */}
                <div
                    className={`lg:col-span-6 rounded-2xl border p-5 space-y-4 ${
                        isDark ? 'bg-black/40 border-white/10' : 'bg-[#F8F9FA] border-gray-200'
                    }`}
                >
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center sm:text-left">
                        <div>
                            <span className="text-[10px] uppercase tracking-wider opacity-70 block">Stamp Duty</span>
                            <span className="text-sm font-bold">{formatInr(taxBreakdown.stampDuty)}</span>
                        </div>
                        <div>
                            <span className="text-[10px] uppercase tracking-wider opacity-70 block">
                                GST ({isReadyOC ? '0%' : '5%'})
                            </span>
                            <span className="text-sm font-bold">{formatInr(taxBreakdown.gst)}</span>
                        </div>
                        <div>
                            <span className="text-[10px] uppercase tracking-wider opacity-70 block">Registration</span>
                            <span className="text-sm font-bold">₹30,000</span>
                        </div>
                        <div>
                            <span className="text-[10px] uppercase tracking-wider opacity-70 block">Est. All-In</span>
                            <span className={isDark ? 'text-sm font-extrabold text-[#E5C07B]' : 'text-sm font-extrabold text-amber-800'}>
                                {formatInr(taxBreakdown.totalEst)}
                            </span>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-2 border-t border-current/10">
                        <span>
                            20% Base Down Payment: <strong>{formatInr(taxBreakdown.estDownPayment)}</strong>
                        </span>
                        <span>
                            80% Loan Est. EMI (8.5% / 20Y):{' '}
                            <strong>₹{taxBreakdown.emiRupees.toLocaleString('en-IN')}/mo</strong>
                        </span>
                    </div>

                    <div className="space-y-2 pt-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider opacity-75 block">
                            Matching Verified Clusters ({matchedClusters.length})
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {matchedClusters.map((c) => (
                                <Link
                                    key={c.id}
                                    to={`/projects/${c.slug}`}
                                    className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 text-xs transition-colors ${
                                        isDark
                                            ? 'bg-white/[0.04] border-white/10 hover:border-[#E5C07B]/50 text-white'
                                            : 'bg-white border-gray-200 hover:border-amber-600/50 text-[#202124]'
                                    }`}
                                >
                                    <span className="truncate font-semibold flex items-center gap-1.5">
                                        <CheckCircle2 size={12} className="text-emerald-500 shrink-0" />
                                        {c.name} ({c.price})
                                    </span>
                                    <ArrowRight size={12} className="shrink-0 opacity-70" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {(() => {
                        const peer = CLUSTER_SUMMARIES.find((c) => c.id === compareClusterId) || defaultPeer;
                        return (
                            <div
                                className={`rounded-xl border p-3.5 space-y-2.5 ${
                                    isDark ? 'bg-white/[0.03] border-white/10' : 'bg-white border-gray-200'
                                }`}
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                                    <span className="font-bold uppercase tracking-wider flex items-center gap-1.5">
                                        <ArrowLeftRight size={12} className={isDark ? 'text-[#E5C07B]' : 'text-amber-700'} />
                                        Compare {defaultPrimary.name.replace('Kolte Patil ', '')} vs Peer Sector
                                    </span>
                                    <select
                                        aria-label="Compare against cluster"
                                        value={compareClusterId}
                                        onChange={(e) => setCompareClusterId(e.target.value)}
                                        className={`rounded-lg px-2 py-1 text-[11px] font-semibold border focus:outline-none ${
                                            isDark
                                                ? 'bg-[#12151C] border-white/15 text-white'
                                                : 'bg-[#F8F9FA] border-gray-300 text-[#202124]'
                                        }`}
                                    >
                                        {CLUSTER_SUMMARIES.filter((c) => c.id !== defaultPrimary.id).map((c) => (
                                            <option key={c.id} value={c.id}>
                                                {c.name.replace('Kolte Patil ', '')} ({c.sector} · {c.price})
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="grid grid-cols-2 gap-2 text-[11px]">
                                    {[defaultPrimary, peer].map((item) => (
                                        <div
                                            key={item.id}
                                            className={`p-2.5 rounded-lg border space-y-1 ${
                                                isDark ? 'border-white/10 bg-black/30' : 'border-gray-200 bg-[#F8F9FA]'
                                            }`}
                                        >
                                            <Link to={`/projects/${item.slug}`} className="font-bold hover:underline block truncate">
                                                {item.name}
                                            </Link>
                                            <div className="opacity-80">{item.sector} • {item.status}</div>
                                            <div className={isDark ? 'font-bold text-[#E5C07B]' : 'font-bold text-amber-800'}>
                                                {item.price}
                                            </div>
                                            <div className="font-mono text-[10px] opacity-75">RERA: {item.rera}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })()}

                    <p className="text-[11px] opacity-70 leading-relaxed">
                        *Indicative statutory estimation excluding tower-specific floor-rise, PLC, society corpus, or legal charges. Request an official tower Cost Sheet via the{' '}
                        <Link to="/contact" className="underline font-semibold">
                            Sales Desk
                        </Link>
                        .
                    </p>
                </div>
            </div>
        </section>
    );
};
