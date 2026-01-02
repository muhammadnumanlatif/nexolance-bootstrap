import React from 'react';
import MetaHead from '../../components/seo/MetaHead';
import { motion } from 'framer-motion';
import { ShieldAlert, CheckCircle2, FileText, Scale, Zap } from 'lucide-react';

const RefundPolicy = () => {
    return (
        <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
            <MetaHead
                title="Refund Policy | Nexolance Agency"
                description="Our comprehensive refund and return policy for digital services under Kansas law."
                path="/policies/refund"
            />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-12"
            >
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center border border-emerald-500/20">
                        <Scale className="text-emerald-500" size={24} />
                    </div>
                    <h1 className="text-4xl font-black text-white italic tracking-tighter uppercase">Refund Policy</h1>
                </div>
                <p className="text-slate-400 font-mono text-sm tracking-widest uppercase">Nexolance Agency | Kansas Compliance Unit</p>
            </motion.div>

            <div className="space-y-8">
                <section className="glass-card p-8 border-emerald-500/20 bg-emerald-500/5">
                    <div className="flex items-center gap-3 mb-6">
                        <ShieldAlert className="text-emerald-400" size={20} />
                        <h2 className="text-xl font-bold text-white uppercase italic tracking-tighter">Our Refund Policy</h2>
                    </div>
                    <div className="space-y-4 text-slate-300 leading-relaxed text-lg">
                        <p className="text-2xl font-black text-white italic uppercase tracking-tighter mb-4">
                            Paying for Time and Expertise.
                        </p>
                        <p>
                            Digital marketing services like SEO and website building are labor-intensive. Unlike buying a physical product, you are paying for our time, expertise, and the tools we use to grow your business. Because of this, our refund policy reflects the work we put in.
                        </p>
                    </div>
                </section>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="glass-card p-8 border-white/5 bg-slate-900/40">
                        <h3 className="text-white font-bold mb-4 flex items-center gap-2 uppercase tracking-tighter italic">
                            <CheckCircle2 size={16} className="text-emerald-500" />
                            1. Completed Work
                        </h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Once a specific part of the project is finished and delivered to you, it is non-refundable. If you approve a milestone or continue to use the work we provided, consider that portion of the project complete.
                        </p>
                    </div>

                    <div className="glass-card p-8 border-white/5 bg-slate-900/40">
                        <h3 className="text-white font-bold mb-4 flex items-center gap-2 uppercase tracking-tighter italic">
                            <Zap size={16} className="text-cyan-500" />
                            2. Starting Costs
                        </h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Setup fees and initial deposits cover the immediate costs of setting up your project, including research and planning. Once we start working on your project, these initial fees are non-refundable.
                        </p>
                    </div>

                    <div className="glass-card p-8 border-white/5 bg-slate-900/40">
                        <h3 className="text-white font-bold mb-4 flex items-center gap-2 uppercase tracking-tighter italic">
                            <FileText size={16} className="text-blue-500" />
                            3. Monthly Services
                        </h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            SEO is an ongoing service. We do not offer refunds for the current month's work if you decide to cancel mid-month, as the work for that period has already been scheduled or performed.
                        </p>
                    </div>

                    <div className="glass-card p-8 border-white/5 bg-slate-900/40">
                        <h3 className="text-white font-bold mb-4 flex items-center gap-2 uppercase tracking-tighter italic">
                            <ShieldAlert size={16} className="text-red-500" />
                            4. Third-Party Fees
                        </h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Any money paid to other companies (like web hosting, software subscriptions, or ad spend) cannot be refunded by us. These are subject to the refund policies of those specific companies.
                        </p>
                    </div>
                </div>

                <section className="glass-card p-8 border-white/5 text-slate-400 text-sm leading-relaxed">
                    <h2 className="text-white font-bold mb-6 uppercase tracking-tighter italic flex items-center gap-2">
                        <Scale size={18} className="text-slate-400" />
                        5. Cancelling & Disputes
                    </h2>
                    <div className="space-y-4">
                        <p>
                            If we mutually agree to stop a project before it's finished, we may offer a partial refund based on the work remaining, but this is decided on a case-by-case basis.
                        </p>
                        <p className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400">
                            <strong>Important:</strong> Please contact us first if you have an issue. Initiating a chargeback with your bank without talking to us first violates these terms and may result in immediate service suspension.
                        </p>
                        <p>
                            Nexolance Agency operates under the commercial regulations of the State of Kansas. All disputes must be logged with <strong>contact@nexolance.agency</strong> within 7 days of the billing event.
                        </p>
                    </div>
                </section>

                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 opacity-50">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-slate-500">
                        Updated: {new Date().toLocaleDateString()}
                    </div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-emerald-500 font-bold">
                        SECURE TRANSACTIONS
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RefundPolicy;
