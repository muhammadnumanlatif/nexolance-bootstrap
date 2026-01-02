import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LOCATIONS, SERVICES, INDUSTRIES } from '../../data/matrixData';
import { useBreadcrumbParser } from '../../hooks/useBreadcrumbParser';
import { CheckCircle2, ChevronRight, Zap, ArrowLeft, Search, ChevronDown, X, Activity } from 'lucide-react';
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
    const [isAnalyzing, setIsAnalyzing] = useState(false);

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

    const nextStep = () => {
        const preRevealStep = selectedService?.hasIndustries ? 3 : 2;

        if (currentStep === preRevealStep) {
            setIsAnalyzing(true);
            setTimeout(() => {
                setIsAnalyzing(false);
                setCurrentStep(prev => prev + 1);
            }, 1800);
        } else {
            setCurrentStep(prev => Math.min(prev + 1, selectedService?.hasIndustries ? 4 : 3));
        }
    };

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
        <div id="quote-container" className={`${isInHero ? 'glass-card p-4 md:p-8 w-full border-white/5' : 'glass-card p-8 md:p-16 max-w-5xl mx-auto my-12'} relative overflow-hidden bg-slate-950/40 backdrop-blur-3xl transition-all duration-500`}>
            {/* Background Glow */}
            <div className="absolute top-0 right-0 p-8 opacity-20 pointer-events-none">
                <Zap className="text-emerald-500 w-12 h-12 animate-pulse" />
            </div>

            {/* Breadcrumb Context (Top) */}
            <div className="flex items-center gap-3 mb-12 opacity-40">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">Protocol</span>
                <ChevronRight size={10} className="text-slate-800" />
                <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest font-bold">{selectedService?.name || 'Initialization'}</span>
                {currentStep >= 2 && (
                    <>
                        <ChevronRight size={10} className="text-slate-800" />
                        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">{selectedCity?.name}</span>
                    </>
                )}
            </div>

            <div className="min-h-[400px]">
                <AnimatePresence mode="wait">
                    {isAnalyzing ? (
                        <motion.div
                            key="analyzing"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="min-h-[400px] flex flex-col items-center justify-center p-12 text-center"
                        >
                            <div className="relative w-48 h-48 md:w-64 md:h-64 mb-12">
                                <div className="absolute inset-0 border-2 border-emerald-500/10 rounded-full" />
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-[-4px] border-t-2 border-emerald-500 rounded-full"
                                />
                                <motion.div
                                    animate={{ top: ['10%', '90%', '10%'] }}
                                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute left-1/4 right-1/4 h-[1px] bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,1)] z-10"
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <Activity className="text-emerald-500 w-12 h-12 md:w-16 md:h-16 animate-pulse" />
                                </div>
                            </div>
                            <h3 className="text-xl md:text-3xl font-black text-white italic uppercase tracking-tighter">Synchronizing ROI Matrix.</h3>
                            <p className="text-[10px] font-mono text-emerald-500/60 uppercase tracking-[0.3em] font-bold mt-4 animate-pulse">Evaluating Market Variables...</p>
                        </motion.div>
                    ) : currentStep === 1 ? (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-10"
                        >
                            <div className="space-y-4">
                                <h3 className="text-3xl md:text-5xl font-black text-white italic uppercase tracking-tighter">Choose your <span className="glow-text">Pillar.</span></h3>
                                <p className="text-slate-500 text-sm md:text-lg max-w-xl font-medium leading-relaxed">Select the core engineering protocol to initialize for your business architecture.</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                {SERVICES.map((s) => (
                                    <button
                                        key={s.slug}
                                        onClick={() => {
                                            setSelectedService(s);
                                            if (!s.hasIndustries) setSelectedIndustry(null);
                                        }}
                                        className={`group p-6 rounded-3xl border transition-all duration-500 text-left relative overflow-hidden ${selectedService?.slug === s.slug
                                            ? 'border-emerald-500 bg-emerald-500/5 shadow-2xl shadow-emerald-500/10'
                                            : 'border-white/5 bg-white/5 hover:border-white/10'
                                            }`}
                                    >
                                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 mb-6 ${selectedService?.slug === s.slug ? 'bg-emerald-500 text-white' : 'bg-slate-900 text-slate-500 group-hover:text-white group-hover:bg-slate-800'}`}>
                                            <s.icon size={22} />
                                        </div>
                                        <div className="space-y-1">
                                            <span className={`text-lg font-black uppercase italic tracking-tighter block ${selectedService?.slug === s.slug ? 'text-white' : 'text-slate-400'}`}>{s.name}</span>
                                            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold opacity-0 group-hover:opacity-100 transition-opacity">Select Pillar</span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    ) : currentStep === 2 ? (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-10"
                        >
                            <div className="space-y-4">
                                <h3 className="text-3xl md:text-5xl font-black text-white italic uppercase tracking-tighter">Select <span className="glow-text">Hub.</span></h3>
                                <p className="text-slate-500 text-sm md:text-lg max-w-xl font-medium leading-relaxed">Specify the regional market hub for this deployment cycle.</p>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                                {LOCATIONS.slice(0, 15).map((l) => (
                                    <button
                                        key={l.slug}
                                        onClick={() => setSelectedCity(l)}
                                        className={`p-4 rounded-2xl border text-[10px] font-bold uppercase tracking-widest transition-all duration-300 ${selectedCity?.slug === l.slug
                                            ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400 shadow-xl shadow-emerald-500/5'
                                            : 'border-white/5 bg-white/5 text-slate-500 hover:bg-white/10 hover:text-white'
                                            }`}
                                    >
                                        {l.name}
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    ) : hasIndustryStep && currentStep === 3 ? (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-10"
                        >
                            <div className="space-y-4">
                                <h3 className="text-3xl md:text-5xl font-black text-white italic uppercase tracking-tighter">Define <span className="glow-text">Vertical.</span></h3>
                                <p className="text-slate-500 text-sm md:text-lg max-w-xl font-medium leading-relaxed">Synchronize parameters with your specific industry architecture.</p>
                            </div>

                            <div className="relative" ref={industryRef}>
                                <button
                                    onClick={() => setIsIndustryOpen(!isIndustryOpen)}
                                    className={`w-full p-8 rounded-3xl bg-white/5 border transition-all flex items-center justify-between group overflow-hidden ${isIndustryOpen ? 'border-emerald-500 bg-emerald-500/5' : 'border-white/10'}`}
                                >
                                    <div className="flex items-center gap-6">
                                        {selectedIndustry ? (
                                            <>
                                                <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                                                    <selectedIndustry.icon size={28} />
                                                </div>
                                                <span className="text-white text-2xl font-black italic uppercase tracking-tight">{selectedIndustry.name}</span>
                                            </>
                                        ) : (
                                            <span className="text-slate-500 text-lg md:text-2xl font-black italic uppercase tracking-tighter opacity-40">
                                                {isIndustryOpen ? 'Syncing...' : 'Select Industry Node'}
                                            </span>
                                        )}
                                    </div>
                                    <div className="text-slate-500 group-hover:text-emerald-500 transition-colors">
                                        {isIndustryOpen ? <X size={24} /> : <ChevronDown size={24} />}
                                    </div>
                                </button>

                                <AnimatePresence>
                                    {isIndustryOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 10 }}
                                            className="absolute z-50 left-0 right-0 mt-4 bg-slate-950 border border-white/5 rounded-[2rem] shadow-[0_40px_100px_rgba(0,0,0,0.8)] overflow-hidden backdrop-blur-3xl"
                                        >
                                            <div className="p-6 border-b border-white/5 flex items-center gap-4 bg-white/[0.02]">
                                                <Search size={20} className="text-slate-600" />
                                                <input
                                                    type="text"
                                                    placeholder="Search industry nodes..."
                                                    className="bg-transparent border-none outline-none text-white text-lg w-full font-medium"
                                                    value={industrySearch}
                                                    onChange={(e) => setIndustrySearch(e.target.value)}
                                                    autoFocus
                                                />
                                            </div>
                                            <div className="max-h-80 overflow-y-auto custom-scrollbar p-6">
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                                    {filteredIndustries.map((i) => (
                                                        <button
                                                            key={i.slug}
                                                            onClick={() => {
                                                                setSelectedIndustry(i);
                                                                setIsIndustryOpen(false);
                                                            }}
                                                            className={`flex items-center gap-4 p-4 rounded-2xl transition-all ${selectedIndustry?.slug === i.slug ? 'bg-emerald-500/10 text-emerald-400' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
                                                        >
                                                            <i.icon size={18} />
                                                            <span className="text-sm font-bold uppercase tracking-widest">{i.name}</span>
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    ) : isLastStep && (
                        <motion.div
                            key="reveal"
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            className="space-y-12"
                        >
                            <div className="text-center space-y-4">
                                <h3 className="text-3xl md:text-6xl font-black text-white italic uppercase tracking-tighter leading-none">Calibration <span className="glow-text">Complete.</span></h3>
                                <p className="text-emerald-500/60 text-[10px] font-mono uppercase tracking-[0.3em] font-bold">Projection synchronized successfully</p>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <div className="glass-card p-10 border-white/5 bg-white/[0.01] rounded-[2rem]">
                                    <div className="text-slate-600 text-[10px] font-mono mb-6 uppercase tracking-[0.3em] font-bold">Monthly Infrastructure</div>
                                    <div className="flex items-baseline gap-4">
                                        <span className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-none">${displayPrice.toLocaleString()}</span>
                                        <span className="text-slate-800 line-through text-lg font-mono tracking-tighter opacity-50">${Math.round(displayPrice * 1.5).toLocaleString()}</span>
                                    </div>
                                    <div className="mt-8 flex items-center gap-3 px-4 py-2 rounded-xl bg-emerald-500/5 border border-emerald-500/10 w-fit">
                                        <CheckCircle2 size={14} className="text-emerald-500" />
                                        <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest leading-none">Grit Protocol Secured</span>
                                    </div>
                                </div>

                                <div className="glass-card p-10 border-emerald-500/20 bg-emerald-500/[0.02] rounded-[2rem]">
                                    <div className="text-emerald-500/80 text-[10px] font-mono mb-6 uppercase tracking-[0.3em] font-bold">Estimated Monthly Returns</div>
                                    <div className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-tight">
                                        ${roiMin.toLocaleString()} <span className="text-slate-800 mx-2 text-2xl font-light">to</span> <br /> ${roiMax.toLocaleString()}
                                    </div>
                                    <p className="mt-8 text-xs text-slate-500 font-medium leading-relaxed">Calculated based on <span className="text-white font-bold">{selectedCity.name}</span> market volatility indices.</p>
                                </div>
                            </div>

                            <div className="flex flex-col md:flex-row gap-4">
                                <button
                                    onClick={() => setShowLockPopup(true)}
                                    className="flex-1 glass-button !bg-emerald-600 hover:!bg-emerald-500 !py-6 !text-lg !font-black !uppercase !italic !tracking-tighter flex items-center justify-center gap-4 transition-all hover:scale-[1.02] active:scale-95 shadow-2xl shadow-emerald-500/20"
                                >
                                    Lock Rate & Initialize <ChevronRight size={24} />
                                </button>
                                <button
                                    onClick={() => setCurrentStep(1)}
                                    className="px-10 glass-button !bg-white/5 hover:!bg-white/10 !py-6 !text-sm !font-bold !uppercase !tracking-widest transition-all"
                                >
                                    Reset
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Bottom Navigation & Progress Hub */}
            {!isLastStep && !isAnalyzing && (
                <div className="mt-16 pt-12 border-t border-white/5">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="flex items-center gap-6 overflow-x-auto pb-4 md:pb-0 w-full md:w-auto">
                            {steps.map((s) => (
                                <div key={s.id} className="flex items-center gap-3 shrink-0">
                                    <div className={`w-2 h-2 rounded-full transition-colors duration-500 ${currentStep >= s.id ? 'bg-emerald-500' : 'bg-white/10'}`} />
                                    <span className={`text-[10px] font-mono uppercase tracking-[0.2em] font-bold transition-colors duration-500 ${currentStep === s.id ? 'text-white' : 'text-slate-600'}`}>
                                        {s.label}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="flex items-center gap-6 w-full md:w-auto">
                            {currentStep > 1 && (
                                <button onClick={prevStep} className="flex-1 md:flex-none text-slate-500 hover:text-white transition-colors uppercase tracking-[0.3em] font-mono font-bold text-[10px]">
                                    Back
                                </button>
                            )}
                            <button
                                onClick={nextStep}
                                disabled={currentStep === 3 && hasIndustryStep && !selectedIndustry}
                                className="flex-1 md:flex-none glass-button !bg-emerald-600 hover:!bg-emerald-500 !py-4 px-12 flex items-center justify-center gap-3 shadow-2xl shadow-emerald-500/20 active:scale-95 disabled:grayscale disabled:opacity-30"
                            >
                                <span className="font-black italic uppercase tracking-tighter text-sm">
                                    {currentStep === (hasIndustryStep ? 3 : 2) ? 'Reveal ROI Matrix' : 'Continue'}
                                </span>
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    </div>

                    <div className="mt-10 w-full h-[2px] bg-white/5 relative overflow-hidden">
                        <motion.div
                            className="absolute inset-y-0 left-0 bg-emerald-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${(currentStep / steps.length) * 100}%` }}
                            transition={{ type: 'spring', stiffness: 50, damping: 20 }}
                        />
                    </div>
                </div>
            )}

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
