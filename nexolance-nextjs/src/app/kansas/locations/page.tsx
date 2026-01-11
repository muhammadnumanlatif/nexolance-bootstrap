import Link from 'next/link';
import { LOCATIONS } from '@/data/constants';
import { MapPin } from 'lucide-react';

import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
    return {
        title: `Kansas Service Areas | Serving ${LOCATIONS.length} Cities`,
        description: `Find your local Nexolance team. We serve businesses across ${LOCATIONS[0].name}, ${LOCATIONS[1].name}, ${LOCATIONS[2].name}, and ${LOCATIONS.length - 3} other major Kansas hubs.`,
    };
}

export default function LocationsIndexPage() {
    return (
        <div className="bg-white">
            <section className="py-20 bg-slate-900 border-b border-white/10">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Service Locations</h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                        Local expertise, statewide reach. Select your city to get started.
                    </p>
                </div>
            </section>

            <section className="py-20 container mx-auto px-4">
                <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {LOCATIONS.map((city) => (
                        <div key={city.slug} className="group flex flex-col h-full">
                            <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-xl hover:border-primary transition-all duration-300 flex-1 flex flex-col">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="p-2 bg-blue-50 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                                        <MapPin className="w-6 h-6 text-primary group-hover:text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900">{city.name}</h3>
                                </div>

                                <div className="flex-1 space-y-2 mb-6">
                                    <Link href={`/kansas/seo-services/${city.slug}`} className="block text-sm text-slate-600 hover:text-primary py-1 border-b border-slate-50 last:border-0 hover:pl-2 transition-all">
                                        SEO Services
                                    </Link>
                                    <Link href={`/kansas/local-services/${city.slug}`} className="block text-sm text-slate-600 hover:text-green-600 py-1 border-b border-slate-50 last:border-0 hover:pl-2 transition-all">
                                        Industry Solutions
                                    </Link>
                                    <Link href={`/kansas/web-design/${city.slug}`} className="block text-sm text-slate-600 hover:text-pink-600 py-1 border-b border-slate-50 last:border-0 hover:pl-2 transition-all">
                                        Web Design
                                    </Link>
                                </div>

                                <Link href={`/locations/${city.slug}`} className="w-full py-2 text-center text-sm font-bold bg-slate-50 text-slate-700 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                                    View Market Profile
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
