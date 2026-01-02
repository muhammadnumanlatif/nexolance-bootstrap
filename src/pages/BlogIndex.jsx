
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Tag, Clock, ArrowRight } from 'lucide-react';
import MetaHead from '../components/seo/MetaHead';
import { BLOG_POSTS } from '../data/blogPosts';

const BlogIndex = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', ...new Set(BLOG_POSTS.map(post => post.category))];

    const filteredPosts = BLOG_POSTS.filter(post => {
        const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="pt-32 pb-20 px-6 min-h-screen">
            <MetaHead
                title="Digital Growth Insights | Nexolance Blog"
                description="Expert articles on Local SEO, AEO, and Digital Marketing strategies specifically for Kansas businesses."
                path="/blog"
            />

            <div className="max-w-7xl mx-auto">
                <div className="mb-16 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6"
                    >
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[10px] font-mono font-bold text-emerald-500 uppercase tracking-widest">Knowledge Base</span>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="fluid-h1 text-white italic tracking-tighter mb-6"
                    >
                        Kansas Growth <span className="text-emerald-500">Intel.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-slate-400 max-w-2xl mx-auto text-lg"
                    >
                        Tactical guides and strategies to dominate the local market.
                    </motion.p>
                </div>

                {/* Search & Filter */}
                <div className="mb-12 flex flex-col md:flex-row gap-6 justify-between items-center">
                    <div className="flex overflow-x-auto pb-4 md:pb-0 gap-2 w-full md:w-auto no-scrollbar mask-gradient-right">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${selectedCategory === cat
                                        ? 'bg-emerald-500 text-black'
                                        : 'bg-white/5 text-slate-400 hover:bg-white/10'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="relative w-full md:w-72">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                        <input
                            type="text"
                            placeholder="Search articles..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-colors"
                        />
                    </div>
                </div>

                {/* Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredPosts.map((post, idx) => (
                        <motion.article
                            key={post.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="group relative flex flex-col h-full"
                        >
                            <div className="glass-card p-8 h-full border-white/5 hover:border-emerald-500/30 transition-colors flex flex-col">
                                <div className="flex items-center gap-3 mb-6 text-xs font-mono">
                                    <span className="text-emerald-500 uppercase tracking-widest font-bold">{post.category}</span>
                                    <span className="w-1 h-1 rounded-full bg-white/20" />
                                    <span className="text-slate-500 flex items-center gap-1">
                                        <Clock size={12} /> {post.readTime}
                                    </span>
                                </div>

                                <h2 className="text-2xl font-bold text-white mb-4 italic tracking-tight group-hover:text-emerald-400 transition-colors">
                                    {post.title}
                                </h2>

                                <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-grow">
                                    {post.excerpt}
                                </p>

                                <div className="mt-auto pt-8 border-t border-white/5 flex items-center justify-between">
                                    <div className="flex gap-2">
                                        {post.tags.slice(0, 2).map(tag => (
                                            <span key={tag} className="text-[10px] text-slate-500 bg-white/5 px-2 py-1 rounded">#{tag}</span>
                                        ))}
                                    </div>
                                    <Link
                                        to={`/blog/${post.id}`}
                                        className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white group-hover:bg-emerald-500 group-hover:text-black transition-all"
                                    >
                                        <ArrowRight size={16} />
                                    </Link>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>

                {filteredPosts.length === 0 && (
                    <div className="text-center py-20 text-slate-500 font-mono text-sm uppercase tracking-widest">
                        No intel found. Try another search query.
                    </div>
                )}
            </div>
        </div>
    );
};

export default BlogIndex;
