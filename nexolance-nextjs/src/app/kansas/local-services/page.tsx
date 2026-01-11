import { LOCATIONS } from '@/data/constants';
import Link from 'next/link';

import { Metadata } from 'next';
import { INDUSTRIES } from '@/data/constants';

export async function generateMetadata(): Promise<Metadata> {
    return {
        title: `Local Industry SEO in Kansas | Growing ${INDUSTRIES.length} Unique Niches`,
        description: `Specialized SEO growth strategies for ${INDUSTRIES[0].name}, ${INDUSTRIES[1].name}, and other key sectors across ${LOCATIONS.length} Kansas cities.`,
    };
}

export default function LocalServicesIndex() {
    return (
        <div className="container mx-auto px-4 py-20">
            <h1 className="text-4xl font-bold mb-8 text-center">Local Industry Solutions</h1>
            <div className="grid md:grid-cols-3 gap-4">
                {LOCATIONS.map(city => (
                    <Link key={city.slug} href={`/kansas/local-services/${city.slug}`} className="block p-6 border rounded-xl hover:shadow-lg hover:border-green-600 transition-all">
                        <h2 className="text-xl font-bold">{city.name} Industries</h2>
                        <p className="text-slate-500">View niches in {city.name}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
}
