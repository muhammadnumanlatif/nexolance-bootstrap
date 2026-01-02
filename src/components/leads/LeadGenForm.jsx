import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Building2, User, Mail, MessageSquare, ShieldCheck, Zap, ChevronRight } from 'lucide-react';
import { INDUSTRIES, SERVICES, LOCATIONS } from '../../data/matrixData';
import { useBreadcrumbParser } from '../../hooks/useBreadcrumbParser';

const LeadGenForm = ({ className = "" }) => {
    const { city: autoCity, service: autoService, industry: autoIndustry } = useBreadcrumbParser();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        fullName: '',
        company: '',
        email: '',
        city: autoCity?.slug || '',
        service: autoService?.slug || '',
        industry: autoIndustry?.slug || '',
        message: ''
    });

    // Sync with URL context if user navigates
    useEffect(() => {
        const hasChanges = (autoCity && autoCity.slug !== formData.city) ||
            (autoService && autoService.slug !== formData.service) ||
            (autoIndustry && autoIndustry.slug !== formData.industry);

        if (hasChanges) {
            setFormData(prev => ({
                ...prev,
                city: autoCity?.slug || prev.city,
                service: autoService?.slug || prev.service,
                industry: autoIndustry?.slug || prev.industry
            }));
        }
    }, [autoCity, autoService, autoIndustry, formData.city, formData.service, formData.industry]);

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
                    fullName: formData.fullName,
                    company: formData.company,
                    email: formData.email,
                    city: formData.city,
                    service: formData.service,
                    industry: formData.industry,
                    message: formData.message,
                    source: 'Lead Gen Form',
                    timestamp: new Date().toISOString()
                })
            });

            if (response.ok) {
                setIsSubmitting(false);
                alert('Request Received. We will contact you shortly.');
                // Reset form
                setFormData({
                    fullName: '',
                    company: '',
                    email: '',
                    city: autoCity?.slug || '',
                    service: autoService?.slug || '',
                    industry: autoIndustry?.slug || '',
                    message: ''
                });
            } else {
                setIsSubmitting(false);
                alert('Something went wrong. Please try again or contact us directly at +1 816-367-9231');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            setIsSubmitting(false);
            alert('Something went wrong. Please try again or contact us directly at +1 816-367-9231');
        }
    };

    return (
        <div className={`relative ${className}`}>
            {/* Mission Control Header */}
            <div className="flex items-center justify-between px-6 py-3 bg-slate-950/80 border-x border-t border-white/5 rounded-t-3xl backdrop-blur-xl">
                <div className="flex items-center gap-4">
                    <div className="flex gap-1.5 grayscale opacity-50">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                        <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    </div>
                </div>
                <div className="text-[9px] font-mono text-emerald-500 font-bold uppercase tracking-[0.3em]">
                    Get Started
                </div>
            </div>

            <form
                onSubmit={handleSubmit}
                className="glass-card !rounded-t-none p-6 md:p-10 space-y-6 border-white/5 relative overflow-hidden"
            >
                <AnimatePresence>
                    {isSubmitting && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-slate-950/90 backdrop-blur-2xl z-20 flex flex-col items-center justify-center"
                        >
                            <div className="relative w-20 h-20 mb-6">
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-0 border-t-2 border-emerald-500 rounded-full"
                                />
                                <Zap className="text-emerald-500 w-8 h-8 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                            </div>
                            <div className="text-[10px] font-mono text-emerald-400 animate-pulse tracking-[0.4em] uppercase font-bold">
                                Sending...
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Input Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label htmlFor="lead-fullname" className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold flex items-center gap-2 px-1">
                            <User size={12} className="text-emerald-500/50" /> Name
                        </label>
                        <input
                            id="lead-fullname"
                            type="text"
                            required
                            placeholder="Your full name"
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white placeholder:text-slate-700 focus:outline-none focus:border-emerald-500/40 transition-all focus:bg-white/[0.07]"
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="lead-company" className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold flex items-center gap-2 px-1">
                            <Building2 size={12} className="text-emerald-500/50" /> Company
                        </label>
                        <input
                            id="lead-company"
                            type="text"
                            required
                            placeholder="Company name"
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white placeholder:text-slate-700 focus:outline-none focus:border-emerald-500/40 transition-all focus:bg-white/[0.07]"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label htmlFor="lead-email" className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold flex items-center gap-2 px-1">
                        <Mail size={12} className="text-emerald-500/50" /> Email
                    </label>
                    <input
                        id="lead-email"
                        type="email"
                        required
                        placeholder="Work email address"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white placeholder:text-slate-700 focus:outline-none focus:border-emerald-500/40 transition-all focus:bg-white/[0.07]"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                </div>

                {/* Service Selections */}
                <div className={`grid grid-cols-1 ${formData.service === 'local-seo' ? 'md:grid-cols-2' : 'md:grid-cols-2'} gap-6`}>
                    <div className="space-y-2">
                        <label htmlFor="lead-service" className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold flex items-center gap-2 px-1">
                            <Zap size={12} className="text-emerald-500/50" /> Service
                        </label>
                        <select
                            id="lead-service"
                            className="w-full bg-slate-900 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white focus:outline-none focus:border-emerald-500/40 transition-all appearance-none cursor-pointer"
                            value={formData.service}
                            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        >
                            <option value="">Select Service</option>
                            {SERVICES.map(s => <option key={s.slug} value={s.slug}>{s.name}</option>)}
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="lead-city" className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold flex items-center gap-2 px-1">
                            <Globe size={12} className="text-emerald-500/50" /> City
                        </label>
                        <select
                            id="lead-city"
                            className="w-full bg-slate-900 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white focus:outline-none focus:border-emerald-500/40 transition-all appearance-none cursor-pointer"
                            value={formData.city}
                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        >
                            <option value="">Select City</option>
                            {LOCATIONS.map(l => <option key={l.slug} value={l.slug}>{l.name}</option>)}
                        </select>
                    </div>
                </div>

                <div className="space-y-2">
                    <label htmlFor="lead-message" className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold flex items-center gap-2 px-1">
                        <MessageSquare size={12} className="text-emerald-500/50" /> Message
                    </label>
                    <textarea
                        id="lead-message"
                        rows="3"
                        placeholder="Tell us about your project..."
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white placeholder:text-slate-700 focus:outline-none focus:border-emerald-500/40 transition-all resize-none focus:bg-white/[0.07]"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    ></textarea>
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full glass-button !bg-emerald-600 hover:!bg-emerald-500 !py-5 flex items-center justify-center gap-4 group/btn mt-4 active:scale-[0.98] transition-all"
                >
                    <span className="font-black italic uppercase tracking-tighter text-base">Start Project</span>
                    <ChevronRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>

                <div className="pt-6 flex items-center justify-center gap-6 border-t border-white/5">
                    <div className="flex items-center gap-2 opacity-30">
                        <ShieldCheck size={12} className="text-emerald-500" />
                        <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest font-bold">Secure Form</span>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default LeadGenForm;
