import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { LOCATIONS, SERVICES, INDUSTRIES, CONTENT_MATRIX } from '../data/matrixData';
import MetaHead from '../components/seo/MetaHead';
import SuccessStories from '../components/home/SuccessStories';
import Testimonials from '../components/home/Testimonials';
import LeadGenForm from '../components/leads/LeadGenForm';
import SmartQuote from '../components/leads/SmartQuote';
import { motion } from 'framer-motion';
import { MapPin, Zap, Shield, BarChart3, Rocket, Calculator, Star, ArrowRight } from 'lucide-react';

const CityServiceTemplate = () => {
    const { city: citySlug, service: serviceSlug, industry: industrySlug } = useParams();

    const city = LOCATIONS.find(l => l.slug === citySlug) || LOCATIONS[0];
    const service = SERVICES.find(s => s.slug === (serviceSlug || (industrySlug ? 'local-seo' : 'seo-services'))) || SERVICES[0];
    const industry = INDUSTRIES.find(i => i.slug === industrySlug);

    const displayName = industry ? `${industry.name} SEO` : service.name;
    const pageTitle = `${displayName} in ${city.name} | Nexolance Digital Architecture`;
    const landmarkList = city.landmarks?.length > 1 ? `${city.landmarks[0]} and ${city.landmarks[1]}` : (city.landmarks?.[0] || 'the city center');
    const description = `The most effective way to grow a ${city.name} business is through structural SEO. Owning the local digital grid near ${landmarkList}.`;

    const aeoAnswer = `In the competitive ${city.name} market, our ${displayName} strategies ensure your business captures maximum market share by appearing directly in front of buyers. We help your business rank near local landmarks like ${city.landmarks[0]} to build trust.`;

    return (
        <div className="bg-kansas-night">
            <MetaHead
                title={pageTitle}
                description={description}
                path={industry
                    ? `/kansas/${city.slug}/local-seo/${industry.slug}`
                    : serviceSlug
                        ? `/kansas/${city.slug}/${service.slug}`
                        : `/kansas/${city.slug}`
                }
            />

            {/* 1. DYNAMIC HERO SECTION (Geo-Focus) */}
            <section className="relative pt-24 pb-32 px-6 overflow-hidden">
                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    {/* Column 1: Local Logic mesh */}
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
                            <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-[0.2em]">{city.name} Service Area</span>
                        </motion.div>

                        <div>
                            <div className="flex items-center gap-2 mb-6">
                                <div className="flex text-emerald-500">
                                    {[1, 2, 3, 4, 5].map((i) => (
                                        <Star key={i} size={14} fill="currentColor" />
                                    ))}
                                </div>
                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] font-mono">
                                    Trust Score: {city.multiplier}x
                                </span>
                            </div>

                            <h1 className="text-5xl md:text-8xl font-black leading-none tracking-tighter text-white mb-8 uppercase italic">
                                Dominating the {city.name} <br />
                                <span className="glow-text tracking-[-0.05em]">Market.</span>
                            </h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-base md:text-xl text-slate-500 mb-12 leading-relaxed max-w-xl font-medium"
                            >
                                {aeoAnswer}
                            </motion.p>

                            {/* Bento-lite Geo Stats */}
                            <div className="grid grid-cols-2 gap-6 pt-8 border-t border-white/5">
                                <div className="glass-card p-6 border-white/5 bg-white/[0.01]">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                                            <MapPin size={20} />
                                        </div>
                                        <div className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em] font-bold">Location</div>
                                    </div>
                                    <div className="text-sm md:text-base font-black text-white italic truncate uppercase tracking-tighter">
                                        {city.landmarks[0]} Area
                                    </div>
                                </div>
                                <div className="glass-card p-6 border-white/5 bg-white/[0.01]">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                                            <Shield size={20} />
                                        </div>
                                        <div className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em] font-bold">Zip Code</div>
                                    </div>
                                    <div className="text-sm md:text-base font-black text-white italic truncate uppercase tracking-tighter">
                                        {city.zipCodes[0]}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Lead Gen Form */}
                    <div className="relative z-10 w-full lg:sticky lg:top-32 h-fit self-start">
                        <div className="relative group p-1">
                            <div className="absolute -inset-2 bg-gradient-to-r from-emerald-500/10 to-transparent rounded-[3rem] blur-2xl opacity-50 group-hover:opacity-100 transition duration-1000" />
                            <LeadGenForm className="relative" />
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. SUCCESS STORIES */}
            <SuccessStories />

            {/* 3. ROI CALCULATOR */}
            <section id="quote-container" className="section-spacing px-6 relative overflow-hidden bg-white/[0.01] border-y border-white/5">
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="text-center mb-16 md:mb-24">
                        <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-emerald-500/5 border border-emerald-500/10 mb-6 font-mono text-[10px] uppercase font-bold tracking-[0.2em] text-emerald-400">
                            <Calculator size={14} /> Get an Estimate
                        </div>
                        <h2 className="fluid-h2 text-white italic tracking-[-0.05em]">Calculate {city.name} <span className="glow-text">ROI.</span></h2>
                        <p className="text-slate-500 text-sm md:text-lg max-w-xl mx-auto mt-6 font-medium leading-relaxed">
                            See how much revenue you could generate with our services calculator.
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto">
                        <SmartQuote initialService={service.slug} />
                    </div>
                </div>
            </section>

            {/* 4. TESTIMONIALS */}
            <Testimonials />

            {/* GEO Footer Grid */}
            <section className="section-spacing px-6 bg-slate-950/40 border-t border-white/5">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
                        <div className="space-y-8">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                                    <Rocket size={24} />
                                </div>
                                <h3 className="fluid-h2 text-white italic tracking-[-0.05em] !text-3xl md:!text-4xl">Serving {city.name}.</h3>
                            </div>
                            <p className="text-slate-500 text-base md:text-lg font-medium leading-relaxed italic">
                                Our {displayName.toLowerCase()} strategies are specifically tuned for the Kansas business climate. Whether you're a legal firm in Leawood or a startup in Corporate Woods, we build solutions that help you grow.
                            </p>
                        </div>

                        <div className="glass-card p-10 border-white/5 bg-white/[0.01]">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] font-bold text-slate-500 italic">Nearby Service Areas</h4>
                            </div>
                            <div className="flex flex-wrap gap-2 md:gap-3">
                                {LOCATIONS.filter(l => l.multiplier >= city.multiplier - 0.2 && l.multiplier <= city.multiplier + 0.2).map(l => (
                                    <Link
                                        key={l.slug}
                                        to={industry
                                            ? `/kansas/${l.slug}/local-seo/${industry.slug}`
                                            : serviceSlug
                                                ? `/kansas/${l.slug}/${service.slug}`
                                                : `/kansas/${l.slug}`
                                        }
                                        className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-[10px] text-slate-400 hover:text-emerald-400 hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all uppercase font-black font-mono tracking-widest"
                                    >
                                        {l.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CityServiceTemplate;
