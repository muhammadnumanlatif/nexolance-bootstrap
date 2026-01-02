import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MapPin, ChevronDown, Zap, Target, Rocket, ShieldCheck, ArrowRight, Activity, ChevronRight, Cpu, Database } from 'lucide-react';
import { LOCATIONS, SERVICES, INDUSTRIES } from '../../data/matrixData';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeTab, setActiveTab] = useState(null);
    const [scrolled, setScrolled] = useState(false);
    const [visible, setVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const location = useLocation();

    // Scroll listener for header visibility and depth
    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            // Visibility logic
            if (currentScrollY > 100) {
                if (currentScrollY > lastScrollY) {
                    setVisible(false); // Scrolling down - hide
                } else {
                    setVisible(true); // Scrolling up - show
                }
            } else {
                setVisible(true);
            }

            // Depth logic
            setScrolled(currentScrollY > 20);
            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY]);

    // Close menu on route change
    useEffect(() => {
        setIsMenuOpen(false);
        setActiveTab(null);
        setVisible(true); // Ensure header is visible on new page
    }, [location]);

    // Prevent body scroll when menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
            document.body.style.touchAction = 'none';
        } else {
            document.body.style.overflow = '';
            document.body.style.touchAction = '';
        }
        return () => {
            document.body.style.overflow = '';
            document.body.style.touchAction = '';
        };
    }, [isMenuOpen]);

    return (
        <header
            className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 py-4 px-6 md:px-12 pointer-events-none ${scrolled ? 'lg:py-2' : 'lg:py-6'} 
                ${!visible ? '-translate-y-full md:translate-y-0' : 'translate-y-0'}`}
        >
            <div className="max-w-[1600px] mx-auto flex items-center justify-between pointer-events-auto relative">

                {/* 1. Brand Architecture */}
                <Link to="/" className="flex items-center gap-2 group z-[110]">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-500 rounded-xl flex items-center justify-center group-hover:rotate-[15deg] transition-all duration-500 shadow-2xl shadow-emerald-500/20">
                        <Zap className="text-white w-6 h-6 md:w-7 md:h-7 fill-white" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xl md:text-2xl font-black tracking-[ -0.05em] text-white leading-none">NEXOLANCE</span>
                        <span className="text-[8px] font-mono text-emerald-500 font-bold uppercase tracking-[0.3em] mt-1 hidden sm:block">Growth_Engine</span>
                    </div>
                </Link>

                {/* 2. Desktop Navigation Matrix (XL+) */}
                <nav className="hidden lg:flex items-center gap-2 glass-card py-1.5 px-2 backdrop-blur-3xl bg-slate-950/40 border-white/10">
                    <Link
                        to="/"
                        className={`px-4 py-2 text-sm font-bold uppercase tracking-widest transition-all rounded-lg ${location.pathname === '/' ? 'text-emerald-400 bg-white/5' : 'text-slate-400 hover:text-white hover:bg-white/5'
                            }`}
                    >
                        Home
                    </Link>

                    {/* Services Dropdown Trigger */}
                    <div className="relative" onMouseEnter={() => setActiveTab('services')} onMouseLeave={() => setActiveTab(null)}>
                        <button
                            className={`flex items-center gap-2 px-4 py-2 text-sm font-bold uppercase tracking-widest transition-all rounded-lg ${activeTab === 'services' ? 'text-emerald-400 bg-white/5' : 'text-slate-400 hover:text-white hover:bg-white/5'
                                }`}
                        >
                            Services <ChevronDown size={14} className={`transition-transform duration-300 ${activeTab === 'services' ? 'rotate-180' : ''}`} />
                        </button>
                    </div>

                    <Link
                        to="/kansas/directory"
                        className="px-4 py-2 text-sm font-bold uppercase tracking-widest text-slate-400 hover:text-white hover:bg-white/5 transition-all rounded-lg"
                    >
                        Locations
                    </Link>

                    <Link
                        to="/about"
                        className={`px-4 py-2 text-sm font-bold uppercase tracking-widest transition-all rounded-lg ${location.pathname === '/about' ? 'text-emerald-400 bg-white/5' : 'text-slate-400 hover:text-white hover:bg-white/5'
                            }`}
                    >
                        About
                    </Link>

                    <div className="w-[1px] h-4 bg-white/10 mx-2" />

                    <Link
                        to="/quote"
                        className={`px-4 py-2 text-sm font-bold uppercase tracking-widest transition-all rounded-lg ${location.pathname === '/quote' ? 'text-emerald-400 bg-white/5' : 'text-slate-400 hover:text-white hover:bg-white/5'
                            }`}
                    >
                        ROI CALCULATOR
                    </Link>
                </nav>

                {/* 3. Action Hub: Unique Click Button Design */}
                <div className="flex items-center gap-4">
                    {/* Live Status Pulse (Visible on MD+) */}
                    <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 bg-slate-900 border border-white/5 rounded-full">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                        <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-tighter">Architects Online</span>
                    </div>

                    {/* THE UNIQUE CTA BUTTON - HIDDEN ON MOBILE */}
                    <Link
                        to="/initialize-project"
                        className="hidden md:flex relative group overflow-hidden rounded-xl md:rounded-2xl"
                    >
                        {/* Shimmer/Scanline effect wrapper */}
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-cyan-400 to-emerald-500 bg-[length:200%_100%] animate-ticker opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                        <div className="relative m-[1px] px-4 py-2 md:px-8 md:py-3.5 bg-slate-950 backdrop-blur-xl rounded-[calc(1rem-1px)] md:rounded-[calc(1.5rem-1px)] flex items-center gap-3 active:scale-95 transition-all">
                            <span className="text-[10px] md:text-sm font-black text-white uppercase italic tracking-tighter group-hover:text-emerald-400 transition-colors">
                                GET FREE QUOTE
                            </span>
                            <ArrowRight size={16} className="text-emerald-500 group-hover:translate-x-1 transition-transform" />

                            {/* Inner Glow Pulse */}
                            <div className="absolute inset-0 bg-emerald-500/5 group-hover:bg-emerald-500/10 transition-colors" />
                        </div>
                    </Link>

                    {/* Mobile Menu Trigger */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="lg:hidden p-3 text-white bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all active:scale-90"
                    >
                        {isMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>

                {/* --- MEGA MENU OVERLAY (Desktop) --- */}
                <AnimatePresence>
                    {activeTab === 'services' && (
                        <motion.div
                            initial={{ opacity: 0, y: 15, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 15, scale: 0.98 }}
                            onMouseEnter={() => setActiveTab('services')}
                            onMouseLeave={() => setActiveTab(null)}
                            className="absolute top-20 left-0 w-full glass-card p-1 border-white/10 bg-slate-900/95 backdrop-blur-3xl shadow-[0_40px_100px_rgba(0,0,0,0.8)] z-[90]"
                        >
                            <div className="grid grid-cols-12">
                                {/* Section A: Core Engineering Pillars */}
                                <div className="col-span-8 p-10 border-r border-white/5">
                                    <div className="flex items-center justify-between mb-10">
                                        <div className="flex items-center gap-3">
                                            <Cpu className="text-emerald-500" />
                                            <h4 className="text-lg font-black text-white uppercase italic tracking-tighter">Engineering Pillars</h4>
                                        </div>
                                        <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest font-bold">Node_Sync_Ready</div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-6">
                                        {SERVICES.map((s) => {
                                            const labelMap = {
                                                "seo-services": "Need to rank higher?",
                                                "local-seo": "Need local customers?",
                                                "ecommerce-seo": "Need more online sales?",
                                                "landing-page-optimization": "Website not converting?"
                                            };
                                            return (
                                                <Link
                                                    key={s.slug}
                                                    to={`/services/${s.slug}`}
                                                    className="group p-6 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all"
                                                    onClick={() => setActiveTab(null)}
                                                >
                                                    <div className="flex gap-5">
                                                        <div className="p-4 bg-slate-900 rounded-2xl group-hover:bg-emerald-500/20 transition-colors shadow-lg shadow-black/40">
                                                            <s.icon className="text-emerald-500" size={24} />
                                                        </div>
                                                        <div>
                                                            <div className="text-[9px] font-mono text-emerald-500/50 uppercase mb-1">{labelMap[s.slug] || "Growth Solution"}</div>
                                                            <div className="font-black text-white uppercase italic tracking-tighter mb-1">{s.name}</div>
                                                            <div className="text-slate-500 text-[11px] leading-relaxed">Simple logic for massive growth.</div>
                                                        </div>
                                                    </div>
                                                </Link>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Section B: Deployment Portals */}
                                <div className="col-span-4 p-10 bg-white/[0.02]">
                                    <div className="flex items-center gap-3 mb-10">
                                        <Activity className="text-cyan-500" />
                                        <h4 className="text-lg font-black text-white uppercase italic tracking-tighter">Deployment Portals</h4>
                                    </div>

                                    <div className="space-y-4">
                                        <Link
                                            to="/quote"
                                            className="block p-8 rounded-3xl bg-cyan-500/10 border border-cyan-500/20 hover:bg-cyan-500/20 transition-all group"
                                            onClick={() => setActiveTab(null)}
                                        >
                                            <div className="flex items-start gap-4">
                                                <Rocket className="text-cyan-400 mt-1" size={24} />
                                                <div>
                                                    <div className="font-black text-white text-lg uppercase italic tracking-tighter">ROI CALCULATOR HUB</div>
                                                    <p className="text-slate-400 text-xs mt-2 leading-relaxed">Precision ROI calculation using the Nexolance pricing engine.</p>
                                                </div>
                                            </div>
                                        </Link>

                                        <div className="mt-8 p-6 bg-slate-950/50 rounded-2xl border border-white/5">
                                            <div className="flex items-center gap-2 mb-3">
                                                <ShieldCheck className="text-slate-500" size={14} />
                                                <span className="text-[10px] font-mono text-slate-500 uppercase font-bold tracking-widest">Architect Verified</span>
                                            </div>
                                            <p className="text-[10px] text-slate-600 leading-relaxed italic">
                                                All deployments are synchronized with the Nexolance Grit Protocol.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* --- MOBILE FULLSCREEN MENU --- */}
            <AnimatePresence>
                {isMenuOpen && (
                    <>
                        {/* Backdrop with blur */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] lg:hidden pointer-events-auto"
                            onClick={() => setIsMenuOpen(false)}
                        />

                        {/* Menu Panel */}
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 bottom-0 w-full sm:w-[400px] bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 z-[201] lg:hidden flex flex-col shadow-2xl border-l border-white/10 pointer-events-auto"
                            style={{
                                maxHeight: '100vh',
                                overscrollBehavior: 'contain',
                                touchAction: 'pan-y'
                            }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between p-6 border-b border-white/10 bg-slate-950/50 backdrop-blur-xl">
                                <Link to="/" className="flex items-center gap-2" onClick={() => setIsMenuOpen(false)}>
                                    <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/30">
                                        <Zap className="text-white w-6 h-6 fill-white" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-lg font-black text-white tracking-tight">NEXOLANCE</span>
                                        <span className="text-[7px] font-mono text-emerald-500 font-bold uppercase tracking-[0.3em]">Growth_Engine</span>
                                    </div>
                                </Link>
                                <button
                                    onClick={() => setIsMenuOpen(false)}
                                    className="p-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-white transition-all active:scale-90"
                                    aria-label="Close menu"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Top Utility Links (Matches Image) */}
                            <div className="px-6 py-4 border-b border-white/5 bg-slate-950/20 flex items-center justify-between">
                                <Link to="/policies/refund" className="text-[9px] font-mono text-slate-500 uppercase tracking-widest hover:text-white transition-colors" onClick={() => setIsMenuOpen(false)}>Refund Policy</Link>
                                <Link to="/policies/service" className="text-[9px] font-mono text-slate-500 uppercase tracking-widest hover:text-white transition-colors" onClick={() => setIsMenuOpen(false)}>Service Terms</Link>
                            </div>

                            {/* Scrollable Content */}
                            <div className="flex-1 overflow-y-auto overscroll-contain custom-scrollbar">
                                {/* System Status Header */}
                                <div className="flex flex-col items-center justify-center gap-2 py-8 border-b border-white/5">
                                    <div className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                                        <span className="text-[9px] font-mono text-slate-400 uppercase tracking-[0.2em] font-bold">System Active</span>
                                    </div>
                                    <div className="text-[10px] font-mono text-slate-600 uppercase tracking-[0.3em]">Kansas Digital Architects</div>
                                </div>

                                <nav className="p-6 space-y-8">
                                    {/* Main Nodes */}
                                    <div className="space-y-1">
                                        <div className="text-[9px] font-mono text-slate-600 uppercase tracking-[0.3em] mb-3 px-2 font-bold">
                                            Core Nodes
                                        </div>
                                        {[
                                            { to: '/', label: 'Home Node', icon: Target },
                                            { to: '/about', label: 'The Architects', icon: ShieldCheck },
                                            { to: '/kansas/directory', label: 'Market Registry', icon: Database },
                                            { to: '/#stories', label: 'Success Stories', icon: Activity },
                                        ].map((link) => (
                                            <Link
                                                key={link.to}
                                                to={link.to}
                                                onClick={() => setIsMenuOpen(false)}
                                                className={`flex items-center gap-3 p-4 rounded-xl transition-all group ${location.pathname === link.to
                                                    ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400'
                                                    : 'bg-white/5 border border-white/10 text-white hover:bg-white/10 active:scale-98'
                                                    }`}
                                            >
                                                <link.icon size={18} className={location.pathname === link.to ? 'text-emerald-500' : 'text-slate-400 group-hover:text-emerald-500'} />
                                                <span className="font-bold uppercase tracking-tight">{link.label}</span>
                                                <ChevronRight size={16} className="ml-auto text-slate-600 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                                            </Link>
                                        ))}
                                    </div>

                                    {/* Services Section */}
                                    <div>
                                        <div className="text-[9px] font-mono text-slate-600 uppercase tracking-[0.3em] mb-3 px-2 font-bold flex justify-between items-center">
                                            <span>Services</span>
                                            <span className="text-[7px] text-emerald-500/50">Active_Pillars</span>
                                        </div>
                                        <div className="grid grid-cols-1 gap-2">
                                            {SERVICES.map(s => (
                                                <Link
                                                    key={s.slug}
                                                    to={`/services/${s.slug}`}
                                                    onClick={() => setIsMenuOpen(false)}
                                                    className="flex items-center gap-3 p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-emerald-500/30 transition-all group active:scale-98"
                                                >
                                                    <div className="w-9 h-9 bg-slate-900 rounded-lg flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                                                        <s.icon className="text-emerald-500" size={16} />
                                                    </div>
                                                    <span className="font-bold text-white text-sm flex-1 uppercase italic tracking-tighter">{s.name}</span>
                                                    <ChevronRight size={16} className="text-slate-600 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                                                </Link>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Verticals (Industries) Section */}
                                    <div>
                                        <div className="text-[9px] font-mono text-slate-600 uppercase tracking-[0.3em] mb-3 px-2 font-bold flex justify-between items-center">
                                            <span>Verticals</span>
                                            <span className="text-[7px] text-emerald-500/50">Industry_Focus</span>
                                        </div>
                                        <div className="grid grid-cols-1 gap-2">
                                            {INDUSTRIES.map(i => (
                                                <Link
                                                    key={i.slug}
                                                    to={`/industries/${i.slug}`}
                                                    onClick={() => setIsMenuOpen(false)}
                                                    className="flex items-center gap-3 p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-emerald-500/30 transition-all group active:scale-98"
                                                >
                                                    <div className="w-9 h-9 bg-slate-900 rounded-lg flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                                                        <i.icon className="text-emerald-500" size={16} />
                                                    </div>
                                                    <span className="font-bold text-white text-sm flex-1 uppercase italic tracking-tighter">{i.name}</span>
                                                    <ChevronRight size={16} className="text-slate-600 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                                                </Link>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Market Hubs Section */}
                                    <div>
                                        <div className="text-[9px] font-mono text-slate-600 uppercase tracking-[0.3em] mb-3 px-2 font-bold flex justify-between items-center">
                                            <span>Regional Hubs</span>
                                            <span className="text-[7px] text-emerald-500/50">Grid_Nodes</span>
                                        </div>
                                        <div className="grid grid-cols-2 gap-2">
                                            {LOCATIONS.map(city => (
                                                <Link
                                                    key={city.slug}
                                                    to={`/kansas/${city.slug}`}
                                                    onClick={() => setIsMenuOpen(false)}
                                                    className="flex items-center justify-between p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-emerald-500/30 transition-all group active:scale-98"
                                                >
                                                    <span className="font-bold text-slate-400 group-hover:text-white text-[10px] uppercase tracking-tighter">{city.name}</span>
                                                    <MapPin size={10} className="text-emerald-500/30" />
                                                </Link>
                                            ))}
                                        </div>
                                        <Link
                                            to="/kansas/directory"
                                            onClick={() => setIsMenuOpen(false)}
                                            className="mt-2 w-full flex items-center justify-center gap-2 p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl hover:bg-emerald-500/10 transition-all group"
                                        >
                                            <Database size={12} className="text-emerald-500" />
                                            <span className="font-black text-emerald-400 text-[10px] uppercase tracking-widest">View All Network Pages</span>
                                        </Link>
                                    </div>

                                    {/* ROI Calculator - Highlighted */}
                                    <Link
                                        to="/quote"
                                        onClick={() => setIsMenuOpen(false)}
                                        className="block p-5 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-2xl hover:from-cyan-500/30 hover:to-blue-500/30 transition-all group active:scale-98"
                                    >
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-10 h-10 bg-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/40">
                                                <Rocket className="text-slate-950" size={20} />
                                            </div>
                                            <div className="flex-1">
                                                <div className="font-black text-white uppercase tracking-tight">ROI Calculator</div>
                                                <div className="text-[9px] font-mono text-cyan-400 uppercase tracking-wider">Pricing_Engine</div>
                                            </div>
                                            <ChevronRight size={18} className="text-cyan-500 group-hover:translate-x-1 transition-transform" />
                                        </div>
                                        <p className="text-xs text-slate-400 leading-relaxed">
                                            Calculate your potential ROI with our precision pricing engine
                                        </p>
                                    </Link>

                                    {/* CTA Button - Primary Action */}
                                    <Link
                                        to="/initialize-project"
                                        onClick={() => setIsMenuOpen(false)}
                                        className="block relative group overflow-hidden rounded-2xl"
                                    >
                                        {/* Animated gradient border */}
                                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-cyan-400 to-emerald-500 bg-[length:200%_100%] animate-ticker" />

                                        <div className="relative m-[2px] p-6 bg-slate-950 rounded-[calc(1rem-2px)] flex flex-col items-center gap-3 active:scale-98 transition-transform">
                                            <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-emerald-500/40 group-hover:scale-110 transition-transform">
                                                <ArrowRight className="text-slate-950" size={28} />
                                            </div>
                                            <div className="text-center">
                                                <span className="text-xl font-black text-white uppercase italic tracking-tighter block">
                                                    Get Free Quote
                                                </span>
                                                <span className="text-[9px] font-mono text-emerald-500/80 uppercase tracking-widest mt-1 block">
                                                    Initialize_Project
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                </nav>
                            </div>

                            {/* Bottom Handshake Verification */}
                            <div className="p-8 border-t border-white/10 bg-slate-950 flex flex-col items-center gap-4">
                                <div className="flex items-center gap-2">
                                    <ShieldCheck className="text-emerald-500" size={14} />
                                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Grit Protocol Secured</span>
                                </div>
                                <div className="text-[8px] font-mono text-slate-700 uppercase">Nexolance Grid Sync v4.2.0</div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
