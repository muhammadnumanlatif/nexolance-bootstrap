import React from 'react';
import MetaHead from '../components/seo/MetaHead';
import LiveStatsCounter from '../components/home/LiveStatsCounter';
import SuccessStories from '../components/home/SuccessStories';
import Testimonials from '../components/home/Testimonials';
import LeadGenForm from '../components/leads/LeadGenForm';
import { motion } from 'framer-motion';

const LeadGenMatrix = () => {
    return (
        <div className="bg-kansas-night min-h-screen pt-12">
            <MetaHead
                title="Initialize Project | Deployment Matrix"
                description="Configure your B2B growth engine. Select your industry and city to initialize performance protocols."
                path="/initialize-project"
            />

            {/* 1. Live Stats Counter - Build Trust First */}
            <LiveStatsCounter />

            {/* 2. Lead Gen Form - Primary CTA */}
            <section className="py-20 px-6 max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter italic">Growth Handshake</h2>
                    <p className="text-slate-500 font-mono text-xs mt-4 uppercase tracking-[0.3em]">Initialize your B2B sync by providing your parameters below</p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <LeadGenForm />
                </motion.div>
            </section>

            {/* 3. Success Stories - Social Proof */}
            <SuccessStories />

            {/* 4. Testimonials - Final Trust Signal */}
            <Testimonials />
        </div>
    );
};

export default LeadGenMatrix;
