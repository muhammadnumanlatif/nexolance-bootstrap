'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function GrowthSimulator() {
    const [traffic, setTraffic] = useState(1000);
    const [conversionRate, setConversionRate] = useState(2);
    const [customerValue, setCustomerValue] = useState(500);

    const currentRevenue = Math.round(traffic * (conversionRate / 100) * customerValue);
    const potentialRevenue = Math.round(currentRevenue * 1.5); // Assume 50% growth
    const difference = potentialRevenue - currentRevenue;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
        >
            <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Growth Simulator</h3>
                <p className="text-gray-500">See your potential revenue with optimized SEO</p>
            </div>

            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Monthly Traffic: <span className="text-primary font-bold">{traffic.toLocaleString()}</span>
                    </label>
                    <input
                        type="range"
                        min="100"
                        max="50000"
                        step="100"
                        value={traffic}
                        onChange={(e) => setTraffic(Number(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Conversion Rate: <span className="text-primary font-bold">{conversionRate}%</span>
                    </label>
                    <input
                        type="range"
                        min="0.1"
                        max="10"
                        step="0.1"
                        value={conversionRate}
                        onChange={(e) => setConversionRate(Number(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Avg. Customer Value: <span className="text-primary font-bold">${customerValue}</span>
                    </label>
                    <input
                        type="range"
                        min="50"
                        max="5000"
                        step="50"
                        value={customerValue}
                        onChange={(e) => setCustomerValue(Number(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                </div>
            </div>

            <div className="mt-8 p-6 bg-slate-50 rounded-xl border border-slate-200">
                <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wide">Current Monthly Revenue</p>
                        <p className="text-xl font-bold text-gray-600">${currentRevenue.toLocaleString()}</p>
                    </div>
                    <div>
                        <p className="text-xs text-accent uppercase tracking-wide font-bold">Potential w/ Nexolance</p>
                        <p className="text-2xl font-bold text-primary">${potentialRevenue.toLocaleString()}</p>
                    </div>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-200 text-center">
                    <p className="text-sm text-gray-600">
                        You could be missing out on <span className="font-bold text-green-600">+${difference.toLocaleString()}</span> per month.
                    </p>
                </div>
            </div>

            <div className="mt-6">
                <button className="w-full py-3 px-4 bg-primary text-white rounded-lg font-bold hover:bg-blue-800 transition-colors shadow-lg shadow-blue-900/20">
                    Unlock This Revenue
                </button>
            </div>
        </motion.div>
    );
}
