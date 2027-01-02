import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sparkles, BrainCircuit, ExternalLink, Calendar, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { aiService, AI_MODEL_CATALOG, type AIProviderId } from '../../services/ai';
import { usePersonalizationStore } from '../../lib/personalizationStore';

interface ChatMessage {
    role: 'user' | 'agent';
    content: string;
    providerLabel?: string;
    ragMode?: 'hybrid-neural' | 'lexical';
    suggestedLinks?: { label: string; path: string }[];
    webSources?: { title: string; url: string }[];
}

function escapeHtml(text: string): string {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function formatSafeAgentMessage(content: string): string {
    const escaped = escapeHtml(content);
    return escaped
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/\[([^\]]+)\]\(((?:https:\/\/life-republic\.in)?\/[A-Za-z0-9\-._~/#?&=+%]+)\)/g, (_, label, href) => {
            const normalizedHref = href.startsWith('https://life-republic.in')
                ? href.replace('https://life-republic.in', '') || '/'
                : href;
            return `<a href="${normalizedHref}" class="underline font-semibold text-blue-700 hover:text-blue-900">${label}</a>`;
        })
        .replace(/\n\n+/g, '<br /><br />')
        .replace(/\n/g, '<br />');
}

export const TownshipAgent: React.FC<{ defaultOpen?: boolean }> = ({ defaultOpen = false }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    const [selectedProvider, setSelectedProvider] = useState<AIProviderId>('auto');
    const [liveProviders, setLiveProviders] = useState<Record<string, boolean> | null>(null);
    const [messages, setMessages] = useState<ChatMessage[]>([
        {
            role: 'agent',
            content:
                'Welcome to **Kolte Patil Life Republic, Hinjewadi**. Ask our multi-model AI concierge about all **16 clusters**, carpet areas, **MahaRERA registrations**, Hinjewadi commute times, or site visits.',
            providerLabel: 'Multi-Model Grounded Engine',
            suggestedLinks: [
                { label: 'All 16 Clusters', path: '/projects' },
                { label: 'Township Guide', path: '/township-guide' },
            ],
        },
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);
    const { updateIntentScore } = usePersonalizationStore();

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    useEffect(() => {
        if (!isOpen || liveProviders) return;
        void aiService.getLiveCapabilities().then((caps) => {
            if (caps) setLiveProviders(caps);
        });
    }, [isOpen, liveProviders]);

    useEffect(() => {
        const handleOpen = (evt: Event) => {
            setIsOpen(true);
            const detail = (evt as CustomEvent<{ query?: string }>).detail;
            if (detail?.query && detail.query.trim()) {
                setInput(detail.query.trim());
            }
        };
        window.addEventListener('open-sovereign-ai', handleOpen as EventListener);
        return () => window.removeEventListener('open-sovereign-ai', handleOpen as EventListener);
    }, []);

    const handleSend = async (forcedQuery?: string) => {
        const query = (forcedQuery || input).trim();
        if (!query || isTyping) return;

        setInput('');
        setMessages((prev) => [...prev, { role: 'user', content: query }]);
        setIsTyping(true);
        updateIntentScore(5);

        const history = messages.map((m) => ({
            role: (m.role === 'user' ? 'user' : 'model') as 'user' | 'model',
            parts: [{ text: m.content }],
        }));

        const reply = await aiService.askTownshipAgent(query, history, selectedProvider);
        const descriptor = AI_MODEL_CATALOG.find((m) => m.id === reply.provider);

        setIsTyping(false);
        setMessages((prev) => [
            ...prev,
            {
                role: 'agent',
                content: reply.answer,
                providerLabel: descriptor ? `${descriptor.label} (${reply.model})` : reply.model,
                ragMode: reply.ragMode,
                suggestedLinks: reply.suggestedLinks,
                webSources: reply.webGrounding?.sources,
            },
        ]);
    };

    const handleOpenEnquiry = (type: string) => {
        window.dispatchEvent(
            new CustomEvent('open-enquiry-modal', {
                detail: {
                    project: 'Life Republic Township',
                    type: `AI Concierge: ${type}`,
                },
            })
        );
    };

    return (
        <>
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 left-6 z-50 flex items-center gap-2.5 px-4 py-3 bg-[#151822] text-white rounded-full shadow-2xl border border-white/20 backdrop-blur-md group hover:bg-[#1f2433] transition-all"
                aria-label="AI Concierge All Models Ready — Open Township Assistant"
            >
                <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-accent/20 text-[#E5C07B]">
                    <BrainCircuit size={18} />
                    <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                </div>
                <div className="text-left hidden sm:block">
                    <div className="text-xs font-bold leading-tight">{'AI Concierge '}</div>
                    <div className="text-[10px] text-gray-300 font-medium">All Models Ready</div>
                </div>
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-label="Township Multi-Model AI Concierge"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.12, ease: 'easeOut' }}
                        className="fixed bottom-20 left-4 sm:left-6 z-[120] w-[calc(100vw-2rem)] sm:w-[430px] bg-white rounded-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] border border-gray-200 overflow-hidden flex flex-col h-[590px] max-h-[85vh]"
                    >
                        <div className="p-4 bg-[#151822] text-white flex items-center justify-between border-b border-gray-800">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-xl bg-accent/20 flex items-center justify-center text-[#E5C07B] border border-white/10">
                                    <Sparkles size={18} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-sm leading-tight text-white flex items-center gap-1.5">
                                        Township AI Concierge
                                        <span className="px-1.5 py-0.5 bg-emerald-900/60 text-emerald-300 text-[9px] rounded font-semibold border border-emerald-700/50">
                                            Online
                                        </span>
                                    </h3>
                                    <p className="text-[11px] text-gray-300 font-medium">
                                        {liveProviders ? '7 Edge LLMs + BGE Neural RAG' : 'All 16 MahaRERA Clusters · Hinjewadi'}
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-1.5 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
                                aria-label="Close Concierge"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="px-3 py-2 bg-[#F8F9FA] border-b border-gray-200 flex items-center justify-between gap-2 text-[11px]">
                            <span className="flex items-center gap-1.5 font-semibold text-[#5F6368]">
                                <Cpu size={13} className="text-[#202124]" /> Model Engine
                            </span>
                            <select
                                aria-label="Select AI Model Provider"
                                value={selectedProvider}
                                onChange={(e) => setSelectedProvider(e.target.value as AIProviderId)}
                                className="bg-white border border-gray-300 rounded-lg px-2 py-1 text-[11px] font-semibold text-[#202124] focus:outline-none focus:border-gray-500"
                            >
                                {AI_MODEL_CATALOG.map((m) => (
                                    <option key={m.id} value={m.id}>
                                        {m.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/70 text-sm">
                            {messages.map((msg, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                                >
                                    <div
                                        className={`max-w-[90%] p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-sm ${
                                            msg.role === 'user'
                                                ? 'bg-[#151822] text-white rounded-br-none'
                                                : 'bg-white text-[#202124] border border-gray-200 rounded-bl-none'
                                        }`}
                                    >
                                        <div
                                            dangerouslySetInnerHTML={{
                                                __html: formatSafeAgentMessage(msg.content),
                                            }}
                                        />
                                        {msg.role === 'agent' && msg.suggestedLinks && msg.suggestedLinks.length > 0 && (
                                            <div className="flex flex-wrap gap-1.5 mt-3 pt-2 border-t border-gray-100">
                                                {msg.suggestedLinks.map((linkItem) => (
                                                    <Link
                                                        key={linkItem.path}
                                                        to={linkItem.path}
                                                        onClick={() => setIsOpen(false)}
                                                        className="px-2 py-1 rounded-md bg-gray-100 hover:bg-gray-200 text-[#202124] text-[10px] font-semibold transition-colors"
                                                    >
                                                        {linkItem.label} →
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                        {msg.role === 'agent' && msg.webSources && msg.webSources.length > 0 && (
                                            <div className="flex flex-wrap gap-1.5 mt-2 pt-2 border-t border-gray-100">
                                                {msg.webSources.map((src) => (
                                                    <a
                                                        key={src.url}
                                                        href={src.url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-50 hover:bg-blue-100 text-blue-800 text-[10px] font-medium"
                                                    >
                                                        {src.title} <ExternalLink size={10} />
                                                    </a>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                    {msg.role === 'agent' && msg.providerLabel && (
                                        <span className="mt-1 px-1 text-[10px] text-[#5F6368] font-medium">
                                            {msg.providerLabel}
                                            {msg.ragMode === 'hybrid-neural' ? ' · BGE Neural RAG' : ''}
                                        </span>
                                    )}
                                </motion.div>
                            ))}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-white border border-gray-200 p-3 rounded-2xl rounded-bl-none flex items-center gap-1.5 shadow-sm">
                                        <div className="w-2 h-2 bg-[#E5C07B] rounded-full animate-bounce" />
                                        <div className="w-2 h-2 bg-[#E5C07B] rounded-full animate-bounce [animation-delay:0.2s]" />
                                        <div className="w-2 h-2 bg-[#E5C07B] rounded-full animate-bounce [animation-delay:0.4s]" />
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="px-3 py-2 bg-white border-t border-gray-100 flex gap-2 overflow-x-auto no-scrollbar">
                            {[
                                { label: '2 & 3 BHK Prices', q: 'What are the latest 2 and 3 BHK prices across Life Republic?' },
                                { label: 'MahaRERA Numbers', q: 'Share the MahaRERA registration numbers and possession timeline.' },
                                { label: 'Echoes vs Duet', q: 'Compare Kolte Patil Echoes and Duet for 2 BHK buyers.' },
                                { label: '24K Espada & Plots', q: 'Tell me about 24K Espada row houses and Nora Bungalow Plots.' },
                                { label: 'IT Park & Metro', q: 'How far is Hinjewadi Phase 1 IT Park and Pune Metro Line 3?' },
                            ].map((chip, i) => (
                                <button
                                    key={i}
                                    onClick={() => handleSend(chip.q)}
                                    className="flex-shrink-0 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-[#202124] text-[11px] font-semibold rounded-full transition-colors"
                                >
                                    {chip.label}
                                </button>
                            ))}
                        </div>

                        <div className="px-3 py-2 bg-gray-50 border-t border-gray-200 flex items-center justify-between gap-2 text-xs">
                            <button
                                onClick={() => handleOpenEnquiry('VIP Site Visit Booking')}
                                className="flex-1 py-1.5 px-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-bold text-[11px] transition-colors flex items-center justify-center gap-1"
                            >
                                <Calendar size={13} /> Book VIP Visit
                            </button>
                            <button
                                onClick={() => handleOpenEnquiry('Download Price Sheet')}
                                className="flex-1 py-1.5 px-2 bg-white hover:bg-gray-100 text-[#202124] border border-gray-300 rounded-lg font-bold text-[11px] transition-colors flex items-center justify-center gap-1"
                            >
                                <ExternalLink size={13} /> Price Sheet
                            </button>
                        </div>

                        <div className="p-3 bg-white border-t border-gray-100">
                            <div className="relative flex items-center">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Ask about sectors, prices, RERA..."
                                    className="w-full pl-3.5 pr-11 py-2.5 bg-gray-100 border border-transparent rounded-xl focus:bg-white focus:border-gray-300 focus:outline-none text-xs sm:text-sm text-[#202124] placeholder-gray-500 transition-all"
                                />
                                <button
                                    onClick={() => handleSend()}
                                    disabled={!input.trim() || isTyping}
                                    className="absolute right-1.5 p-2 bg-[#151822] text-white rounded-lg hover:bg-black transition-all disabled:opacity-40"
                                    aria-label="Send Message"
                                >
                                    <Send size={14} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
