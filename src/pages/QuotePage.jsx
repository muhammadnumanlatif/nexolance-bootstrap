import React from 'react';
import MetaHead from '../components/seo/MetaHead';
import LiveStatsCounter from '../components/home/LiveStatsCounter';
import SmartQuote from '../components/leads/SmartQuote';
import SuccessStories from '../components/home/SuccessStories';
import Testimonials from '../components/home/Testimonials';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, BarChart3, Lock } from 'lucide-react';

const QuotePage = () => {
    return (
        <div className="bg-kansas-night min-h-screen pt-12">
            <MetaHead
                title="Free Estimate | Calculate Your Potential Growth"
                description="Get a free estimate for your digital marketing. No hidden fees, just real results."
                path="/quote"
            />

            {/* 1. Live Stats Counter - Build Trust First */}
            <LiveStatsCounter />

            {/* 2. Smart Quote Form - Primary CTA */}
            <section className="py-20 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Trust Indicators */}
                    <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-32">
                        <div className="p-8 rounded-[32px] bg-white/5 border border-white/10">
                            <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-tighter">Our Promise</h3>
                            <div className="space-y-6">
                                {[
                                    { icon: ShieldCheck, title: "Fixed Pricing", desc: "Your price is locked for 12 months.", color: "text-emerald-500" },
                                    { icon: Zap, title: "Instant Quote", desc: "Based on real Kansas market rates.", color: "text-amber-500" },
                                    { icon: BarChart3, title: "Proven Success", desc: "Pricing based on over 1,600 successful projects.", color: "text-cyan-500" }
                                ].map((item, idx) => (
                                    <div key={idx} className="flex gap-4">
                                        <item.icon className={item.color} size={24} />
                                        <div>
                                            <h4 className="text-white font-bold text-sm uppercase">{item.title}</h4>
                                            <p className="text-slate-500 text-xs mt-1 leading-relaxed">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="p-8 rounded-[32px] bg-emerald-500/5 border border-emerald-500/20 flex flex-col items-center text-center">
                            <Lock className="text-emerald-500 mb-4" size={32} />
                            <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-[0.3em] font-bold">Secure Form</span>
                            <p className="text-slate-400 text-xs mt-4">Your information is kept safe and private.</p>
                        </div>
                    </div>

                    {/* The Engine */}
                    <div className="lg:col-span-8">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            <SmartQuote />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 3. Success Stories - Social Proof */}
            <SuccessStories />

            {/* 4. Testimonials - Final Trust Signal */}
            <Testimonials />
        </div>
    );
};

export default QuotePage;
