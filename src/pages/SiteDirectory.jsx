import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LOCATIONS, SERVICES, INDUSTRIES } from '../data/matrixData';
import MetaHead from '../components/seo/MetaHead';
import { Search, Globe, Zap, ShieldCheck, Database, LayoutGrid, Network, Cpu, ArrowRight, Activity, MapPin } from 'lucide-react';

const SiteDirectory = () => {
    const [searchParams] = useSearchParams();
    const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'geo'); // geo, service, industry
    const [searchQuery, setSearchQuery] = useState('');

    // Sync state with URL params
    React.useEffect(() => {
        const tab = searchParams.get('tab');
        if (tab) {
            setActiveTab(tab);
        }
    }, [searchParams]);

    const tabs = [
        { id: 'geo', label: 'LOCATIONS', icon: Globe, desc: 'Find your city' },
        { id: 'service', label: 'SERVICES', icon: Zap, desc: 'Choose a marketing plan' },
        { id: 'industry', label: 'INDUSTRIES', icon: ShieldCheck, desc: 'Find your industry' }
    ];

    const filterNodes = (items, key = 'name') => {
        if (!searchQuery) return items;
        return items.filter(item =>
            item[key].toLowerCase().includes(searchQuery.toLowerCase())
        );
    };

    return (
        <div className="bg-kansas-night min-h-screen">
            <MetaHead
                title="Local Business Directory | Nexolance Kansas"
                description="Explore our list of service areas and marketing solutions across Kansas. We help local businesses grow in every major city."
                path="/kansas/directory"
            />

            <div className="pt-12 pb-32 px-6 max-w-7xl mx-auto">
                {/* 1. Header & Search Command */}
                <div className="mb-16">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-4">
                                <Database size={12} className="text-emerald-500" />
                                <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest">Business Directory</span>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter leading-none mb-4">
                                Area <br />
                                <span className="glow-text">Directory.</span>
                            </h1>
                            <p className="text-slate-500 font-mono text-xs uppercase tracking-widest leading-relaxed max-w-xl">
                                We serve hundreds of businesses across Kansas. Find your city or industry below to get started.
                            </p>
                        </div>

                        {/* Search Terminal */}
                        <div className="w-full md:w-80 group">
                            <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-2 px-2">Search area</label>
                            <div className="relative">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-emerald-500 transition-colors" size={16} />
                                <input
                                    type="text"
                                    placeholder="Search city or service..."
                                    className="w-full bg-white/5 border border-white/10 group-focus-within:border-emerald-500/50 rounded-2xl py-4 pl-12 pr-4 text-xs font-mono text-white focus:outline-none transition-all"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500/40 animate-pulse" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 2. Tab Pivot Control */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-white/5 pb-8">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`relative p-6 rounded-[2rem] border transition-all text-left group overflow-hidden ${activeTab === tab.id
                                    ? 'bg-emerald-500/5 border-emerald-500/30'
                                    : 'bg-white/[0.02] border-white/5 hover:border-white/10'
                                    }`}
                            >
                                <div className="relative z-10 flex items-center gap-4">
                                    <div className={`p-3 rounded-2xl ${activeTab === tab.id ? 'bg-emerald-500 text-slate-950' : 'bg-white/5 text-slate-500 group-hover:text-white'} transition-all`}>
                                        <tab.icon size={20} />
                                    </div>
                                    <div>
                                        <div className={`text-xs font-black uppercase tracking-tighter italic ${activeTab === tab.id ? 'text-white' : 'text-slate-400'}`}>
                                            {tab.label}
                                        </div>
                                        <div className="text-[9px] font-mono text-slate-600 uppercase tracking-widest mt-1">
                                            {tab.desc}
                                        </div>
                                    </div>
                                </div>
                                {activeTab === tab.id && (
                                    <motion.div layoutId="dir-active-tab" className="absolute inset-x-0 bottom-0 h-1 bg-emerald-500" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* 3. Registry Content Section */}
                <div className="relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab + searchQuery}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        >
                            {activeTab === 'geo' && filterNodes(LOCATIONS).map(city => (
                                <div key={city.slug} className="glass-card p-8 border-white/5 group hover:border-emerald-500/30 transition-all">
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="p-3 bg-white/5 rounded-2xl group-hover:bg-emerald-500/10 transition-colors">
                                            <city.icon size={20} className="text-slate-500 group-hover:text-emerald-400" />
                                        </div>
                                        <div className="text-right">
                                            <div className="text-[10px] font-mono text-emerald-500 font-bold uppercase tracking-widest">{city.multiplier}x BOOST</div>
                                            <div className="text-[8px] font-mono text-slate-600 uppercase tracking-tighter">{city.zipCodes[0]} MKT_CODE</div>
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter mb-4 group-hover:text-emerald-400 transition-colors">
                                        {city.name}
                                    </h3>
                                    <div className="space-y-3 mb-8">
                                        <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                                            <MapPin size={10} /> {city.landmarks.join(' • ')}
                                        </div>
                                        <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                                            <Activity size={10} /> Status: Online
                                        </div>
                                    </div>
                                    <Link
                                        to={`/kansas/${city.slug}`}
                                        className="inline-flex items-center gap-3 text-[10px] font-mono font-bold text-emerald-500 uppercase tracking-widest group/link"
                                    >
                                        VIEW CITY SERVICES
                                        <ArrowRight size={12} className="group-hover/link:translate-x-1 transition-transform" />
                                    </Link>

                                    <div className="mt-6 pt-6 border-t border-white/5">
                                        <div className="text-[9px] font-mono text-slate-600 uppercase mb-3">Initialized Protocols:</div>
                                        <div className="flex flex-wrap gap-2">
                                            {SERVICES.slice(0, 3).map(s => (
                                                <Link
                                                    key={s.slug}
                                                    to={`/kansas/${city.slug}/${s.slug}`}
                                                    className="px-2 py-1 bg-white/5 border border-white/10 rounded-md text-[8px] text-slate-500 hover:text-emerald-400 hover:border-emerald-500/30 transition-all uppercase"
                                                >
                                                    {s.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {activeTab === 'service' && filterNodes(SERVICES).map(service => (
                                <div key={service.slug} className="glass-card p-8 border-white/5 group hover:border-cyan-500/30 transition-all">
                                    <div className="flex items-center justify-between mb-6 text-cyan-400">
                                        <service.icon size={24} />
                                        <Cpu size={20} className="text-slate-700" />
                                    </div>
                                    <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter mb-4">
                                        {service.name}
                                    </h3>
                                    <p className="text-xs text-slate-500 italic mb-8 leading-relaxed">
                                        Our strategy for {service.name.toLowerCase()} helps businesses grow across all Kansas regions.
                                    </p>
                                    <Link
                                        to={`/services/${service.slug}`}
                                        className="inline-flex items-center gap-3 text-[10px] font-mono font-bold text-cyan-500 uppercase tracking-widest group/link"
                                    >
                                        VIEW SERVICE DETAILS
                                        <ArrowRight size={12} className="group-hover/link:translate-x-1 transition-transform" />
                                    </Link>

                                    <div className="mt-8">
                                        <div className="text-[9px] font-mono text-slate-600 uppercase mb-4">Top Regional Nodes:</div>
                                        <div className="flex flex-col gap-2">
                                            {LOCATIONS.slice(0, 5).map(l => (
                                                <Link
                                                    key={l.slug}
                                                    to={`/kansas/${l.slug}/${service.slug}`}
                                                    className="p-3 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between group/row hover:bg-white/10 transition-all"
                                                >
                                                    <span className="text-[10px] font-mono text-slate-400 group-hover/row:text-white">{l.name} Node</span>
                                                    <Activity size={10} className="text-emerald-500/40" />
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {activeTab === 'industry' && filterNodes(INDUSTRIES).map(industry => (
                                <div key={industry.slug} className="glass-card p-8 border-white/5 group hover:border-purple-500/30 transition-all">
                                    <div className="flex items-center justify-between mb-6 text-purple-400">
                                        <industry.icon size={24} />
                                        <div className="px-2 py-0.5 bg-purple-500/10 border border-purple-500/20 rounded-md text-[8px] font-mono text-purple-400 uppercase">LVL: {industry.multiplier}x</div>
                                    </div>
                                    <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter mb-4">
                                        {industry.name}
                                    </h3>
                                    <p className="text-xs text-slate-500 italic mb-8 leading-relaxed">
                                        Specialized marketing for the {industry.name.toLowerCase()} industry. proven results in your niche.
                                    </p>
                                    <Link
                                        to={`/industries/${industry.slug}`}
                                        className="inline-flex items-center gap-3 text-[10px] font-mono font-bold text-purple-500 uppercase tracking-widest group/link mb-8"
                                    >
                                        VIEW MARKET ANALYSIS
                                        <ArrowRight size={12} className="group-hover/link:translate-x-1 transition-transform" />
                                    </Link>

                                    <div className="space-y-2">
                                        <div className="text-[9px] font-mono text-slate-600 uppercase mb-3 px-1">Deploy Industry_Pillar in:</div>
                                        <div className="grid grid-cols-2 gap-2">
                                            {LOCATIONS.slice(0, 6).map(l => (
                                                <Link
                                                    key={l.slug}
                                                    to={`/kansas/${l.slug}/local-seo/${industry.slug}`}
                                                    className="p-2 border border-white/5 rounded-lg text-[10px] text-slate-500 hover:text-purple-400 hover:border-purple-500/30 transition-all uppercase text-center font-bold"
                                                >
                                                    {l.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default SiteDirectory;
