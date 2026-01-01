import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { SERVICES, LOCATIONS, CONTENT_MATRIX } from '../data/matrixData';
import MetaHead from '../components/seo/MetaHead';
import SuccessStories from '../components/home/SuccessStories';
import Testimonials from '../components/home/Testimonials';
import LeadGenForm from '../components/leads/LeadGenForm';
import SmartQuote from '../components/leads/SmartQuote';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Zap, Target, Cpu, CheckCircle, ArrowRight, Star, Activity, Rocket, Calculator } from 'lucide-react';

const ServicePage = () => {
    const { service: serviceSlug } = useParams();
    const service = SERVICES.find(s => s.slug === (serviceSlug || 'seo-services')) || SERVICES[0];
    const content = CONTENT_MATRIX.services[service.slug] || CONTENT_MATRIX.services['seo-services'];

    return (
        <div className="bg-kansas-night">
            <MetaHead
                title={`${service.name} | Nexolance Digital Architecture`}
                description={content.simpleWhy}
                path={`/services/${service.slug}`}
            />

            {/* 1. DYNAMIC HERO SECTION (2-Column Architecture) */}
            <section className="relative pt-12 pb-20 px-6 overflow-hidden">
                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    {/* Column 1: Dynamic Logic Mesh */}
                    <div className="relative z-10 w-full space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6"
                        >
                            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                            <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest">Operational Core Node</span>
                        </motion.div>

                        <div className="mb-6">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="flex text-emerald-400">
                                    {[1, 2, 3, 4, 5].map((i) => (
                                        <Star key={i} size={14} fill="currentColor" />
                                    ))}
                                </div>
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                    4.9/5 Precision Engineering Result
                                </span>
                            </div>

                            <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tighter text-white mb-6 uppercase italic">
                                {service.name}: <br />
                                <span className="glow-text">Logic. Scaling. Dominance.</span>
                            </h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-base md:text-lg text-slate-400 mb-10 leading-relaxed max-w-xl italic"
                            >
                                {content.simpleWhy} {content.aeo}
                            </motion.p>
                        </div>

                        {/* Stats Grid Repurposed for Service Velocity */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="grid grid-cols-3 gap-6 mb-10 pb-8 border-b border-white/5"
                        >
                            <div>
                                <div className="text-lg md:text-xl font-bold text-white font-mono">99.9%</div>
                                <div className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Search <br />Velocity</div>
                            </div>
                            <div className="border-l border-white/10 pl-6">
                                <div className="text-lg md:text-xl font-bold text-emerald-400 font-mono">3.2x</div>
                                <div className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Avg ROI <br />Multiplier</div>
                            </div>
                            <div className="border-l border-white/10 pl-6">
                                <div className="text-lg md:text-xl font-bold text-cyan-400 font-mono">REAL_TIME</div>
                                <div className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Node <br />Synchronization</div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Column 2: Service-Specific Handshake */}
                    <div className="relative z-10 w-full lg:sticky lg:top-32 h-fit self-start">
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-3xl blur opacity-10 group-hover:opacity-20 transition duration-1000 group-hover:duration-200" />
                            <div className="relative">
                                <LeadGenForm />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. SUCCESS STORIES (Validation Layer) */}
            <SuccessStories />

            {/* 3. ROI CALCULATOR (Financial Engineering) */}
            <section id="quote" className="py-24 px-6 relative overflow-hidden bg-slate-950/20 border-y border-white/5">
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 text-emerald-400 font-mono text-[10px] uppercase tracking-widest mb-4">
                            <Calculator size={14} /> Matrix Evaluation
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-white mb-4 uppercase tracking-tighter italic">Calculate {service.name} ROI</h2>
                        <p className="text-slate-400 font-mono text-xs uppercase tracking-[0.3em] max-w-2xl mx-auto">Configure your nodes below to visualize the expected financial trajectory.</p>
                    </div>

                    <div className="max-w-5xl mx-auto">
                        <SmartQuote initialService={service.slug} />
                    </div>
                </div>
            </section>

            {/* 4. TESTIMONIALS (Peer Review) */}
            <Testimonials />

            {/* Sub-Section: Regional Hubs (Footer Context) */}
            <section className="py-20 px-6 bg-slate-950/40 border-t border-white/5">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-12">
                        <h3 className="text-xl font-black text-slate-300 uppercase tracking-tighter italic">Global Regional Pulse</h3>
                        <p className="text-slate-500 font-mono text-[10px] uppercase tracking-widest leading-relaxed mt-2 italic">
                            Initialize {service.name} synchronization across the Kansas Market Hubs.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                        {LOCATIONS.slice(0, 11).map((city) => (
                            <Link
                                key={city.slug}
                                to={`/kansas/${city.slug}/${service.slug}`}
                                className="px-4 py-3 bg-white/[0.02] border border-white/5 rounded-xl text-center hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-all group"
                            >
                                <span className="text-[10px] font-mono text-slate-500 group-hover:text-emerald-400 uppercase tracking-widest font-bold">
                                    {city.name}
                                </span>
                            </Link>
                        ))}
                        <Link
                            to="/kansas/directory"
                            className="px-4 py-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-center flex items-center justify-center gap-2 group hover:bg-emerald-500/20 transition-all font-mono"
                        >
                            <span className="text-[10px] text-emerald-400 uppercase tracking-widest font-bold">ALL_NODES</span>
                            <ArrowRight size={10} className="text-emerald-400" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ServicePage;
