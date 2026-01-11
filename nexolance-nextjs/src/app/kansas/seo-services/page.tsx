import { LOCATIONS } from '@/data/constants';
import Link from 'next/link';

export const metadata = {
    title: 'Kansas SEO Services | Rank #1 in Your City',
    description: 'Select your city to see our specialized SEO strategies for local dominance.',
};

export default function SeoServicesIndex() {
    return (
        <div className="container mx-auto px-4 py-20">
            <h1 className="text-4xl font-bold mb-8 text-center">Kansas SEO Services Locations</h1>
            <div className="grid md:grid-cols-3 gap-4">
                {LOCATIONS.map(city => (
                    <Link key={city.slug} href={`/kansas/seo-services/${city.slug}`} className="block p-6 border rounded-xl hover:shadow-lg hover:border-primary transition-all">
                        <h2 className="text-xl font-bold">{city.name} SEO</h2>
                        <p className="text-slate-500">Rank #1 in {city.name}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
}
