
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, TrendingUp, Users, DollarSign, ArrowRight } from 'lucide-react';
import MetaHead from '../components/seo/MetaHead';

const GrowthSimulator = () => {
    const [inputs, setInputs] = useState({
        revenue: 500000,
        target: 1000000,
        avgValue: 2000,
        industry: 'Service'
    });

    const [result, setResult] = useState(null);

    const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

    const calculateGrowth = () => {
        // Simple heuristic model for simulation
        const gap = inputs.target - inputs.revenue;
        const clientsNeeded = Math.ceil(gap / inputs.avgValue);
        // Assuming 2% conversion rate from traffic to client (standard B2B)
        const trafficNeeded = Math.ceil(clientsNeeded / 0.02);

        setResult({
            gap,
            clientsNeeded,
            trafficNeeded,
            monthlyTraffic: Math.ceil(trafficNeeded / 12)
        });
    };

    return (
        <div className="pt-32 pb-20 px-6 min-h-screen">
            <MetaHead
                title="Kansas Business Growth Simulator | Forecast 2026"
                description="Interactive calculator to forecast your revenue growth and digital traffic needs for the Kansas market."
                path="/growth-simulator"
            />

            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6"
                    >
                        <Calculator size={14} className="text-purple-500" />
                        <span className="text-[10px] font-mono font-bold text-purple-500 uppercase tracking-widest">Forecasting Engine</span>
                    </motion.div>
                    <h1 className="fluid-h2 text-white italic tracking-tighter mb-4">
                        Simulate Your <span className="text-purple-500">2026 Growth.</span>
                    </h1>
                    <p className="text-slate-400">Data-driven projections for the Kansas City market.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* INPUTS */}
                    <div className="glass-card p-8 border-purple-500/20">
                        <div className="space-y-6">
                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Current Annual Revenue</label>
                                <div className="relative">
                                    <DollarSign size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input
                                        type="number"
                                        value={inputs.revenue}
                                        onChange={e => setInputs({ ...inputs, revenue: parseInt(e.target.value) })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:border-purple-500/50 outline-none transition-all"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">2026 Revenue Goal</label>
                                <div className="relative">
                                    <DollarSign size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-500" />
                                    <input
                                        type="number"
                                        value={inputs.target}
                                        onChange={e => setInputs({ ...inputs, target: parseInt(e.target.value) })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:border-purple-500/50 outline-none transition-all"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Avg. Client Value (LTV)</label>
                                <div className="relative">
                                    <DollarSign size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input
                                        type="number"
                                        value={inputs.avgValue}
                                        onChange={e => setInputs({ ...inputs, avgValue: parseInt(e.target.value) })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:border-purple-500/50 outline-none transition-all"
                                    />
                                </div>
                            </div>

                            <button
                                onClick={calculateGrowth}
                                className="w-full py-4 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl uppercase tracking-widest transition-all flex items-center justify-center gap-2"
                            >
                                <TrendingUp size={18} /> Run Simulation
                            </button>
                        </div>
                    </div>

                    {/* OUTPUTS */}
                    <div className="relative min-h-[400px]">
                        <AnimatePresence mode="wait">
                            {!result ? (
                                <motion.div
                                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                    className="absolute inset-0 flex items-center justify-center text-slate-600 font-mono text-sm uppercase tracking-widest text-center"
                                >
                                    <div>
                                        <Calculator size={48} className="mx-auto mb-4 opacity-20" />
                                        Waiting for Input Data...
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="glass-card p-8 border-purple-500/30 h-full flex flex-col"
                                >
                                    <h3 className="text-white font-bold mb-6 pb-6 border-b border-white/10">Growth Blueprint</h3>

                                    <div className="space-y-8 flex-grow">
                                        <div>
                                            <div className="text-slate-400 text-xs uppercase tracking-widest mb-1">Revenue Gap</div>
                                            <div className="text-3xl font-black text-white">{formatCurrency(result.gap)}</div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                                                <div className="text-purple-400 text-[10px] uppercase tracking-widest mb-2">New Clients Needed</div>
                                                <div className="text-2xl font-bold text-white flex items-center gap-2">
                                                    <Users size={18} /> {result.clientsNeeded}
                                                </div>
                                            </div>
                                            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                                                <div className="text-purple-400 text-[10px] uppercase tracking-widest mb-2">Monthly Traffic Req.</div>
                                                <div className="text-2xl font-bold text-white flex items-center gap-2">
                                                    <TrendingUp size={18} /> {result.monthlyTraffic.toLocaleString()}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl">
                                            <p className="text-sm text-slate-300 leading-relaxed">
                                                To bridge a <strong>{formatCurrency(result.gap)}</strong> gap, your website needs to generate <strong>{result.monthlyTraffic}</strong> qualified visitors/mo converting at 2%.
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GrowthSimulator;
