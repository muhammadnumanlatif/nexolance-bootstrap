import { LOCATIONS } from '@/data/constants';
import Link from 'next/link';

import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
    return {
        title: `Kansas Ecommerce SEO Experts | Serving ${LOCATIONS.length}+ Cities`,
        description: `Specialized Ecommerce SEO strategies for Kansas brands in ${LOCATIONS[0].name}, ${LOCATIONS[1].name}, and ${LOCATIONS.length - 2} other major hubs.`,
    };
}

export default function EcommerceServicesIndex() {
    return (
        <div className="container mx-auto px-4 py-20">
            <h1 className="text-4xl font-bold mb-8 text-center">Kansas Ecommerce Solutions</h1>
            <div className="grid md:grid-cols-3 gap-4">
                {LOCATIONS.map(city => (
                    <Link key={city.slug} href={`/kansas/ecommerce-services/${city.slug}`} className="block p-6 border rounded-xl hover:shadow-lg hover:border-purple-600 transition-all">
                        <h2 className="text-xl font-bold">{city.name} Ecommerce</h2>
                        <p className="text-slate-500">Scale your brand in {city.name}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
}
