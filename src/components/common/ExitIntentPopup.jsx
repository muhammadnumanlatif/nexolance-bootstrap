import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Zap, ArrowRight, ShieldCheck } from 'lucide-react';

const ExitIntentPopup = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [hasShown, setHasShown] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '' });
    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        // Check if already shown in this session
        const shown = sessionStorage.getItem('exitIntentShown');
        if (shown) {
            setHasShown(true);
            return;
        }

        const handleMouseLeave = (e) => {
            // Trigger when mouse leaves from top of viewport
            if (e.clientY <= 0 && !hasShown) {
                setIsVisible(true);
                setHasShown(true);
                sessionStorage.setItem('exitIntentShown', 'true');
            }
        };

        document.addEventListener('mouseleave', handleMouseLeave);
        return () => document.removeEventListener('mouseleave', handleMouseLeave);
    }, [hasShown]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch('https://formspree.io/f/mzdzzvjw', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    source: 'Exit Intent Popup',
                    timestamp: new Date().toISOString()
                })
            });

            if (response.ok) {
                setIsSubmitted(true);
                setTimeout(() => {
                    setIsVisible(false);
                }, 2000);
            } else {
                console.error('Form submission failed');
                alert('Something went wrong. Please try again or contact us directly.');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            alert('Something went wrong. Please try again or contact us directly.');
        }
    };

    const handleClose = () => {
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[300]"
                        onClick={handleClose}
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-lg bg-slate-950 border border-emerald-500/30 rounded-3xl shadow-[0_0_100px_rgba(16,185,129,0.3)] z-[301] overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={handleClose}
                            className="absolute top-6 right-6 p-2 bg-white/5 border border-white/10 rounded-lg text-slate-500 hover:text-white hover:bg-white/10 transition-all z-10"
                        >
                            <X size={20} />
                        </button>

                        {!isSubmitted ? (
                            <div className="p-8 md:p-12">
                                {/* Header */}
                                <div className="mb-8">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-4">
                                        <Zap size={12} className="text-emerald-500" />
                                        <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest">WAIT_PROTOCOL_ACTIVE</span>
                                    </div>
                                    <h2 className="text-3xl md:text-4xl font-black text-white uppercase italic tracking-tighter leading-none mb-4">
                                        Before You <span className="glow-text">Leave...</span>
                                    </h2>
                                    <p className="text-slate-400 text-sm md:text-base italic leading-relaxed">
                                        Get your <span className="text-white font-bold">Free Kansas SEO Audit</span> in 60 seconds. We'll analyze your site and show you exactly where you're losing customers.
                                    </p>
                                </div>

                                {/* Trust Signals */}
                                <div className="grid grid-cols-3 gap-4 mb-8 p-4 bg-white/5 border border-white/10 rounded-2xl">
                                    <div className="text-center">
                                        <div className="text-2xl font-black text-emerald-500 mb-1">348+</div>
                                        <div className="text-[9px] font-mono text-slate-500 uppercase">Active Nodes</div>
                                    </div>
                                    <div className="text-center border-x border-white/10">
                                        <div className="text-2xl font-black text-emerald-500 mb-1">5.0★</div>
                                        <div className="text-[9px] font-mono text-slate-500 uppercase">Verified Rating</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-2xl font-black text-emerald-500 mb-1">47+</div>
                                        <div className="text-[9px] font-mono text-slate-500 uppercase">KS Businesses</div>
                                    </div>
                                </div>

                                {/* Form */}
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-2 px-2">
                                            Your Name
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
                                    <button
                                        type="submit"
                                        className="w-full bg-emerald-500 text-slate-950 py-5 rounded-2xl font-black uppercase italic text-sm flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:bg-emerald-400 transition-all group"
                                    >
                                        GET FREE AUDIT NOW
                                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </form>

                                {/* Footer Note */}
                                <div className="mt-6 flex items-center justify-center gap-2 text-[10px] font-mono text-slate-600 uppercase">
                                    <ShieldCheck size={12} className="text-emerald-500/50" />
                                    <span>No spam. Instant delivery. 100% free.</span>
                                </div>
                            </div>
                        ) : (
                            <div className="p-12 text-center">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="w-20 h-20 bg-emerald-500/20 border-2 border-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6"
                                >
                                    <ShieldCheck size={40} className="text-emerald-500" />
                                </motion.div>
                                <h3 className="text-2xl font-black text-white uppercase italic mb-3">
                                    AUDIT <span className="glow-text">INITIALIZED</span>
                                </h3>
                                <p className="text-slate-400 text-sm">
                                    Check your inbox in 60 seconds. We're analyzing your digital footprint now.
                                </p>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default ExitIntentPopup;
