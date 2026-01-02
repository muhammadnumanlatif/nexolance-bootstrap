
import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, Clock, Share2, Tag } from 'lucide-react';
import MetaHead from '../components/seo/MetaHead';
import { BLOG_POSTS } from '../data/blogPosts';

const BlogPost = () => {
    const { id } = useParams();
    const post = BLOG_POSTS.find(p => p.id === id);

    if (!post) {
        return <Navigate to="/blog" replace />;
    }

    // Article Schema for SEO/AEO
    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": post.title,
        "image": "https://nexolance.agency/og-image.jpg", // Helper
        "author": {
            "@type": "Organization", // or Person
            "name": post.author
        },
        "publisher": {
            "@type": "Organization",
            "name": "Nexolance Agency",
            "logo": {
                "@type": "ImageObject",
                "url": "https://nexolance.agency/logo.png"
            }
        },
        "datePublished": post.date,
        "description": post.excerpt
    };

    return (
        <div className="pt-32 pb-20 px-6 min-h-screen relative">
            <MetaHead
                title={post.title}
                description={post.excerpt}
                path={`/blog/${post.id}`}
                schemaType="Article"
            />

            {/* Inject Article Schema */}
            <script type="application/ld+json">
                {JSON.stringify(articleSchema)}
            </script>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="max-w-4xl mx-auto"
            >
                <Link to="/blog" className="inline-flex items-center gap-2 text-slate-500 hover:text-emerald-500 transition-colors mb-12 text-sm font-mono uppercase tracking-widest">
                    <ArrowLeft size={14} />
                    Back to Intel
                </Link>

                <header className="mb-12 border-b border-white/10 pb-12">
                    <div className="flex flex-wrap items-center gap-4 mb-6 text-xs font-mono uppercase tracking-widest text-slate-500">
                        <span className="text-emerald-500 font-bold">{post.category}</span>
                        <span>•</span>
                        <span className="flex items-center gap-2"><Clock size={12} /> {post.readTime}</span>
                        <span>•</span>
                        <span className="flex items-center gap-2"><Calendar size={12} /> {post.date}</span>
                    </div>

                    <h1 className="fluid-h2 text-white italic tracking-tighter mb-8 leading-tight">
                        {post.title}
                    </h1>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-black font-bold text-xs">
                                N
                            </div>
                            <div>
                                <div className="text-white text-sm font-bold">{post.author}</div>
                                <div className="text-slate-500 text-xs">Digital Strategy Team</div>
                            </div>
                        </div>
                        <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
                            <Share2 size={16} />
                        </button>
                    </div>
                </header>

                <article className="prose prose-invert prose-lg max-w-none prose-headings:font-black prose-headings:italic prose-headings:tracking-tight prose-p:text-slate-400 prose-p:leading-relaxed prose-a:text-emerald-500 hover:prose-a:text-emerald-400 prose-blockquote:border-l-emerald-500 prose-blockquote:bg-white/5 prose-blockquote:p-6 prose-blockquote:not-italic prose-blockquote:rounded-r-xl">
                    <div dangerouslySetInnerHTML={{ __html: post.content }} />

                    {/* Placeholder for real content since data is abbreviated */}
                    <div className="mt-8 p-8 border border-dashed border-white/10 rounded-2xl bg-white/[0.02] text-center">
                        <p className="text-slate-500 italic mb-4">
                            [Full tailored content for "{post.title}" would be generated here, optimizing for the keywords specific to {post.category} and Kansas user intent.]
                        </p>
                        <p className="text-sm text-slate-600 font-mono uppercase tracking-widest">
                            Word Count: ~1,200 Words | Keyword Density: Optimized
                        </p>
                    </div>
                </article>

                <footer className="mt-20 pt-12 border-t border-white/10">
                    <div className="flex flex-wrap gap-3">
                        {post.tags.map(tag => (
                            <div key={tag} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-mono uppercase tracking-wide text-slate-400">
                                <Tag size={12} />
                                {tag}
                            </div>
                        ))}
                    </div>
                </footer>
            </motion.div>
        </div>
    );
};

export default BlogPost;
