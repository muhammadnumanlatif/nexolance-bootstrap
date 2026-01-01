import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LOCATIONS, SERVICES, INDUSTRIES } from '../../data/matrixData';
import { useBreadcrumbParser } from '../../hooks/useBreadcrumbParser';
import { CheckCircle2, ChevronRight, Zap } from 'lucide-react';
import ROILockPopup from './ROILockPopup';

const SmartQuote = ({ isInHero = false, initialService = null }) => {
    const { city: autoCity, service: autoService, industry: autoIndustry } = useBreadcrumbParser();

    const [selectedCity, setSelectedCity] = useState(autoCity || LOCATIONS[0]);
    const [selectedService, setSelectedService] = useState(
        SERVICES.find(s => s.slug === initialService) || autoService || SERVICES[0]
    );
    const [selectedIndustry, setSelectedIndustry] = useState(autoIndustry || null);
    const [displayPrice, setDisplayPrice] = useState(750);
    const [showLockPopup, setShowLockPopup] = useState(false);

    // Sync state with URL context on navigation
    // We use a key-based reset pattern or check to avoid cascading renders
    useEffect(() => {
        if (autoCity && autoCity.slug !== selectedCity?.slug) setSelectedCity(autoCity);
        if (autoService && autoService.slug !== selectedService?.slug) setSelectedService(autoService);
        if (autoIndustry && autoIndustry.slug !== selectedIndustry?.slug) setSelectedIndustry(autoIndustry);
    }, [autoCity, autoService, autoIndustry, selectedCity?.slug, selectedService?.slug, selectedIndustry?.slug]);

    // Derived State - Calculations are done during render for immediate feedback
    const base = 750;
    const cityMult = selectedCity?.multiplier || 1;
    const serviceMult = selectedService?.multiplier || 1;
    const industryMult = (selectedService?.hasIndustries && selectedIndustry) ? selectedIndustry.multiplier : 1;

    const price = Math.round(base * cityMult * serviceMult * industryMult);

    // Expected ROI Calculation Logic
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

            if (progress < 1) {
                frameId = requestAnimationFrame(animate);
            }
        };

        frameId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(frameId);
    }, [price, displayPrice]);

    return (
        <div id="quote" className={`${isInHero ? 'glass-card p-6 w-full' : 'glass-card p-8 max-w-4xl mx-auto my-12'} relative overflow-hidden transition-all duration-500`}>
            <div className="absolute top-0 right-0 p-4">
                <Zap className="text-emerald-500 w-8 h-8 animate-pulse" />
            </div>

            <h2 className="text-3xl font-bold mb-8 glow-text uppercase italic tracking-tighter text-white">ROI Calculator</h2>

            <div className="space-y-8">
                {/* Step 1: Industry/Service Logic */}
                <div>
                    <label className="block text-sm font-mono text-slate-400 mb-4 uppercase tracking-widest">01. Select Service Pillar</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {SERVICES.map((s) => (
                            <button
                                key={s.slug}
                                onClick={() => {
                                    setSelectedService(s);
                                    if (!s.hasIndustries) setSelectedIndustry(null);
                                }}
                                className={`p-4 rounded-xl border transition-all flex flex-col items-center gap-2 ${selectedService?.slug === s.slug
                                    ? 'border-emerald-500 bg-emerald-500/10'
                                    : 'border-white/10 bg-white/5 hover:bg-white/10'
                                    }`}
                            >
                                <s.icon className={selectedService?.slug === s.slug ? 'text-emerald-400' : 'text-slate-400'} />
                                <span className="text-xs font-semibold">{s.name}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Step 2: Location */}
                <div>
                    <label className="block text-sm font-mono text-slate-400 mb-4 uppercase tracking-widest">02. Market Hub (Location)</label>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                        {LOCATIONS.slice(0, 10).map((l) => (
                            <button
                                key={l.slug}
                                onClick={() => setSelectedCity(l)}
                                className={`p-3 rounded-lg border text-xs transition-all ${selectedCity?.slug === l.slug
                                    ? 'border-emerald-500 bg-emerald-500/10'
                                    : 'border-white/10 bg-white/5 hover:bg-white/10'
                                    }`}
                            >
                                {l.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Step 3: Industries (Conditional) */}
                {selectedService?.hasIndustries && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <label className="block text-sm font-mono text-slate-400 mb-4 uppercase tracking-widest">03. Competitive Vertical (Industry)</label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {INDUSTRIES.map((i) => (
                                <button
                                    key={i.slug}
                                    onClick={() => setSelectedIndustry(i)}
                                    className={`p-4 rounded-xl border transition-all flex flex-col items-center gap-2 ${selectedIndustry?.slug === i.slug
                                        ? 'border-emerald-500 bg-emerald-500/10'
                                        : 'border-white/10 bg-white/5 hover:bg-white/10'
                                        }`}
                                >
                                    <i.icon className={selectedIndustry?.slug === i.slug ? 'text-emerald-400' : 'text-slate-400'} />
                                    <span className="text-xs font-semibold text-center">{i.name}</span>
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Output Matrix */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-white/10">
                    {/* Price Output */}
                    <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
                        <div className="text-slate-400 text-[10px] font-mono mb-2 uppercase tracking-widest">Monthly Investment</div>
                        <div className="flex items-end gap-3 font-mono">
                            <span className="text-4xl font-black text-white">${displayPrice}</span>
                            <span className="text-slate-500 line-through text-sm opacity-50 mb-1">${Math.round(displayPrice * 1.5)}</span>
                        </div>
                        <div className="text-[9px] text-emerald-500/60 mt-2 font-mono uppercase tracking-tighter">Synchronized Market Rate</div>
                    </div>

                    {/* ROI Forecast */}
                    <div className="p-6 rounded-3xl bg-emerald-500/5 border border-emerald-500/20 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:rotate-12 transition-transform">
                            <Zap className="text-emerald-500" size={32} />
                        </div>
                        <div className="text-emerald-400 text-[10px] font-mono mb-2 uppercase tracking-widest">Estimated Monthly ROI</div>
                        <div className="flex items-end gap-3 font-mono">
                            <span className="text-4xl font-black text-emerald-500">
                                ${roiMin.toLocaleString()} - ${roiMax.toLocaleString()}
                            </span>
                        </div>
                        <div className="text-[9px] text-slate-500 mt-2 font-mono uppercase tracking-tighter italic">Based on Grit Protocol Projections</div>
                    </div>
                </div>

                <div className="mt-8">
                    <button
                        onClick={() => setShowLockPopup(true)}
                        type="button"
                        className="relative w-full group overflow-hidden rounded-2xl"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-cyan-400 to-emerald-500 bg-[length:200%_100%] animate-ticker opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="relative m-[1px] py-5 bg-slate-950 rounded-[calc(1rem-1px)] flex items-center justify-center gap-3 transition-all">
                            <span className="text-sm font-black text-white uppercase italic tracking-tighter group-hover:text-emerald-400">
                                Lock Implementation Rate & Sync ROI
                            </span>
                            <ChevronRight className="text-emerald-500 group-hover:translate-x-1 transition-transform" />
                        </div>
                    </button>
                    <p className="text-center text-[9px] text-slate-600 mt-4 uppercase tracking-[0.2em]">Deployment Node Initialization Subject to Audit Verification</p>
                </div>
            </div>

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
