import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    MessageSquare, X, Send, Bot, Zap, Activity, Phone,
    MessageCircle, Star, MapPin, ExternalLink, ShieldCheck,
    Copy, Check, ArrowRight, BookOpen, Terminal, Cpu, Search,
    Filter, LayoutGrid, ChevronRight
} from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';
import { SERVICES, LOCATIONS, INDUSTRIES, CONTENT_MATRIX } from '../../data/matrixData';
import { KNOWLEDGE_BASE } from '../../data/knowledgeBase';

const CONTACT_DATA = {
    phone: "+1 816-367-9231",
    whatsapp: "18163679231",
    googleReview: "https://g.page/r/CX-8E5Jw8t_UEAE/review",
    address: "8301 State Line Rd ste 220 2665, Kansas City, MO 64114"
};

const CATEGORIES = [
    { id: 'ALL', label: 'ALL TOPICS', icon: LayoutGrid },
    { id: 'GEO', label: 'LOCATIONS', icon: MapPin },
    { id: 'AEO', label: 'AI HELP', icon: Cpu },
    { id: 'CRO', label: 'GROWTH', icon: Zap },
    { id: 'SEO', label: 'SEO', icon: ShieldCheck }
];

const KnowledgeWidget = () => {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'bot', text: "Hello! I'm your Nexolance assistant. I'm here to help you grow your business in Kansas. How can I help you today?" }
    ]);
    const [input, setInput] = useState('');
    const [activeCategory, setActiveCategory] = useState('ALL');
    const [copied, setCopied] = useState(false);
    const [showLibrary, setShowLibrary] = useState(true);
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, showLibrary]);

    const copyAddress = () => {
        navigator.clipboard.writeText(CONTACT_DATA.address);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const findSmartAnswer = (query) => {
        const q = query.toLowerCase().trim();

        // 1. Search Knowledge Base (Highest Priority)
        const kbMatch = KNOWLEDGE_BASE.find(item =>
            item.q.toLowerCase().includes(q) ||
            item.tags.some(t => q.includes(t))
        );

        if (kbMatch) {
            return {
                type: 'faq_card',
                title: `${kbMatch.category} INFORMATION`,
                content: kbMatch.a,
                action: {
                    label: kbMatch.category === 'GEO' ? 'VIEW ON GOOGLE' : 'LEARN MORE',
                    link: kbMatch.category === 'GEO' ? CONTACT_DATA.googleReview : '/services/seo-services'
                }
            };
        }

        // 2. Direct Contact Protocols
        if (q.includes('call') || q.includes('phone') || q.includes('contact')) {
            return {
                type: 'contact_card',
                title: 'CALL US DIRECTLY',
                content: `Connect with our support team at ${CONTACT_DATA.phone}.`,
                link: `tel:${CONTACT_DATA.phone.replace(/ /g, '')}`,
                label: 'CALL NOW'
            };
        }

        if (q.includes('whatsapp')) {
            return {
                type: 'contact_card',
                title: 'WHATSAPP SUPPORT',
                content: 'Chat with our team instantly via WhatsApp.',
                link: `https://wa.me/${CONTACT_DATA.whatsapp}`,
                label: 'START CHAT'
            };
        }

        // 3. Dynamic Knowledge Graph
        const cityMatch = LOCATIONS.find(l => q.includes(l.name.toLowerCase()));
        if (cityMatch) {
            return {
                type: 'faq_card',
                title: `${cityMatch.name.toUpperCase()} AREA INFO`,
                content: `We help many businesses grow in ${cityMatch.name}. Regional business multiplier: ${cityMatch.multiplier}x.`,
                action: { label: `VIEW ${cityMatch.name.toUpperCase()} SERVICES`, link: `/kansas/${cityMatch.slug}` }
            };
        }

        return "I couldn't find an answer for that. Try asking about 'Pricing', 'Services', or 'Locations'. Or select a category above.";
    };

    const handleSend = (e, customInput) => {
        if (e) e.preventDefault();
        const text = customInput || input;
        if (!text.trim()) return;

        setShowLibrary(false);
        const userMessage = { role: 'user', text };
        setMessages(prev => [...prev, userMessage]);
        setInput('');

        setTimeout(() => {
            const result = findSmartAnswer(text);
            const botResponse = {
                role: 'bot',
                text: typeof result === 'string' ? result : (result.content || 'Processing...'),
                card: typeof result === 'object' ? result : null
            };
            setMessages(prev => [...prev, botResponse]);
        }, 600);
    };

    const filteredKB = activeCategory === 'ALL'
        ? KNOWLEDGE_BASE.slice(0, 10)
        : KNOWLEDGE_BASE.filter(item => item.category === activeCategory);

    const isHiddenPath = location.pathname === '/quote' || location.pathname === '/initialize-project';

    return (
        <>
            <div className={`fixed bottom-24 left-6 z-[100] lg:bottom-10 transition-all duration-500 ${isHiddenPath ? 'hidden lg:block' : 'block'}`}>
                <div className="relative group">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsOpen(!isOpen)}
                        className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.4)] relative z-10 border-2 border-emerald-400"
                    >
                        <div className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-20" />
                        {isOpen ? <X className="text-slate-950 w-7 h-7" /> : <MessageSquare className="text-slate-950 w-7 h-7" />}
                    </motion.button>
                    <div className="absolute left-full top-1/2 -translate-y-1/2 ml-4 px-3 py-1.5 bg-slate-900 border border-emerald-500/30 rounded-full shadow-xl whitespace-nowrap opacity-100 transition-all">
                        <span className="text-[10px] font-black italic text-emerald-400 tracking-wider">ASK AI</span>
                        <div className="absolute top-1/2 right-full -translate-y-1/2 w-2 h-2 bg-slate-900 border-l border-b border-emerald-500/30 rotate-45 -mr-1"></div>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 40 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 40 }}
                        className="fixed bottom-24 left-6 md:bottom-28 md:left-8 w-[calc(100vw-3rem)] md:w-[450px] h-[650px] bg-slate-950/95 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] shadow-[0_50px_100px_rgba(0,0,0,1)] z-[110] overflow-hidden flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-6 bg-white/5 border-b border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center border border-emerald-500/30">
                                    <Bot className="text-emerald-500" size={20} />
                                </div>
                                <div>
                                    <h4 className="text-white font-black text-sm uppercase italic tracking-tighter leading-none">Help Center</h4>
                                    <div className="flex items-center gap-1.5 mt-1.5">
                                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                                        <span className="text-[9px] font-mono text-emerald-500 uppercase tracking-widest">Support Team Online</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button onClick={() => setShowLibrary(!showLibrary)} className={`p-2 rounded-lg transition-colors ${showLibrary ? 'bg-emerald-500 text-slate-950' : 'bg-white/5 text-slate-500 hover:text-white'}`}>
                                    <BookOpen size={16} />
                                </button>
                                <button onClick={() => setIsOpen(false)} className="p-2 text-slate-500 hover:text-white transition-colors">
                                    <X size={20} />
                                </button>
                            </div>
                        </div>

                        {/* Search & Category Filter */}
                        {showLibrary && (
                            <div className="p-4 bg-white/[0.02] border-b border-white/5 space-y-4">
                                <div className="relative group">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 transition-colors group-focus-within:text-emerald-500" size={14} />
                                    <input
                                        type="text"
                                        placeholder="How can we help you?"
                                        className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-[10px] text-white font-mono placeholder:text-slate-800 focus:outline-none focus:border-emerald-500/30 transition-all"
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                    />
                                </div>
                                <div className="flex justify-between gap-1 overflow-x-auto pb-2 scrollbar-hide">
                                    {CATEGORIES.map(cat => (
                                        <button
                                            key={cat.id}
                                            onClick={() => setActiveCategory(cat.id)}
                                            className={`flex flex-col items-center gap-1.5 px-3 py-2 rounded-xl transition-all min-w-[70px] ${activeCategory === cat.id ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-500' : 'bg-white/5 border border-transparent text-slate-500 hover:text-white'
                                                }`}
                                        >
                                            <cat.icon size={14} />
                                            <span className="text-[8px] font-black tracking-tighter uppercase italic">{cat.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Content Area */}
                        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                            {showLibrary ? (
                                <div className="space-y-3">
                                    <div className="text-[10px] font-mono text-slate-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                                        <Terminal size={10} /> HELP TOPICS
                                    </div>
                                    {filteredKB.map((item, idx) => (
                                        <motion.button
                                            key={idx}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: idx * 0.05 }}
                                            onClick={() => handleSend(null, item.q)}
                                            className="w-full p-4 bg-white/5 border border-white/5 rounded-2xl text-left hover:border-emerald-500/30 hover:bg-emerald-500/[0.02] flex items-center justify-between group transition-all"
                                        >
                                            <div className="flex-1 pr-4">
                                                <div className="text-[7px] font-mono text-emerald-500/50 uppercase tracking-widest mb-1">{item.category}</div>
                                                <div className="text-[11px] text-slate-300 font-bold group-hover:text-white leading-tight">
                                                    {item.q}
                                                </div>
                                            </div>
                                            <ChevronRight size={14} className="text-slate-700 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                                        </motion.button>
                                    ))}
                                </div>
                            ) : (
                                messages.map((m, i) => (
                                    <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                        <div className="max-w-[85%] space-y-2">
                                            <div className={`p-4 rounded-2xl text-[11px] leading-relaxed shadow-xl ${m.role === 'user'
                                                ? 'bg-emerald-500 text-slate-950 font-bold rounded-tr-none'
                                                : 'bg-white/5 border border-white/5 text-slate-300 rounded-tl-none'
                                                }`}>
                                                {m.text}
                                            </div>
                                            {m.card && (
                                                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-4 border-emerald-500/30 relative overflow-hidden">
                                                    <div className="text-[8px] font-mono text-emerald-500 uppercase tracking-widest mb-3 flex items-center gap-2 font-bold">
                                                        <Zap size={10} /> {m.card.title}
                                                    </div>
                                                    <p className="text-[11px] text-slate-400 italic leading-relaxed mb-4">{m.card.content || m.card.address}</p>

                                                    {m.card.type === 'location_card' ? (
                                                        <div className="flex gap-2">
                                                            <button onClick={copyAddress} className="flex-1 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase italic text-white flex items-center justify-center gap-2 hover:bg-white/10 transition-all">
                                                                {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                                                                {copied ? 'COPIED' : 'COPY'}
                                                            </button>
                                                            <a href="https://maps.google.com/?q=8301+State+Line+Rd+ste+220+Kansas+City+MO+64114" target="_blank" rel="noreferrer" className="flex-1 py-3 bg-emerald-500 text-slate-950 rounded-xl text-[10px] font-black uppercase italic flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20">
                                                                <ExternalLink size={12} /> MAPS
                                                            </a>
                                                        </div>
                                                    ) : (
                                                        (() => {
                                                            const linkUrl = m.card.link || (m.card.action && m.card.action.link);
                                                            const isInternal = linkUrl && linkUrl.startsWith('/');
                                                            const label = m.card.label || (m.card.action && m.card.action.label);

                                                            if (isInternal) {
                                                                return (
                                                                    <Link
                                                                        to={linkUrl}
                                                                        onClick={() => setIsOpen(false)}
                                                                        className="block w-full py-3 bg-emerald-500 text-slate-950 rounded-xl text-[10px] font-black uppercase italic flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 group/btn hover:bg-emerald-400 transition-colors"
                                                                    >
                                                                        {label}
                                                                        <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                                                                    </Link>
                                                                );
                                                            }

                                                            return (
                                                                <a
                                                                    href={linkUrl}
                                                                    target="_blank"
                                                                    rel="noreferrer"
                                                                    className="block w-full py-3 bg-emerald-500 text-slate-950 rounded-xl text-[10px] font-black uppercase italic flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 group/btn hover:bg-emerald-400 transition-colors"
                                                                >
                                                                    {label}
                                                                    <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                                                                </a>
                                                            );
                                                        })()
                                                    )}
                                                </motion.div>
                                            )}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer Input Area */}
                        {!showLibrary && (
                            <div className="p-4 bg-white/5 border-t border-white/5">
                                <form onSubmit={handleSend} className="flex gap-2">
                                    <input
                                        type="text"
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        placeholder="Ask a question..."
                                        className="flex-1 bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-[11px] text-white focus:outline-none focus:border-emerald-500/50 transition-all font-mono"
                                    />
                                    <button type="submit" className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-slate-950 hover:bg-emerald-400 transition-shadow shadow-lg shadow-emerald-500/20">
                                        <Send size={18} />
                                    </button>
                                </form>
                                <button onClick={() => setShowLibrary(true)} className="w-full text-center mt-3 text-[9px] font-mono text-slate-600 uppercase tracking-widest hover:text-emerald-500 transition-colors">
                                    [ View all help topics ]
                                </button>
                            </div>
                        )}

                        {/* Persistent Contact Bar */}
                        <div className="bg-slate-900 border-t border-white/5 p-3 px-6 flex justify-between items-center">
                            <div className="flex items-center gap-4">
                                <a href={`tel:${CONTACT_DATA.phone.replace(/ /g, '')}`} className="flex items-center gap-2 text-[9px] font-mono text-slate-500 hover:text-emerald-500 transition-all">
                                    <Phone size={10} /> {CONTACT_DATA.phone}
                                </a>
                                <a href={`https://wa.me/${CONTACT_DATA.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[9px] font-mono text-slate-500 hover:text-emerald-500 transition-all">
                                    <MessageCircle size={10} /> WhatsApp
                                </a>
                            </div>
                            <div className="text-[8px] font-mono text-slate-700 uppercase italic">Secure Support</div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default KnowledgeWidget;
