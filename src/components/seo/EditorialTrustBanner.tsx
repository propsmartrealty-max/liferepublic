import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, CalendarCheck2, ArrowRight, UserCheck } from 'lucide-react';
import {
    AUTHORIZED_RERA_AGENT_ID,
    MAHARERA_PORTAL_URL,
    VERIFIED_CONTENT_LABEL,
    resolveAuthorForCategory,
    type EditorialAuthorProfile,
} from '../../data/editorial-eeat';

interface EditorialTrustBannerProps {
    category?: string;
    author?: EditorialAuthorProfile;
    updatedLabel?: string;
    theme?: 'dark' | 'light';
}

/**
 * Visible E-E-A-T Attribution & Verification Strip.
 * Displays named domain analyst, MahaRERA audit scope, and methodology policy link.
 */
export const EditorialTrustBanner: React.FC<EditorialTrustBannerProps> = ({
    category,
    author,
    updatedLabel = VERIFIED_CONTENT_LABEL,
    theme = 'dark',
}) => {
    const profile = author || resolveAuthorForCategory(category);
    const isDark = theme === 'dark';

    return (
        <div
            className={`rounded-2xl border p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
                isDark
                    ? 'bg-[#12151C] border-white/15 text-white'
                    : 'bg-[#F8F9FA] border-gray-200 text-[#202124]'
            }`}
        >
            <div className="space-y-2 max-w-3xl">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span
                        className={`inline-flex items-center gap-1.5 font-bold uppercase tracking-wider ${
                            isDark ? 'text-emerald-400' : 'text-emerald-800'
                        }`}
                    >
                        <ShieldCheck size={14} /> MahaRERA Verified Research
                    </span>
                    <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>•</span>
                    <span
                        className={`inline-flex items-center gap-1.5 font-medium ${
                            isDark ? 'text-gray-300' : 'text-[#5F6368]'
                        }`}
                    >
                        <CalendarCheck2 size={13} /> Audited: {updatedLabel}
                    </span>
                    <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>•</span>
                    <span className="font-mono text-[11px] font-semibold">
                        Reg ID: {AUTHORIZED_RERA_AGENT_ID}
                    </span>
                </div>

                <div className="flex items-start gap-2.5">
                    <UserCheck
                        size={16}
                        className={`shrink-0 mt-0.5 ${isDark ? 'text-[#E5C07B]' : 'text-amber-700'}`}
                    />
                    <div className="text-xs sm:text-sm leading-relaxed">
                        <strong className={isDark ? 'text-white' : 'text-[#202124]'}>
                            {profile.name}
                        </strong>{' '}
                        <span className={isDark ? 'text-gray-300' : 'text-[#5F6368]'}>
                            ({profile.role} · {profile.credentials}) — {profile.verificationScope}
                        </span>
                    </div>
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <Link
                    to="/editorial-policy"
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border transition-colors ${
                        isDark
                            ? 'border-white/20 text-white hover:bg-white/10'
                            : 'border-gray-300 text-[#202124] hover:bg-gray-100'
                    }`}
                >
                    <span>Editorial Methodology</span>
                    <ArrowRight size={12} />
                </Link>
                <a
                    href={MAHARERA_PORTAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1 px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                        isDark
                            ? 'bg-white/10 text-[#E5C07B] hover:bg-white/20'
                            : 'bg-white border border-gray-300 text-amber-800 hover:bg-gray-50'
                    }`}
                >
                    <span>MahaRERA Portal ↗</span>
                </a>
            </div>
        </div>
    );
};
