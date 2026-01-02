import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ChevronLeft, ChevronRight, Terminal, Activity, Database,
    ShieldCheck, Cpu
} from 'lucide-react';
import { CASE_STUDIES } from '../../data/caseStudies';
import ScrollHint from '../common/ScrollHint';

const SuccessStories = () => {
    const cases = CASE_STUDIES;

    const [activeIndex, setActiveIndex] = useState(0);
    const [currentImg, setCurrentImg] = useState(0);
    const activeCase = cases[activeIndex];
    const storiesScrollRef = React.useRef(null);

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
        <section className="section-spacing px-6 bg-kansas-night relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />

            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8 md:gap-12">
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-[0.3em]">Recent Work</span>
                        </div>
                        <h2 className="fluid-h2 text-white italic tracking-[-0.05em]">Proven Success.</h2>
                        <p className="text-slate-500 text-sm md:text-lg max-w-xl font-medium">Real examples of how we've helped Kansas businesses grow their online presence and increase revenue.</p>
                    </div>
                </div>

                {/* Desktop Interface */}
                <div className="hidden lg:grid grid-cols-4 border border-white/5 rounded-[2.5rem] overflow-hidden bg-white/[0.02] backdrop-blur-3xl min-h-[850px]">
                    {/* Sidebar Tabs */}
                    <div className="col-span-1 border-r border-white/5 bg-black/10 flex flex-col">
                        <div className="p-8 border-b border-white/5 bg-black/20 flex items-center gap-4">
                            <Database size={16} className="text-slate-500" />
                            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-[0.2em]">Our Selected Projects</span>
                        </div>
                        <div className="flex-1 overflow-y-auto custom-scrollbar">
                            {cases.map((c, idx) => (
                                <button
                                    key={c.id}
                                    onClick={() => { setActiveIndex(idx); setCurrentImg(0); }}
                                    className={`w-full text-left p-8 transition-all relative group border-b border-white/5 last:border-0 ${activeIndex === idx ? 'bg-white/5' : 'hover:bg-white/[0.02]'}`}
                                >
                                    {activeIndex === idx && (
                                        <motion.div layoutId="activeTabDesktop" className="absolute left-0 top-0 bottom-0 w-1.5 bg-emerald-500" />
                                    )}
                                    <div className="flex flex-col gap-2">
                                        <div className={`text-[9px] font-mono uppercase tracking-widest ${activeIndex === idx ? 'text-emerald-500' : 'text-slate-500'}`}>{c.id}</div>
                                        <div className={`text-base tracking-tight ${activeIndex === idx ? 'text-white font-black italic' : 'text-slate-400 font-bold'}`}>{c.title}</div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Main Visual Content */}
                    <div className="col-span-3 flex flex-col relative">
                        <div className="p-10 border-b border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-6">
                                <div className={`p-4 bg-${activeCase.color}-500/10 rounded-2xl`}>
                                    <activeCase.icon className={`text-${activeCase.color}-400`} size={28} />
                                </div>
                                <div>
                                    <h3 className="text-3xl font-black text-white italic tracking-tighter uppercase">{activeCase.title}</h3>
                                    <div className="flex items-center gap-3 mt-2">
                                        <span className="text-[10px] font-mono text-emerald-500/50 uppercase tracking-widest">{activeCase.tag}</span>
                                        <div className="w-1 h-1 rounded-full bg-white/20" />
                                        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">{activeCase.id}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="px-5 py-2 glass-card !rounded-full flex items-center gap-3">
                                <ShieldCheck size={14} className="text-emerald-400" />
                                <span className="text-[10px] font-bold text-white uppercase tracking-widest">Results Confirmed</span>
                            </div>
                        </div>

                        <div className="flex-1 p-10 flex flex-col">
                            <div className="relative flex-1 rounded-3xl overflow-hidden group/viewer border border-white/5 bg-black/40">
                                <AnimatePresence mode="wait">
                                    <motion.img
                                        key={`${activeIndex}-${currentImg}`}
                                        src={activeCase.images[currentImg]}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 1.05 }}
                                        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                                        className="absolute inset-0 w-full h-full object-cover object-top p-0 transition-transform duration-700 group-hover/viewer:scale-110 cursor-zoom-in"
                                    />
                                </AnimatePresence>
                                <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 flex justify-between opacity-0 group-hover/viewer:opacity-100 transition-opacity">
                                    <button onClick={prevImage} className="w-12 h-12 rounded-2xl bg-black/80 backdrop-blur-xl border border-white/10 text-white flex items-center justify-center hover:bg-emerald-500 transition-colors"><ChevronLeft /></button>
                                    <button onClick={nextImage} className="w-12 h-12 rounded-2xl bg-black/80 backdrop-blur-xl border border-white/10 text-white flex items-center justify-center hover:bg-emerald-500 transition-colors"><ChevronRight /></button>
                                </div>
                            </div>

                            <div className="mt-12 grid grid-cols-5 gap-12">
                                <div className="col-span-2">
                                    <div className="flex items-center gap-2 mb-6">
                                        <Terminal size={14} className="text-emerald-500" />
                                        <span className="text-[10px] font-mono uppercase tracking-widest font-black text-white">Our Strategy</span>
                                    </div>
                                    <p className="text-sm text-slate-400 leading-relaxed font-medium">{activeCase.desc}</p>
                                </div>
                                <div className="col-span-3">
                                    <div className="flex items-center gap-2 mb-6">
                                        <Activity size={14} className="text-emerald-500" />
                                        <span className="text-[10px] font-mono uppercase tracking-widest font-black text-white">Results Achieved</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        {activeCase.metrics.map((m, idx) => (
                                            <div key={idx} className="glass-card p-6 bg-white/[0.01]">
                                                <div className="text-[8px] font-mono text-slate-500 uppercase tracking-widest font-bold mb-3">{m.label}</div>
                                                <div className="text-3xl font-black text-white tracking-tighter">{m.value}</div>
                                                <div className="mt-3 inline-flex items-center gap-2 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                                                    <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                                                    <span className="text-[8px] text-emerald-500 font-bold uppercase">{m.status}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Interface: Snap Carousel */}
                <div className="lg:hidden relative">
                    <ScrollHint containerRef={storiesScrollRef} />
                    <div ref={storiesScrollRef} className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide -mx-6 px-6 gap-6">
                        {cases.map((c, idx) => (
                            <div key={c.id} className="min-w-[85vw] snap-center">
                                <div className="glass-card overflow-hidden border-white/5">
                                    <div className="aspect-square relative bg-black/40 border-b border-white/5">
                                        <AnimatePresence mode="wait">
                                            <motion.img
                                                key={`${activeIndex === idx ? currentImg : 0}`}
                                                src={c.images[activeIndex === idx ? currentImg : 0]}
                                                className="w-full h-full object-cover object-top p-0"
                                            />
                                        </AnimatePresence>
                                        <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-auto">
                                            <button onClick={() => { setActiveIndex(idx); prevImage(); }} className="w-10 h-10 rounded-xl bg-black/60 border border-white/10 text-white flex items-center justify-center"><ChevronLeft size={18} /></button>
                                            <button onClick={() => { setActiveIndex(idx); nextImage(); }} className="w-10 h-10 rounded-xl bg-black/60 border border-white/10 text-white flex items-center justify-center"><ChevronRight size={18} /></button>
                                        </div>
                                    </div>
                                    <div className="p-8 space-y-8">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <div className="text-[8px] font-mono text-emerald-500 uppercase tracking-widest font-bold mb-2">{c.id}</div>
                                                <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter">{c.title}</h3>
                                            </div>
                                            <div className="p-3 bg-emerald-500/10 rounded-xl">
                                                <c.icon size={20} className="text-emerald-500" />
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            {c.metrics.slice(0, 2).map((m, mIdx) => (
                                                <div key={mIdx}>
                                                    <div className="text-[8px] font-mono text-slate-500 uppercase tracking-widest mb-1">{m.label}</div>
                                                    <div className="text-xl font-black text-white tracking-wider">{m.value}</div>
                                                </div>
                                            ))}
                                        </div>
                                        <p className="text-xs text-slate-400 font-medium leading-relaxed leading-relaxed">{c.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* Visual Scroll Indicator */}
                    <div className="mt-10 flex justify-center gap-2">
                        {cases.map((_, i) => (
                            <div key={i} className={`h-1 rounded-full transition-all duration-300 ${activeIndex === i ? 'w-8 bg-emerald-500' : 'w-2 bg-white/10'}`} />
                        ))}
                    </div>
                </div>

                {/* Status Bar */}
                <div className="mt-12 p-4 glass-card !bg-transparent border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 text-[9px] font-mono text-slate-500 uppercase font-bold tracking-widest">
                            <Cpu size={12} className="text-emerald-500" />
                            <span>Agency: Nexolance Growth</span>
                        </div>
                        <div className="hidden sm:block text-[9px] font-mono text-slate-700 uppercase tracking-widest">Status: Fully Transparent Reporting</div>
                    </div>
                    <div className="flex items-center gap-3 px-4 py-1.5 rounded-full bg-emerald-500/5 border border-emerald-500/10">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[9px] font-bold text-emerald-500 uppercase font-mono tracking-widest">Trusted Results</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SuccessStories;
