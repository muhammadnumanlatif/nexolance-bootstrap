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
            <section id="quote-container" className="section-spacing px-6 relative overflow-hidden bg-white/[0.01] border-y border-white/5">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="text-center mb-16 md:mb-24">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="inline-flex items-center gap-4 bg-slate-950/80 border border-white/5 p-4 rounded-2xl mb-12 font-mono text-emerald-400 text-xs md:text-sm shadow-2xl backdrop-blur-xl"
                        >
                            <span className="text-slate-600">$</span>
                            <span>nexolance --visualize-roi</span>
                            <span className="text-white px-3 py-1 bg-white/5 rounded-lg border border-white/10 animate-pulse font-black italic tracking-tighter uppercase text-[10px]">Your Business</span>
                        </motion.div>
                        <h2 className="fluid-h2 text-white italic tracking-[-0.05em]">Investment <span className="glow-text">Forecasting.</span></h2>
                        <p className="text-slate-500 text-sm md:text-lg max-w-xl mx-auto mt-6 font-medium leading-relaxed">
                            Configure your deployment parameters below to synchronize your expected return on investment trajectory.
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto">
                        <SmartQuote />
                    </div>
                </div>
            </section>

            {/* Section 4: Testimonials */}
            <Testimonials />
        </div>
    );
};

export default Home;
