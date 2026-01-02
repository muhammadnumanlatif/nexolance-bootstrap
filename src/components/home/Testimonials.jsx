import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ShieldCheck, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import ScrollHint from '../common/ScrollHint';

const Testimonials = () => {
    const testimonialsScrollRef = useRef(null);
    const testimonials = [
        {
            author: "Montana Fields",
            location: "United States",
            nodeType: "Online Store Growth",
            text: "I was seriously blown away with how much he did with my website! He exceeded my expectations. You cannot beat his prices!!!",
            platform: "Fiverr"
        },
        {
            author: "Rebecca Paisley",
            location: "United States",
            nodeType: "Search Engine Optimization",
            text: "Amazing work & great to work with – completed everything in a timely manner and am already seeing results for the SEO work.",
            platform: "Fiverr"
        },
        {
            author: "Nikos Maniaty",
            location: "Australia",
            nodeType: "Website Speed Strategy",
            text: "We use him for all of our speed optimization work and he always delivers outstanding work in a short timeframe. Highly recommend!",
            platform: "Fiverr"
        },
        {
            author: "Slee703",
            location: "Singapore",
            nodeType: "Complete SEO Plan",
            text: "It was a great pleasure working with Anees. His professionalism, competency in technical SEO, and timely delivery was exceptional.",
            platform: "Fiverr"
        },
        {
            author: "WeAreDed",
            location: "Netherlands",
            nodeType: "Fast Loading Website",
            text: "极为好 value for the money. Very professional service. Well done! Will shop again.",
            platform: "Fiverr"
        },
        {
            author: "Ibita1812",
            location: "United States",
            nodeType: "Brand Authority Building",
            text: "Professional meticulous as always, very thorough on what is posted and explained. His services are bar none.",
            platform: "Fiverr"
        }
    ];

    const [activeIndex, setActiveIndex] = useState(0);

    // Auto-scroll logic for mobile
    useEffect(() => {
        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % testimonials.length);
        }, 4000);
        return () => clearInterval(timer);
    }, [activeIndex, testimonials.length]);

    const nextSlide = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
    const prevSlide = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

    const TestimonialCard = ({ t, idx, isMobile = false }) => (
        <motion.div
            initial={isMobile ? { opacity: 0, x: 20 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            className={`glass-card p-8 border-white/5 hover:border-emerald-500/30 transition-all group flex flex-col h-full ${isMobile ? 'min-h-[350px]' : ''}`}
        >
            <div className="flex justify-between items-start mb-6">
                <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(i => (
                        <Star key={i} size={12} className="text-emerald-500 fill-emerald-500" />
                    ))}
                </div>
                <div className="flex items-center gap-1.5 px-2 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-md">
                    <ShieldCheck size={10} className="text-emerald-500" />
                    <span className="text-[8px] font-mono font-bold text-emerald-400 uppercase tracking-tighter">5-Star Review</span>
                </div>
            </div>

            <div className="relative mb-6">
                <Quote size={24} className="text-white/5 absolute -top-4 -left-4" />
                <p className="text-slate-300 italic text-sm leading-relaxed relative z-10 group-hover:text-white transition-colors">
                    "{t.text}"
                </p>
            </div>

            <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                <div>
                    <h4 className="text-sm font-bold text-white">{t.author}</h4>
                    <p className="text-[10px] text-slate-500 font-mono mt-1 uppercase tracking-widest">{t.location} // {t.nodeType}</p>
                </div>
                <div className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em]">{t.platform}</div>
            </div>
        </motion.div>
    );

    return (
        <section className="section-spacing px-6 bg-kansas-night relative overflow-hidden">
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-16 md:mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-emerald-500/5 border border-emerald-500/10 mb-6"
                    >
                        <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-[0.2em]">Our Happy Clients</span>
                    </motion.div>
                    <h2 className="fluid-h2 text-white italic tracking-[-0.05em] mb-6">
                        Client <span className="glow-text">Success Stories.</span>
                    </h2>
                    <p className="text-slate-500 text-sm md:text-lg max-w-xl mx-auto font-medium">
                        We have helped hundreds of businesses across the world improve their online presence and reach more customers.
                    </p>
                </div>

                {/* Desktop and Mobile Snap Container */}
                <div className="relative">
                    <ScrollHint containerRef={testimonialsScrollRef} className="md:hidden" />
                    <div ref={testimonialsScrollRef} className="flex overflow-x-auto snap-x snap-mandatory md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 scrollbar-hide -mx-6 px-6 md:mx-0 md:px-0">
                        {testimonials.map((t, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="min-w-[85vw] md:min-w-0 snap-center"
                            >
                                <div className="glass-card p-8 h-full border-white/5 hover:border-emerald-500/20 transition-all duration-500 group">
                                    <div className="flex items-center justify-between mb-8">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-white/10 flex items-center justify-center text-emerald-400 font-bold text-lg">
                                                {t.author[0]}
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">{t.author}</h4>
                                                <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">{t.location}</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-0.5">
                                            {[1, 2, 3, 4, 5].map(i => (
                                                <Star key={i} size={10} className="text-emerald-500 fill-emerald-500" />
                                            ))}
                                        </div>
                                    </div>

                                    <div className="relative mb-8">
                                        <p className="text-slate-400 text-sm leading-relaxed relative z-10">
                                            "{t.text}"
                                        </p>
                                    </div>

                                    <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                                        <div className="flex flex-col gap-1">
                                            <span className="text-[9px] font-mono text-emerald-500/50 uppercase tracking-widest font-bold">Service Category</span>
                                            <span className="text-[10px] text-slate-400 font-medium">{t.nodeType}</span>
                                        </div>
                                        <div className="text-[10px] font-mono text-slate-600 uppercase font-black">{t.platform}</div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Mobile Scroll Indicator */}
                <div className="mt-12 flex justify-center gap-2 md:hidden">
                    {testimonials.slice(0, 6).map((_, i) => (
                        <div key={i} className="h-1 w-4 rounded-full bg-white/10" />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
