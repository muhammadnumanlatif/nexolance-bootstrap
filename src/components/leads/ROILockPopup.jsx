import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

const ROILockPopup = ({ isOpen, onClose, quoteData }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await fetch('https://formspree.io/f/mzdzzvjw', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    // User Info
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone,

                    // Quote Configuration
                    city: quoteData.city?.name || 'N/A',
                    citySlug: quoteData.city?.slug || 'N/A',
                    cityMultiplier: quoteData.city?.multiplier || 'N/A',

                    service: quoteData.service?.name || 'N/A',
                    serviceSlug: quoteData.service?.slug || 'N/A',

                    industry: quoteData.industry?.name || 'Not Selected',
                    industrySlug: quoteData.industry?.slug || 'N/A',

                    // Pricing
                    monthlyPrice: `$${quoteData.price}`,
                    roiRange: `$${quoteData.roiMin?.toLocaleString()} - $${quoteData.roiMax?.toLocaleString()}`,

                    // Metadata
                    source: 'Smart Quote - Lock Implementation',
                    timestamp: new Date().toISOString()
                })
            });

            if (response.ok) {
                setIsSubmitted(true);
                setTimeout(() => {
                    onClose();
                    // Reset after close
                    setTimeout(() => {
                        setIsSubmitted(false);
                        setFormData({ name: '', email: '', phone: '' });
                    }, 300);
                }, 2500);
            } else {
                alert('Something went wrong. Please try again or call +1 816-367-9231');
                setIsSubmitting(false);
            }
        } catch (error) {
            console.error('Form submission error:', error);
            alert('Something went wrong. Please try again or call +1 816-367-9231');
            setIsSubmitting(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[300]"
                        onClick={onClose}
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 30 }}
                        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95%] max-w-2xl glass-card !bg-slate-950/90 border-white/10 p-0 z-[301] overflow-hidden rounded-[2.5rem] shadow-[0_0_150px_rgba(16,185,129,0.1)]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-8 right-8 p-3 bg-white/5 border border-white/10 rounded-2xl text-slate-500 hover:text-white hover:bg-white/10 transition-all z-20 active:scale-95"
                        >
                            <X size={20} />
                        </button>

                        {!isSubmitted ? (
                            <div className="p-10 md:p-16">
                                {/* Header */}
                                <div className="mb-12">
                                    <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-emerald-500/5 border border-emerald-500/10 rounded-full mb-8">
                                        <Lock size={12} className="text-emerald-500" />
                                        <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-[0.2em]">
                                            Lock Rate Protocol
                                        </span>
                                    </div>
                                    <h2 className="text-4xl md:text-5xl font-black text-white uppercase italic tracking-[-0.05em] leading-[0.9] mb-6">
                                        Secure Your <br /><span className="glow-text">Growth Rate.</span>
                                    </h2>
                                    <p className="text-slate-500 text-base md:text-lg font-medium leading-relaxed max-w-md">
                                        Lock in your custom pricing for 12 months. Our team will contact you within 24 hours to initialize deployment.
                                    </p>
                                </div>

                                {/* Quote Summary Hub */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 p-8 glass-card border-white/5 bg-white/[0.01]">
                                    <div className="space-y-4">
                                        <div>
                                            <div className="text-[10px] font-mono text-slate-600 uppercase tracking-[0.2em] font-bold mb-2">Configuration</div>
                                            <div className="text-sm text-white font-black italic uppercase tracking-tighter">
                                                {quoteData.city?.name} <span className="text-emerald-500">/</span> {quoteData.service?.name}
                                                {quoteData.industry && <> <span className="text-emerald-500">/</span> {quoteData.industry.name}</>}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="text-[10px] font-mono text-slate-600 uppercase tracking-[0.2em] font-bold mb-2">Projected Monthly ROI</div>
                                            <div className="text-xl font-black text-emerald-500 italic tracking-tighter leading-none">
                                                ${quoteData.roiMin?.toLocaleString()} — ${quoteData.roiMax?.toLocaleString()}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="md:text-right flex flex-col justify-between">
                                        <div>
                                            <div className="text-[10px] font-mono text-slate-600 uppercase tracking-[0.2em] font-bold mb-2">Monthly Investment</div>
                                            <div className="text-5xl font-black text-white tracking-tighter leading-none">
                                                ${quoteData.price?.toLocaleString()}
                                            </div>
                                        </div>
                                        <div className="mt-4 flex items-center md:justify-end gap-2 text-[10px] font-mono text-emerald-500/40 uppercase font-bold tracking-widest">
                                            <ShieldCheck size={12} /> Rate Locked
                                        </div>
                                    </div>
                                </div>

                                {/* Form Architecture */}
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em] font-bold mb-3 px-1">
                                                Full Name
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                placeholder="Example: John Smith"
                                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-slate-800 font-medium"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em] font-bold mb-3 px-1">
                                                Phone Number
                                            </label>
                                            <input
                                                type="tel"
                                                required
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                placeholder="Example: +1 (816) 555-0123"
                                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-slate-800 font-medium"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em] font-bold mb-3 px-1">
                                            Business Email
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            placeholder="Example: john@business.com"
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-slate-800 font-medium"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full bg-emerald-600 text-slate-950 py-6 rounded-2xl font-black uppercase italic text-lg flex items-center justify-center gap-4 shadow-2xl shadow-emerald-500/20 hover:bg-emerald-500 transition-all group disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
                                    >
                                        {isSubmitting ? 'ANALYZING...' : (
                                            <>
                                                Initialize Lock Protocol <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
                                            </>
                                        )}
                                    </button>
                                </form>
                            </div>
                        ) : (
                            <div className="p-20 text-center">
                                <motion.div
                                    initial={{ scale: 0, rotate: -90 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    transition={{ type: 'spring', damping: 15 }}
                                    className="w-24 h-24 bg-emerald-500 text-slate-950 rounded-[2rem] flex items-center justify-center mx-auto mb-10 shadow-2xl shadow-emerald-500/40"
                                >
                                    <Zap size={48} fill="currentColor" />
                                </motion.div>
                                <h3 className="text-4xl md:text-5xl font-black text-white uppercase italic tracking-tighter mb-6 leading-none">
                                    Protocol <span className="glow-text">Synchronized.</span>
                                </h3>
                                <p className="text-slate-500 text-lg font-medium mb-12 max-w-sm mx-auto">
                                    Your custom pricing is secured for 12 months. Deployment initialization starts now.
                                </p>
                                <div className="inline-flex items-center gap-3 px-6 py-3 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl font-mono text-xs text-emerald-400 font-bold uppercase tracking-widest animate-pulse">
                                    Targeting Response: 24h Window
                                </div>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default ROILockPopup;
