import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { Zap, Globe, MapPin, MousePointerClick, Shield } from 'lucide-react';

const icons = [Zap, Globe, MapPin, MousePointerClick, Shield];

const HolographicLoader = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [currentIconIdx, setCurrentIconIdx] = useState(0);
    const location = useLocation();

    useEffect(() => {
        setIsLoading(true);
        const timer = setTimeout(() => setIsLoading(false), 1200);

        const iconInterval = setInterval(() => {
            setCurrentIconIdx((prev) => (prev + 1) % icons.length);
        }, 200);

        return () => {
            clearTimeout(timer);
            clearInterval(iconInterval);
        };
    }, [location.pathname]);

    const SelectedIcon = icons[currentIconIdx];

    return (
        <AnimatePresence mode="wait">
            {isLoading && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] bg-kansas-night flex items-center justify-center overflow-hidden"
                >
                    {/* Holographic Background effects */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.1),transparent)] blur-3xl" />

                    <div className="relative">
                        <motion.div
                            animate={{
                                scale: [1, 1.2, 1],
                                rotate: [0, 10, -10, 0]
                            }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                            className="p-8 rounded-full border border-emerald-500/30 bg-emerald-500/5 backdrop-blur-3xl relative z-10"
                        >
                            <SelectedIcon className="text-emerald-400 w-16 h-16 filter drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
                        </motion.div>

                        {/* Scanning line effect */}
                        <motion.div
                            animate={{ top: ['0%', '100%', '0%'] }}
                            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                            className="absolute left-0 w-full h-[2px] bg-emerald-500/50 blur-sm shadow-[0_0_10px_#10B981]"
                        />
                    </div>

                    <div className="absolute bottom-20 flex flex-col items-center">
                        <div className="text-emerald-400 font-mono text-xs uppercase tracking-[0.5em] mb-4">
                            Syncing Regional Node...
                        </div>
                        <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ x: '-100%' }}
                                animate={{ x: '100%' }}
                                transition={{ duration: 1.2, ease: "easeInOut" }}
                                className="w-full h-full bg-emerald-500"
                            />
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default HolographicLoader;
