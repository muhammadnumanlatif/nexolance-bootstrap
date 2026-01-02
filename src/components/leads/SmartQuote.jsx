import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LOCATIONS, SERVICES, INDUSTRIES } from '../../data/matrixData';
import { useBreadcrumbParser } from '../../hooks/useBreadcrumbParser';
import { CheckCircle2, ChevronRight, Zap, ArrowLeft, Search, ChevronDown, X } from 'lucide-react';
import ROILockPopup from './ROILockPopup';

const SmartQuote = ({ isInHero = false, initialService = null }) => {
    const { city: autoCity, service: autoService, industry: autoIndustry } = useBreadcrumbParser();

    const [currentStep, setCurrentStep] = useState(1);
    const [selectedCity, setSelectedCity] = useState(autoCity || LOCATIONS[0]);
    const [selectedService, setSelectedService] = useState(
        SERVICES.find(s => s.slug === initialService) || autoService || SERVICES[0]
    );
    const [selectedIndustry, setSelectedIndustry] = useState(autoIndustry || null);
    const [industrySearch, setIndustrySearch] = useState('');
    const [isIndustryOpen, setIsIndustryOpen] = useState(false);
    const [displayPrice, setDisplayPrice] = useState(750);
    const [showLockPopup, setShowLockPopup] = useState(false);

    const industryRef = useRef(null);

    // Sync state with URL context on navigation
    useEffect(() => {
        if (autoCity && autoCity.slug !== selectedCity?.slug) setSelectedCity(autoCity);
        if (autoService && autoService.slug !== selectedService?.slug) setSelectedService(autoService);
        if (autoIndustry && autoIndustry.slug !== selectedIndustry?.slug) setSelectedIndustry(autoIndustry);
    }, [autoCity, autoService, autoIndustry, selectedCity?.slug, selectedService?.slug, selectedIndustry?.slug]);

    // Close industry dropdown on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (industryRef.current && !industryRef.current.contains(event.target)) {
                setIsIndustryOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Derived State
    const base = 750;
    const cityMult = selectedCity?.multiplier || 1;
    const serviceMult = selectedService?.multiplier || 1;
    const industryMult = (selectedService?.hasIndustries && selectedIndustry) ? selectedIndustry.multiplier : 1;

    const price = Math.round(base * cityMult * serviceMult * industryMult);
    const roiMin = Math.round(price * (3.5 + (cityMult * 0.5)));
    const roiMax = Math.round(price * (8.5 + (industryMult * 0.8)));

    // Ticker Logic for Display Price
    useEffect(() => {
        let start = displayPrice;
        const end = price;
        if (start === end) return;
        const duration = 500;
        const startTime = performance.now();
        let frameId;
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const current = Math.floor(start + (end - start) * progress);
            setDisplayPrice(current);
            if (progress < 1) frameId = requestAnimationFrame(animate);
        };
        frameId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(frameId);
    }, [price, displayPrice]);

    const filteredIndustries = INDUSTRIES.filter(i =>
        i.name.toLowerCase().includes(industrySearch.toLowerCase())
    );

    const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 3));
    const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

    const steps = [
        { id: 1, label: "Service" },
        { id: 2, label: "Hub" },
        ...(selectedService?.hasIndustries ? [{ id: 3, label: "Vertical" }] : []),
        { id: selectedService?.hasIndustries ? 4 : 3, label: "Reveal" }
    ];

    const isLastStep = currentStep === (selectedService?.hasIndustries ? 4 : 3);
    const hasIndustryStep = selectedService?.hasIndustries;

    return (
        <div id="quote-container" className={`${isInHero ? 'glass-card p-4 md:p-6 w-full' : 'glass-card p-6 md:p-12 max-w-4xl mx-auto my-6 md:my-12'} relative overflow-hidden transition-all duration-500`}>
            {/* Background Glow */}
            <div className="absolute top-0 right-0 p-4 opacity-10 md:opacity-100">
                <Zap className="text-emerald-500 w-6 h-6 md:w-8 md:h-8 animate-pulse" />
            </div>

            {/* Breadcrumb Path */}
            <div className="flex items-center gap-2 mb-8 md:mb-12 overflow-x-auto whitespace-nowrap scrollbar-hide">
                <span className="text-[8px] font-mono text-slate-600 uppercase tracking-widest">ROOT</span>
                <ChevronRight size={8} className="text-slate-800" />
                <span className={`text-[8px] font-mono uppercase tracking-widest ${currentStep >= 1 ? 'text-emerald-500/60' : 'text-slate-700'}`}>{selectedService?.slug || 'NULL'}</span>
                {currentStep >= 2 && (
                    <>
                        <ChevronRight size={8} className="text-slate-800" />
                        <span className={`text-[8px] font-mono uppercase tracking-widest ${currentStep >= 2 ? 'text-emerald-500/60' : 'text-slate-700'}`}>{selectedCity?.name || 'NULL'}</span>
                    </>
                )}
                {hasIndustryStep && currentStep >= 3 && (
                    <>
                        <ChevronRight size={8} className="text-slate-800" />
                        <span className={`text-[8px] font-mono uppercase tracking-widest ${currentStep >= 3 ? 'text-emerald-500/60' : 'text-slate-700'}`}>{selectedIndustry?.name || 'SYNCING...'}</span>
                    </>
                )}
            </div>

            {/* Stepped Progress Bar */}
            <div className="flex items-center justify-between mb-8 md:mb-10 relative max-w-sm mx-auto">
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/5 -translate-y-1/2" />
                <div
                    className="absolute top-1/2 left-0 h-0.5 bg-emerald-500 transition-all duration-500 -translate-y-1/2"
                    style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                />
                {steps.map((s, idx) => (
                    <div key={s.id} className="relative z-10 flex flex-col items-center">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[9px] font-bold transition-all duration-300 ${currentStep >= (idx + 1) ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/40' : 'bg-slate-800 text-slate-500 border border-white/10'
                            }`}>
                            {currentStep > (idx + 1) ? <CheckCircle2 size={14} /> : s.id}
                        </div>
                        <span className={`text-[8px] uppercase tracking-tighter mt-2 font-mono ${currentStep >= (idx + 1) ? 'text-emerald-400' : 'text-slate-600'}`}>
                            {s.label}
                        </span>
                    </div>
                ))}
            </div>

            <AnimatePresence mode="wait">
                {currentStep === 1 && (
                    <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <div className="text-center">
                            <div className="flex items-center justify-center gap-2 mb-2">
                                <span className="w-5 h-5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold flex items-center justify-center border border-emerald-500/30">01</span>
                                <h3 className="text-lg md:text-xl font-black text-white italic uppercase tracking-tighter">Select Service Pillar</h3>
                            </div>
                            <p className="text-slate-500 text-[10px] font-mono tracking-tight">Specify the core growth architecture to initialize.</p>
                        </div>
                        <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
                            {SERVICES.map((s) => (
                                <button
                                    key={s.slug}
                                    onClick={() => {
                                        setSelectedService(s);
                                        if (!s.hasIndustries) setSelectedIndustry(null);
                                    }}
                                    className={`p-4 md:p-6 rounded-2xl border transition-all flex flex-col items-center text-center gap-3 relative group overflow-hidden ${selectedService?.slug === s.slug
                                        ? 'border-emerald-500 bg-emerald-500/10 shadow-lg shadow-emerald-500/5'
                                        : 'border-white/5 bg-white/5 hover:border-white/10 hover:bg-white/10'
                                        }`}
                                >
                                    <div className={`p-3 rounded-full transition-colors ${selectedService?.slug === s.slug ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-900 text-slate-500 group-hover:text-slate-300'}`}>
                                        <s.icon size={20} />
                                    </div>
                                    <span className={`text-xs font-bold uppercase tracking-tight ${selectedService?.slug === s.slug ? 'text-white' : 'text-slate-400'}`}>{s.name}</span>
                                    {selectedService?.slug === s.slug && (
                                        <motion.div layoutId="selection" className="absolute bottom-0 left-0 w-full h-1 bg-emerald-500" />
                                    )}
                                </button>
                            ))}
                        </div>
                        <div className="flex justify-end pt-4">
                            <button onClick={nextStep} className="flex items-center gap-2 px-8 py-4 bg-emerald-500 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20 active:scale-95">
                                Next Step <ChevronRight size={16} />
                            </button>
                        </div>
                    </motion.div>
                )}

                {currentStep === 2 && (
                    <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <div className="text-center">
                            <div className="flex items-center justify-center gap-2 mb-2">
                                <span className="w-5 h-5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold flex items-center justify-center border border-emerald-500/30">02</span>
                                <h3 className="text-lg md:text-xl font-black text-white italic uppercase tracking-tighter">Market Hub</h3>
                            </div>
                            <p className="text-slate-500 text-[10px] font-mono tracking-tight">Select your primary regional deployment hub.</p>
                        </div>
                        <div className="grid grid-cols-3 md:grid-cols-5 gap-2 md:gap-3">
                            {LOCATIONS.slice(0, 10).map((l) => (
                                <button
                                    key={l.slug}
                                    onClick={() => setSelectedCity(l)}
                                    className={`p-2.5 md:p-3 rounded-xl border text-[9px] md:text-[10px] font-bold uppercase tracking-tighter transition-all ${selectedCity?.slug === l.slug
                                        ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
                                        : 'border-white/5 bg-white/5 text-slate-500 hover:bg-white/10'
                                        }`}
                                >
                                    {l.name.split(' ')[0]}
                                </button>
                            ))}
                        </div>
                        <div className="flex items-center justify-between pt-4">
                            <button onClick={prevStep} className="flex items-center gap-2 px-6 py-4 text-slate-400 text-xs font-black uppercase tracking-widest hover:text-white transition-all">
                                <ArrowLeft size={16} /> Back
                            </button>
                            <button onClick={nextStep} className="flex items-center gap-2 px-8 py-4 bg-emerald-500 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20 active:scale-95">
                                {hasIndustryStep ? 'Set Vertical' : 'Calculate ROI'} <ChevronRight size={16} />
                            </button>
                        </div>
                    </motion.div>
                )}

                {hasIndustryStep && currentStep === 3 && (
                    <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <div className="text-center">
                            <div className="flex items-center justify-center gap-2 mb-2">
                                <span className="w-5 h-5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold flex items-center justify-center border border-emerald-500/30">03</span>
                                <h3 className="text-lg md:text-xl font-black text-white italic uppercase tracking-tighter">Competitive Vertical</h3>
                            </div>
                            <p className="text-slate-500 text-[10px] font-mono tracking-tight">Synchronize with your specific industry node.</p>
                        </div>

                        <div className="relative" ref={industryRef}>
                            <button
                                onClick={() => setIsIndustryOpen(!isIndustryOpen)}
                                className={`w-full p-4 md:p-5 rounded-2xl bg-white/5 border transition-all flex items-center justify-between group overflow-hidden ${isIndustryOpen ? 'border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.15)]' : 'border-white/10'}`}
                            >
                                {isIndustryOpen && <div className="absolute inset-x-0 top-0 h-[1px] bg-emerald-500 animate-pulse" />}
                                <div className="flex items-center gap-4">
                                    {selectedIndustry ? (
                                        <>
                                            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                                                <selectedIndustry.icon size={18} />
                                            </div>
                                            <span className="text-white text-sm font-bold">{selectedIndustry.name}</span>
                                        </>
                                    ) : (
                                        <span className="text-slate-500 text-sm font-mono tracking-widest uppercase">
                                            {isIndustryOpen ? 'Syncing Node...' : 'Select Industry Node...'}
                                        </span>
                                    )}
                                </div>
                                <div className="text-slate-500 transition-transform">
                                    {isIndustryOpen ? <X size={18} /> : <ChevronDown size={18} />}
                                </div>
                            </button>

                            <AnimatePresence>
                                {isIndustryOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="absolute z-50 left-0 right-0 mt-2 bg-slate-950 border border-white/10 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl"
                                    >
                                        <div className="p-3 border-b border-white/5 flex items-center gap-3">
                                            <Search size={16} className="text-slate-500" />
                                            <input
                                                type="text"
                                                placeholder="SEARCH_REGION_NODES..."
                                                className="bg-transparent border-none outline-none text-white text-sm w-full font-mono placeholder:text-slate-800"
                                                value={industrySearch}
                                                onChange={(e) => setIndustrySearch(e.target.value)}
                                                autoFocus
                                            />
                                        </div>
                                        <div className="max-h-60 overflow-y-auto scrollbar-hide">
                                            <div className="grid grid-cols-1 md:grid-cols-2 p-2 gap-1">
                                                {filteredIndustries.map((i) => (
                                                    <button
                                                        key={i.slug}
                                                        onClick={() => {
                                                            setSelectedIndustry(i);
                                                            setIsIndustryOpen(false);
                                                        }}
                                                        className={`flex items-center gap-3 p-3 rounded-xl transition-all ${selectedIndustry?.slug === i.slug ? 'bg-emerald-500/10 text-emerald-400' : 'text-slate-400 hover:bg-white/5'}`}
                                                    >
                                                        <i.icon size={16} />
                                                        <span className="text-[11px] font-bold uppercase tracking-tight">{i.name}</span>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                        <div className="flex items-center justify-between pt-4">
                            <button onClick={prevStep} className="flex items-center gap-2 px-6 py-4 text-slate-400 text-xs font-black uppercase tracking-widest hover:text-white transition-all">
                                <ArrowLeft size={16} /> Back
                            </button>
                            <button
                                onClick={nextStep}
                                disabled={!selectedIndustry}
                                className="flex items-center gap-2 px-8 py-4 bg-emerald-500 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20 active:scale-95 disabled:opacity-50 disabled:grayscale"
                            >
                                Calculate ROI <ChevronRight size={16} />
                            </button>
                        </div>
                    </motion.div>
                )}

                {isLastStep && (
                    <motion.div
                        key="reveal"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="space-y-6"
                    >
                        <div className="text-center">
                            <h3 className="text-2xl md:text-3xl font-black text-white italic uppercase tracking-tighter">ROI Calibration Complete</h3>
                            <p className="text-emerald-400 text-[10px] uppercase font-mono tracking-widest mt-2 animate-pulse">Projection synchronized successfully</p>
                        </div>

                        {/* Combined Result Card */}
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-[32px] blur-xl opacity-20 group-hover:opacity-40 transition duration-1000" />
                            <div className="relative p-6 md:p-10 rounded-[30px] bg-slate-950 border border-white/10 overflow-hidden">
                                <div className="absolute top-0 right-0 p-6 opacity-10 rotate-12 group-hover:rotate-45 transition-transform duration-700">
                                    <Zap className="text-emerald-500" size={120} />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
                                    <div>
                                        <div className="text-slate-500 text-[10px] font-mono mb-2 uppercase tracking-[0.3em]">Infrastructure (Monthly)</div>
                                        <div className="flex items-baseline gap-3">
                                            <span className="text-4xl md:text-6xl font-black text-white tracking-tighter">${displayPrice.toLocaleString()}</span>
                                            <span className="text-slate-700 line-through text-xs font-mono tracking-tighter">${Math.round(displayPrice * 1.5).toLocaleString()}</span>
                                        </div>
                                        <div className="text-[9px] text-emerald-500/80 mt-4 flex items-center gap-2 font-mono uppercase tracking-widest">
                                            <CheckCircle2 size={12} /> Grit Protocol Secured
                                        </div>
                                    </div>

                                    <div className="md:border-l md:border-white/5 md:pl-10">
                                        <div className="text-emerald-400 text-[10px] font-mono mb-2 uppercase tracking-[0.3em]">Est. Monthly Returns</div>
                                        <div className="text-3xl md:text-5xl font-black text-emerald-500 tracking-tighter">
                                            ${roiMin.toLocaleString()} - <br className="hidden md:block" /> ${roiMax.toLocaleString()}
                                        </div>
                                        <div className="text-[8px] text-slate-600 mt-4 font-mono uppercase tracking-tighter italic leading-relaxed">
                                            Optimized for <span className="text-white not-italic">{selectedCity.name}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <button onClick={() => setShowLockPopup(true)} className="relative w-full group overflow-hidden rounded-2xl">
                                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-cyan-400 to-emerald-500 bg-[length:200%_100%] animate-ticker opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="relative m-[1px] py-5 bg-emerald-500 md:bg-slate-950 rounded-[calc(1rem-1px)] flex items-center justify-center gap-3 transition-all">
                                    <span className="text-xs md:text-sm font-black text-white uppercase italic tracking-tighter group-hover:text-emerald-400 transition-colors">Lock Rate & Sync ROI</span>
                                    <ChevronRight className="text-white md:text-emerald-500 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </button>
                            <div className="flex justify-center">
                                <button onClick={prevStep} className="text-slate-500 hover:text-white text-[9px] font-mono uppercase tracking-[0.4em] transition-colors border-b border-white/5 pb-1">Adjust Parameters</button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Mobile Sticky Bar */}
            <AnimatePresence>
                {!isLastStep && (
                    <motion.div
                        initial={{ y: 100 }}
                        animate={{ y: 0 }}
                        exit={{ y: 100 }}
                        className="fixed bottom-0 left-0 right-0 z-[60] p-4 pointer-events-none block md:hidden"
                    >
                        <div className="max-w-md mx-auto pointer-events-auto">
                            <div className="bg-slate-950/80 backdrop-blur-2xl border border-white/10 rounded-2xl p-4 shadow-2xl flex items-center justify-between">
                                <div>
                                    <div className="text-[8px] text-slate-500 uppercase font-mono tracking-widest">ROI Flowing...</div>
                                    <div className="text-base font-black text-emerald-500 tracking-tighter">
                                        ${roiMin.toLocaleString()} - ${roiMax.toLocaleString()}
                                    </div>
                                </div>
                                <button
                                    onClick={nextStep}
                                    disabled={currentStep === 3 && hasIndustryStep && !selectedIndustry}
                                    className="bg-emerald-500 text-white p-3 rounded-xl font-black text-[10px] uppercase tracking-tighter flex items-center gap-2 shadow-lg shadow-emerald-500/20 disabled:grayscale disabled:opacity-50"
                                >
                                    {currentStep === (hasIndustryStep ? 3 : 2) ? 'Reveal ROI' : `Step 0${currentStep + 1}`} <ChevronRight size={14} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ROI Lock Popup */}
            <ROILockPopup
                isOpen={showLockPopup}
                onClose={() => setShowLockPopup(false)}
                quoteData={{
                    city: selectedCity,
                    service: selectedService,
                    industry: selectedIndustry,
                    price: displayPrice,
                    roiMin: roiMin,
                    roiMax: roiMax
                }}
            />
        </div>
    );
};

export default SmartQuote;
