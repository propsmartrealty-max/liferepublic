import React, { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import {
    Lock,
    RefreshCw,
    Download,
    Search,
    LogOut,
    Phone,
    MessageCircle,
    CheckCircle2,
    AlertTriangle,
    Database,
    FileSpreadsheet,
    ShieldCheck,
    Trash2,
} from 'lucide-react';

interface LeadRecord {
    id: number;
    created_at?: string;
    lead_uid?: string;
    name?: string;
    phone?: string;
    email?: string;
    project_id?: string;
    configuration?: string;
    enquiry_type?: string;
    source?: string;
    page_url?: string;
    message?: string;
    status?: string;
}

interface ReadinessInfo {
    d1Bound?: boolean;
    googleSheetWebhookConfigured?: boolean;
    googleSheetSecretConfigured?: boolean;
}

const PIPELINE_STATUSES = [
    'New',
    'Contacted',
    'Site Visit Scheduled',
    'Visited',
    'Negotiation',
    'Booked',
    'Not Interested',
] as const;

const TOKEN_SESSION_KEY = 'lr_crm_admin_token';

const LeadsPortal: React.FC = () => {
    const [token, setToken] = useState<string>('');
    const [tokenInput, setTokenInput] = useState<string>('');
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    const [notice, setNotice] = useState<string>('');

    const [leads, setLeads] = useState<LeadRecord[]>([]);
    const [totalInDb, setTotalInDb] = useState<number>(0);
    const [countsByStatus, setCountsByStatus] = useState<Record<string, number>>({});
    const [readiness, setReadiness] = useState<ReadinessInfo>({});

    const [searchQuery, setSearchQuery] = useState<string>('');
    const [statusFilter, setStatusFilter] = useState<string>('ALL');
    const [updatingId, setUpdatingId] = useState<number | null>(null);
    const [isSyncingSheets, setIsSyncingSheets] = useState<boolean>(false);

    const fetchLeads = useCallback(async (authToken: string) => {
        if (!authToken) return;
        setIsLoading(true);
        setError('');
        try {
            const res = await fetch('/api/leads-export?limit=1000', {
                headers: {
                    Authorization: `Bearer ${authToken}`,
                    Accept: 'application/json',
                },
            });
            const data = await res.json().catch(() => null);
            if (!res.ok || !data?.success) {
                if (res.status === 401 || res.status === 403) {
                    sessionStorage.removeItem(TOKEN_SESSION_KEY);
                    setIsAuthenticated(false);
                }
                throw new Error(data?.error || `Request failed (${res.status})`);
            }
            sessionStorage.setItem(TOKEN_SESSION_KEY, authToken);
            setToken(authToken);
            setIsAuthenticated(true);
            setLeads(Array.isArray(data.leads) ? data.leads : []);
            setTotalInDb(Number(data.totalInDb || 0));
            setCountsByStatus(data.countsByStatus || {});
            setReadiness(data.readiness || {});
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'Failed to load leads.');
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        if (typeof window === 'undefined') return;
        const saved = sessionStorage.getItem(TOKEN_SESSION_KEY) || '';
        if (saved) {
            setTokenInput(saved);
            fetchLeads(saved);
        }
    }, [fetchLeads]);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        const cleaned = tokenInput.trim();
        if (!cleaned) {
            setError('Please enter your LEADS_ADMIN_TOKEN.');
            return;
        }
        fetchLeads(cleaned);
    };

    const handleLogout = () => {
        sessionStorage.removeItem(TOKEN_SESSION_KEY);
        setToken('');
        setTokenInput('');
        setIsAuthenticated(false);
        setLeads([]);
        setNotice('');
        setError('');
    };

    const handleStatusChange = async (id: number, newStatus: string) => {
        if (!token) return;
        setUpdatingId(id);
        setError('');
        setNotice('');
        try {
            const res = await fetch('/api/leads-export', {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({ action: 'update_status', id, status: newStatus }),
            });
            const data = await res.json().catch(() => null);
            if (!res.ok || !data?.success) {
                throw new Error(data?.error || 'Could not update lead status.');
            }
            setLeads((prev) => prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item)));
            setNotice(`Updated Lead #${id} status to "${newStatus}".`);
            await fetchLeads(token);
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'Status update failed.');
        } finally {
            setUpdatingId(null);
        }
    };

    const handleDeleteLead = async (id: number, name?: string) => {
        if (!token) return;
        if (typeof window !== 'undefined' && !window.confirm(`Delete lead #${id} (${name || 'Visitor'}) from Cloudflare D1?`)) {
            return;
        }
        setUpdatingId(id);
        setError('');
        setNotice('');
        try {
            const res = await fetch('/api/leads-export', {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({ action: 'delete_lead', id, confirm: 'DELETE' }),
            });
            const data = await res.json().catch(() => null);
            if (!res.ok || !data?.success) {
                throw new Error(data?.error || 'Could not delete lead.');
            }
            setNotice(`Removed Lead #${id} from Cloudflare D1.`);
            await fetchLeads(token);
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'Delete failed.');
        } finally {
            setUpdatingId(null);
        }
    };

    const handleDownloadCsv = async () => {
        if (!token) return;
        setError('');
        try {
            const params = new URLSearchParams({ format: 'csv', limit: '2000' });
            if (statusFilter !== 'ALL') params.set('status', statusFilter);
            if (searchQuery.trim()) params.set('q', searchQuery.trim());

            const res = await fetch(`/api/leads-export?${params.toString()}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (!res.ok) {
                const errJson = await res.json().catch(() => null);
                throw new Error(errJson?.error || `Export failed (${res.status})`);
            }
            const blob = await res.blob();
            const blobUrl = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = blobUrl;
            a.download = `life-republic-leads-${new Date().toISOString().slice(0, 10)}.csv`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            URL.revokeObjectURL(blobUrl);
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'CSV download failed.');
        }
    };

    const handleSyncSheets = async () => {
        if (!token) return;
        setIsSyncingSheets(true);
        setError('');
        setNotice('');
        try {
            const res = await fetch('/api/leads-export', {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({ action: 'sync_google_sheet', limit: 200 }),
            });
            const data = await res.json().catch(() => null);
            if (!res.ok && !data) {
                throw new Error(`Sync failed (${res.status})`);
            }
            if (data?.error) {
                throw new Error(data.error);
            }
            setNotice(
                `Google Sheet Sync complete: ${data.inserted || 0} inserted, ${data.alreadyPresent || 0} already present, ${data.failed || 0} failed.${data.lastError ? ` Last error: ${data.lastError}` : ''}`
            );
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'Google Sheet sync failed.');
        } finally {
            setIsSyncingSheets(false);
        }
    };

    const filteredLeads = leads.filter((row) => {
        if (statusFilter !== 'ALL' && String(row.status || 'New') !== statusFilter) {
            return false;
        }
        const q = searchQuery.trim().toLowerCase();
        if (!q) return true;
        const text = `${row.id} ${row.name || ''} ${row.phone || ''} ${row.email || ''} ${row.project_id || ''} ${row.configuration || ''} ${row.enquiry_type || ''} ${row.source || ''} ${row.message || ''}`.toLowerCase();
        return text.includes(q);
    });

    const formatIst = (raw?: string) => {
        if (!raw) return '—';
        const parsed = new Date(`${String(raw).replace(' ', 'T')}Z`);
        if (Number.isNaN(parsed.getTime())) return raw;
        return parsed.toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata',
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <>
            <Helmet>
                <html lang="en-IN" />
                <title>Leads CRM Console | Life Republic</title>
                <meta name="robots" content="noindex, nofollow" />
            </Helmet>

            <main id="main-content" className="min-h-screen bg-[#07090d] text-white px-4 py-10 sm:px-8">
                <div className="max-w-7xl mx-auto space-y-6">
                    <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/10 pb-6">
                        <div>
                            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-amber-400 font-bold mb-1">
                                <ShieldCheck size={14} /> Private Cloudflare D1 + Google Sheets CRM
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                                Life Republic Leads Console
                            </h1>
                        </div>

                        {isAuthenticated && (
                            <div className="flex flex-wrap items-center gap-2.5">
                                <button
                                    type="button"
                                    onClick={() => fetchLeads(token)}
                                    disabled={isLoading}
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold transition-colors disabled:opacity-50"
                                >
                                    <RefreshCw size={14} className={isLoading ? 'animate-spin' : ''} /> Refresh
                                </button>
                                <button
                                    type="button"
                                    onClick={handleSyncSheets}
                                    disabled={isSyncingSheets}
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-xs font-semibold transition-colors disabled:opacity-50"
                                >
                                    <FileSpreadsheet size={14} /> {isSyncingSheets ? 'Syncing...' : 'Sync D1 -> Sheet'}
                                </button>
                                <button
                                    type="button"
                                    onClick={handleDownloadCsv}
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-black text-xs font-bold transition-colors"
                                >
                                    <Download size={14} /> Export CSV
                                </button>
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-300 text-xs font-semibold transition-colors"
                                >
                                    <LogOut size={14} /> Lock
                                </button>
                            </div>
                        )}
                    </header>

                    {!isAuthenticated ? (
                        <section className="max-w-md mx-auto mt-16 bg-[#111520] border border-white/15 rounded-2xl p-8 shadow-2xl space-y-6">
                            <div className="w-12 h-12 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-300">
                                <Lock size={22} />
                            </div>
                            <div className="space-y-1">
                                <h2 className="text-xl font-bold">Authenticate Sales CRM</h2>
                                <p className="text-sm text-white/60">
                                    Enter your server-side <code className="text-amber-300">LEADS_ADMIN_TOKEN</code> to unlock encrypted Cloudflare D1 leads and Google Sheet controls.
                                </p>
                            </div>

                            {error && (
                                <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-200 text-xs flex items-start gap-2">
                                    <AlertTriangle size={15} className="shrink-0 mt-0.5" />
                                    <span>{error}</span>
                                </div>
                            )}

                            <form onSubmit={handleLogin} className="space-y-4">
                                <div>
                                    <label htmlFor="crm-token" className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2">
                                        Admin Bearer Token
                                    </label>
                                    <input
                                        id="crm-token"
                                        type="password"
                                        autoComplete="current-password"
                                        required
                                        value={tokenInput}
                                        onChange={(e) => setTokenInput(e.target.value)}
                                        placeholder="Paste LEADS_ADMIN_TOKEN..."
                                        className="w-full rounded-xl bg-black/50 border border-white/20 px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-sm transition-colors disabled:opacity-50"
                                >
                                    {isLoading ? 'Verifying...' : 'Unlock Leads Console'}
                                </button>
                            </form>
                        </section>
                    ) : (
                        <>
                            {(error || notice) && (
                                <div className="space-y-2">
                                    {error && (
                                        <div className="p-3.5 rounded-xl bg-red-500/15 border border-red-500/30 text-red-200 text-sm flex items-center gap-2">
                                            <AlertTriangle size={16} />
                                            <span>{error}</span>
                                        </div>
                                    )}
                                    {notice && (
                                        <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-200 text-sm flex items-center gap-2">
                                            <CheckCircle2 size={16} />
                                            <span>{notice}</span>
                                        </div>
                                    )}
                                </div>
                            )}

                            <section className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                                <div className="bg-[#111520] border border-white/10 rounded-2xl p-4">
                                    <div className="text-xs text-white/50 uppercase tracking-wider">Total Leads (D1)</div>
                                    <div className="text-2xl font-bold mt-1">{totalInDb}</div>
                                </div>
                                <div className="bg-[#111520] border border-white/10 rounded-2xl p-4">
                                    <div className="text-xs text-white/50 uppercase tracking-wider">New</div>
                                    <div className="text-2xl font-bold mt-1 text-amber-300">{countsByStatus['New'] || 0}</div>
                                </div>
                                <div className="bg-[#111520] border border-white/10 rounded-2xl p-4">
                                    <div className="text-xs text-white/50 uppercase tracking-wider">Site Visits</div>
                                    <div className="text-2xl font-bold mt-1 text-sky-300">
                                        {(countsByStatus['Site Visit Scheduled'] || 0) + (countsByStatus['Visited'] || 0)}
                                    </div>
                                </div>
                                <div className="bg-[#111520] border border-white/10 rounded-2xl p-4">
                                    <div className="text-xs text-white/50 uppercase tracking-wider">Booked</div>
                                    <div className="text-2xl font-bold mt-1 text-emerald-300">{countsByStatus['Booked'] || 0}</div>
                                </div>
                                <div className="bg-[#111520] border border-white/10 rounded-2xl p-4 col-span-2 lg:col-span-1 space-y-1.5 text-xs">
                                    <div className="flex items-center justify-between">
                                        <span className="inline-flex items-center gap-1 text-white/70"><Database size={12} /> Cloudflare D1</span>
                                        <span className={readiness.d1Bound ? 'text-emerald-400 font-semibold' : 'text-red-400'}>
                                            {readiness.d1Bound ? 'Connected' : 'Unbound'}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="inline-flex items-center gap-1 text-white/70"><FileSpreadsheet size={12} /> Apps Script URL</span>
                                        <span className={readiness.googleSheetWebhookConfigured ? 'text-emerald-400 font-semibold' : 'text-amber-300'}>
                                            {readiness.googleSheetWebhookConfigured ? 'Set' : 'Missing'}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-white/70">Webhook Secret</span>
                                        <span className={readiness.googleSheetSecretConfigured ? 'text-emerald-400 font-semibold' : 'text-amber-300'}>
                                            {readiness.googleSheetSecretConfigured ? 'Configured' : 'Pending'}
                                        </span>
                                    </div>
                                </div>
                            </section>

                            <section className="flex flex-col sm:flex-row gap-3">
                                <div className="relative flex-grow">
                                    <Search size={16} className="absolute left-3.5 top-3 text-white/40" />
                                    <input
                                        type="search"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        placeholder="Search by name, mobile, email, cluster, or message..."
                                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#111520] border border-white/15 text-sm text-white focus:outline-none focus:border-amber-400"
                                    />
                                </div>
                                <select
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                    className="px-4 py-2.5 rounded-xl bg-[#111520] border border-white/15 text-sm text-white focus:outline-none focus:border-amber-400"
                                >
                                    <option value="ALL">All Statuses</option>
                                    {PIPELINE_STATUSES.map((s) => (
                                        <option key={s} value={s}>{s}</option>
                                    ))}
                                </select>
                            </section>

                            <section className="bg-[#111520] border border-white/10 rounded-2xl overflow-hidden">
                                {filteredLeads.length === 0 ? (
                                    <div className="p-12 text-center text-white/60 space-y-2">
                                        <p className="text-base font-semibold text-white">No leads matched in Cloudflare D1 yet.</p>
                                        <p className="text-xs max-w-xl mx-auto">
                                            Every new website inquiry is saved here automatically. For historical leads submitted before D1 binding was enabled, run <code className="text-amber-300">setupLeadsCrm</code> / <code className="text-amber-300">syncPastLeadsFromGmail</code> inside your connected Google Apps Script sheet to backfill them from Gmail.
                                        </p>
                                    </div>
                                ) : (
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left text-xs sm:text-sm border-collapse">
                                            <thead>
                                                <tr className="bg-white/5 text-white/70 border-b border-white/10">
                                                    <th className="p-3.5 font-semibold">Date (IST)</th>
                                                    <th className="p-3.5 font-semibold">Lead</th>
                                                    <th className="p-3.5 font-semibold">Cluster & Config</th>
                                                    <th className="p-3.5 font-semibold">Source & Note</th>
                                                    <th className="p-3.5 font-semibold">Status</th>
                                                    <th className="p-3.5 font-semibold">Follow-up</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-white/10">
                                                {filteredLeads.map((lead) => {
                                                    const digits = String(lead.phone || '').replace(/\D+/g, '').slice(-10);
                                                    return (
                                                        <tr key={lead.id} className="hover:bg-white/[0.03] align-top">
                                                            <td className="p-3.5 whitespace-nowrap text-white/70">
                                                                <div>#{lead.id}</div>
                                                                <div className="text-[11px] text-white/50">{formatIst(lead.created_at)}</div>
                                                            </td>
                                                            <td className="p-3.5 space-y-1">
                                                                <div className="font-bold text-white">{lead.name || 'Visitor'}</div>
                                                                <div className="text-amber-300 font-mono text-xs">{lead.phone || '—'}</div>
                                                                {lead.email && lead.email !== 'Not Provided' && (
                                                                    <div className="text-xs text-white/60">{lead.email}</div>
                                                                )}
                                                            </td>
                                                            <td className="p-3.5 space-y-1">
                                                                <div className="font-semibold text-white">{lead.project_id || 'Life Republic'}</div>
                                                                <div className="text-xs text-white/60">{lead.configuration || 'Not Specified'}</div>
                                                                <div className="text-[11px] text-sky-300">{lead.enquiry_type || 'Website Form'}</div>
                                                            </td>
                                                            <td className="p-3.5 max-w-xs space-y-1">
                                                                <div className="text-xs font-medium text-white/80">{lead.source || 'life-republic.in'}</div>
                                                                {lead.message && (
                                                                    <div className="text-xs text-white/60 line-clamp-3">{lead.message}</div>
                                                                )}
                                                            </td>
                                                            <td className="p-3.5">
                                                                <select
                                                                    aria-label={`Status for ${lead.name || lead.id}`}
                                                                    value={lead.status || 'New'}
                                                                    disabled={updatingId === lead.id}
                                                                    onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                                                                    className="px-2.5 py-1.5 rounded-lg bg-black/50 border border-white/20 text-xs text-white focus:outline-none focus:border-amber-400 disabled:opacity-50"
                                                                >
                                                                    {PIPELINE_STATUSES.map((s) => (
                                                                        <option key={s} value={s}>{s}</option>
                                                                    ))}
                                                                </select>
                                                            </td>
                                                            <td className="p-3.5 whitespace-nowrap">
                                                                <div className="flex items-center gap-2">
                                                                    {digits.length === 10 && (
                                                                        <>
                                                                            <a
                                                                                href={`tel:+91${digits}`}
                                                                                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                                                                                title="Call Lead"
                                                                            >
                                                                                <Phone size={14} />
                                                                            </a>
                                                                            <a
                                                                                href={`https://wa.me/91${digits}?text=${encodeURIComponent(`Hello ${lead.name || ''}, thank you for enquiring about ${lead.project_id || 'Kolte Patil Life Republic'} Hinjewadi. How can we assist you with pricing and site visit?`)}`}
                                                                                target="_blank"
                                                                                rel="noopener noreferrer"
                                                                                className="p-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 transition-colors"
                                                                                title="WhatsApp Lead"
                                                                            >
                                                                                <MessageCircle size={14} />
                                                                            </a>
                                                                        </>
                                                                    )}
                                                                    <button
                                                                        type="button"
                                                                        disabled={updatingId === lead.id}
                                                                        onClick={() => handleDeleteLead(lead.id, lead.name)}
                                                                        className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/25 text-red-300 transition-colors disabled:opacity-50"
                                                                        title="Delete Lead"
                                                                    >
                                                                        <Trash2 size={14} />
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    );
                                                })}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </section>
                        </>
                    )}
                </div>
            </main>
        </>
    );
};

export default LeadsPortal;
