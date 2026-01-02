import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, MessageSquare, Phone, ChevronRight } from 'lucide-react';

const FloatingActionHub = () => {
    const navigate = useNavigate();

    const scrollToQuote = () => {
        const element = document.getElementById('quote-container');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
            navigate('/quote');
        }
    };

    return (
        <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-lg md:hidden"
        >
            <div className="glass-card !rounded-full p-2 bg-slate-950/40 backdrop-blur-3xl border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center justify-between gap-2">
                <div className="flex items-center gap-1 pl-2">
                    <a href="tel:+18163679231" className="p-3 rounded-full hover:bg-white/5 text-slate-400 transition-colors">
                        <Phone size={18} />
                    </a>
                    <a href="https://wa.me/18163679231" className="p-3 rounded-full hover:bg-white/5 text-emerald-500 transition-colors">
                        <MessageSquare size={18} />
                    </a>
                </div>

                <button
                    onClick={scrollToQuote}
                    className="flex-1 glass-button !bg-emerald-600 hover:!bg-emerald-500 !rounded-full !py-3 !px-6 flex items-center justify-center gap-2 group transition-all active:scale-95"
                >
                    <Zap size={14} className="fill-white" />
                    <span className="font-black italic uppercase tracking-tighter text-xs">Unlock ROI Matrix</span>
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
            </div>
        </motion.div>
    );
};

export default FloatingActionHub;
