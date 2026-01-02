import React from 'react';
import MetaHead from '../components/seo/MetaHead';
import HeroSection from '../components/layout/HeroSection';
import SmartQuote from '../components/leads/SmartQuote';
import { motion } from 'framer-motion';
import { Star, ShieldCheck, Users, Calculator } from 'lucide-react';

const About = () => {
    return (
        <div className="bg-kansas-night">
            <MetaHead
                title="About Nexolance | Kansas City Growth Marketing Experts"
                description="Top-rated Kansas City SEO and growth marketing agency. We help local businesses dominate Google search and generate qualified leads through proven ROI-driven strategies."
                path="/about"
            />

            <HeroSection
                badge="Our Story"
                title="Helping Kansas Business"
                subtitle="Grow Faster."
                description="Nexolance is a marketing agency dedicated to helping businesses succeed. We believe in being 100% transparent with our clients and working hard to get the results you deserve."
            />

            <section className="section-spacing px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24 items-center mb-16 md:mb-32">
                        <div className="space-y-8">
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-emerald-500/5 border border-emerald-500/10"
                            >
                                <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-[0.2em]">Our Approach</span>
                            </motion.div>
                            <h2 className="fluid-h2 text-white italic tracking-[-0.05em]">
                                Real Expertise. <br /><span className="glow-text">Real Results.</span>
                            </h2>
                            <p className="text-slate-500 text-sm md:text-lg font-medium leading-relaxed max-w-xl">
                                We do more than just build websites. We create marketing plans that actually make you money. Our expert designers and marketers understand that your website should be your best salesperson.
                            </p>

                            <div className="flex gap-12 pt-4">
                                <div>
                                    <div className="text-4xl md:text-5xl font-black text-white tracking-tighter">4.9<span className="text-emerald-500 italic">/5</span></div>
                                    <div className="text-[10px] text-slate-500 font-mono uppercase tracking-[0.2em] mt-2 font-bold">Google Rating</div>
                                </div>
                                <div className="border-l border-white/5 pl-12">
                                    <div className="text-4xl md:text-5xl font-black text-white tracking-tighter">100<span className="text-cyan-500 italic">%</span></div>
                                    <div className="text-[10px] text-slate-500 font-mono uppercase tracking-[0.2em] mt-2 font-bold">Satisfaction</div>
                                </div>
                            </div>
                        </div>

                        <div className="relative group">
                            <div className="absolute -inset-1 bg-emerald-500/10 rounded-[2.5rem] blur-2xl opacity-0 group-hover:opacity-100 transition duration-1000" />
                            <div className="glass-card p-2 h-[300px] md:h-[600px] overflow-hidden relative border-white/5">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3102.775878417743!2d-94.609462!3d38.948248!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDU2JzUzLjciTiA5NMKwMzYnMzQuMSJX!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.9) grayscale(1)' }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    className="rounded-[1.5rem]"
                                ></iframe>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="glass-card p-6 md:p-10 border-white/5 hover:border-emerald-500/20 transition-all duration-500 group"
                        >
                            <div className="flex items-center gap-1 mb-6 text-emerald-500">
                                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                            </div>
                            <p className="text-slate-400 text-sm leading-relaxed mb-8 italic">
                                "Their Local SEO approach is better than anything we've seen. We saw a 300% jump in leads in just 3 months."
                            </p>
                            <a href="https://g.page/r/CX-8E5Jw8t_UEAE/review" target="_blank" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest hover:text-emerald-400 transition-colors">
                                Read our reviews →
                            </a>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="glass-card p-6 md:p-10 border-white/5 hover:border-cyan-500/20 transition-all duration-500"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-8">
                                <ShieldCheck size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4 italic uppercase tracking-tighter">Long-term Success.</h3>
                            <p className="text-slate-500 text-sm leading-relaxed font-medium">
                                We stay up-to-date with all the latest changes from search engines to make sure your business continues to grow for years to come.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="glass-card p-6 md:p-10 border-white/5 hover:border-purple-500/20 transition-all duration-500"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-8">
                                <Users size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4 italic uppercase tracking-tighter">Local Expertise.</h3>
                            <p className="text-slate-500 text-sm leading-relaxed font-medium">
                                Proudly serving businesses in Leawood, Overland Park, Wichita, and across the entire Kansas area.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Persistence Layer */}
            <section className="section-spacing bg-white/[0.01] border-t border-white/5 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16 md:mb-24">
                        <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-emerald-500/5 border border-emerald-500/10 mb-6 font-mono text-[10px] uppercase font-bold tracking-[0.2em] text-emerald-400">
                            <Calculator size={14} /> Free Estimate
                        </div>
                        <h2 className="fluid-h2 text-white italic tracking-[-0.05em]">Get Started on <span className="glow-text">Your Plan.</span></h2>
                    </div>
                    <SmartQuote />
                </div>
            </section>

            <div className="section-spacing text-center border-t border-white/5 bg-slate-950/20">
                <div className="max-w-xl mx-auto space-y-4">
                    <h2 className="text-xl md:text-2xl font-black text-white italic uppercase tracking-tighter leading-none">HQ: 8301 State Line Rd</h2>
                    <p className="text-slate-500 text-xs md:text-sm font-mono uppercase tracking-[0.2em] font-bold">Kansas City, MO 64114 • Serving Businesses Everywhere</p>
                </div>
            </div>
        </div>
    );
};

export default About;
