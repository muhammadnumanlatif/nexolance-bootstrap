import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Activity, TrendingUp, Users, Zap } from 'lucide-react';

const LiveStatsCounter = () => {
    const [isInView, setIsInView] = useState(false);
    const sectionRef = useRef(null);

    const stats = [
        {
            icon: Activity,
            label: 'ACTIVE_NODES',
            value: 348,
            suffix: '+',
            color: 'emerald',
            description: 'Optimized Landing Pages'
        },
        {
            icon: TrendingUp,
            label: 'ORGANIC_REACH',
            value: 2.4,
            suffix: 'M+',
            color: 'cyan',
            description: 'Monthly Impressions'
        },
        {
            icon: Users,
            label: 'KANSAS_CLIENTS',
            value: 47,
            suffix: '+',
            color: 'purple',
            description: 'Businesses Served'
        },
        {
            icon: Zap,
            label: 'AVG_ROI_BOOST',
            value: 300,
            suffix: '%',
            color: 'yellow',
            description: 'Revenue Increase'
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

    const Counter = ({ value, suffix }) => {
        const [count, setCount] = useState(0);

        useEffect(() => {
            if (!isInView) return;

            const duration = 2000; // 2 seconds
            const steps = 60;
            const increment = value / steps;
            let current = 0;

            const timer = setInterval(() => {
                current += increment;
                if (current >= value) {
                    setCount(value);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(current));
                }
            }, duration / steps);

            return () => clearInterval(timer);
        }, [isInView, value]);

        return (
            <span className="font-black">
                {count.toLocaleString()}{suffix}
            </span>
        );
    };

    return (
        <section ref={sectionRef} className="py-12 md:py-20 px-6 bg-gradient-to-b from-kansas-night to-slate-950 relative overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: 'linear-gradient(to right, rgba(16,185,129,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.1) 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                }} />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-10 md:mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-4">
                        <Activity size={12} className="text-emerald-500 animate-pulse" />
                        <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest">LIVE_METRICS_SYNC</span>
                    </div>
                    <h2 className="fluid-h2 font-black text-white uppercase italic tracking-tighter leading-none mb-4">
                        Real-Time <span className="glow-text">Performance</span>
                    </h2>
                    <p className="text-slate-400 text-xs md:text-base italic max-w-2xl mx-auto">
                        Our Kansas digital infrastructure is actively synchronizing growth across the entire regional grid.
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="glass-card p-4 md:p-8 border-white/5 hover:border-emerald-500/30 transition-all group relative overflow-hidden"
                        >
                            {/* Glow Effect */}
                            <div className={`absolute inset-0 bg-gradient-to-br from-${stat.color}-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />

                            {/* Icon */}
                            <div className={`w-10 h-10 md:w-14 md:h-14 bg-${stat.color}-500/10 border border-${stat.color}-500/20 rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform`}>
                                <stat.icon size={20} className={`text-${stat.color}-500`} />
                            </div>

                            {/* Value */}
                            <div className={`text-2xl md:text-5xl font-black text-${stat.color}-500 mb-2 md:mb-3 leading-none`}>
                                <Counter value={stat.value} suffix={stat.suffix} />
                            </div>

                            {/* Label */}
                            <div className="text-[8px] md:text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1 md:mb-2">
                                {stat.label}
                            </div>

                            {/* Description */}
                            <div className="text-[10px] md:text-xs text-slate-400 italic leading-tight">
                                {stat.description}
                            </div>

                            {/* Pulse Indicator */}
                            <div className="absolute bottom-4 right-4">
                                <div className={`w-2 h-2 bg-${stat.color}-500 rounded-full animate-pulse`} />
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6 }}
                    className="mt-12 text-center"
                >
                    <p className="text-slate-500 text-sm font-mono uppercase tracking-widest mb-4">
                        Ready to join the Kansas growth matrix?
                    </p>
                    <a
                        href="/initialize-project"
                        className="inline-flex items-center gap-3 px-8 py-4 bg-emerald-500 text-slate-950 rounded-2xl font-black uppercase italic text-sm shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:bg-emerald-400 transition-all group"
                    >
                        INITIALIZE YOUR NODE
                        <Zap size={18} className="group-hover:rotate-12 transition-transform" />
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default LiveStatsCounter;
