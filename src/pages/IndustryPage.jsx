
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, TrendingUp, Users, Shield } from 'lucide-react';
import MetaHead from '../components/seo/MetaHead';
import { INDUSTRIES, LOCATIONS } from '../data/matrixData';

const IndustryPage = () => {
    const { industry } = useParams();
    // In a real app, you'd lookup the industry data here.
    // Assuming simple mapping or pass-through for now.

    // Fallback data if not found in matrix (simulated)
    const industryName = industry.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

    return (
        <div className="pt-32 pb-20 px-6 min-h-screen">
            <MetaHead
                title={`${industryName} Marketing Agency | Kansas B2B Growth`}
                description={`Specialized SEO and digital marketing services for ${industryName} companies in Kansas. Dominate your niche with Nexolance.`}
                path={`/industries/${industry}`}
            />

            <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[10px] font-mono font-bold text-emerald-500 uppercase tracking-widest">Industry Vertical</span>
                        </div>
                        <h1 className="fluid-h1 text-white italic tracking-tighter mb-6">
                            Dominate the <span className="text-emerald-500">{industryName}</span> Market.
                        </h1>
                        <p className="text-slate-400 text-lg leading-relaxed mb-8">
                            Generic marketing doesn't work for specialized fields. You need a strategy that understands the nuances of the {industryName} sales cycle in Kansas.
                        </p>
                        <Link to="/quote" className="primary-button">
                            Get {industryName} Proposal <ArrowRight size={18} />
                        </Link>
                    </div>
                    <div className="relative">
                        <div className="absolute -inset-4 bg-emerald-500/20 blur-3xl rounded-full" />
                        <div className="glass-card p-8 relative border-emerald-500/30">
                            <h3 className="text-white font-bold mb-6 uppercase tracking-widest">Vertical Performance</h3>
                            <div className="space-y-6">
                                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                                    <div className="flex items-center gap-3">
                                        <TrendingUp className="text-emerald-500" />
                                        <span className="text-slate-300 font-bold">Search Volume</span>
                                    </div>
                                    <span className="text-emerald-400 font-mono font-bold">+240%</span>
                                </div>
                                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                                    <div className="flex items-center gap-3">
                                        <Users className="text-cyan-500" />
                                        <span className="text-slate-300 font-bold">Client Acquisition</span>
                                    </div>
                                    <span className="text-cyan-400 font-mono font-bold">High Intent</span>
                                </div>
                                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                                    <div className="flex items-center gap-3">
                                        <Shield className="text-purple-500" />
                                        <span className="text-slate-300 font-bold">Market Leadership</span>
                                    </div>
                                    <span className="text-purple-400 font-mono font-bold">Establish Authority</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Simulated Content Chunks */}
                <div className="space-y-12 max-w-4xl mx-auto">
                    <section>
                        <h2 className="text-3xl font-black text-white italic mb-6">Why {industryName} Needs Specialized SEO</h2>
                        <p className="text-slate-400 leading-relaxed">
                            Startups and general agencies treat every client the same. But in {industryName}, the keywords are technical, the B2B buyers are skeptical, and the decision process is long. We build content that speaks directly to your procurement officers and decision-makers.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default IndustryPage;
