import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ChevronLeft, ChevronRight, Terminal, Activity, Database,
    ShieldCheck, Cpu
} from 'lucide-react';
import { CASE_STUDIES } from '../../data/caseStudies';

const SuccessStories = () => {
    const cases = CASE_STUDIES;

    const [activeIndex, setActiveIndex] = useState(0);
    const [currentImg, setCurrentImg] = useState(0);
    const activeCase = cases[activeIndex];

    const nextCase = () => {
        setActiveIndex((prev) => (prev + 1) % cases.length);
        setCurrentImg(0);
    };

    const prevCase = () => {
        setActiveIndex((prev) => (prev - 1 + cases.length) % cases.length);
        setCurrentImg(0);
    };

    const nextImage = () => {
        setCurrentImg((prev) => (prev + 1) % activeCase.images.length);
    };

    const prevImage = () => {
        setCurrentImg((prev) => (prev - 1 + activeCase.images.length) % activeCase.images.length);
    };

    // Auto-scroll logic for mobile/desktop carousel
    useEffect(() => {
        const timer = setInterval(() => {
            nextCase();
        }, 5000); // Progress every 5 seconds
        return () => clearInterval(timer);
    }, [activeIndex]); // Reset timer on manual interaction to prevent erratic jumps

    return (
        <section className="py-16 px-4 md:px-6 bg-kansas-night relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />

            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-[0.3em]">Case_Study_Intelligence // Operational_Logs</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">Results Command Center</h2>
                        <p className="text-slate-500 font-mono text-[9px] md:text-xs mt-2 uppercase tracking-widest">Raw performance data from our most high-velocity B2B deployments</p>
                    </div>
                    <div className="text-right hidden md:block">
                        <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Active_Node: {activeCase.id}</div>
                        <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Status: Production_Environment</div>
                    </div>
                </div>

                {/* Desktop Interface (Hidden on Mobile) */}
                <div className="hidden lg:grid grid-cols-4 gap-1 border border-white/10 rounded-3xl overflow-hidden bg-white/5 backdrop-blur-3xl">
                    {/* Sidebar Tabs */}
                    <div className="col-span-1 border-r border-white/10 bg-black/20 flex flex-col">
                        <div className="p-4 border-b border-white/10 bg-black/40 flex items-center gap-3">
                            <Database size={16} className="text-slate-500" />
                            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">Case_Study_Repository</span>
                        </div>
                        <div className="flex-1 overflow-y-auto max-h-[700px] custom-scrollbar">
                            {cases.map((c, idx) => (
                                <button
                                    key={c.id}
                                    onClick={() => { setActiveIndex(idx); setCurrentImg(0); }}
                                    className={`w-full text-left p-6 transition-all relative group border-b border-white/5 last:border-0 ${activeIndex === idx ? 'bg-white/5' : 'hover:bg-white/[0.02]'}`}
                                >
                                    {activeIndex === idx && (
                                        <motion.div layoutId="activeTabDesktop" className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500" />
                                    )}
                                    <div className="flex items-center gap-4">
                                        <c.icon size={18} className={activeIndex === idx ? `text-${c.color}-400` : 'text-slate-500'} />
                                        <div>
                                            <div className={`text-[9px] font-mono uppercase tracking-widest mb-1 ${activeIndex === idx ? 'text-white' : 'text-slate-500'}`}>{c.id}</div>
                                            <div className={`text-sm font-bold truncate ${activeIndex === idx ? 'text-white font-black' : 'text-slate-400 font-medium'}`}>{c.title}</div>
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Main Visual Content */}
                    <div className="col-span-3 flex flex-col bg-slate-950/40 relative min-h-[800px]">
                        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black/20">
                            <div className="flex items-center gap-4">
                                <div className={`p-2 bg-${activeCase.color}-500/10 rounded-lg`}>
                                    <activeCase.icon className={`text-${activeCase.color}-400`} size={24} />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black text-white uppercase tracking-tighter italic">{activeCase.title}</h3>
                                    <p className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em]">{activeCase.tag} // {activeCase.id}</p>
                                </div>
                            </div>
                            <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center gap-2">
                                <ShieldCheck size={12} className="text-emerald-400" />
                                <span className="text-[9px] font-mono font-bold text-emerald-400 uppercase">Fiverr_Verified_Proof</span>
                            </div>
                        </div>

                        <div className="flex-1 p-8 flex flex-col">
                            <div className="relative flex-1 rounded-2xl overflow-hidden group/viewer border border-white/5 bg-black/40">
                                <AnimatePresence mode="wait">
                                    <motion.img
                                        key={`${activeIndex}-${currentImg}`}
                                        src={activeCase.images[currentImg]}
                                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                        className="absolute inset-0 w-full h-full object-contain p-4"
                                    />
                                </AnimatePresence>
                                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 opacity-0 group-hover/viewer:opacity-100 transition-opacity">
                                    <button onClick={prevImage} className="p-2 rounded-full bg-black/60 border border-white/10 text-white"><ChevronLeft /></button>
                                    <button onClick={nextImage} className="p-2 rounded-full bg-black/60 border border-white/10 text-white"><ChevronRight /></button>
                                </div>
                            </div>

                            <div className="mt-8 grid grid-cols-4 gap-8">
                                <div className="col-span-1">
                                    <div className="flex items-center gap-2 mb-4 text-slate-500">
                                        <Terminal size={12} />
                                        <span className="text-[10px] font-mono uppercase tracking-widest font-bold">Strategy_Architecture</span>
                                    </div>
                                    <p className="text-[11px] text-slate-400 font-mono leading-relaxed">{activeCase.desc}</p>
                                </div>
                                <div className="col-span-3">
                                    <div className="flex items-center gap-2 mb-4 text-slate-500">
                                        <Activity size={12} />
                                        <span className="text-[10px] font-mono uppercase tracking-widest font-bold">Verified_Results_Matrix</span>
                                    </div>
                                    <div className="grid grid-cols-4 gap-4">
                                        {activeCase.metrics.map((m, idx) => (
                                            <div key={idx} className="bg-black/40 border border-white/5 p-4 rounded-xl">
                                                <div className="text-[8px] font-mono text-slate-500 uppercase mb-2">{m.label}</div>
                                                <div className="text-xl font-black font-mono text-white">{m.value}</div>
                                                <div className="text-[7px] text-emerald-500 font-mono mt-1">{m.status}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Interface (Sliding Carousel) */}
                <div className="lg:hidden">
                    <div className="relative">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeIndex}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                className="space-y-6"
                            >
                                {/* Visual Card */}
                                <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden aspect-[4/3] relative">
                                    <img
                                        src={activeCase.images[currentImg]}
                                        className="w-full h-full object-contain p-4"
                                        alt={activeCase.title}
                                    />
                                    <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-2">
                                        <button onClick={prevImage} className="p-2 rounded-full bg-black/60 border border-white/10 text-white"><ChevronLeft size={20} /></button>
                                        <button onClick={nextImage} className="p-2 rounded-full bg-black/60 border border-white/10 text-white"><ChevronRight size={20} /></button>
                                    </div>
                                    <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/60 rounded text-[8px] font-mono text-emerald-400 border border-white/10">
                                        LOG_IMG_{currentImg + 1}
                                    </div>
                                </div>

                                {/* Content Card */}
                                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 relative">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <div className={`text-[8px] font-mono text-${activeCase.color}-400 uppercase tracking-widest mb-1`}>{activeCase.tag}</div>
                                            <h3 className="text-xl font-black text-white uppercase italic">{activeCase.title}</h3>
                                        </div>
                                        <div className={`p-2 bg-${activeCase.color}-500/10 rounded-lg`}>
                                            <activeCase.icon size={20} className={`text-${activeCase.color}-400`} />
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <div>
                                            <div className="text-[9px] font-mono text-slate-500 uppercase mb-2">Strategy_Architecture:</div>
                                            <p className="text-[11px] text-slate-400 font-mono leading-relaxed">{activeCase.desc}</p>
                                        </div>

                                        <div className="grid grid-cols-2 gap-3">
                                            {activeCase.metrics.map((m, idx) => (
                                                <div key={idx} className="bg-black/40 border border-white/5 p-3 rounded-lg">
                                                    <div className="text-[7px] font-mono text-slate-500 uppercase mb-1">{m.label}</div>
                                                    <div className="text-sm font-black font-mono text-white">{m.value}</div>
                                                    <div className="text-[6px] text-emerald-500 font-mono uppercase">{m.status}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Mobile Controls */}
                        <div className="flex items-center justify-between mt-8">
                            <button
                                onClick={prevCase}
                                className="flex items-center gap-2 p-3 bg-white/5 border border-white/10 rounded-xl text-slate-400 hover:text-white"
                            >
                                <ChevronLeft size={16} />
                                <span className="text-[9px] font-mono uppercase font-bold">PREV_NODE</span>
                            </button>
                            <div className="flex gap-1.5">
                                {cases.map((_, i) => (
                                    <div
                                        key={i}
                                        className={`w-1.5 h-1.5 rounded-full transition-all ${activeIndex === i ? 'bg-emerald-500 w-4' : 'bg-white/10'}`}
                                    />
                                ))}
                            </div>
                            <button
                                onClick={nextCase}
                                className="flex items-center gap-2 p-3 bg-white/5 border border-white/10 rounded-xl text-slate-400 hover:text-white"
                            >
                                <span className="text-[9px] font-mono uppercase font-bold">NEXT_NODE</span>
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Global Status Bar */}
                <div className="mt-4 p-3 bg-black/60 border border-white/10 rounded-xl flex flex-col md:flex-row justify-between items-center gap-4 text-[7px] md:text-[8px] font-mono text-slate-500">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            <Cpu size={10} />
                            <span>ENGINE: nex_v4_aeo_hub</span>
                        </div>
                        <div className="hidden sm:block uppercase tracking-widest">Storage: local_sync_encrypted</div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1.5 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded-md">
                            <div className="w-1 h-1 rounded-full bg-emerald-500" />
                            <span className="text-emerald-500 font-bold uppercase">Auth: Verified_Architect</span>
                        </div>
                        <span className="opacity-40 uppercase tracking-tighter">Node_Integrity: 100%</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SuccessStories;
