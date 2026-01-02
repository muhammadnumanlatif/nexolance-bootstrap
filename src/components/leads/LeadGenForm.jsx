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
                alert('Handshake Initialized. Our Architects will contact you shortly.');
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
        <div className={`relative group ${className}`}>
            {/* Decorative Terminal Header */}
            <div className="flex items-center justify-between px-4 py-2 bg-slate-900/80 border-x border-t border-emerald-500/30 rounded-t-xl backdrop-blur-md">
                <div className="flex gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-red-500/50" />
                    <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                    <div className="w-2 h-2 rounded-full bg-emerald-500/50" />
                </div>
                <div className="text-[10px] font-mono text-emerald-500/60 uppercase tracking-[0.2em]">
                    Sync_Terminal.v3
                </div>
            </div>

            <form
                onSubmit={handleSubmit}
                className="glass-card !rounded-t-none p-4 md:p-6 space-y-3 md:space-y-4 border-emerald-500/20 relative overflow-hidden"
            >
                <AnimatePresence>
                    {isSubmitting && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md z-20 flex flex-col items-center justify-center"
                        >
                            <Zap className="text-emerald-500 w-12 h-12 animate-pulse mb-4" />
                            <div className="text-xs font-mono text-emerald-400 animate-pulse tracking-widest uppercase">
                                Encrypting Handshake...
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Grid for compact fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-[9px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                            <User size={10} /> Full Name
                        </label>
                        <input
                            type="text"
                            required
                            placeholder="John Doe"
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500/50 transition-colors"
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[9px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                            <Building2 size={10} /> Company
                        </label>
                        <input
                            type="text"
                            required
                            placeholder="Org Name"
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500/50 transition-colors"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-[9px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                        <Mail size={10} /> Business Email
                    </label>
                    <input
                        type="email"
                        required
                        placeholder="john@company.com"
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500/50 transition-colors"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                </div>

                <div className={`grid grid-cols-1 ${formData.service === 'local-seo' ? 'md:grid-cols-3' : 'md:grid-cols-2'} gap-4 transition-all duration-300`}>
                    <div className="space-y-1">
                        <label className="text-[9px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                            <Zap size={10} /> Service
                        </label>
                        <select
                            className="w-full bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-[10px] text-white focus:outline-none focus:border-emerald-500/50 transition-colors"
                            value={formData.service}
                            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        >
                            <option value="">Select Service</option>
                            {SERVICES.map(s => <option key={s.slug} value={s.slug}>{s.name}</option>)}
                        </select>
                    </div>

                    <AnimatePresence>
                        {formData.service === 'local-seo' && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="space-y-1"
                            >
                                <label className="text-[9px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                                    <ShieldCheck size={10} /> Industry
                                </label>
                                <select
                                    className="w-full bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-[10px] text-white focus:outline-none focus:border-emerald-500/50 transition-colors"
                                    value={formData.industry}
                                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                                >
                                    <option value="">Select Industry</option>
                                    {INDUSTRIES.map(i => <option key={i.slug} value={i.slug}>{i.name}</option>)}
                                </select>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="space-y-1">
                        <label className="text-[9px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                            <Globe size={10} /> Market Hub
                        </label>
                        <select
                            className="w-full bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-[10px] text-white focus:outline-none focus:border-emerald-500/50 transition-colors"
                            value={formData.city}
                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        >
                            <option value="">All Regions</option>
                            {LOCATIONS.map(l => <option key={l.slug} value={l.slug}>{l.name}</option>)}
                        </select>
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-[9px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                        <MessageSquare size={10} /> Message / Requirements
                    </label>
                    <textarea
                        rows="2"
                        placeholder="Briefly describe your growth goals..."
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500/50 transition-colors resize-none"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    ></textarea>
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full glass-button !bg-emerald-600 hover:!bg-emerald-500 border-none py-3 flex items-center justify-center gap-2 relative overflow-hidden group/btn mt-2"
                >
                    <span className="relative z-10 text-[10px] font-mono font-bold tracking-[0.2em]">{`> INITIALIZE GROWTH_`}</span>
                    <ChevronRight size={14} className="relative z-10 group-hover/btn:translate-x-1 transition-transform" />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
                </button>

                <div className="pt-2 flex items-center justify-center gap-4 border-t border-white/5 opacity-30 grayscale">
                    <div className="text-[7px] font-mono text-slate-500 uppercase">E2E Encrypted</div>
                    <div className="text-[7px] font-mono text-slate-500 uppercase">Secure Handshake</div>
                </div>
            </form>
        </div>
    );
};

export default LeadGenForm;
