import React from 'react';
import { CONTENT_MATRIX } from '../data/matrixData';
import SuccessStories from '../components/home/SuccessStories';
import Testimonials from '../components/home/Testimonials';
import HeroSection from '../components/layout/HeroSection';
import SmartQuote from '../components/leads/SmartQuote';
import MetaHead from '../components/seo/MetaHead';
import LiveStatsCounter from '../components/home/LiveStatsCounter';
import { motion } from 'framer-motion';

const Home = () => {
    const { hero } = CONTENT_MATRIX.home;

    return (
        <div className="bg-kansas-night">
            <MetaHead
                title="Nexolance | The Growth Engineering Matrix for Kansas Business"
                description="Simple, grit-led SEO and marketing for Kansas City, Overland Park, and Leawood. We don't just find you customers; we engineer your business to lead the market."
                path="/"
            />

            {/* Section 1: Hero */}
            <HeroSection
                badge={hero.badge}
                title={hero.title}
                subtitle={hero.subtitle}
                description={hero.description}
                isHome={true}
            />

            {/* Section 1.5: Live Stats Counter (Real-Time Performance) */}
            <LiveStatsCounter />

            {/* Section 2: Success Stories */}
            <SuccessStories />

            {/* Section 3: Smart Quote (Conversion Hub) */}
            <section id="quote" className="py-24 px-6 relative overflow-hidden">
                {/* Glow Padding */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-emerald-500/[0.02] blur-[150px] pointer-events-none" />

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="text-center mb-20">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="bg-slate-900 border border-emerald-500/30 p-4 rounded-xl inline-block mb-8 font-mono text-emerald-400 text-sm md:text-xl shadow-2xl shadow-emerald-500/10"
                        >
                            <span className="text-slate-600">$</span> nexolance --calc-roi <span className="text-white px-2 py-0.5 bg-white/5 rounded border border-white/10 animate-pulse">[YOUR_BUSINESS]</span>
                        </motion.div>
                        <h2 className="text-4xl md:text-6xl font-black mb-4 uppercase tracking-tighter italic text-white leading-tight">ROI Calculator</h2>
                        <p className="text-slate-400 font-mono text-xs uppercase tracking-[0.3em] max-w-2xl mx-auto">Configure your growth parameters below to synchronize your expected return on investment.</p>
                    </div>

                    <div className="max-w-5xl mx-auto bg-slate-950/40 backdrop-blur-2xl rounded-[40px] p-8 md:p-16 border border-white/5 relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-[41px] blur-2xl opacity-0 group-hover:opacity-100 transition duration-1000" />
                        <div className="relative">
                            <SmartQuote />
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 4: Testimonials */}
            <Testimonials />
        </div>
    );
};

export default Home;
