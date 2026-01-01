import React from 'react';
import MetaHead from '../components/seo/MetaHead';
import HeroSection from '../components/layout/HeroSection';
import SmartQuote from '../components/leads/SmartQuote';
import { Star, ShieldCheck, Users, Calculator } from 'lucide-react';

const About = () => {
    return (
        <div className="bg-kansas-night">
            <MetaHead
                title="About Nexolance"
                description="Kansas's leading B2B digital architects."
                path="/about"
            />

            <HeroSection
                badge="Architect Profile"
                title="Architecting the Future"
                subtitle="of Kansas B2B."
                description="Nexolance is a technical agency founded on the principles of 'Glass & Grit'. We provides total visibility into our engineering processes and the relentless persistence required to dominate search markets."
            />

            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
                    <div>
                        <h2 className="text-4xl font-bold mb-8">The Engine Behind <br /><span className="glow-text">The Results.</span></h2>
                        <p className="text-slate-400 text-lg leading-relaxed mb-8">
                            We don't just 'do SEO'. We engineer growth machines. Our team consists of Principal Architects and Senior UI/UX Designers who understand that a website is a tool for revenue, not just a digital business card.
                        </p>

                        <div className="flex gap-8">
                            <div className="text-center">
                                <div className="text-3xl font-bold font-mono text-white">4.9/5</div>
                                <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">GMB Rating</div>
                            </div>
                            <div className="text-center border-l border-white/10 pl-8">
                                <div className="text-3xl font-bold font-mono text-white">100%</div>
                                <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Success Rate</div>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card p-4 h-[400px] overflow-hidden relative">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3102.775878417743!2d-94.609462!3d38.948248!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDU2JzUzLjciTiA5NMKwMzYnMzQuMSJX!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.9)' }}
                            allowFullScreen=""
                            loading="lazy"
                        ></iframe>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="glass-card p-8 border-emerald-500/20">
                        <div className="flex items-center gap-2 mb-4 text-emerald-400">
                            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                        </div>
                        <p className="text-sm italic text-slate-300 mb-6">"Their Local SEO logic is unlike anything we've seen. We saw a 300% jump in qualified leads in just 3 months."</p>
                        <a href="https://g.page/r/CX-8E5Jw8t_UEAE/review" target="_blank" className="text-xs font-bold text-emerald-500 hover:underline">View Live Trust Widget →</a>
                    </div>

                    <div className="glass-card p-8">
                        <ShieldCheck className="text-cyan-400 mb-6" size={32} />
                        <h3 className="text-xl font-bold mb-2">Military-Grade SEO</h3>
                        <p className="text-slate-400 text-sm">Every strategy is stress-tested against the latest search engine algorithm updates.</p>
                    </div>

                    <div className="glass-card p-8">
                        <Users className="text-purple-400 mb-6" size={32} />
                        <h3 className="text-xl font-bold mb-2">Kansas Core</h3>
                        <p className="text-slate-400 text-sm">Proudly serving the Leawood, Overland Park, and Wichita business hubs since inception.</p>
                    </div>
                </div>
            </section>

            {/* Persistence Layer */}
            <section className="py-24 bg-slate-950/20 border-t border-white/5">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 text-emerald-400 font-mono text-[10px] uppercase tracking-widest mb-4">
                            <Calculator size={14} /> Matrix Evaluation
                        </div>
                        <h2 className="text-4xl font-bold mb-4">Validate Your Project Node</h2>
                    </div>
                    <SmartQuote />
                </div>
            </section>

            <div className="text-center py-20 border-t border-white/5">
                <h2 className="text-2xl font-bold mb-2">HQ: 8301 State Line Rd</h2>
                <p className="text-slate-400">Kansas City, MO 64114 (Serving Both Sides of the Line)</p>
            </div>
        </div>
    );
};

export default About;
