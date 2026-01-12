'use client';

import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';

export default function Loading() {
    return (
        <div className="fixed-inset-0 d-flex align-items-center justify-content-center bg-white z-2000" style={{ height: '100vh', width: '100vw' }}>
            <div className="text-center">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0.5 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut"
                    }}
                    className="d-inline-flex p-4 bg-primary bg-opacity-5 rounded-circle mb-4 position-relative"
                >
                    <div className="position-absolute top-50 start-50 translate-middle w-100 h-100 border border-primary opacity-25 rounded-circle animate-ping-slow"></div>
                    <Compass size={48} className="text-primary" />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <h3 className="h6 fw-black text-uppercase letter-spacing-xl text-muted mb-2">Nexolance</h3>
                    <div className="d-flex justify-content-center gap-1">
                        {[0, 1, 2].map((i) => (
                            <motion.div
                                key={i}
                                className="bg-primary rounded-circle"
                                style={{ width: '6px', height: '6px' }}
                                animate={{ y: [0, -6, 0] }}
                                transition={{
                                    duration: 0.6,
                                    repeat: Infinity,
                                    delay: i * 0.1,
                                    ease: "easeInOut"
                                }}
                            />
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

// Add strict global styles for the loader ensuring it covers everything
/*
.animate-ping-slow {
    animation: ping 3s cubic-bezier(0, 0, 0.2, 1) infinite;
}
@keyframes ping {
    75%, 100% {
        transform: translate(-50%, -50%) scale(2);
        opacity: 0;
    }
}
*/
