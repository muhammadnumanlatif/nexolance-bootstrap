import { LOCATIONS } from '@/data/constants';
import Link from 'next/link';

export const metadata = {
    title: 'Kansas Local Industry SEO | Specialized Growth',
    description: 'Industry-specific SEO strategies for every major Kansas city.',
};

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
