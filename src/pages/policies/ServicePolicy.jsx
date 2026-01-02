import React from 'react';
import MetaHead from '../../components/seo/MetaHead';
import { motion } from 'framer-motion';
import { Book, ShieldCheck, Zap, Globe, Lock, Gavel } from 'lucide-react';

const ServicePolicy = () => {
    return (
        <div className="pt-32 pb-20 px-6 max-w-5xl mx-auto">
            <MetaHead
                title="Service Policy & Terms | Nexolance Agency"
                description="Official terms of service and engagement protocols for Nexolance Agency clients."
                path="/policies/service"
            />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-12 border-b border-white/10 pb-12"
            >
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center border border-cyan-500/20">
                        <Book className="text-cyan-500" size={24} />
                    </div>
                    <h1 className="text-4xl font-black text-white italic tracking-tighter uppercase">Service Policy</h1>
                </div>
                <p className="text-slate-400 font-mono text-sm tracking-widest uppercase mb-8">Nexolance Agency | Global Terms of Engagement v2.1</p>

                <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                        <p className="text-[10px] font-mono text-cyan-500 uppercase font-bold mb-1">Jurisdiction</p>
                        <p className="text-white font-bold text-xs uppercase tracking-tighter">Kansas, United States</p>
                    </div>
                    <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                        <p className="text-[10px] font-mono text-emerald-500 uppercase font-bold mb-1">Target Market</p>
                        <p className="text-white font-bold text-xs uppercase tracking-tighter">B2B / SaaS / E-Commerce</p>
                    </div>
                    <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                        <p className="text-[10px] font-mono text-slate-500 uppercase font-bold mb-1">Effective Date</p>
                        <p className="text-white font-bold text-xs uppercase tracking-tighter">{new Date().getFullYear()} Deployment Cycle</p>
                    </div>
                </div>
            </motion.div>

            <div className="grid lg:grid-cols-12 gap-12">
                <div className="lg:col-span-8 space-y-12">
                    <section>
                        <h2 className="text-2xl font-black text-white mb-6 uppercase italic tracking-tighter flex items-center gap-3">
                            <Zap className="text-emerald-500" size={20} />
                            1. How We Work
                        </h2>
                        <div className="space-y-4 text-slate-400 leading-relaxed">
                            <p>
                                Nexolance helps businesses expert digital marketing, SEO, and website optimization. When you hire us, you agree to let us use our proven strategies to improve your online presence.
                            </p>
                            <p>
                                Work begins as soon as we receive your deposit or first payment. The specific details of what we will do for you are outlined in your invoice or project proposal.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-black text-white mb-6 uppercase italic tracking-tighter flex items-center gap-3">
                            <Globe className="text-cyan-500" size={20} />
                            2. Search Engine Changes
                        </h2>
                        <div className="space-y-4 text-slate-400 leading-relaxed">
                            <p>
                                We use safe, professional methods to help you rank. However, Google and other search engines change their rules often. We do not control these changes.
                            </p>
                            <p className="bg-white/5 p-6 rounded-2xl border-l-4 border-cyan-500 italic">
                                "Because search engines change constantly, no agency can guarantee a specific spot on Google forever. We promise to do our best to get you the best results possible."
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-black text-white mb-6 uppercase italic tracking-tighter flex items-center gap-3">
                            <Lock className="text-slate-500" size={20} />
                            3. Ownership of Work
                        </h2>
                        <div className="space-y-4 text-slate-400 leading-relaxed">
                            <p>
                                Once you have paid all your invoices in full, everything we created specifically for your business (like your website content and design) belongs to you.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-black text-white mb-6 uppercase italic tracking-tighter flex items-center gap-3">
                            <Gavel className="text-red-500" size={20} />
                            4. Legal Jurisdiction
                        </h2>
                        <div className="space-y-4 text-slate-400 leading-relaxed">
                            <p>
                                This agreement is governed by the laws of the <strong>State of Kansas</strong>. Any legal questions or disputes will be handled in Kansas courts.
                            </p>
                        </div>
                    </section>
                </div>

                <div className="lg:col-span-4">
                    <div className="sticky top-32 space-y-6">
                        <div className="glass-card p-8 border-white/10 bg-slate-900/40">
                            <ShieldCheck className="text-emerald-500 mb-4" size={32} />
                            <h3 className="text-white font-bold mb-4 uppercase italic tracking-tighter">Our Promise</h3>
                            <ul className="space-y-3 text-xs text-slate-400">
                                <li className="flex gap-2">
                                    <span className="text-emerald-500">✔</span>
                                    Registered Kansas Business
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-emerald-500">✔</span>
                                    Ethical Data Practices
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-emerald-500">✔</span>
                                    Professional Standards
                                </li>
                            </ul>
                        </div>

                        <div className="p-6 bg-cyan-500/10 rounded-2xl border border-cyan-500/20">
                            <p className="text-[10px] font-mono text-cyan-400 uppercase font-bold mb-2 tracking-widest">Support Line</p>
                            <p className="text-white font-bold text-sm">contact@nexolance.agency</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 opacity-50">
                <div className="text-[10px] font-mono uppercase tracking-widest text-slate-500 italic">
                    All rights reserved &copy; {new Date().getFullYear()} Nexolance Agency LLC.
                </div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-cyan-500 font-bold">
                    OFFICIAL TERMS
                </div>
            </div>
        </div>
    );
};

export default ServicePolicy;
