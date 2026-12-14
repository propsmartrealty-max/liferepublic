import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Command, ArrowRight, Sparkles, MapPin, Building, Info } from 'lucide-react';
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
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 100);
            setQuery('');
            setResults([]);
        }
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
                                    {results.map((result, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => handleSelect(result)}
                                            onMouseEnter={() => setSelectedIndex(idx)}
                                            className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all text-left ${idx === selectedIndex ? 'bg-gray-100 border-gray-300 border' : 'bg-transparent border border-transparent hover:bg-gray-50'}`}
                                        >
                                            <div className={`p-3 rounded-xl ${idx === selectedIndex ? 'bg-[#202124] text-white' : 'bg-[#F8F9FA] text-[#5F6368] border border-gray-200'}`}>
                                                {result.type === 'project' && <Building size={20} />}
                                                {result.type === 'sector' && <MapPin size={20} />}
                                                {result.type === 'config' && <Sparkles size={20} />}
                                                {(result.type === 'avenue' || result.type === 'locality') && <Info size={20} />}
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="font-bold text-[#202124] transition-colors">
                                                    {result.title}
                                                </h4>
                                                <p className="text-xs text-[#5F6368]">{result.subtitle}</p>
                                            </div>
                                            <ArrowRight className={`text-[#202124] transition-all ${idx === selectedIndex ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`} size={16} />
                                        </button>
                                    ))}
                                </div>
                            ) : query.length > 0 ? (
                                <div className="py-12 text-center">
                                    <div className="text-[#202124] mb-2 font-sans italic text-lg">No matching township results found</div>
                                    <p className="text-xs text-[#5F6368]">Try searching for a sector name, configuration (2 BHK, 3 BHK, 4 BHK), or cluster like Echoes, Canvas, Duet, or Nora.</p>
                                </div>
                            ) : (
                                <div className="py-8 px-4">
                                    <h5 className="text-[10px] font-bold text-[#5F6368] tracking-tight font-semibold mb-6">Recent Intelligence Searches</h5>
                                    <div className="space-y-3">
                                        {(history.searchQueries && history.searchQueries.length > 0) ? history.searchQueries.map((q, i) => (
                                            <button 
                                                key={i}
                                                onClick={() => setQuery(q)}
                                                className="flex items-center gap-3 text-sm text-[#5F6368] hover:rainbow-text-clip font-bold transition-colors"
                                            >
                                                <Search size={14} /> {q}
                                            </button>
                                        )) : (
                                            <div className="text-sm text-[#5F6368] italic">No recent searches. Try '2 BHK' or 'Universe'.</div>
                                        )}
                                    </div>

                                    <div className="mt-10 grid grid-cols-2 gap-4">
                                        <div className="p-6 rounded-3xl bg-white/5 border border-secondary/10">
                                            <Sparkles className="rainbow-text-clip font-bold mb-3" size={20} />
                                            <h6 className="font-bold text-[#202124] text-sm mb-1">PSEO Hubs</h6>
                                            <p className="text-[10px] text-[#5F6368] leading-relaxed">Instantly access 73+ hyper-local sector landing pages.</p>
                                        </div>
                                        <div className="p-6 rounded-3xl bg-accent/5 border border-accent/10">
                                            <Command className="rainbow-text-clip font-bold mb-3" size={20} />
                                            <h6 className="font-bold text-[#202124] text-sm mb-1">Power Queries</h6>
                                            <p className="text-[10px] text-[#5F6368] leading-relaxed">Search by configuration, price bracket, or infrastructure layer.</p>
                                        </div>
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
                                Neural Search v1.0
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
