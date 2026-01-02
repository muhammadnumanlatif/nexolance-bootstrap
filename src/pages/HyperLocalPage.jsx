
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Building2, Store } from 'lucide-react';
import MetaHead from '../components/seo/MetaHead';

const HyperLocalPage = () => {
    const { city, landmark } = useParams();

    // Formatting
    const cityName = city.charAt(0).toUpperCase() + city.slice(1).replace(/-/g, ' ');
    const landmarkName = landmark.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

    return (
        <div className="pt-32 pb-20 px-6 min-h-screen">
            <MetaHead
                title={`Digital Marketing near ${landmarkName} | ${cityName} SEO`}
                description={`Premium SEO and web design services for businesses located near ${landmarkName} in ${cityName}, KS. Targeted local growth strategies.`}
                path={`/kansas/${city}/${landmark}`}
                // Inject specific GEO Coordinates for this landmark (simulation)
                localOverride={{
                    latitude: "38.91", // Simulated
                    longitude: "-94.64",
                    addressLocality: cityName
                }}
            />

            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6"
                    >
                        <MapPin size={14} className="text-blue-500" />
                        <span className="text-[10px] font-mono font-bold text-blue-500 uppercase tracking-widest">Hyper-Local Targeting</span>
                    </motion.div>
                    <h1 className="fluid-h2 text-white italic tracking-tighter mb-6">
                        Growth Strategies for <br />
                        <span className="text-blue-500">{landmarkName}</span> Businesses.
                    </h1>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
                        You aren't just in {cityName}. You are in the heart of its commerce. We help you dominate the search results for customers right in your neighborhood.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-20">
                    <div className="glass-card p-10 border-blue-500/20">
                        <h2 className="text-2xl font-black text-white italic mb-6">Dominate "Near Me" Searches</h2>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400"><Navigation size={18} /></div>
                                <div>
                                    <h4 className="text-white font-bold text-sm uppercase">Proximity Signals</h4>
                                    <p className="text-slate-400 text-sm">We optimize your signals to show you as the #1 choice for anyone searching within a 5-mile radius of {landmarkName}.</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400"><Building2 size={18} /></div>
                                <div>
                                    <h4 className="text-white font-bold text-sm uppercase">B2B Networking</h4>
                                    <p className="text-slate-400 text-sm">Target the other businesses and professionals working in {landmarkName} with precise digital ads.</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="glass-card p-1 rounded-3xl bg-slate-800">
                        {/* Simulated Map Embed */}
                        <div className="w-full h-full rounded-[20px] bg-slate-700 flex items-center justify-center relative overflow-hidden group">
                            <div className="absolute inset-0 bg-slate-900 opacity-50"></div>
                            <div className="text-center relative z-10">
                                <MapPin size={48} className="text-red-500 mx-auto mb-4 animate-bounce" />
                                <p className="text-white font-mono uppercase tracking-widest text-xs">Targeting {landmarkName} Zone</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="text-center p-12 glass-card border-white/5 bg-gradient-to-br from-blue-900/20 to-emerald-900/20">
                    <h3 className="text-white font-bold text-xl mb-4">Are you located near {landmarkName}?</h3>
                    <p className="text-slate-400 mb-8 max-w-xl mx-auto">
                        We offer exclusive "neighbor" rates for businesses in this district to help build a strong local economy.
                    </p>
                    <Link to="/quote" className="primary-button">
                        Claim Neighborhood Rate
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default HyperLocalPage;
