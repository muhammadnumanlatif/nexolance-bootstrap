'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { CONTACT_INFO } from '@/data/constants';

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-white pt-20 pb-10 border-t border-white/5">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="space-y-6">
                        <Link href="/" className="text-2xl font-bold tracking-tighter flex items-center gap-2">
                            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-sm">N</div>
                            Nexolance
                        </Link>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Kansas's Premier SEO & Digital Marketing Agency. Dedicated to growing local businesses through data, transparency, and high-performance strategies.
                        </p>
                        <div className="space-y-3">
                            <div className="flex items-center text-slate-400 text-sm gap-3">
                                <Phone size={16} className="text-primary" />
                                <a href={`tel:${CONTACT_INFO.phoneRaw}`} className="hover:text-white transition-colors">{CONTACT_INFO.phone}</a>
                            </div>
                            <div className="flex items-center text-slate-400 text-sm gap-3">
                                <Mail size={16} className="text-primary" />
                                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white transition-colors">{CONTACT_INFO.email}</a>
                            </div>
                        </div>
                    </div>

                    {/* Services Column */}
                    <div>
                        <h4 className="font-bold text-lg mb-6 text-white">Services</h4>
                        <ul className="space-y-4 text-slate-400 text-sm">
                            <li><Link href="/kansas/seo-services" className="hover:text-primary transition-colors">SEO Services</Link></li>
                            <li><Link href="/kansas/local-services" className="hover:text-primary transition-colors">Local Industry SEO</Link></li>
                            <li><Link href="/kansas/ecommerce-services" className="hover:text-primary transition-colors">Ecommerce SEO</Link></li>
                            <li><Link href="/kansas/web-design" className="hover:text-primary transition-colors">Web Design & CRO</Link></li>
                        </ul>
                    </div>

                    {/* Quick Links Column */}
                    <div>
                        <h4 className="font-bold text-lg mb-6 text-white">Popular Cities</h4>
                        <ul className="space-y-4 text-slate-400 text-sm">
                            <li><Link href="/kansas/seo-services/overland-park" className="hover:text-primary transition-colors">Overland Park SEO</Link></li>
                            <li><Link href="/kansas/seo-services/wichita" className="hover:text-primary transition-colors">Wichita SEO</Link></li>
                            <li><Link href="/kansas/seo-services/topeka" className="hover:text-primary transition-colors">Topeka SEO</Link></li>
                            <li><Link href="/kansas/locations" className="hover:text-primary transition-colors">All Service Areas</Link></li>
                        </ul>
                    </div>

                    {/* Company Column */}
                    <div>
                        <h4 className="font-bold text-lg mb-6 text-white">Company</h4>
                        <ul className="space-y-4 text-slate-400 text-sm">
                            <li><Link href="/about" className="hover:text-primary transition-colors">About Nexolance</Link></li>
                            <li><Link href="/quote" className="hover:text-primary transition-colors">Request a Quote</Link></li>
                            <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-slate-500 text-xs">
                        &copy; {new Date().getFullYear()} Nexolance. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-slate-500 text-xs text-center md:text-left">
                        <span>Built for Kansas Excellence</span>
                        <span className="hidden md:block text-slate-700">|</span>
                        <span>Official Nexolance Hub</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
