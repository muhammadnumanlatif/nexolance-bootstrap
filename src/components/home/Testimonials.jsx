import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ShieldCheck, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
    const testimonials = [
        {
            author: "Montana Fields",
            location: "United States",
            nodeType: "Ecommerce Sync Success",
            text: "I was seriously blown away with how much he did with my website! He exceeded my expectations. You cannot beat his prices!!!",
            platform: "Fiverr"
        },
        {
            author: "Rebecca Paisley",
            location: "United States",
            nodeType: "SEO Architecture Sync",
            text: "Amazing work & great to work with – completed everything in a timely manner and am already seeing results for the SEO work.",
            platform: "Fiverr"
        },
        {
            author: "Nikos Maniaty",
            location: "Australia",
            nodeType: "Performance Infrastructure",
            text: "We use him for all of our speed optimization work and he always delivers outstanding work in a short timeframe. Highly recommend!",
            platform: "Fiverr"
        },
        {
            author: "Slee703",
            location: "Singapore",
            nodeType: "Technical SEO Engineering",
            text: "It was a great pleasure working with Anees. His professionalism, competency in technical SEO, and timely delivery was exceptional.",
            platform: "Fiverr"
        },
        {
            author: "WeAreDed",
            location: "Netherlands",
            nodeType: "Speed Protocol Optimization",
            text: "Extremely good value for the money. Very professional service. Well done! Will shop again.",
            platform: "Fiverr"
        },
        {
            author: "Ibita1812",
            location: "United States",
            nodeType: "Authority Matrix Injection",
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
                    <span className="text-[8px] font-mono font-bold text-emerald-400 uppercase tracking-tighter">Verified Result</span>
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
        <section className="py-16 px-6 bg-kansas-night relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-6 md:mb-8">
                    <h2 className="fluid-h2 font-bold mb-3 md:mb-4 uppercase tracking-tighter">Verified Testimonials</h2>
                    <p className="text-slate-500 font-mono text-[10px] md:text-sm uppercase tracking-widest leading-none">Feedback from 1600+ performance nodes</p>
                </div>

                {/* Desktop Grid Layout */}
                <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.map((t, idx) => (
                        <TestimonialCard key={idx} t={t} idx={idx} />
                    ))}
                </div>

                {/* Mobile Carousel Layout */}
                <div className="md:hidden relative">
                    <div className="overflow-hidden">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeIndex}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.5 }}
                            >
                                <TestimonialCard t={testimonials[activeIndex]} idx={activeIndex} isMobile={true} />
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="flex justify-between items-center mt-8">
                        <button onClick={prevSlide} className="p-3 bg-white/5 border border-white/10 rounded-full text-white/50 hover:text-emerald-500 transition-colors">
                            <ChevronLeft size={20} />
                        </button>
                        <div className="flex gap-2">
                            {testimonials.map((_, i) => (
                                <div
                                    key={i}
                                    className={`h-1 rounded-full transition-all duration-300 ${activeIndex === i ? 'w-6 bg-emerald-500' : 'w-2 bg-white/10'}`}
                                />
                            ))}
                        </div>
                        <button onClick={nextSlide} className="p-3 bg-white/5 border border-white/10 rounded-full text-white/50 hover:text-emerald-500 transition-colors">
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
