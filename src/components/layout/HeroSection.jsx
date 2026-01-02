import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ShieldCheck, Zap, TrendingUp, Users, Award, CheckCircle } from 'lucide-react';
import LeadGenForm from '../leads/LeadGenForm';
import { useParams } from 'react-router-dom';
import { LOCATIONS, SERVICES, INDUSTRIES } from '../../data/matrixData';
import ScrollHint from '../common/ScrollHint';

// Typewriter Component for City Animation
const TypewriterText = ({ text, delay = 1000 }) => {
    const [displayText, setDisplayText] = useState('');
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        setDisplayText('');
        setCurrentIndex(0);
    }, [text]);

    useEffect(() => {
        if (currentIndex < text.length) {
            const timeout = setTimeout(() => {
                setDisplayText(prev => prev + text[currentIndex]);
                setCurrentIndex(prev => prev + 1);
            }, 50); // Speed of typing
            return () => clearTimeout(timeout);
        }
    }, [currentIndex, text]);

    return <span className="glow-text">{displayText}</span>;
};

const HeroSection = ({
    badge = "Regional Velocity Report",
    title: initialTitle,
    subtitle: initialSubtitle,
    description: initialDescription,
    isHome = false
}) => {
    const { city: citySlug, service: serviceSlug, industry: industrySlug } = useParams();
    const city = LOCATIONS.find(l => l.slug === citySlug) || LOCATIONS[0];
    const service = SERVICES.find(s => s.slug === (serviceSlug || 'seo-services'));
    const industry = INDUSTRIES.find(i => i.slug === industrySlug);

    const displayName = industry ? `${industry.name} SEO` : service.name;
    const locationName = city.name;

    const [cityIndex, setCityIndex] = useState(0);
    const [indIndex, setIndIndex] = useState(0);
    const statsScrollRef = React.useRef(null);

    const cities = LOCATIONS.map(l => l.name);
    const industries = INDUSTRIES.map(i => i.name);

    // Industry animation every 0.5s
    useEffect(() => {
        const indInterval = setInterval(() => {
            setIndIndex((prev) => (prev + 1) % industries.length);
        }, 800); // 0.5s is extremely fast, using 0.8s for slight legibility as requested transition is 0.5s
        return () => clearInterval(indInterval);
    }, [industries.length]);

    // City typewriter animation every 1s
    useEffect(() => {
        const cityInterval = setInterval(() => {
            setCityIndex((prev) => (prev + 1) % cities.length);
        }, 2000); // Including typing time + pause
        return () => clearInterval(cityInterval);
    }, [cities.length]);

    const descriptionText = "Our architects initialize high-velocity search engines and conversion ecosystems for the most demanding B2B sectors in Kansas. From Corporate Woods to the Wichita Industrial Hub, we generate sales machines for your business.";

    return (
        <section className="relative pt-24 pb-12 md:pt-32 md:pb-20 px-6 overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-start">

                {/* Column One Container: Dynamic Content */}
                <div className="relative z-10 w-full space-y-8 md:space-y-12">
                    <div className="space-y-4 md:space-y-6">
                        {/* Pre-header Context */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-3"
                        >
                            <div className="h-[1px] w-8 bg-emerald-500/50" />
                            <span className="text-[10px] md:text-xs font-mono font-bold text-emerald-400 uppercase tracking-[0.4em]">
                                {industry ? `DEPLOYING ${industry.name.toUpperCase()}` : 'INITIALIZING GROWTH PROTOCOL'}
                            </span>
                        </motion.div>

                        <h1 className="fluid-h1 text-white leading-[0.9] tracking-[-0.07em]">
                            {initialTitle ? (
                                <>
                                    {initialTitle} <br />
                                    <span className="glow-text">{initialSubtitle}</span>
                                </>
                            ) : (
                                <>
                                    Build sales machine <br />
                                    for your <span className="inline-block relative min-w-[140px] md:min-w-[200px] glow-text">
                                        <AnimatePresence mode="wait">
                                            <motion.span
                                                key={indIndex}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                transition={{ duration: 0.3 }}
                                                className="inline-block"
                                            >
                                                {industries[indIndex]}
                                            </motion.span>
                                        </AnimatePresence>
                                    </span> <br />
                                    in <span className="inline-block relative min-w-[120px] md:min-w-[150px]">
                                        <TypewriterText text={cities[cityIndex]} />
                                    </span>
                                </>
                            )}
                        </h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-sm md:text-lg text-slate-400 leading-relaxed max-w-xl font-medium"
                        >
                            {initialDescription || descriptionText}
                        </motion.p>
                    </div>

                    {/* Stats Grid */}
                    <div className="relative">
                        <ScrollHint containerRef={statsScrollRef} className="md:hidden" />
                        <motion.div
                            ref={statsScrollRef}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar md:grid md:grid-cols-3 gap-8 md:gap-6 mb-10 pb-4 md:pb-8 border-b border-white/5"
                        >
                            <div className="min-w-[40%] md:min-w-0 snap-center flex-shrink-0 first:pl-0">
                                <div className="text-lg md:text-xl font-bold text-white font-mono">2500+</div>
                                <div className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Websites <br />Optimized</div>
                            </div>
                            <div className="min-w-[40%] md:min-w-0 snap-center flex-shrink-0 border-l border-white/10 pl-6 md:pl-6">
                                <div className="text-lg md:text-xl font-bold text-emerald-400 font-mono">300%</div>
                                <div className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Avg Revenue <br />Increase</div>
                            </div>
                            <div className="min-w-[40%] md:min-w-0 snap-center flex-shrink-0 border-l border-white/10 pl-6 md:pl-6 pr-4 md:pr-0">
                                <div className="text-lg md:text-xl font-bold text-cyan-400 font-mono">10+</div>
                                <div className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Years <br />Experience</div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Column Two Container: Fixed Lead Generation Column */}
                <div className="relative z-10 w-full lg:sticky lg:top-12 h-fit self-start">
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-3xl blur opacity-10 group-hover:opacity-20 transition duration-1000 group-hover:duration-200" />
                        <div className="relative">
                            <LeadGenForm />
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default HeroSection;
