import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Zap, MapPin, ShieldCheck, ArrowRight, Cpu, Terminal, Command } from 'lucide-react';
import { LOCATIONS, SERVICES, INDUSTRIES } from '../../data/matrixData';

const SyncTerminal = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const navigate = useNavigate();
    const inputRef = useRef(null);

    // 1. Flatten all searchable nodes
    const nodes = [
        ...LOCATIONS.map(l => ({
            type: 'GEO_NODE',
            name: l.name,
            path: `/kansas/${l.slug}`,
            icon: MapPin,
            meta: `${l.multiplier}x BOOST`,
            color: 'emerald'
        })),
        ...SERVICES.map(s => ({
            type: 'PROTOCOL',
            name: s.name,
            path: `/services/${s.slug}`,
            icon: Zap,
            meta: 'STD_OP_PROC',
            color: 'cyan'
        })),
        ...INDUSTRIES.map(i => ({
            type: 'VERTICAL',
            name: i.name,
            path: `/kansas/leawood/local-seo/${i.slug}`, // Defaulting to Leawood for industry deep dives
            icon: ShieldCheck,
            meta: `${i.multiplier}x DIFF`,
            color: 'purple'
        }))
    ];

    const filteredNodes = query.trim() === ''
        ? nodes.slice(0, 10)
        : nodes.filter(n => n.name.toLowerCase().includes(query.toLowerCase())).slice(0, 8);

    // 2. Keyboard shortcut logic
    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setIsOpen(prev => !prev);
            }
            if (e.key === 'Escape') {
                setIsOpen(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    // 3. Focus management
    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 100);
            setQuery('');
            setSelectedIndex(0);
        }
    }, [isOpen]);

    const handleSelect = useCallback((node) => {
        navigate(node.path);
        setIsOpen(false);
    }, [navigate]);

    const onKeyDown = (e) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex(prev => (prev + 1) % filteredNodes.length);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex(prev => (prev - 1 + filteredNodes.length) % filteredNodes.length);
        } else if (e.key === 'Enter') {
            if (filteredNodes[selectedIndex]) {
                handleSelect(filteredNodes[selectedIndex]);
            }
        }
    };

    return (
        <>
            {/* Floating Trigger (Mobile + Visual Hint) */}
            <div className="fixed bottom-40 left-6 z-[100] lg:bottom-10 lg:left-28">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsOpen(true)}
                    className="w-12 h-12 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-xl flex items-center justify-center shadow-2xl relative group overflow-hidden"
                >
                    <div className="absolute inset-x-0 bottom-0 h-[2px] bg-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <Search className="text-slate-400 group-hover:text-emerald-400 transition-colors" size={20} />

                    {/* Desktop Command Hint */}
                    <div className="absolute left-14 bg-slate-900/90 border border-white/10 px-2 py-1 rounded text-[8px] font-mono text-slate-500 whitespace-nowrap opacity-0 lg:group-hover:opacity-100 transition-opacity pointer-events-none">
                        [CMD + K] // SYNC_TERMINAL
                    </div>
                </motion.button>
            </div>

            {/* Modal Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[200] bg-kansas-night/80 backdrop-blur-sm flex items-start justify-center pt-20 px-6 md:pt-40"
                        onClick={() => setIsOpen(false)}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="w-full max-w-2xl bg-slate-950 border border-white/10 rounded-3xl overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.9)]"
                            onClick={e => e.stopPropagation()}
                        >
                            {/* Terminal Header */}
                            <div className="p-4 bg-white/5 border-b border-white/5 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="flex gap-1.5">
                                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/40" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/40" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/40" />
                                    </div>
                                    <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                        <Terminal size={12} />
                                        <span>Matrix_Teleportation_v4.0.1</span>
                                    </div>
                                </div>
                                <div className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded text-[8px] font-mono text-emerald-500">
                                    ONLINE
                                </div>
                            </div>

                            {/* Search Input Area */}
                            <div className="p-6 relative">
                                <Search className="absolute left-10 top-1/2 -translate-y-1/2 text-slate-600" size={24} />
                                <input
                                    ref={inputRef}
                                    type="text"
                                    placeholder="WHERE_TO?"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-6 pl-16 pr-6 text-xl font-black text-white focus:outline-none focus:border-emerald-500/30 transition-all placeholder:text-slate-800 italic uppercase"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    onKeyDown={onKeyDown}
                                />
                                <div className="absolute right-10 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
                                    <kbd className="px-1.5 py-1 bg-white/5 border border-white/10 rounded text-[10px] font-mono text-slate-500">ESC</kbd>
                                    <span className="text-[8px] font-mono text-slate-700 uppercase tracking-tighter italic">TO_EXIT</span>
                                </div>
                            </div>

                            {/* Results Matrix */}
                            <div className="max-h-[400px] overflow-y-auto custom-scrollbar p-2">
                                {filteredNodes.length > 0 ? (
                                    <div className="space-y-1">
                                        {filteredNodes.map((node, idx) => {
                                            const isActive = idx === selectedIndex;
                                            return (
                                                <button
                                                    key={`${node.type}-${node.name}`}
                                                    onClick={() => handleSelect(node)}
                                                    onMouseEnter={() => setSelectedIndex(idx)}
                                                    className={`w-full text-left p-4 rounded-2xl transition-all flex items-center justify-between group/item ${isActive ? 'bg-white/10 border border-white/10' : 'bg-transparent border border-transparent hover:bg-white/[0.02]'
                                                        }`}
                                                >
                                                    <div className="flex items-center gap-4">
                                                        <div className={`p-3 rounded-xl ${isActive ? `bg-${node.color}-500 text-slate-950` : 'bg-white/5 text-slate-500'} transition-colors`}>
                                                            <node.icon size={20} />
                                                        </div>
                                                        <div>
                                                            <div className="flex items-center gap-3">
                                                                <span className="text-lg font-black text-white uppercase italic tracking-tighter">
                                                                    {node.name}
                                                                </span>
                                                                <span className={`text-[8px] font-mono px-2 py-0.5 rounded border ${isActive ? 'bg-white/10 border-white/20 text-white' : 'bg-white/5 border-white/5 text-slate-600'
                                                                    }`}>
                                                                    {node.type}
                                                                </span>
                                                            </div>
                                                            <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mt-1">
                                                                NODE_SYNC: {node.path}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center gap-4">
                                                        <div className="text-right hidden sm:block">
                                                            <div className={`text-[10px] font-mono font-black ${isActive ? 'text-emerald-400' : 'text-slate-600'}`}>
                                                                {node.meta}
                                                            </div>
                                                            <div className="text-[7px] font-mono text-slate-700 uppercase">Integrity_Verified</div>
                                                        </div>
                                                        <ArrowRight
                                                            size={18}
                                                            className={`transition-all ${isActive ? 'text-emerald-500 translate-x-0 opacity-100' : 'text-slate-800 -translate-x-4 opacity-0'}`}
                                                        />
                                                    </div>
                                                </button>
                                            )
                                        })}
                                    </div>
                                ) : (
                                    <div className="py-20 text-center">
                                        <Cpu size={40} className="text-slate-800 mx-auto mb-4 animate-pulse" />
                                        <div className="text-xs font-mono text-slate-600 uppercase tracking-widest">
                                            ERROR: Node_Not_Found_In_Matrix
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Terminal Footer */}
                            <div className="p-4 bg-white/5 border-t border-white/5 flex items-center justify-between">
                                <div className="flex items-center gap-6">
                                    <div className="flex items-center gap-2 text-[8px] font-mono text-slate-600">
                                        <kbd className="px-1 py-0.5 bg-white/5 border border-white/10 rounded text-slate-400">↑↓</kbd>
                                        <span>TO_NAVIGATE</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-[8px] font-mono text-slate-600">
                                        <kbd className="px-1 py-0.5 bg-white/5 border border-white/10 rounded text-slate-400">ENTER</kbd>
                                        <span>TO_TELEPORT</span>
                                    </div>
                                </div>
                                <div className="text-[8px] font-mono text-slate-700 uppercase tracking-tighter">
                                    Encryption: AES-256_ACTIVE
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default SyncTerminal;
