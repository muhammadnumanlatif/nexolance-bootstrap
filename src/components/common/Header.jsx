import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MapPin, ChevronDown, Zap, Target, Rocket, ShieldCheck, ArrowRight, Activity, ChevronRight, Cpu, Database, Users, Search } from 'lucide-react';
import { LOCATIONS, SERVICES, INDUSTRIES } from '../../data/matrixData';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeTab, setActiveTab] = useState(null);
    const [mobileSubmenu, setMobileSubmenu] = useState(null);
    const [scrolled, setScrolled] = useState(false);
    const [visible, setVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const location = useLocation();
    const navigate = useNavigate();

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

                {/* 1. Brand */}
                <Link to="/" className="flex items-center gap-2 group z-[110]">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-500 rounded-xl flex items-center justify-center group-hover:rotate-[15deg] transition-all duration-500 shadow-2xl shadow-emerald-500/20">
                        <Zap className="text-white w-6 h-6 md:w-7 md:h-7 fill-white" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xl md:text-2xl font-black tracking-[ -0.05em] text-white leading-none">NEXOLANCE</span>
                        <span className="text-[8px] font-mono text-emerald-500 font-bold uppercase tracking-[0.3em] mt-1 hidden sm:block">Digital Marketing</span>
                    </div>
                </Link>

                {/* 2. Desktop Navigation */}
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
                        FREE ESTIMATE
                    </Link>
                </nav>

                {/* 3. Action Buttons */}
                <div className="flex items-center gap-4">
                    {/* Live Status Pulse (Visible on MD+) */}
                    <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 bg-slate-900 border border-white/5 rounded-full">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                        <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-tighter">Online Now</span>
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
                                {/* Section A: Our Services */}
                                <div className="col-span-8 p-10 border-r border-white/5">
                                    <div className="flex items-center justify-between mb-10">
                                        <div className="flex items-center gap-3">
                                            <Cpu className="text-emerald-500" />
                                            <h4 className="text-lg font-black text-white uppercase italic tracking-tighter">Our Services</h4>
                                        </div>
                                        <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest font-bold">Solutions for growth</div>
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
                                                            <div className="text-slate-500 text-[11px] leading-relaxed">Boost your business with our expertise.</div>
                                                        </div>
                                                    </div>
                                                </Link>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Section B: Client Tools */}
                                <div className="col-span-4 p-10 bg-white/[0.02]">
                                    <div className="flex items-center gap-3 mb-10">
                                        <Activity className="text-cyan-500" />
                                        <h4 className="text-lg font-black text-white uppercase italic tracking-tighter">Client Tools</h4>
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
                                                    <div className="font-black text-white text-lg uppercase italic tracking-tighter">Instant Price Quote</div>
                                                    <p className="text-slate-400 text-xs mt-2 leading-relaxed">Calculate your estimated costs and return on investment.</p>
                                                </div>
                                            </div>
                                        </Link>

                                        <div className="mt-8 p-6 bg-slate-950/50 rounded-2xl border border-white/5">
                                            <div className="flex items-center gap-2 mb-3">
                                                <ShieldCheck className="text-slate-500" size={14} />
                                                <span className="text-[10px] font-mono text-slate-500 uppercase font-bold tracking-widest">Premium Support</span>
                                            </div>
                                            <p className="text-[10px] text-slate-600 leading-relaxed italic">
                                                We ensure your business goals are met with our dedicated expert team.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* --- MOBILE FULLSCREEN MENU (TOP-DOWN) --- */}
            <AnimatePresence>
                {isMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[200] lg:hidden pointer-events-auto"
                            onClick={() => setIsMenuOpen(false)}
                        />
                        <motion.div
                            initial={{ y: '-100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '-100%' }}
                            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                            className="fixed top-0 left-0 w-full bg-slate-950 border-b border-white/10 z-[201] lg:hidden overflow-y-auto max-h-screen pointer-events-auto"
                        >
                            <div className="flex flex-col p-6 pt-8 space-y-2">
                                <div className="flex items-center justify-between mb-8">
                                    <Link
                                        to="/kansas/directory"
                                        onClick={() => {
                                            setIsMenuOpen(false);
                                            window.scrollTo(0, 0);
                                        }}
                                        className="p-2 text-white bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all active:scale-90 group"
                                    >
                                        <Search size={20} className="text-slate-400 group-hover:text-emerald-400 transition-colors" />
                                    </Link>
                                    <button
                                        onClick={() => setIsMenuOpen(false)}
                                        className="p-2 text-white bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all active:scale-90"
                                    >
                                        <X size={24} />
                                    </button>
                                </div>

                                {[
                                    { type: 'link', to: '/', label: 'Home', icon: Target },
                                    { type: 'dropdown', id: 'services', label: 'Services', icon: Cpu, items: SERVICES },
                                    { type: 'link', to: '/about', label: 'About', icon: Users },
                                    { type: 'link', to: '/kansas/directory?tab=geo', label: 'Locations', icon: MapPin },
                                    { type: 'link', to: '/quote', label: 'Get Estimate', icon: Rocket },
                                    { type: 'link', to: '/initialize-project', label: 'Start Project', icon: Activity, primary: true },
                                ].map((item, idx) => (
                                    <div key={idx} className="space-y-1">
                                        {item.type === 'dropdown' ? (
                                            <>
                                                <button
                                                    onClick={() => setMobileSubmenu(mobileSubmenu === item.id ? null : item.id)}
                                                    className={`w-full flex items-center justify-between p-5 rounded-2xl transition-all ${mobileSubmenu === item.id ? 'bg-white/5' : 'text-white hover:bg-white/5 border border-transparent hover:border-white/5'}`}
                                                >
                                                    <div className="flex items-center gap-4">
                                                        <item.icon size={20} className="text-emerald-500" />
                                                        <span className="text-lg font-bold uppercase tracking-tighter text-white">{item.label}</span>
                                                    </div>
                                                    <ChevronDown size={18} className={`text-slate-500 transition-transform duration-300 ${mobileSubmenu === item.id ? 'rotate-180 text-emerald-500' : ''}`} />
                                                </button>
                                                <AnimatePresence>
                                                    {mobileSubmenu === item.id && (
                                                        <motion.div
                                                            initial={{ height: 0, opacity: 0 }}
                                                            animate={{ height: 'auto', opacity: 1 }}
                                                            exit={{ height: 0, opacity: 0 }}
                                                            className="overflow-hidden"
                                                        >
                                                            <div className="pl-4 pr-2 pb-2 space-y-1">
                                                                {item.items.map((sub) => (
                                                                    <Link
                                                                        key={sub.slug}
                                                                        to={`/services/${sub.slug}`}
                                                                        onClick={() => {
                                                                            setIsMenuOpen(false);
                                                                            window.scrollTo(0, 0);
                                                                        }}
                                                                        className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-all text-slate-400 hover:text-white"
                                                                    >
                                                                        <div className="w-1 h-1 rounded-full bg-emerald-500/50" />
                                                                        <span className="text-sm font-medium uppercase tracking-wider">{sub.name}</span>
                                                                    </Link>
                                                                ))}
                                                                <Link
                                                                    to="/kansas/directory?tab=service"
                                                                    onClick={() => {
                                                                        setIsMenuOpen(false);
                                                                        window.scrollTo(0, 0);
                                                                    }}
                                                                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-all text-emerald-500 font-bold"
                                                                >
                                                                    <span className="text-sm uppercase tracking-wider pl-5">View All Services</span>
                                                                    <ArrowRight size={14} />
                                                                </Link>
                                                            </div>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </>
                                        ) : (
                                            <Link
                                                to={item.to}
                                                onClick={() => {
                                                    setIsMenuOpen(false);
                                                    window.scrollTo(0, 0);
                                                }}
                                                className={`flex items-center justify-between p-5 rounded-2xl transition-all ${item.primary
                                                    ? 'bg-emerald-500 text-slate-950 font-black italic'
                                                    : 'text-white hover:bg-white/5 border border-transparent hover:border-white/5'
                                                    }`}
                                            >
                                                <div className="flex items-center gap-4">
                                                    <item.icon size={20} className={item.primary ? 'text-slate-950' : 'text-emerald-500'} />
                                                    <span className="text-lg font-bold uppercase tracking-tighter">{item.label}</span>
                                                </div>
                                                <ChevronRight size={18} className={item.primary ? 'text-slate-950' : 'text-slate-700'} />
                                            </Link>
                                        )}
                                    </div>
                                ))}

                                <div className="pt-8 flex items-center justify-center gap-6 border-t border-white/5 mt-4">
                                    <Link to="/policies/refund" className="text-[10px] font-mono text-slate-500 uppercase tracking-widest" onClick={() => setIsMenuOpen(false)}>Refund Policy</Link>
                                    <div className="w-1 h-1 bg-slate-800 rounded-full" />
                                    <Link to="/policies/service" className="text-[10px] font-mono text-slate-500 uppercase tracking-widest" onClick={() => setIsMenuOpen(false)}>Service Terms</Link>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
