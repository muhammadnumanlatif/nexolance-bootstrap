'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, TrendingUp, ArrowRight } from 'lucide-react';

export default function ExitIntentModal() {
    const [isVisible, setIsVisible] = useState(false);
    const [hasShown, setHasShown] = useState(false);

    useEffect(() => {
        const handleMouseOut = (e: MouseEvent) => {
            if (e.clientY <= 0 && !hasShown) {
                setIsVisible(true);
                setHasShown(true);
            }
        };

        document.addEventListener('mouseleave', handleMouseOut);
        return () => document.removeEventListener('mouseleave', handleMouseOut);
    }, [hasShown]);

    if (!isVisible) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="position-fixed inset-0 z-2000 d-flex align-items-center justify-content-center p-4"
                style={{ background: 'rgba(2, 6, 23, 0.8)', backdropFilter: 'blur(8px)' }}
            >
                <motion.div
                    initial={{ scale: 0.9, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.9, y: 20 }}
                    className="bg-white rounded-6 shadow-2xl overflow-hidden position-relative"
                    style={{ maxWidth: '600px', width: '100%' }}
                >
                    <button
                        onClick={() => setIsVisible(false)}
                        className="position-absolute top-0 end-0 m-4 btn btn-link text-muted p-2 hover-rotate-90 transition-all"
                    >
                        <X size={24} />
                    </button>

                    <div className="p-5 p-lg-6 text-center">
                        <div className="d-inline-flex p-4 bg-primary bg-opacity-10 text-primary rounded-circle mb-5 animate-pulse">
                            <TrendingUp size={48} strokeWidth={2.5} />
                        </div>

                        <h2 className="display-5 fw-black text-dark mb-4 tracking-tighter">Wait! See Your Growth Potential.</h2>
                        <p className="lead text-muted mb-6" style={{ fontSize: '1.25rem' }}>
                            Before you go, check how many more customers you could be reaching in your area with a custom Nexolance strategy.
                        </p>

                        <div className="vstack gap-3">
                            <a
                                href="#roi-calculator"
                                onClick={() => setIsVisible(false)}
                                className="btn btn-primary btn-lg py-4 fw-black rounded-pill shadow-lg d-flex align-items-center justify-content-center gap-2"
                            >
                                Open Growth Simulator <ArrowRight size={20} />
                            </a>
                            <button
                                onClick={() => setIsVisible(false)}
                                className="btn btn-link text-muted fw-bold"
                            >
                                No thanks, I'll keep my current traffic.
                            </button>
                        </div>
                    </div>

                    <div className="bg-light p-4 text-center border-top">
                        <p className="small mb-0 fw-black text-uppercase letter-spacing-lg text-primary">
                            ⚡ 100% Free | Personalized | No Obligation
                        </p>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
