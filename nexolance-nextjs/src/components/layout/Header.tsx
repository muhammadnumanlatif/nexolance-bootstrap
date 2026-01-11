'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CONTACT_INFO } from '@/data/constants';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Solutions', href: '/kansas/services' },
        { name: 'Locations', href: '/kansas/locations' },
        { name: 'About', href: '/about' },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
                }`}
        >
            <div className="container mx-auto px-4">
                <nav className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold group-hover:rotate-6 transition-transform">
                            N
                        </div>
                        <span className={`text-2xl font-bold tracking-tighter transition-colors ${scrolled ? 'text-slate-900' : 'text-white'
                            }`}>
                            Nexolance
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`font-medium hover:text-primary transition-colors ${scrolled ? 'text-slate-600' : 'text-slate-200'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Desktop CTA */}
                    <div className="hidden lg:flex items-center gap-6">
                        <a
                            href={`tel:${CONTACT_INFO.phoneRaw}`}
                            className={`flex items-center gap-2 font-bold transition-colors ${scrolled ? 'text-slate-900' : 'text-white'
                                }`}
                        >
                            <Phone size={18} className="text-primary" />
                            {CONTACT_INFO.phone}
                        </a>
                        <Link
                            href="/quote"
                            className="px-6 py-2.5 bg-primary hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-500/20 flex items-center gap-2 group"
                        >
                            Analyze My Site <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className={`lg:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-slate-900 bg-slate-100' : 'text-white bg-white/10'
                            }`}
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </nav>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white border-b border-slate-100 overflow-hidden"
                    >
                        <div className="container mx-auto px-4 py-8 space-y-6">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="block text-xl font-bold text-slate-900 hover:text-primary transition-colors"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="pt-6 border-t border-slate-100 space-y-4">
                                <a
                                    href={`tel:${CONTACT_INFO.phoneRaw}`}
                                    className="flex items-center gap-3 text-lg font-bold text-slate-900"
                                >
                                    <Phone size={20} className="text-primary" />
                                    {CONTACT_INFO.phone}
                                </a>
                                <Link
                                    href="/quote"
                                    className="w-full py-4 bg-primary text-white font-bold rounded-xl flex items-center justify-center gap-2"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Analyze My Site <ArrowRight size={18} />
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
