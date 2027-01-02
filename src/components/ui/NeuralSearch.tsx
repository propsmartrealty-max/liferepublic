import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Command, ArrowRight, Sparkles, MapPin, Building, Info, FileText, HelpCircle, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { searchSynthesis, type SearchResult } from '../../lib/search-synthesis';
import { personalizationStore } from '../../lib/personalizationStore';

export const NeuralSearch: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SearchResult[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();

    const history = personalizationStore.getHistory();

    useEffect(() => {
        if (!isOpen) return;
        const timer = window.setTimeout(() => {
            setQuery('');
            setResults([]);
            inputRef.current?.focus();
        }, 60);
        return () => window.clearTimeout(timer);
    }, [isOpen]);

    useEffect(() => {
        const performSearch = async () => {
            if (query.length < 2) {
                setResults([]);
                return;
            }
            setIsSearching(true);
            const res = await searchSynthesis.query(query);
            setResults(res);
            setIsSearching(false);
            setSelectedIndex(0);
        };

        const timer = setTimeout(performSearch, 300);
        return () => clearTimeout(timer);
    }, [query]);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowDown') {
            setSelectedIndex(prev => (prev < results.length - 1 ? prev + 1 : prev));
        } else if (e.key === 'ArrowUp') {
            setSelectedIndex(prev => (prev > 0 ? prev - 1 : prev));
        } else if (e.key === 'Enter' && results[selectedIndex]) {
            handleSelect(results[selectedIndex]);
        } else if (e.key === 'Escape') {
            onClose();
        }
    };

    const triggerAiOverview = (rawQ: string) => {
        const clean = rawQ.trim();
        onClose();
        window.dispatchEvent(new CustomEvent('open-sovereign-ai', { detail: { query: clean } }));
    };

    const handleSelect = (result: SearchResult) => {
        personalizationStore.trackSearchQuery(query);
        navigate(result.slug);
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div role="dialog" aria-modal="true" aria-label="Search Kolte Patil Life Republic" className="fixed inset-0 z-[200] flex items-start justify-center pt-24 px-4 bg-black/50 backdrop-blur-md">
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        className="w-full max-w-2xl bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-gray-200"
                        onKeyDown={handleKeyDown}
                    >
                        {/* Search Input */}
                        <div className="relative p-6 border-b border-gray-200 flex items-center gap-4">
                            <Search className={`${isSearching ? 'animate-pulse rainbow-text-clip font-bold' : 'text-[#5F6368]'}`} size={24} />
                            <input
                                ref={inputRef}
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search Township (e.g. '3 BHK Canvas', 'Echoes', 'Plots')..."
                                className="flex-1 bg-transparent border-none outline-none text-xl font-medium text-[#202124] placeholder:text-[#5F6368]/60"
                            />
                            <div className="flex items-center gap-2 px-2 py-1 bg-[#F8F9FA] rounded-lg border border-gray-200 text-[10px] font-bold text-[#5F6368] tracking-tight font-medium">
                                <Command size={10} /> K
                            </div>
                            <button onClick={onClose} aria-label="Close Search" className="p-2 hover:bg-[#F8F9FA] rounded-full text-[#5F6368]">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Results Area */}
                        <div className="max-h-[60vh] overflow-y-auto p-4 custom-scrollbar">
                            {results.length > 0 ? (
                                <div className="space-y-2">
                                    {query.trim().length >= 3 && (
                                        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-amber-50 border border-amber-200 mb-2">
                                            <button
                                                type="button"
                                                onClick={() => triggerAiOverview(query)}
                                                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#202124] hover:text-amber-800"
                                            >
                                                <Sparkles size={14} className="text-amber-700" />
                                                Ask AI Concierge: &ldquo;{query.trim()}&rdquo; →
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    personalizationStore.trackSearchQuery(query);
                                                    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
                                                    onClose();
                                                }}
                                                className="text-[11px] font-semibold text-amber-800 hover:underline"
                                            >
                                                Full Neural Results Page →
                                            </button>
                                        </div>
                                    )}
                                    {results.map((result, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => handleSelect(result)}
                                            onMouseEnter={() => setSelectedIndex(idx)}
                                            className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all text-left ${idx === selectedIndex ? 'bg-gray-100 border-gray-300 border' : 'bg-transparent border border-transparent hover:bg-gray-50'}`}
                                        >
                                            <div className={`p-3 rounded-xl ${idx === selectedIndex ? 'bg-[#202124] text-white' : 'bg-[#F8F9FA] text-[#5F6368] border border-gray-200'}`}>
                                                {result.type === 'project' && <Building size={20} />}
                                                {(result.type === 'sector' || result.type === 'locality') && <MapPin size={20} />}
                                                {(result.type === 'config' || result.type === 'hub' || result.type === 'amenity') && <Sparkles size={20} />}
                                                {(result.type === 'artifact' || result.type === 'report') && <FileText size={20} />}
                                                {result.type === 'faq' && <HelpCircle size={20} />}
                                                {result.type === 'blog' && <BookOpen size={20} />}
                                                {result.type === 'avenue' && <Info size={20} />}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <h4 className="font-bold text-[#202124] transition-colors truncate">
                                                        {result.title}
                                                    </h4>
                                                    <span className="shrink-0 px-2 py-0.5 rounded bg-gray-100 text-[#5F6368] text-[9px] font-bold uppercase tracking-wider">
                                                        {result.type}
                                                    </span>
                                                </div>
                                                <p className="text-xs text-[#5F6368] line-clamp-1">{result.subtitle}</p>
                                            </div>
                                            <ArrowRight className={`text-[#202124] transition-all ${idx === selectedIndex ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`} size={16} />
                                        </button>
                                    ))}
                                </div>
                            ) : query.length > 0 ? (
                                <div className="py-10 text-center space-y-3">
                                    <div className="text-[#202124] font-sans font-bold text-lg">Explore Pune &amp; Life Republic Options</div>
                                    <p className="text-xs text-[#5F6368] max-w-md mx-auto">
                                        Compare 2, 3 &amp; 4 BHK homes across Marunji–Hinjewadi and all 67 Pune micro-markets inside Kolte Patil Life Republic &amp; our Pune Atlas.
                                    </p>
                                    <div className="flex flex-wrap justify-center gap-2 pt-2">
                                        <button type="button" onClick={() => { navigate('/2-bhk-flats-in-pune'); onClose(); }} className="px-3 py-1.5 rounded-lg bg-amber-100 text-amber-900 text-xs font-bold">2 BHK in Pune Hub →</button>
                                        <button type="button" onClick={() => { navigate('/3-bhk-flats-in-pune'); onClose(); }} className="px-3 py-1.5 rounded-lg bg-amber-100 text-amber-900 text-xs font-bold">3 BHK in Pune Hub →</button>
                                        <button type="button" onClick={() => { navigate('/4-bhk-flats-in-pune'); onClose(); }} className="px-3 py-1.5 rounded-lg bg-amber-100 text-amber-900 text-xs font-bold">4 BHK &amp; Villas in Pune →</button>
                                        <button type="button" onClick={() => { navigate('/locations-directory'); onClose(); }} className="px-3 py-1.5 rounded-lg bg-gray-100 text-[#202124] text-xs font-bold">All 67 Localities →</button>
                                    </div>
                                </div>
                            ) : (
                                <div className="py-6 px-4">
                                    <h5 className="text-[10px] font-bold text-[#5F6368] tracking-tight font-semibold mb-4">Popular Pune &amp; Township Searches</h5>
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {['2 BHK in Pune', '3 BHK in Pune', '4 BHK in Pune', '2 BHK in Wakad', '3 BHK in Baner', '4 BHK in Kharadi', 'Sector R7', 'Echoes R31'].map((chip) => (
                                            <button
                                                key={chip}
                                                type="button"
                                                onClick={() => setQuery(chip)}
                                                className="px-3 py-1.5 rounded-full bg-[#F8F9FA] border border-gray-200 hover:border-amber-600 text-xs font-semibold text-[#202124] transition-colors"
                                            >
                                                {chip}
                                            </button>
                                        ))}
                                    </div>
                                    <h5 className="text-[10px] font-bold text-[#5F6368] tracking-tight font-semibold mb-3">Recent Intelligence Searches</h5>
                                    <div className="space-y-2">
                                        {(history.searchQueries && history.searchQueries.length > 0) ? history.searchQueries.map((q, i) => (
                                            <button 
                                                key={i}
                                                type="button"
                                                onClick={() => setQuery(q)}
                                                className="flex items-center gap-3 text-sm text-[#5F6368] hover:text-amber-700 font-bold transition-colors"
                                            >
                                                <Search size={14} /> {q}
                                            </button>
                                        )) : (
                                            <div className="text-sm text-[#5F6368] italic">Try '2bhk in baner', '3bhk in wakad', or 'Echoes'.</div>
                                        )}
                                    </div>

                                    <div className="mt-6 grid grid-cols-2 gap-4">
                                        <button type="button" onClick={() => { navigate('/2-bhk-flats-in-pune'); onClose(); }} className="p-4 rounded-2xl bg-[#F8F9FA] border border-gray-200 text-left hover:border-amber-600 transition-all">
                                            <Sparkles className="text-amber-700 mb-2" size={18} />
                                            <h6 className="font-bold text-[#202124] text-sm mb-1">2, 3 &amp; 4 BHK Pune Hubs</h6>
                                            <p className="text-[10px] text-[#5F6368] leading-relaxed">Compare Life Republic &amp; Pune micro-markets across 67 localities.</p>
                                        </button>
                                        <button type="button" onClick={() => { navigate('/locations-directory'); onClose(); }} className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-left hover:border-amber-600 transition-all">
                                            <Command className="text-amber-700 mb-2" size={18} />
                                            <h6 className="font-bold text-[#202124] text-sm mb-1">67-Locality Pune Atlas</h6>
                                            <p className="text-[10px] text-[#5F6368] leading-relaxed">Pune West, PCMC, East, South &amp; 24K portfolio matrix.</p>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Footer Info */}
                        <div className="p-4 bg-[#F8F9FA] border-t border-white/20 flex justify-between items-center text-[10px] font-medium text-[#5F6368]">
                            <div className="flex gap-4">
                                <span><kbd className="px-1.5 py-0.5 rounded border border-white/20 bg-white">↑↓</kbd> Navigate</span>
                                <span><kbd className="px-1.5 py-0.5 rounded border border-white/20 bg-white">Enter</kbd> Select</span>
                                <span><kbd className="px-1.5 py-0.5 rounded border border-white/20 bg-white">Esc</kbd> Close</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Sparkles size={10} className="rainbow-text-clip font-bold" />
                                {results[0]?.neuralMode === 'vector-hybrid-neural'
                                    ? 'Vectorize + BGE Neural RAG'
                                    : results[0]?.neuralMode === 'hybrid-neural'
                                      ? 'BGE Neural Rerank Active'
                                      : 'Enterprise Grounded Search v2.0'}
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
