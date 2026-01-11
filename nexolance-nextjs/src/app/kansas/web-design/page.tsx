import { LOCATIONS } from '@/data/constants';
import Link from 'next/link';

import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
    return {
        title: `Kansas Web Design Agency | Serving all ${LOCATIONS.length} Major Hubs`,
        description: `High-performance, mobile-first web design services for businesses in ${LOCATIONS.map(c => c.name).slice(0, 4).join(', ')} and surrounding Kansas areas.`,
    };
}

export default function WebDesignIndex() {
    return (
        <div className="container mx-auto px-4 py-20">
            <h1 className="text-4xl font-bold mb-8 text-center">Kansas Web Design Agency</h1>
            <div className="grid md:grid-cols-3 gap-4">
                {LOCATIONS.map(city => (
                    <Link key={city.slug} href={`/kansas/web-design/${city.slug}`} className="block p-6 border rounded-xl hover:shadow-lg hover:border-pink-600 transition-all">
                        <h2 className="text-xl font-bold">{city.name} Web Design</h2>
                        <p className="text-slate-500">Build your digital presence in {city.name}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
}
