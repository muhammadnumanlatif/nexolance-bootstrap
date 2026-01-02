import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LOCATIONS, SERVICES, INDUSTRIES } from '../../data/matrixData';
import { useBreadcrumbParser } from '../../hooks/useBreadcrumbParser';
import { CheckCircle2, ChevronRight, Zap, ArrowLeft, Search, ChevronDown, X, Activity, Target, Shield, Rocket, Calculator, MapPin } from 'lucide-react';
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

    const [citySearch, setCitySearch] = useState('');
    const [isCityOpen, setIsCityOpen] = useState(false);

    const industryRef = useRef(null);
    const cityRef = useRef(null);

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
            if (cityRef.current && !cityRef.current.contains(event.target)) {
                setIsCityOpen(false);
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

    const filteredCities = LOCATIONS.filter(l =>
        l.name.toLowerCase().includes(citySearch.toLowerCase())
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
        { id: 2, label: "City" },
        ...(selectedService?.hasIndustries ? [{ id: 3, label: "Industry" }] : []),
        { id: selectedService?.hasIndustries ? 4 : 3, label: "Estimate" }
    ];

    const isLastStep = currentStep === (selectedService?.hasIndustries ? 4 : 3);
    const hasIndustryStep = selectedService?.hasIndustries;

    return (
        <div id="quote-container" className={`${isInHero ? 'p-6 md:p-12 w-full' : 'p-6 md:p-12 max-w-5xl mx-auto my-6 md:my-12'} glass-card relative overflow-visible bg-slate-950/60 backdrop-blur-3xl transition-all duration-500 rounded-[3rem] border-white/5 shadow-2xl shadow-black/50`}>
            {/* Background Decor */}
            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                <Calculator className="text-emerald-500 w-32 h-32 animate-pulse" />
            </div>

            {/* PROGRESS BAR (TOP) */}
            <div className="relative mb-24 mt-4">
                <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white/5 -translate-y-1/2" />
                <div className="relative flex justify-between items-center max-w-2xl mx-auto">
                    {steps.map((s, idx) => {
                        const isActive = currentStep === s.id;
                        const isCompleted = currentStep > s.id;
                        return (
                            <div key={s.id} className="flex flex-col items-center gap-4 relative z-10">
                                <motion.div
                                    initial={false}
                                    animate={{
                                        scale: isActive ? 1.2 : 1,
                                        backgroundColor: isCompleted ? '#10b981' : isActive ? '#10b98120' : '#0f172a',
                                        borderColor: isActive || isCompleted ? '#10b981' : '#ffffff10'
                                    }}
                                    className="w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center border-2 transition-all shadow-xl"
                                >
                                    {isCompleted ? (
                                        <CheckCircle2 size={24} className="text-white" />
                                    ) : (
                                        <span className={`text-sm font-black italic tracking-tighter ${isActive ? 'text-emerald-400' : 'text-slate-700'}`}>{s.id}</span>
                                    )}
                                </motion.div>
                                <span className={`text-[10px] md:text-xs font-mono font-black uppercase tracking-[0.3em] transition-colors duration-500 ${isActive ? 'text-emerald-400' : isCompleted ? 'text-white' : 'text-slate-800'}`}>
                                    {s.label}
                                </span>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* MAIN CONTENT AREA */}
            <div className="min-h-[420px] pb-12">
                <AnimatePresence mode="wait">
                    {/* ... (keep internal steps as is, but update text to match) ... */}
                    {isAnalyzing ? (
                        <motion.div
                            key="analyzing"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center justify-center py-20 text-center"
                        >
                            <div className="relative w-48 h-48 mb-12">
                                <div className="absolute inset-0 border-2 border-emerald-500/10 rounded-full" />
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-[-4px] border-t-2 border-emerald-500 rounded-full"
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <Activity className="text-emerald-500 w-12 h-12 animate-pulse" />
                                </div>
                            </div>
                            <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter">Calculating your estimate...</h3>
                            <p className="text-[10px] font-mono text-emerald-500/60 uppercase tracking-[0.3em] font-bold mt-4">Reviewing local market</p>
                        </motion.div>
                    ) : currentStep === 1 ? (
                        <motion.div key="step1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8 md:space-y-12">
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 bg-emerald-500/10 border-2 border-emerald-500/20 rounded-2xl flex items-center justify-center font-black italic text-emerald-400 text-2xl shadow-2xl">01</div>
                                <div>
                                    <h3 className="text-4xl md:text-6xl font-black text-white italic uppercase tracking-tighter leading-none">Choose <span className="glow-text">Service.</span></h3>
                                    <p className="text-slate-600 text-sm md:text-lg font-medium mt-2">Select the type of marketing you need.</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-2 gap-4 md:gap-6">
                                {SERVICES.map((s) => (
                                    <button
                                        key={s.slug}
                                        onClick={() => { setSelectedService(s); if (!s.hasIndustries) setSelectedIndustry(null); }}
                                        className={`group p-6 md:p-10 rounded-[2.5rem] border-2 transition-all duration-500 flex flex-col items-center justify-center text-center aspect-[4/3] md:aspect-video relative overflow-hidden ${selectedService?.slug === s.slug ? 'border-emerald-500 bg-emerald-500/5 shadow-2xl' : 'border-white/5 bg-white/5 hover:border-white/10'}`}
                                    >
                                        <div className={`w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mb-4 md:mb-6 shadow-xl transition-colors duration-500 ${selectedService?.slug === s.slug ? 'bg-emerald-500 text-white shadow-emerald-500/20' : 'bg-slate-900 text-slate-500 group-hover:bg-slate-800/80 group-hover:text-slate-400'}`}>
                                            <s.icon size={24} className="md:w-8 md:h-8" />
                                        </div>
                                        <span className={`text-sm md:text-2xl font-black uppercase italic tracking-tighter block leading-tight ${selectedService?.slug === s.slug ? 'text-white' : 'text-slate-600 group-hover:text-slate-400'}`}>
                                            {s.name}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    ) : currentStep === 2 ? (
                        <motion.div key="step2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8 md:space-y-12">
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 bg-emerald-500/10 border-2 border-emerald-500/20 rounded-2xl flex items-center justify-center font-black italic text-emerald-400 text-2xl shadow-2xl">02</div>
                                <div>
                                    <h3 className="text-4xl md:text-6xl font-black text-white italic uppercase tracking-tighter leading-none">Select <span className="glow-text">City.</span></h3>
                                    <p className="text-slate-600 text-sm md:text-lg font-medium mt-2">Select the city your business is in.</p>
                                </div>
                            </div>
                            <div className="relative" ref={cityRef}>
                                <button
                                    onClick={() => setIsCityOpen(!isCityOpen)}
                                    className={`w-full p-6 md:p-8 rounded-[2.5rem] bg-white/5 border-2 transition-all flex items-center justify-between group ${isCityOpen ? 'border-emerald-500 bg-emerald-500/5' : 'border-white/10 hover:border-white/20'}`}
                                >
                                    <div className="flex items-center gap-8">
                                        {selectedCity ? (
                                            <>
                                                <div className="w-16 h-16 rounded-[1.5rem] bg-emerald-500 text-white flex items-center justify-center shadow-2xl shadow-emerald-500/20"><MapPin size={32} /></div>
                                                <span className="text-white text-3xl font-black italic uppercase tracking-tighter">{selectedCity.name}</span>
                                            </>
                                        ) : (
                                            <span className="text-slate-700 text-xl md:text-4xl font-black italic uppercase tracking-tighter opacity-40">
                                                {isCityOpen ? 'Loading...' : 'SELECT CITY...'}
                                            </span>
                                        )}
                                    </div>
                                    <div className="text-slate-700 group-hover:text-emerald-500 transition-colors">{isCityOpen ? <X size={32} /> : <ChevronDown size={32} />}</div>
                                </button>
                                <AnimatePresence>
                                    {isCityOpen && (
                                        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 15 }} className="absolute z-[110] left-0 right-0 mt-6 bg-slate-950 border-2 border-white/10 rounded-[3rem] shadow-[0_50px_150px_rgba(0,0,0,1)] overflow-hidden backdrop-blur-3xl p-6">
                                            <div className="p-8 border-b border-white/5 flex items-center gap-6 bg-white/[0.03] rounded-3xl mb-6">
                                                <Search size={24} className="text-slate-600" />
                                                <input
                                                    id="city-search"
                                                    type="text"
                                                    placeholder="Search cities..."
                                                    className="bg-transparent border-none outline-none text-white text-2xl w-full font-black uppercase italic tracking-tighter"
                                                    value={citySearch}
                                                    onChange={(e) => setCitySearch(e.target.value)}
                                                    autoFocus
                                                />
                                            </div>
                                            <div className="max-h-96 overflow-y-auto custom-scrollbar p-2">
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                    {filteredCities.map((l) => (
                                                        <button
                                                            key={l.slug}
                                                            onClick={() => { setSelectedCity(l); setIsCityOpen(false); }}
                                                            className={`flex items-center gap-6 p-6 rounded-2xl transition-all ${selectedCity?.slug === l.slug ? 'bg-emerald-500/10 text-emerald-400' : 'text-slate-600 hover:bg-white/5 hover:text-white'}`}
                                                        >
                                                            <MapPin size={22} /><span className="text-lg font-black uppercase tracking-tighter italic">{l.name}</span>
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    ) : (hasIndustryStep && currentStep === 3) ? (
                        <motion.div key="step3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8 md:space-y-12">
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 bg-emerald-500/10 border-2 border-emerald-500/20 rounded-2xl flex items-center justify-center font-black italic text-emerald-400 text-2xl shadow-2xl">03</div>
                                <div>
                                    <h3 className="text-4xl md:text-6xl font-black text-white italic uppercase tracking-tighter leading-none">Business <span className="glow-text">Type.</span></h3>
                                    <p className="text-slate-600 text-sm md:text-lg font-medium mt-2">Select your industry for a more accurate estimate.</p>
                                </div>
                            </div>
                            <div className="relative" ref={industryRef}>
                                <button
                                    onClick={() => setIsIndustryOpen(!isIndustryOpen)}
                                    className={`w-full p-6 md:p-8 rounded-[2.5rem] bg-white/5 border-2 transition-all flex items-center justify-between group ${isIndustryOpen ? 'border-emerald-500 bg-emerald-500/5' : 'border-white/10 hover:border-white/20'}`}
                                >
                                    <div className="flex items-center gap-8">
                                        {selectedIndustry ? (
                                            <>
                                                <div className="w-16 h-16 rounded-[1.5rem] bg-emerald-500 text-white flex items-center justify-center shadow-2xl shadow-emerald-500/20"><selectedIndustry.icon size={32} /></div>
                                                <span className="text-white text-3xl font-black italic uppercase tracking-tighter">{selectedIndustry.name}</span>
                                            </>
                                        ) : (
                                            <span className="text-slate-700 text-xl md:text-4xl font-black italic uppercase tracking-tighter opacity-40">
                                                {isIndustryOpen ? 'Loading...' : 'SELECT INDUSTRY...'}
                                            </span>
                                        )}
                                    </div>
                                    <div className="text-slate-700 group-hover:text-emerald-500 transition-colors">{isIndustryOpen ? <X size={32} /> : <ChevronDown size={32} />}</div>
                                </button>
                                <AnimatePresence>
                                    {isIndustryOpen && (
                                        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 15 }} className="absolute z-[110] left-0 right-0 mt-6 bg-slate-950 border-2 border-white/10 rounded-[3rem] shadow-[0_50px_150px_rgba(0,0,0,1)] overflow-hidden backdrop-blur-3xl p-6">
                                            <div className="p-8 border-b border-white/5 flex items-center gap-6 bg-white/[0.03] rounded-3xl mb-6">
                                                <Search size={24} className="text-slate-600" />
                                                <input
                                                    id="industry-search"
                                                    type="text"
                                                    placeholder="Search industries..."
                                                    className="bg-transparent border-none outline-none text-white text-2xl w-full font-black uppercase italic tracking-tighter"
                                                    value={industrySearch}
                                                    onChange={(e) => setIndustrySearch(e.target.value)}
                                                    autoFocus
                                                />
                                            </div>
                                            <div className="max-h-96 overflow-y-auto custom-scrollbar p-2">
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                    {filteredIndustries.map((i) => (
                                                        <button
                                                            key={i.slug}
                                                            onClick={() => { setSelectedIndustry(i); setIsIndustryOpen(false); }}
                                                            className={`flex items-center gap-6 p-6 rounded-2xl transition-all ${selectedIndustry?.slug === i.slug ? 'bg-emerald-500/10 text-emerald-400' : 'text-slate-600 hover:bg-white/5 hover:text-white'}`}
                                                        >
                                                            <i.icon size={22} /><span className="text-lg font-black uppercase tracking-tighter italic">{i.name}</span>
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
                        <motion.div key="reveal" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} className="space-y-8 md:space-y-12">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end border-b border-white/5 pb-8 md:pb-0 md:border-0">
                                <h3 className="text-5xl md:text-7xl lg:text-8xl font-black text-white italic uppercase tracking-tighter leading-none text-center md:text-left">Estimate <span className="glow-text">Ready.</span></h3>
                                <p className="text-emerald-500/60 text-xs md:text-sm font-mono uppercase tracking-[0.2em] md:tracking-[0.3em] font-bold text-center md:text-right pb-1">Calculation finished</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                                <div className="glass-card p-8 md:p-12 border-2 border-white/5 bg-white/[0.01] rounded-[2rem] md:rounded-[3rem]">
                                    <div className="text-slate-700 text-[10px] md:text-xs font-mono mb-6 md:mb-10 border-b border-white/5 pb-4 uppercase tracking-[0.2em] md:tracking-[0.3em] font-bold flex items-center gap-3 justify-center md:justify-start">
                                        <Shield className="w-4 h-4 md:w-5 md:h-5 text-emerald-500" /> Monthly Cost
                                    </div>
                                    <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6 items-center justify-center md:justify-start">
                                        <span className="text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-none italic">${displayPrice.toLocaleString()}</span>
                                        <span className="text-slate-800 line-through text-2xl md:text-3xl font-black italic tracking-tighter opacity-20">${Math.round(displayPrice * 1.5).toLocaleString()}</span>
                                    </div>
                                </div>
                                <div className="glass-card p-8 md:p-12 border-2 border-emerald-500/20 bg-emerald-500/[0.03] rounded-[2rem] md:rounded-[3rem]">
                                    <div className="text-emerald-400/80 text-[10px] md:text-xs font-mono mb-6 md:mb-10 border-b border-emerald-500/10 pb-4 uppercase tracking-[0.2em] md:tracking-[0.3em] font-bold flex items-center gap-3 justify-center md:justify-start">
                                        <Rocket className="w-4 h-4 md:w-5 md:h-5 text-emerald-500" /> Revenue Growth
                                    </div>
                                    <div className="flex flex-col gap-2 items-center md:items-start text-center md:text-left">
                                        <div className="text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter leading-none italic">${roiMin.toLocaleString()}</div>
                                        <div className="flex items-center gap-4 text-slate-700">
                                            <span className="text-2xl font-light">↓</span>
                                            <span className="text-xs md:text-sm font-mono uppercase tracking-widest font-bold opacity-50">Potential</span>
                                        </div>
                                        <div className="text-5xl md:text-6xl lg:text-7xl font-black text-emerald-500 tracking-tighter leading-none italic">${roiMax.toLocaleString()}</div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col md:flex-row gap-4 md:gap-6">
                                <button onClick={() => setShowLockPopup(true)} className="flex-1 glass-button !bg-emerald-600 hover:!bg-emerald-500 !py-6 md:!py-10 !text-lg md:!text-2xl !font-black !uppercase !italic !tracking-tighter flex items-center justify-center gap-4 md:gap-6 transition-all hover:scale-[1.03] active:scale-95 shadow-2xl shadow-emerald-500/30">
                                    Get Started Now <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
                                </button>
                                <button onClick={() => setCurrentStep(1)} className="px-8 md:px-14 glass-button !bg-white/5 hover:!bg-white/10 !py-6 md:!py-10 !text-[10px] md:!text-xs !font-black !uppercase !tracking-[0.2em] md:!tracking-[0.3em] transition-all">Start Over</button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* FLOATING ACTION BAR (Pushed out of content flow with proper separation) */}
            {
                !isLastStep && !isAnalyzing && (
                    <div className="mt-8 pt-8 md:mt-12 md:pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-10">
                        {/* Live Tracker */}
                        <div className="flex items-center gap-8 bg-white/5 border border-white/10 px-8 py-6 rounded-3xl w-full md:w-auto shadow-2xl">
                            <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center"><Activity size={20} className="text-emerald-500 animate-pulse" /></div>
                            <div>
                                <div className="text-[10px] font-mono font-black text-slate-700 uppercase tracking-[0.3em] mb-1">Estimated Success</div>
                                <div className="text-2xl font-black text-white italic tracking-tighter leading-none">
                                    ${roiMin.toLocaleString()} <span className="text-emerald-500/40 mx-2">—</span> ${roiMax.toLocaleString()}
                                </div>
                            </div>
                        </div>

                        {/* Navigation */}
                        <div className="flex items-center gap-6 w-full md:w-auto">
                            {currentStep > 1 && (
                                <button onClick={prevStep} className="flex-1 md:flex-none px-8 py-6 text-slate-700 hover:text-white transition-all uppercase italic font-black text-xs tracking-[0.3em]">Back</button>
                            )}
                            <button
                                onClick={nextStep}
                                disabled={currentStep === 3 && hasIndustryStep && !selectedIndustry}
                                className="flex-1 md:flex-none glass-button !bg-emerald-600 hover:!bg-emerald-500 !py-6 px-16 flex items-center justify-center gap-5 shadow-2xl shadow-emerald-500/20 active:scale-95 disabled:opacity-10 transition-all font-black uppercase italic tracking-tighter text-lg"
                            >
                                {currentStep === (hasIndustryStep ? 3 : 2) ? 'SEE RESULTS' : 'CONTINUE'}
                                <ChevronRight size={24} />
                            </button>
                        </div>
                    </div>
                )
            }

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
        </div >
    );
};

export default SmartQuote;
