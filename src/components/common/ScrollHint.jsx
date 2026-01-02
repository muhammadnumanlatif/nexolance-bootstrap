import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const ScrollHint = ({ containerRef, className = "" }) => {
    const [showLeft, setShowLeft] = useState(false);
    const [showRight, setShowRight] = useState(false);

    const checkScroll = () => {
        const el = containerRef.current;
        if (!el) return;

        const { scrollLeft, scrollWidth, clientWidth } = el;
        setShowLeft(scrollLeft > 10);
        setShowRight(scrollLeft < scrollWidth - clientWidth - 10);
    };

    useEffect(() => {
        const el = containerRef.current;
        if (el) {
            checkScroll();
            el.addEventListener('scroll', checkScroll);
            window.addEventListener('resize', checkScroll);
            return () => {
                el.removeEventListener('scroll', checkScroll);
                window.removeEventListener('resize', checkScroll);
            };
        }
    }, [containerRef]);

    // Initial check with slight delay to ensure layout is done
    useEffect(() => {
        const timer = setTimeout(checkScroll, 500);
        return () => clearTimeout(timer);
    }, [containerRef]);

    const scroll = (direction) => {
        const el = containerRef.current;
        if (!el) return;
        const amount = el.clientWidth * 0.8;
        el.scrollBy({
            left: direction === 'left' ? -amount : amount,
            behavior: 'smooth'
        });
    };

    return (
        <div className={`absolute inset-y-0 left-0 right-0 pointer-events-none z-20 ${className}`}>
            <AnimatePresence>
                {showLeft && (
                    <motion.button
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        onClick={() => scroll('left')}
                        className="absolute left-2 top-1/2 -translate-y-1/2 p-3 bg-slate-950/80 backdrop-blur-md rounded-full border border-white/10 shadow-xl pointer-events-auto hover:bg-emerald-500/20 hover:border-emerald-500/50 transition-colors group cursor-pointer"
                    >
                        <ChevronLeft size={20} className="text-white group-hover:text-emerald-400 transition-colors" />
                    </motion.button>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {showRight && (
                    <motion.button
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        onClick={() => scroll('right')}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-slate-950/80 backdrop-blur-md rounded-full border border-white/10 shadow-xl pointer-events-auto hover:bg-emerald-500/20 hover:border-emerald-500/50 transition-colors group cursor-pointer"
                    >
                        <ChevronRight size={20} className="text-white group-hover:text-emerald-400 transition-colors" />
                    </motion.button>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ScrollHint;
