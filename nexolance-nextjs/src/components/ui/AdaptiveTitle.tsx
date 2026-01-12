'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const titles = [
    { main: "Built on Soil,", highlight: "Powered by Data." },
    { main: "Kansas Values,", highlight: "Global Reach." },
    { main: "Local Roots,", highlight: "Digital Dominance." },
    { main: "Honest Work,", highlight: "Measurable Results." }
];

export default function AdaptiveTitle() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % titles.length);
        }, 4000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div style={{ height: '3.5em' }} className="d-flex align-items-center justify-content-center justify-content-lg-start w-100">
            <AnimatePresence mode="wait">
                <motion.h1
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.5, ease: "circOut" }}
                    className="display-1 fw-black text-white tracking-tighter lh-1 mb-0 text-center text-lg-start w-100"
                >
                    {titles[index].main} <br />
                    <span className="text-primary">{titles[index].highlight}</span>
                </motion.h1>
            </AnimatePresence>
        </div>
    );
}
