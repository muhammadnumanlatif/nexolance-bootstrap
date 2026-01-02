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

    const aeoAnswer = `In the competitive ${city.name} market, our ${displayName} protocol ensures your business captures maximum market share by appearing directly in front of high-intent buyers. We sync your business with local landmarks like ${city.landmarks[0]} to build massive trust.`;

    return (
        <div className="bg-kansas-night">
            <MetaHead
                title={pageTitle}
                description={description}
                path={`/kansas/${city.slug}/${service.slug}${industry ? `/${industry.slug}` : ''}`}
            />

            {/* 1. DYNAMIC HERO SECTION (Geo-Focus) */}
            <section className="relative pt-12 pb-20 px-6 overflow-hidden">
                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    {/* Column 1: Local Logic mesh */}
                    <div className="relative z-10 w-full space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6"
                        >
                            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                            <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest">{city.name} Local Pulse</span>
                        </motion.div>

                        <div className="mb-6">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="flex text-emerald-400">
                                    {[1, 2, 3, 4, 5].map((i) => (
                                        <Star key={i} size={14} fill="currentColor" />
                                    ))}
                                </div>
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                    Local Trust Index: {city.multiplier}x
                                </span>
                            </div>

                            <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tighter text-white mb-6 uppercase italic">
                                Owning the {city.name} <br />
                                <span className="glow-text">Digital Grid.</span>
                            </h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-base md:text-lg text-slate-400 mb-10 leading-relaxed max-w-xl italic"
                            >
                                {aeoAnswer}
                            </motion.p>
                        </div>

                        {/* Bento-lite Stats */}
                        <div className="grid grid-cols-2 gap-4 mb-10">
                            <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                                <MapPin className="text-emerald-500 mb-2" size={20} />
                                <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Geo Targeting</div>
                                <div className="text-sm font-bold text-white mt-1 uppercase italic">{city.landmarks[0]} Hub</div>
                            </div>
                            <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                                <Shield className="text-cyan-500 mb-2" size={20} />
                                <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Market Node</div>
                                <div className="text-sm font-bold text-white mt-1 uppercase italic">{city.zipCodes[0]} Sector</div>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Handshake */}
                    <div className="relative z-10 w-full lg:sticky lg:top-32 h-fit self-start">
                        <LeadGenForm />
                    </div>
                </div>
            </section>

            {/* 2. SUCCESS STORIES */}
            <SuccessStories />

            {/* 3. ROI CALCULATOR */}
            <section className="py-24 px-6 relative overflow-hidden bg-slate-950/20 border-y border-white/5">
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 text-emerald-400 font-mono text-[10px] uppercase tracking-widest mb-4">
                            <Calculator size={14} /> Regional ROI Engine
                        </div>
                        <h2 className="text-3xl md:text-5xl font-black text-white mb-4 uppercase tracking-tighter italic">Calculate {city.name} ROI</h2>
                    </div>

                    <div className="max-w-5xl mx-auto">
                        <SmartQuote initialService={service.slug} />
                    </div>
                </div>
            </section>

            {/* 4. TESTIMONIALS */}
            <Testimonials />

            {/* GEO Footer Grid */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-white/5 pt-20">
                    <div>
                        <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 italic uppercase tracking-tighter text-white">
                            <Rocket className="text-emerald-500" />
                            Targeting {city.name}
                        </h3>
                        <p className="text-slate-400 leading-relaxed italic">
                            Our {displayName.toLowerCase()} protocols are specifically tuned for the Kansas business climate. Whether you're a legal firm in Leawood or a startup in Corporate Woods, we architect systems that convert local search intent into high-value B2B relationships.
                        </p>
                    </div>
                    <div className="glass-card p-6 bg-slate-900/50">
                        <h4 className="font-bold mb-4 font-mono text-[10px] uppercase tracking-widest text-emerald-400 italic">Regional Footprint Cluster</h4>
                        <div className="flex flex-wrap gap-2">
                            {LOCATIONS.filter(l => l.multiplier >= city.multiplier - 0.2 && l.multiplier <= city.multiplier + 0.2).map(l => (
                                <Link key={l.slug} to={`/kansas/${l.slug}/${service.slug}`} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-slate-500 hover:text-emerald-400 hover:border-emerald-500/30 transition-all uppercase font-bold">
                                    {l.name}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CityServiceTemplate;
