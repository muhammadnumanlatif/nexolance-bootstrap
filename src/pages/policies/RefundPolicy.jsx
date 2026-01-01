import React from 'react';
import MetaHead from '../../components/seo/MetaHead';
import { motion } from 'framer-motion';
import { ShieldAlert, CheckCircle2, FileText, Scale } from 'lucide-react';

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
                        <h2 className="text-xl font-bold text-white uppercase italic tracking-tighter">Core Delivery Logic</h2>
                    </div>
                    <div className="space-y-4 text-slate-300 leading-relaxed text-lg">
                        <p className="text-2xl font-black text-white italic uppercase tracking-tighter mb-4">
                            "Work Executed is Value Delivered."
                        </p>
                        <p>
                            Due to the intangible and labor-intensive nature of digital technical services (SEO Engine Deployment, Architecture, and CRO Engineering), Nexolance operates on a performance-and-effort basis. Unlike physical products, digital services involve immediate resource allocation and proprietary methodology deployment.
                        </p>
                    </div>
                </section>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="glass-card p-8 border-white/5 bg-slate-900/40">
                        <h3 className="text-white font-bold mb-4 flex items-center gap-2 uppercase tracking-tighter italic">
                            <CheckCircle2 size={16} className="text-emerald-500" />
                            1. Milestone Finality
                        </h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Payment for any specific project milestone is deemed earned upon delivery of the associated work. Once a milestone is "confirmed" or "accepted" (either through explicit written approval or continued use of the configuration), it is considered final and non-refundable.
                        </p>
                    </div>

                    <div className="glass-card p-8 border-white/5 bg-slate-900/40">
                        <h3 className="text-white font-bold mb-4 flex items-center gap-2 uppercase tracking-tighter italic">
                            <Zap size={16} className="text-cyan-500" />
                            2. Project Initiation
                        </h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Setup fees and initial project deposits are used for immediate infrastructure provisioning, manual code audits, and strategy development. These costs are non-refundable once the project kickoff phase has commenced, regardless of subsequent client-led cancellation.
                        </p>
                    </div>

                    <div className="glass-card p-8 border-white/5 bg-slate-900/40">
                        <h3 className="text-white font-bold mb-4 flex items-center gap-2 uppercase tracking-tighter italic">
                            <FileText size={16} className="text-blue-500" />
                            3. Monthly Retainers
                        </h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            SEO is a continuity-based engine. Hours committed to technical analysis, link acquisition, and content optimization during an active billing cycle are non-reversible. We do not provide pro-rated refunds for cancellations made mid-cycle.
                        </p>
                    </div>

                    <div className="glass-card p-8 border-white/5 bg-slate-900/40">
                        <h3 className="text-white font-bold mb-4 flex items-center gap-2 uppercase tracking-tighter italic">
                            <ShieldAlert size={16} className="text-red-500" />
                            4. Third-Party Costs
                        </h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Any fees paid to third-party providers (Hosting, API keys, Premium Plugins, or Ad-Spend) managed through Nexolance are subject to those providers' own refund policies and are typically 100% non-refundable once purchased.
                        </p>
                    </div>
                </div>

                <section className="glass-card p-8 border-white/5 text-slate-400 text-sm leading-relaxed">
                    <h2 className="text-white font-bold mb-6 uppercase tracking-tighter italic flex items-center gap-2">
                        <Scale size={18} className="text-slate-400" />
                        5. Mutual Termination & Dispute Resolution
                    </h2>
                    <div className="space-y-4">
                        <p>
                            In exceptional cases where a project is terminated by mutual agreement prior to milestone completion, a partial refund may be issued at the sole discretion of the Nexolance Billing Department, calculated based on the subtractive value of hours remaining in the phase.
                        </p>
                        <p className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400">
                            <strong>Notice on Chargebacks:</strong> Initiating an unauthorized chargeback through a credit card provider or bank before attempting the official dispute resolution process is a violation of these terms. Nexolance reserves the right to suspend all active service deployments and report such actions to credit monitoring agencies.
                        </p>
                        <p>
                            Nexolance Agency operates under the commercial regulations of the State of Kansas. All disputes must be logged with <strong>billing@nexolance.agency</strong> within 7 days of the billing event.
                        </p>
                    </div>
                </section>

                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 opacity-50">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-slate-500">
                        Rev: RP.2026.KS.V2 | Stamped: {new Date().toLocaleDateString()}
                    </div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-emerald-500 font-bold">
                        // SECURE_COMPLIANCE_SYNCED
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RefundPolicy;
