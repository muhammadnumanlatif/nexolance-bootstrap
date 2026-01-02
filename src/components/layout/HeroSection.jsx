import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ShieldCheck, Zap, TrendingUp, Users, Award, CheckCircle } from 'lucide-react';
import LeadGenForm from '../leads/LeadGenForm';
import { useParams } from 'react-router-dom';
import { LOCATIONS, SERVICES, INDUSTRIES } from '../../data/matrixData';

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
                <div className="relative z-10 w-full space-y-6 md:space-y-8">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-2 md:mb-6"
                    >
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                        <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest">{badge}</span>
                    </motion.div>

                    {/* Animated Headline - Scaled Font (50%) */}
                    <div className="mb-4 md:mb-6">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="flex text-emerald-400">
                                {[1, 2, 3, 4, 5].map((i) => (
                                    <Star key={i} size={14} fill="currentColor" />
                                ))}
                            </div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                4.9/5 Trust Score
                            </span>
                        </div>

                        <h1 className="fluid-h1 font-bold leading-tight tracking-tighter text-white mb-6 uppercase italic">
                            {initialTitle ? (
                                <>
                                    {initialTitle} <br />
                                    <span className="glow-text">{initialSubtitle}</span>
                                </>
                            ) : (
                                <>
                                    Build sales machine <br />
                                    for your <span className="inline-block relative min-w-[140px] md:min-w-[200px]">
                                        <AnimatePresence mode="wait">
                                            <motion.span
                                                key={indIndex}
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.9 }}
                                                transition={{ duration: 0.4 }}
                                                className="glow-text inline-block"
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
                            className="text-xs md:text-base text-slate-400 mb-6 md:mb-10 leading-relaxed max-w-xl italic"
                        >
                            {initialDescription || descriptionText}
                        </motion.p>
                    </div>

                    {/* Stats Grid */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="grid grid-cols-3 gap-6 mb-10 pb-8 border-b border-white/5"
                    >
                        <div>
                            <div className="text-lg md:text-xl font-bold text-white font-mono">2500+</div>
                            <div className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Websites <br />Optimized</div>
                        </div>
                        <div className="border-l border-white/10 pl-6">
                            <div className="text-lg md:text-xl font-bold text-emerald-400 font-mono">300%</div>
                            <div className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Avg Revenue <br />Increase</div>
                        </div>
                        <div className="border-l border-white/10 pl-6">
                            <div className="text-lg md:text-xl font-bold text-cyan-400 font-mono">10+</div>
                            <div className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Years <br />Experience</div>
                        </div>
                    </motion.div>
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
