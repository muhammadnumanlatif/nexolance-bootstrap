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
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-2xl bg-slate-950 border border-emerald-500/30 rounded-3xl shadow-[0_0_100px_rgba(16,185,129,0.3)] z-[301] overflow-hidden max-h-[90vh] overflow-y-auto custom-scrollbar"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 p-2 bg-white/5 border border-white/10 rounded-lg text-slate-500 hover:text-white hover:bg-white/10 transition-all z-10"
                        >
                            <X size={20} />
                        </button>

                        {!isSubmitted ? (
                            <div className="p-8 md:p-12">
                                {/* Header */}
                                <div className="mb-8">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-4">
                                        <Lock size={12} className="text-emerald-500" />
                                        <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest">
                                            LOCK_RATE_PROTOCOL
                                        </span>
                                    </div>
                                    <h2 className="text-3xl md:text-4xl font-black text-white uppercase italic tracking-tighter leading-none mb-4">
                                        Secure Your <span className="glow-text">Growth Rate</span>
                                    </h2>
                                    <p className="text-slate-400 text-sm md:text-base italic leading-relaxed">
                                        Lock in your custom pricing for 12 months. Our team will contact you within 24 hours to initialize deployment.
                                    </p>
                                </div>

                                {/* Quote Summary */}
                                <div className="grid grid-cols-2 gap-4 mb-8 p-6 bg-white/5 border border-white/10 rounded-2xl">
                                    <div>
                                        <div className="text-[9px] font-mono text-slate-500 uppercase mb-1">Configuration</div>
                                        <div className="text-sm text-white font-bold">
                                            {quoteData.city?.name} • {quoteData.service?.name}
                                            {quoteData.industry && ` • ${quoteData.industry.name}`}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-[9px] font-mono text-slate-500 uppercase mb-1">Monthly Investment</div>
                                        <div className="text-2xl font-black text-emerald-500">
                                            ${quoteData.price?.toLocaleString()}
                                        </div>
                                    </div>
                                    <div className="col-span-2 pt-4 border-t border-white/10">
                                        <div className="text-[9px] font-mono text-slate-500 uppercase mb-1">Projected Monthly ROI</div>
                                        <div className="text-lg font-black text-emerald-400">
                                            ${quoteData.roiMin?.toLocaleString()} - ${quoteData.roiMax?.toLocaleString()}
                                        </div>
                                    </div>
                                </div>

                                {/* Form */}
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-2 px-2">
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            placeholder="John Smith"
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-slate-700"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-2 px-2">
                                            Business Email
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            placeholder="john@business.com"
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-slate-700"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-2 px-2">
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            required
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            placeholder="+1 (816) 555-0123"
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-slate-700"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full bg-emerald-500 text-slate-950 py-5 rounded-2xl font-black uppercase italic text-sm flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:bg-emerald-400 transition-all group disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isSubmitting ? 'LOCKING RATE...' : 'LOCK MY RATE NOW'}
                                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </form>

                                {/* Footer Note */}
                                <div className="mt-6 flex items-center justify-center gap-2 text-[10px] font-mono text-slate-600 uppercase">
                                    <ShieldCheck size={12} className="text-emerald-500/50" />
                                    <span>Rate locked for 12 months. No hidden fees.</span>
                                </div>
                            </div>
                        ) : (
                            <div className="p-12 text-center">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="w-20 h-20 bg-emerald-500/20 border-2 border-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6"
                                >
                                    <Zap size={40} className="text-emerald-500" />
                                </motion.div>
                                <h3 className="text-2xl font-black text-white uppercase italic mb-3">
                                    RATE <span className="glow-text">LOCKED</span>
                                </h3>
                                <p className="text-slate-400 text-sm mb-2">
                                    Your custom pricing is secured for 12 months.
                                </p>
                                <p className="text-emerald-500 text-xs font-mono">
                                    Our team will contact you within 24 hours to initialize deployment.
                                </p>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default ROILockPopup;
