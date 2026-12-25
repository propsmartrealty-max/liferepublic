import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Info, Sparkles, ArrowRight } from 'lucide-react';

export interface QuickFactItem {
    label: string;
    value: string;
}

interface SERPDirectAnswerCardProps {
    question: string;
    answer: string;
    facts: QuickFactItem[];
    pros?: string[];
    considerations?: string[];
    primaryCta?: { label: string; to: string };
    secondaryCta?: { label: string; to: string };
    theme?: 'dark' | 'light';
    badge?: string;
}

/**
 * Answer-First Featured Snippet & AI Overview Extraction Module.
 * Formatted as a crisp 40-60 word factual summary + KPI ledger + candid trade-offs
 * so search engines and buyers receive verified clarity immediately under H1.
 */
export const SERPDirectAnswerCard: React.FC<SERPDirectAnswerCardProps> = ({
    question,
    answer,
    facts,
    pros,
    considerations,
    primaryCta,
    secondaryCta,
    theme = 'dark',
    badge = 'Verified Quick Answer · 2026 Registry',
}) => {
    const isDark = theme === 'dark';

    return (
        <aside
            aria-label={question}
            data-ai-grounding="true"
            className={`serp-direct-answer rounded-3xl border p-6 sm:p-8 space-y-6 ${
                isDark
                    ? 'bg-[#11141C] border-white/15 text-white'
                    : 'bg-[#F8F9FA] border-gray-200 text-[#202124]'
            }`}
        >
            <div className="space-y-3">
                <div
                    className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                        isDark
                            ? 'bg-[#E5C07B]/15 border border-[#E5C07B]/35 text-[#E5C07B]'
                            : 'bg-amber-50 border border-amber-300 text-amber-800'
                    }`}
                >
                    <Sparkles size={12} />
                    <span>{badge}</span>
                </div>
                <h2
                    className={`text-xl sm:text-2xl font-sans font-bold tracking-tight ${
                        isDark ? 'text-white' : 'text-[#202124]'
                    }`}
                >
                    {question}
                </h2>
                <p
                    className={`text-sm sm:text-base leading-relaxed font-medium ${
                        isDark ? 'text-gray-200' : 'text-[#3C4043]'
                    }`}
                >
                    {answer}
                </p>
            </div>

            {facts.length > 0 && (
                <dl className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    {facts.map((item) => (
                        <div
                            key={item.label}
                            className={`rounded-2xl p-3.5 border ${
                                isDark
                                    ? 'bg-white/[0.04] border-white/10'
                                    : 'bg-white border-gray-200'
                            }`}
                        >
                            <dt
                                className={`text-[10px] font-bold uppercase tracking-wider ${
                                    isDark ? 'text-gray-400' : 'text-[#5F6368]'
                                }`}
                            >
                                {item.label}
                            </dt>
                            <dd
                                className={`text-sm font-bold mt-1 ${
                                    isDark ? 'text-[#E5C07B]' : 'text-[#202124]'
                                }`}
                            >
                                {item.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            )}

            {(pros?.length || considerations?.length) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                    {pros && pros.length > 0 && (
                        <div
                            className={`rounded-2xl p-4 border space-y-2 ${
                                isDark
                                    ? 'bg-emerald-500/5 border-emerald-500/20'
                                    : 'bg-emerald-50/70 border-emerald-200'
                            }`}
                        >
                            <p
                                className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                                    isDark ? 'text-emerald-400' : 'text-emerald-800'
                                }`}
                            >
                                <CheckCircle2 size={14} /> Key Buyer Advantages
                            </p>
                            <ul className="space-y-1.5 text-xs sm:text-sm">
                                {pros.map((pro) => (
                                    <li
                                        key={pro}
                                        className={isDark ? 'text-gray-200' : 'text-[#202124]'}
                                    >
                                        • {pro}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                    {considerations && considerations.length > 0 && (
                        <div
                            className={`rounded-2xl p-4 border space-y-2 ${
                                isDark
                                    ? 'bg-amber-500/5 border-amber-500/20'
                                    : 'bg-amber-50/70 border-amber-200'
                            }`}
                        >
                            <p
                                className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                                    isDark ? 'text-[#E5C07B]' : 'text-amber-800'
                                }`}
                            >
                                <Info size={14} /> Key Considerations &amp; Trade-Offs
                            </p>
                            <ul className="space-y-1.5 text-xs sm:text-sm">
                                {considerations.map((note) => (
                                    <li
                                        key={note}
                                        className={isDark ? 'text-gray-200' : 'text-[#202124]'}
                                    >
                                        • {note}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            )}

            {(primaryCta || secondaryCta) && (
                <div className="flex flex-wrap items-center gap-3 pt-1">
                    {primaryCta && (
                        <Link
                            to={primaryCta.to}
                            className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold transition-colors ${
                                isDark
                                    ? 'bg-[#E5C07B] text-[#08090C] hover:bg-white'
                                    : 'bg-[#202124] text-white hover:bg-amber-600'
                            }`}
                        >
                            <span>{primaryCta.label}</span>
                            <ArrowRight size={13} />
                        </Link>
                    )}
                    {secondaryCta && (
                        <Link
                            to={secondaryCta.to}
                            className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold border transition-colors ${
                                isDark
                                    ? 'border-white/20 text-white hover:bg-white/10'
                                    : 'border-gray-300 text-[#202124] hover:bg-gray-100'
                            }`}
                        >
                            <span>{secondaryCta.label}</span>
                        </Link>
                    )}
                </div>
            )}
        </aside>
    );
};
