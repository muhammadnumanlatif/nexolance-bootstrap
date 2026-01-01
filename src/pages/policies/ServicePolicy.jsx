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
                            1. The Nexolance Engine
                        </h2>
                        <div className="space-y-4 text-slate-400 leading-relaxed">
                            <p>
                                Nexolance operates as a technical agency specializing in Search Engine Optimization (SEO), Local SEO Hubs, and Conversion Rate Optimization (CRO). By engaging our services, you (the "Client") agree to the deployment of our proprietary "Grit" execution model on your digital assets.
                            </p>
                            <p>
                                Engagement begins upon receipt of the initial deposit or first monthly retainer. The scope of work (SOW) is defined in your project proposal or invoice.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-black text-white mb-6 uppercase italic tracking-tighter flex items-center gap-3">
                            <Globe className="text-cyan-500" size={20} />
                            2. Algorithmic Variables
                        </h2>
                        <div className="space-y-4 text-slate-400 leading-relaxed">
                            <p>
                                While Nexolance utilizes professional engineering standards and white-hat SEO protocols, search behavior and indexing are controlled by third-party entities (Google, Microsoft, OpenAI).
                            </p>
                            <p className="bg-white/5 p-6 rounded-2xl border-l-4 border-cyan-500 italic">
                                "Nexolance does not guarantee specific ranking positions over fixed timeframes, as search algorithms are subject to autonomous shifts outside of agency control."
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-black text-white mb-6 uppercase italic tracking-tighter flex items-center gap-3">
                            <Lock className="text-slate-500" size={20} />
                            3. Intellectual Property
                        </h2>
                        <div className="space-y-4 text-slate-400 leading-relaxed">
                            <p>
                                All content, code, and technical schemas developed specifically for the Client's domain become the property of the Client upon full payment of all outstanding invoices. Nexolance retains ownership of its internal methodologies, reporting software, and pre-existing deployment frameworks.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-black text-white mb-6 uppercase italic tracking-tighter flex items-center gap-3">
                            <Gavel className="text-red-500" size={20} />
                            4. Kansas Governing Law
                        </h2>
                        <div className="space-y-4 text-slate-400 leading-relaxed">
                            <p>
                                This Agreement and any dispute or claim arising out of or in connection with it shall be governed by and construed in accordance with the laws of the <strong>State of Kansas, United States</strong>.
                            </p>
                            <p>
                                Both parties agree to submit to the exclusive jurisdiction of the courts located in Kansas for any legal proceedings related to this contract.
                            </p>
                        </div>
                    </section>
                </div>

                <div className="lg:col-span-4">
                    <div className="sticky top-32 space-y-6">
                        <div className="glass-card p-8 border-white/10 bg-slate-900/40">
                            <ShieldCheck className="text-emerald-500 mb-4" size={32} />
                            <h3 className="text-white font-bold mb-4 uppercase italic tracking-tighter">Compliance Notice</h3>
                            <ul className="space-y-3 text-xs text-slate-400">
                                <li className="flex gap-2">
                                    <span className="text-emerald-500">✔</span>
                                    Kansas Business Registry Compliant
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-emerald-500">✔</span>
                                    Data Ethics Protocol Active
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-emerald-500">✔</span>
                                    B2B Master Service Standard
                                </li>
                            </ul>
                        </div>

                        <div className="p-6 bg-cyan-500/10 rounded-2xl border border-cyan-500/20">
                            <p className="text-[10px] font-mono text-cyan-400 uppercase font-bold mb-2 tracking-widest">Support Line</p>
                            <p className="text-white font-bold text-sm">legal@nexolance.agency</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 opacity-50">
                <div className="text-[10px] font-mono uppercase tracking-widest text-slate-500 italic">
                    All rights reserved &copy; {new Date().getFullYear()} Nexolance Agency LLC.
                </div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-cyan-500 font-bold">
                    // SYSTEM_PROTOCOLS_ENFORCED
                </div>
            </div>
        </div>
    );
};

export default ServicePolicy;
