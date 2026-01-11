import Link from 'next/link';
import { SERVICES } from '@/data/constants';
import { ArrowRight, Layers } from 'lucide-react';

import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
    return {
        title: `Digital Marketing Services | ${SERVICES.length} Specialized Solutions for Kansas`,
        description: `Explore our comprehensive suite of ${SERVICES.map(s => s.name).join(', ')} services available throughout Kansas.`,
    };
}

export default function ServicesIndexPage() {
    return (
        <div className="bg-white">
            <section className="py-20 bg-slate-50 border-b border-slate-200">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Our Services</h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        Data-driven strategies tailored for Kansas businesses. Choose a specialized service to learn more.
                    </p>
                </div>
            </section>

            <section className="py-20 container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    <Link href="/kansas/seo-services" className="group p-8 rounded-2xl border border-slate-200 hover:border-primary hover:shadow-xl transition-all">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-2xl font-bold text-slate-900 group-hover:text-primary">SEO Services</h2>
                            <ArrowRight className="text-slate-300 group-hover:text-primary transition-colors" />
                        </div>
                        <p className="text-slate-600">Rank #1 on Google across Kansas cities.</p>
                    </Link>

                    <Link href="/kansas/local-services" className="group p-8 rounded-2xl border border-slate-200 hover:border-green-500 hover:shadow-xl transition-all">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-2xl font-bold text-slate-900 group-hover:text-green-600">Local Services SEO</h2>
                            <ArrowRight className="text-slate-300 group-hover:text-green-600 transition-colors" />
                        </div>
                        <p className="text-slate-600">Industry-specific growth for niche markets.</p>
                    </Link>

                    <Link href="/kansas/ecommerce-services" className="group p-8 rounded-2xl border border-slate-200 hover:border-purple-500 hover:shadow-xl transition-all">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-2xl font-bold text-slate-900 group-hover:text-purple-600">Ecommerce SEO</h2>
                            <ArrowRight className="text-slate-300 group-hover:text-purple-600 transition-colors" />
                        </div>
                        <p className="text-slate-600">Drive sales for your online store.</p>
                    </Link>

                    <Link href="/kansas/web-design" className="group p-8 rounded-2xl border border-slate-200 hover:border-pink-500 hover:shadow-xl transition-all">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-2xl font-bold text-slate-900 group-hover:text-pink-600">Web Design</h2>
                            <ArrowRight className="text-slate-300 group-hover:text-pink-600 transition-colors" />
                        </div>
                        <p className="text-slate-600">High-converting websites optimized for speed.</p>
                    </Link>
                </div>
            </section>
        </div>
    );
}
