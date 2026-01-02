
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Book, Sparkles } from 'lucide-react';
import MetaHead from '../components/seo/MetaHead';
import { GLOSSARY_TERMS } from '../data/glossary';

const Glossary = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredTerms = GLOSSARY_TERMS.filter(item =>
        item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.definition.toLowerCase().includes(searchTerm.toLowerCase())
    ).sort((a, b) => a.term.localeCompare(b.term));

    return (
        <div className="pt-32 pb-20 px-6 min-h-screen">
            <MetaHead
                title="Kansas Digital Marketing Glossary | Nexolance"
                description="Understand the jargon. A complete glossary of SEO, AEO, and digital marketing terms explained for Kansas business owners."
                path="/glossary"
            />

            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6"
                    >
                        <Book size={14} className="text-cyan-500" />
                        <span className="text-[10px] font-mono font-bold text-cyan-500 uppercase tracking-widest">Terminology</span>
                    </motion.div>
                    <h1 className="fluid-h2 text-white italic tracking-tighter mb-6">
                        The Digital <span className="text-cyan-500">Dictionary.</span>
                    </h1>
                    <p className="text-slate-400 max-w-xl mx-auto text-lg leading-relaxed">
                        We speak plain English, but sometimes tech terms are unavoidable. Here is what they actually mean for your business.
                    </p>
                </div>

                <div className="relative max-w-xl mx-auto mb-20">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                    <input
                        type="text"
                        placeholder="Define a term (e.g. 'SEO')..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-4 text-base text-white focus:outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all placeholder:text-slate-600"
                    />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {filteredTerms.map((item, idx) => (
                        <motion.div
                            key={item.term}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.05 }}
                            className="glass-card p-8 border-white/5 hover:border-cyan-500/30 group transition-all"
                        >
                            <h3 className="text-xl font-black text-white italic tracking-tight mb-4 group-hover:text-cyan-400 transition-colors">
                                {item.term}
                            </h3>
                            <p className="text-slate-400 bg-white/[0.02] p-4 rounded-xl mb-4 text-sm leading-relaxed border border-white/5">
                                {item.definition}
                            </p>
                            <div className="flex items-start gap-3">
                                <Sparkles size={14} className="text-yellow-500 mt-1 flex-shrink-0" />
                                <div className="text-xs text-slate-500 leading-relaxed font-medium">
                                    <span className="text-slate-300 font-bold uppercase tracking-wider text-[10px] mr-2">Why it matters:</span>
                                    {item.context}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {filteredTerms.length === 0 && (
                    <div className="text-center py-20 text-slate-500 font-mono text-sm uppercase tracking-widest">
                        Term not found in our database.
                    </div>
                )}
            </div>
        </div>
    );
};

export default Glossary;
