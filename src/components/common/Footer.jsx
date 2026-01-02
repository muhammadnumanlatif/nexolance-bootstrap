import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, ShieldCheck, Globe, CheckCircle } from 'lucide-react';
import { LOCATIONS, SERVICES } from '../../data/matrixData';

const Footer = () => {
    return (
        <footer className="relative mt-12 pt-16 pb-8 md:mt-20 md:pt-24 md:pb-12 border-t border-white/5 bg-slate-950/80 backdrop-blur-3xl overflow-hidden">
            {/* Decorative Gradient Node */}
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 relative z-10">
                {/* Brand Architecture */}
                <div className="space-y-8">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/30 rounded-lg flex items-center justify-center group-hover:bg-emerald-500/20 transition-all">
                            <Zap className="text-emerald-400 w-6 h-6 fill-emerald-400" />
                        </div>
                        <span className="text-2xl font-bold tracking-tighter text-white">NEXOLANCE</span>
                    </Link>
                    <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                        Helping Kansas businesses grow online. From local shops to big companies, we build websites that get results.
                    </p>

                    {/* Enhanced Accessibility Trust Badge */}
                    <div className="group relative inline-flex items-center gap-3 p-3 bg-white/5 rounded-2xl border border-white/10 cursor-help transition-all hover:bg-emerald-500/5 hover:border-emerald-500/30">
                        <div className="relative">
                            <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse" />
                            <div className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-20" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-mono font-bold text-slate-300 uppercase tracking-widest leading-none mb-1">Website Secure</span>
                            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest leading-none">Mobile Friendly</span>
                        </div>

                        <div className="absolute bottom-[calc(100%+12px)] left-0 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 pointer-events-none min-w-[200px]">
                            <div className="glass-card p-4 shadow-2xl border-emerald-500/30">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Performance</span>
                                    <span className="text-emerald-400 font-bold font-mono">100/100</span>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2 text-[10px] text-white">
                                        <CheckCircle size={10} className="text-emerald-500" /> ADA Compliance Verified
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] text-white">
                                        <CheckCircle size={10} className="text-emerald-500" /> Core Web Vitals Peak
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Services */}
                <div>
                    <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-[0.2em] opacity-50 flex items-center gap-2">
                        <Globe size={14} className="text-emerald-500" /> Services
                    </h4>
                    <ul className="space-y-4">
                        {SERVICES.map(s => (
                            <li key={s.slug}>
                                <Link to={`/services/${s.slug}`} className="text-slate-400 hover:text-emerald-400 text-sm transition-all group flex items-center gap-2">
                                    <span className="w-0 h-[1px] bg-emerald-500 group-hover:w-4 transition-all" />
                                    {s.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Service Areas */}
                <div>
                    <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-[0.2em] opacity-50 flex items-center gap-2">
                        <ShieldCheck size={14} className="text-cyan-500" /> Locations
                    </h4>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                        {LOCATIONS.slice(0, 10).map(l => (
                            <Link key={l.slug} to={`/kansas/${l.slug}`} className="text-slate-500 hover:text-white text-xs transition-colors flex items-center gap-1">
                                <span className="w-1 h-1 bg-slate-700 rounded-full" />
                                {l.name}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-[0.2em] opacity-50">Company</h4>
                    <ul className="space-y-4">
                        <li><Link to="/about" className="text-slate-400 hover:text-white text-sm">About Us</Link></li>
                        <li><Link to="/blog" className="text-slate-400 hover:text-white text-sm">Knowledge Base</Link></li>
                        <li><Link to="/glossary" className="text-slate-400 hover:text-white text-sm">Digital Glossary</Link></li>
                        <li><Link to="/quote" className="text-slate-400 hover:text-white text-sm">Contact</Link></li>
                    </ul>
                </div>

                {/* Tools (New Column) */}
                <div>
                    <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-[0.2em] opacity-50">Tools</h4>
                    <ul className="space-y-4">
                        <li><Link to="/growth-simulator" className="text-slate-400 hover:text-white text-sm">Growth Simulator</Link></li>
                        <li><Link to="/vault" className="text-slate-400 hover:text-white text-sm">Client Vault</Link></li>
                        <li><Link to="/review" className="text-slate-400 hover:text-white text-sm">Feedback Hub</Link></li>
                        <li><Link to="/policies/service" className="text-slate-400 hover:text-white text-sm">Legal Policies</Link></li>
                    </ul>

                    <div className="mt-12 pt-8 border-t border-white/5 space-y-4">
                        <div className="flex items-center gap-2 text-slate-500 text-[10px] font-mono tracking-widest">
                            <div className="w-2 h-2 bg-emerald-900 rounded-full" />
                            SECURE CONNECTION
                        </div>
                        <div className="flex items-center gap-2 mt-4 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700/50 w-fit">
                            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse" />
                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Kansas Operated</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-slate-600 text-[10px] font-mono tracking-widest">
                    © {new Date().getFullYear()} NEXOLANCE.AGENCY — REGISTRAR: KANSAS STATE OFFICE
                </div>
                <div className="flex gap-8">
                    <a href="https://linkedin.com/company/nexolance" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-emerald-400 text-[10px] font-bold uppercase tracking-[0.2em] transition-colors">LinkedIn</a>
                    <a href="https://x.com/nexolance" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-emerald-400 text-[10px] font-bold uppercase tracking-[0.2em] transition-colors">X/Twitter</a>
                    <a href="https://github.com/muhammadnumanlatif/Nexolance" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-emerald-400 text-[10px] font-bold uppercase tracking-[0.2em] transition-colors">GitHub</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
