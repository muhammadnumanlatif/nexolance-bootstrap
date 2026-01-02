import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, TrendingUp, Users, Zap } from 'lucide-react';
import ScrollHint from '../common/ScrollHint';

const LiveStatsCounter = () => {
    const [isInView, setIsInView] = useState(false);
    const sectionRef = useRef(null);
    const sliderRef = useRef(null);

    const stats = [
        {
            icon: Activity,
            label: 'Active Pages',
            value: 348,
            suffix: '+',
            color: 'emerald',
            description: 'Custom Websites Built'
        },
        {
            icon: TrendingUp,
            label: 'Total Reach',
            value: 2.4,
            suffix: 'M+',
            color: 'cyan',
            description: 'People Reached Monthly'
        },
        {
            icon: Users,
            label: 'Happy Clients',
            value: 47,
            suffix: '+',
            color: 'purple',
            description: 'Kansas Businesses'
        },
        {
            icon: Zap,
            label: 'Revenue Growth',
            value: 300,
            suffix: '%',
            color: 'yellow',
            description: 'Average Sales Increase'
        }
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInView(true);
                }
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const RadialProgress = ({ value, suffix, color, icon: Icon, isInView }) => {
        const [count, setCount] = useState(0);
        const circumference = 2 * Math.PI * 45; // radius is 45
        const offset = circumference - (count / (value * 1.2)) * circumference; // Normalize to somewhat more than 100% for effect

        useEffect(() => {
            if (!isInView) return;
            const duration = 2000;
            const start = 0;
            const end = value;
            const startTime = performance.now();

            const animate = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                setCount(progress * end);
                if (progress < 1) requestAnimationFrame(animate);
            };
            requestAnimationFrame(animate);
        }, [isInView, value]);

        return (
            <div className="relative flex flex-col items-center text-center p-6 group">
                <div className="relative w-32 h-32 md:w-48 md:h-48 mb-6">
                    <svg className="w-full h-full -rotate-90 transform">
                        <circle
                            cx="50%"
                            cy="50%"
                            r="45%"
                            className="stroke-white/5 fill-transparent"
                            strokeWidth="2"
                        />
                        <motion.circle
                            cx="50%"
                            cy="50%"
                            r="45%"
                            className="stroke-emerald-500 fill-transparent"
                            strokeWidth="2"
                            strokeDasharray={circumference}
                            initial={{ strokeDashoffset: circumference }}
                            animate={isInView ? { strokeDashoffset: circumference - (Math.min(count / (value * 1.05), 0.95)) * circumference } : {}}
                            transition={{ duration: 2, ease: "easeOut" }}
                            strokeLinecap="round"
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <Icon size={20} className="text-emerald-500 mb-2 opacity-30 group-hover:opacity-100 transition-opacity" />
                        <div className="text-2xl md:text-4xl font-black text-white tracking-tighter">
                            {count < 1 && value > 1 ? count.toFixed(1) : Math.floor(count).toLocaleString()}{suffix}
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <section ref={sectionRef} className="section-spacing px-6 relative overflow-hidden bg-kansas-night">
            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-16 md:mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-emerald-500/5 border border-emerald-500/10 mb-6"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-[0.2em]">Live Results</span>
                    </motion.div>
                    <h2 className="fluid-h2 text-white italic tracking-[-0.05em] mb-6">
                        Grow Your <span className="glow-text">Local Presence.</span>
                    </h2>
                    <p className="text-slate-500 text-sm md:text-lg max-w-xl mx-auto font-medium">
                        We help businesses across Kansas reach more customers and increase their sales every day.
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="relative">
                    <ScrollHint containerRef={sliderRef} className="md:hidden" />
                    <div ref={sliderRef} className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 pb-8 md:pb-0 px-4 -mx-4 md:mx-0 md:px-0">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: index * 0.1 }}
                                className="flex flex-col items-center min-w-[70vw] md:min-w-0 snap-center flex-shrink-0"
                            >
                                <RadialProgress
                                    {...stat}
                                    isInView={isInView}
                                />
                                <div className="text-center -mt-4">
                                    <div className="text-[10px] font-mono text-emerald-500 uppercase tracking-[0.3em] font-bold mb-3">
                                        {stat.label.replace('_', ' ')}
                                    </div>
                                    <p className="text-xs md:text-sm text-slate-500 font-medium leading-relaxed max-w-[200px]">
                                        {stat.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6 }}
                    className="mt-20 md:mt-32 text-center"
                >
                    <Link
                        to="/initialize-project"
                        className="glass-button !bg-emerald-600 hover:!bg-emerald-500 border-none !py-4 !px-10 inline-flex items-center gap-3 relative overflow-hidden group/btn"
                    >
                        <span className="relative z-10 font-bold uppercase tracking-widest text-[11px]">Get Started Now</span>
                        <Zap size={16} className="relative z-10 group-hover/btn:rotate-12 transition-transform" />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default LiveStatsCounter;
