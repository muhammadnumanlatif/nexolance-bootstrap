import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { SERVICES, LOCATIONS, CONTENT_MATRIX } from '../data/matrixData';
import MetaHead from '../components/seo/MetaHead';
import SuccessStories from '../components/home/SuccessStories';
import Testimonials from '../components/home/Testimonials';
import LeadGenForm from '../components/leads/LeadGenForm';
import SmartQuote from '../components/leads/SmartQuote';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Zap, Target, Cpu, CheckCircle, ArrowRight, Star, Activity, Rocket, Calculator, Globe } from 'lucide-react';
import ScrollHint from '../components/common/ScrollHint';

const ServicePage = () => {
    const { service: serviceSlug } = useParams();
    const service = SERVICES.find(s => s.slug === (serviceSlug || 'seo-services')) || SERVICES[0];
    const content = CONTENT_MATRIX.services[service.slug] || CONTENT_MATRIX.services['seo-services'];
    const metricsScrollRef = React.useRef(null);

    return (
        <div className="bg-kansas-night">
            <MetaHead
                title={`${service.name} | Nexolance Digital Architecture`}
                description={content.simpleWhy}
                path={`/services/${service.slug}`}
            />

            {/* 1. DYNAMIC HERO SECTION (2-Column Architecture) */}
            <section className="relative pt-24 md:pt-32 pb-12 md:pb-32 px-6 overflow-hidden">
                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    {/* Column 1: Dynamic Logic Mesh */}
                    <div className="relative z-10 w-full space-y-12">
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-emerald-500/5 border border-emerald-500/10"
                        >
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-[0.2em]">Service: {service.name}</span>
                        </motion.div>

                        <div>
                            <div className="flex items-center gap-2 mb-6">
                                <div className="flex text-emerald-500">
                                    {[1, 2, 3, 4, 5].map((i) => (
                                        <Star key={i} size={14} fill="currentColor" />
                                    ))}
                                </div>
                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] font-mono">
                                    Expert Service
                                </span>
                            </div>

                            <h1 className="text-5xl md:text-8xl font-black leading-none tracking-tighter text-white mb-8 uppercase italic">
                                {service.name} <br />
                                <span className="glow-text tracking-[-0.05em]">Solutions.</span>
                            </h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-base md:text-xl text-slate-500 mb-12 leading-relaxed max-w-xl font-medium"
                            >
                                {content.simpleWhy} {content.aeo}
                            </motion.p>

                            {/* Service Velocity Metrics */}
                            <div className="relative">
                                <ScrollHint containerRef={metricsScrollRef} className="md:hidden" />
                                <div ref={metricsScrollRef} className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar md:grid md:grid-cols-3 gap-8 md:gap-12 pt-8 border-t border-white/5 pb-4 md:pb-0">
                                    <div className="min-w-[50%] md:min-w-0 snap-center flex-shrink-0 pl-6 md:pl-0 first:pl-0">
                                        <div className="text-3xl md:text-4xl font-black text-white tracking-tighter">99.9<span className="text-emerald-500 italic">%</span></div>
                                        <div className="text-[9px] text-slate-500 uppercase tracking-[0.2em] font-mono font-bold mt-2 leading-tight">Client <br />Retention</div>
                                    </div>
                                    <div className="min-w-[50%] md:min-w-0 snap-center flex-shrink-0 border-l border-white/5 pl-8 md:pl-12">
                                        <div className="text-3xl md:text-4xl font-black text-emerald-500 tracking-tighter">3.2<span className="text-white italic">x</span></div>
                                        <div className="text-[9px] text-slate-500 uppercase tracking-[0.2em] font-mono font-bold mt-2 leading-tight">Avg ROI <br />Growth</div>
                                    </div>
                                    <div className="min-w-[50%] md:min-w-0 snap-center flex-shrink-0 border-l border-white/5 pl-8 md:pl-12 pr-6 md:pr-0">
                                        <div className="text-3xl md:text-4xl font-black text-cyan-500 tracking-tighter">ACTIVE</div>
                                        <div className="text-[9px] text-slate-500 uppercase tracking-[0.2em] font-mono font-bold mt-2 leading-tight">Online <br />Support</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Lead Gen Form with High Visibility */}
                    <div className="relative z-10 w-full lg:sticky lg:top-32 h-fit self-start">
                        <div className="relative group p-1">
                            <div className="absolute -inset-2 bg-gradient-to-r from-emerald-500/10 to-transparent rounded-[3rem] blur-2xl opacity-50 group-hover:opacity-100 transition duration-1000" />
                            <LeadGenForm className="relative" />
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. SUCCESS STORIES (Validation Layer) */}
            <SuccessStories />

            {/* 3. ROI CALCULATOR (Financial Engineering) */}
            <section id="quote-container" className="section-spacing px-6 relative overflow-hidden bg-white/[0.01] border-y border-white/5">
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="text-center mb-16 md:mb-24">
                        <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-emerald-500/5 border border-emerald-500/10 mb-6 font-mono text-[10px] uppercase font-bold tracking-[0.2em] text-emerald-400">
                            <Calculator size={14} /> Get an Estimate
                        </div>
                        <h2 className="fluid-h2 text-white italic tracking-[-0.05em]">Calculate {service.name} <span className="glow-text">ROI.</span></h2>
                        <p className="text-slate-500 text-sm md:text-lg max-w-xl mx-auto mt-6 font-medium leading-relaxed">
                            See how much revenue you could generate with our services calculator.
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto">
                        <SmartQuote initialService={service.slug} />
                    </div>
                </div>
            </section>

            {/* 4. TESTIMONIALS (Peer Review) */}
            <Testimonials />

            {/* Regional Hubs Deployment Grid */}
            <section className="section-spacing px-6 bg-slate-950/40 border-t border-white/5">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-16 md:mb-20">
                        <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-cyan-500/5 border border-cyan-500/10 mb-6 font-mono text-[10px] uppercase font-bold tracking-[0.2em] text-cyan-400">
                            <Globe size={14} /> Global Reach
                        </div>
                        <h3 className="fluid-h2 text-white italic tracking-[-0.05em]">Local Service Areas.</h3>
                        <p className="text-slate-500 text-sm md:text-lg max-w-xl mt-6 font-medium leading-relaxed">
                            We offer our {service.name.toLowerCase()} services in all these major Kansas cities.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
                        {LOCATIONS.slice(0, 11).map((city) => (
                            <Link
                                key={city.slug}
                                to={`/kansas/${city.slug}/${service.slug}`}
                                className="glass-card p-6 text-center hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-all group border-white/5"
                            >
                                <span className="text-[10px] font-mono text-slate-500 group-hover:text-emerald-400 uppercase tracking-[0.2em] font-bold block mb-1">
                                    {city.slug.replace('-', '_')}
                                </span>
                                <span className="text-xs md:text-sm font-black text-white italic group-hover:text-white transition-colors">
                                    {city.name}
                                </span>
                            </Link>
                        ))}
                        <Link
                            to="/kansas/directory"
                            className="glass-card p-6 !bg-emerald-500/10 border-emerald-500/20 text-center flex flex-col items-center justify-center gap-2 group hover:bg-emerald-500/20 transition-all"
                        >
                            <span className="text-[10px] text-emerald-400 uppercase tracking-[0.2em] font-mono font-bold">ALL LOCATIONS</span>
                            <div className="flex items-center gap-2 text-white font-black italic text-sm">
                                View Full List <ArrowRight size={14} />
                            </div>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ServicePage;
