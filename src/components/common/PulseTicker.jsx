import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LOCATIONS, SERVICES, INDUSTRIES } from '../../data/matrixData';
import { Zap } from 'lucide-react';

const PulseTicker = () => {
    const [notification, setNotification] = useState(null);

    useEffect(() => {
        const generatePulse = () => {
            const city = LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)];
            const service = SERVICES[Math.floor(Math.random() * SERVICES.length)];
            const industry = service.hasIndustries
                ? INDUSTRIES[Math.floor(Math.random() * INDUSTRIES.length)]
                : null;

            const base = 750;
            const cityMult = city.multiplier;
            const serviceMult = service.multiplier;
            const industryMult = industry ? industry.multiplier : 1;
            const price = Math.round(base * cityMult * serviceMult * industryMult);

            setNotification({
                city: city.name,
                service: service.name,
                industry: industry ? industry.name : '',
                price: price
            });

            // Clear after 8s
            setTimeout(() => setNotification(null), 8000);
        };

        // Initial delay
        const timer = setInterval(generatePulse, 45000);
        generatePulse(); // Initial fire

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="fixed bottom-24 right-6 z-[40] hidden md:block">
            <AnimatePresence>
                {notification && (
                    <motion.div
                        initial={{ opacity: 0, x: 50, scale: 0.9 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 50, scale: 0.9 }}
                        className="glass-card p-4 border-emerald-500/30 bg-slate-900/80 max-w-[280px] shadow-2xl backdrop-blur-xl"
                    >
                        <div className="flex items-start gap-3">
                            <div className="bg-emerald-500/20 p-2 rounded-lg">
                                <Zap className="text-emerald-400 w-4 h-4" />
                            </div>
                            <div className="space-y-1">
                                <p className="text-xs text-slate-300 leading-snug">
                                    A <span className="text-white font-bold">{notification.industry || notification.service}</span> business in <span className="text-white font-bold">{notification.city}</span> just locked their <span className="text-emerald-400 font-mono font-bold">${notification.price}/mo</span> rate.
                                </p>
                                <div className="text-[10px] font-mono text-emerald-500/60 uppercase">Pulse Verified • 2m ago</div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default PulseTicker;
