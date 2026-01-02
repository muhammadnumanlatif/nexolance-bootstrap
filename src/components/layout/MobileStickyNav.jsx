import React from 'react';
import { FileText, Calculator } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const MobileStickyNav = () => {
    const { pathname } = useLocation();

    // Hide sticky nav on high-interaction pages
    const isHiddenPath = pathname === '/quote' || pathname === '/initialize-project';
    if (isHiddenPath) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 100, opacity: 0 }}
                className="fixed bottom-0 left-0 w-full z-50 lg:hidden p-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))]"
            >
                <div className="relative group">
                    <div className="relative flex items-center justify-between gap-2 p-1.5 bg-slate-900/90 border border-white/10 rounded-[2rem] shadow-2xl backdrop-blur-3xl overflow-hidden">
                        {/* 1. ROI CALCULATOR */}
                        <Link
                            to="/quote"
                            className="flex-1 flex items-center justify-center gap-2 py-4 rounded-[1.5rem] bg-white/5 border border-white/10 text-white active:scale-95 transition-all text-center group/roi relative overflow-hidden"
                        >
                            <Calculator size={16} className="text-emerald-500" />
                            <span className="text-[10px] font-black uppercase italic tracking-tighter leading-none">ROI CALCULATOR</span>
                        </Link>

                        {/* 2. GET FREE QUOTE */}
                        <Link
                            to="/initialize-project"
                            className="flex-1 flex items-center justify-center gap-2 py-4 rounded-[1.5rem] bg-emerald-500 text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.3)] active:scale-95 transition-all text-center group/quote relative overflow-hidden"
                        >
                            <FileText size={16} className="text-slate-950" />
                            <span className="text-[10px] font-black uppercase italic tracking-tighter leading-none">GET FREE QUOTE</span>

                            {/* Shimmer on primary button */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/quote:translate-x-full transition-transform duration-1000" />
                        </Link>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default MobileStickyNav;
