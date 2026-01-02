
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, FileText, Download, CheckCircle } from 'lucide-react';
import MetaHead from '../components/seo/MetaHead';

const TheVault = () => {
    const [email, setEmail] = useState('');
    const [unlocked, setUnlocked] = useState(false);

    const handleUnlock = (e) => {
        e.preventDefault();
        if (email.includes('@')) {
            setUnlocked(true);
            // In real app, send to CRM (Mailchimp/Hubspot)
        }
    };

    return (
        <div className="pt-32 pb-20 px-6 min-h-screen">
            <MetaHead
                title="The Vault | Premium Kansas Marketing Resources"
                description="Exclusive access to whitepapers, checklists, and the 2026 World Cup Business Prep Guide."
                path="/vault"
            />

            <div className="max-w-4xl mx-auto text-center mb-16">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 mb-6">
                    <Lock size={14} className="text-amber-500" />
                    <span className="text-[10px] font-mono font-bold text-amber-500 uppercase tracking-widest">Restricted Access</span>
                </div>
                <h1 className="fluid-h1 text-white italic tracking-tighter mb-4">
                    The Growth <span className="text-amber-500">Vault.</span>
                </h1>
                <p className="text-slate-400 max-w-xl mx-auto">
                    Advanced strategies, whitepapers, and forecasting tools for the serious Kansas executive.
                </p>
            </div>

            <div className="max-w-xl mx-auto">
                <div className="glass-card p-1 border-amber-500/30">
                    <div className="bg-slate-900/50 rounded-2xl p-8 relative overflow-hidden">

                        {!unlocked ? (
                            <form onSubmit={handleUnlock} className="relative z-10 text-center">
                                <div className="w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-amber-500/20">
                                    <Lock size={32} className="text-amber-500" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">Unlock Premium Assets</h3>
                                <p className="text-slate-400 text-sm mb-8">Enter your work email to access the 2026 World Cup Prep Guide.</p>

                                <input
                                    type="email"
                                    required
                                    placeholder="Enter your business email..."
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-slate-800 border border-white/10 rounded-xl py-3 px-4 text-white focus:border-amber-500/50 outline-none mb-4 text-center"
                                />
                                <button className="w-full py-4 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl uppercase tracking-widest transition-all">
                                    Unlock Access
                                </button>
                            </form>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                className="relative z-10"
                            >
                                <div className="flex items-center justify-center gap-2 text-emerald-400 font-bold uppercase tracking-widest mb-8">
                                    <CheckCircle size={16} /> Access Granted
                                </div>

                                <div className="space-y-4">
                                    {/* Asset 1 */}
                                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:border-amber-500/30 transition-all cursor-pointer group">
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 bg-red-500/10 rounded-lg text-red-500"><FileText size={24} /></div>
                                            <div className="text-left">
                                                <div className="text-white font-bold group-hover:text-amber-500 transition-colors">2026 World Cup Playbook</div>
                                                <div className="text-[10px] text-slate-500 uppercase tracking-wide">PDF • 4.2 MB</div>
                                            </div>
                                        </div>
                                        <Download size={20} className="text-slate-500 group-hover:text-white" />
                                    </div>

                                    {/* Asset 2 */}
                                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:border-amber-500/30 transition-all cursor-pointer group">
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 bg-blue-500/10 rounded-lg text-blue-500"><FileText size={24} /></div>
                                            <div className="text-left">
                                                <div className="text-white font-bold group-hover:text-amber-500 transition-colors">B2B Manufacturing SEO Checklist</div>
                                                <div className="text-[10px] text-slate-500 uppercase tracking-wide">PDF • 1.8 MB</div>
                                            </div>
                                        </div>
                                        <Download size={20} className="text-slate-500 group-hover:text-white" />
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TheVault;
