'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <motion.div
            className="fixed-top z-2000"
            style={{
                scaleX,
                height: '3px',
                background: 'linear-gradient(90deg, #2563EB, #3B82F6)',
                transformOrigin: '0%',
                zIndex: 9999
            }}
        />
    );
}
