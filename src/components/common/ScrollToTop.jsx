import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

const ScrollToTop = () => {
    const { pathname } = useLocation();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            // Show button when page is scrolled down 300px
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    const isHiddenPath = pathname === '/quote' || pathname === '/initialize-project';

    return (
        <AnimatePresence>
            {isVisible && !isHiddenPath && (
                <motion.button
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: 20 }}
                    onClick={scrollToTop}
                    className="fixed bottom-24 right-6 z-[90] w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:bg-emerald-400 transition-all group lg:bottom-10 lg:right-10"
                    aria-label="Scroll to top"
                >
                    <ArrowUp size={20} className="text-slate-950 group-hover:-translate-y-1 transition-transform" />

                    {/* Pulse effect */}
                    <div className="absolute inset-0 bg-emerald-400 rounded-full animate-ping opacity-20" />
                </motion.button>
            )}
        </AnimatePresence>
    );
};

export default ScrollToTop;
