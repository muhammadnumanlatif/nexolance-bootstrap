import Link from 'next/link';
import { LOCATIONS } from '@/data/constants';
import { ArrowRight, MapPin } from 'lucide-react';
import OrganizationSchema from '@/components/seo/OrganizationSchema';

import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
    return {
        title: `Kansas Digital Marketing Hub | Serving ${LOCATIONS.length} Cities`,
        description: `Your gateway to premier SEO, Web Design, and Local Marketing services across ${LOCATIONS.length} major Kansas locations including ${LOCATIONS[0].name} and ${LOCATIONS[1].name}.`,
    };
}

export default function KansasPage() {
    return (
        <>
            <OrganizationSchema />
            <section className="relative py-24 bg-slate-900 border-b border-white/10 overflow-hidden">
                <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-full mb-6 border border-white/20 backdrop-blur-sm">
                        <MapPin className="w-6 h-6 text-primary mr-2" />
                        <span className="text-white font-bold">Serving 100% of Kansas</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-8 tracking-tight">
                        Kansas <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">Growth Engine</span>
                    </h1>
                    <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed">
                        Select your service needs or explore our local impact across the state.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4">
                        <Link href="/kansas/locations" className="px-8 py-4 bg-primary text-white font-bold rounded-xl hover:bg-blue-700 transition-all flex items-center">
                            Browse by City <ArrowRight className="ml-2 w-5 h-5" />
                        </Link>
                        <Link href="/kansas/services" className="px-8 py-4 bg-slate-800 text-white font-bold rounded-xl border border-slate-700 hover:bg-slate-700 transition-all">
                            Browse by Service
                        </Link>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">Our Regional Presence</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                        {LOCATIONS.map((city) => (
                            <Link key={city.slug} href={`/kansas/locations`} className="group block">
                                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 text-center hover:shadow-lg hover:border-primary transition-all duration-300">
                                    <h3 className="font-bold text-slate-700 group-hover:text-primary mb-1">{city.name}</h3>
                                    <p className="text-xs text-slate-400">{city.zipCodes[0]}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
