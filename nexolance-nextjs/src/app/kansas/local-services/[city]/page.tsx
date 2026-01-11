import { LOCATIONS, INDUSTRIES } from '@/data/constants';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
    return LOCATIONS.map((loc) => ({
        city: loc.slug,
    }));
}

export async function generateMetadata({ params }: { params: { city: string } }) {
    const city = LOCATIONS.find(c => c.slug === params.city);
    if (!city) return { title: 'Not Found' };
    return {
        title: `Industries We Serve in ${city.name} | Nexolance`,
        description: `Specialized digital marketing for industries in ${city.name}, KS.`
    };
}

export default function CityIndustriesIndex({ params }: { params: { city: string } }) {
    const city = LOCATIONS.find(c => c.slug === params.city);
    if (!city) notFound();

    return (
        <div className="container mx-auto px-4 py-20">
            <h1 className="text-4xl font-bold mb-8 text-center">{city.name} Industry Specialists</h1>
            <p className="text-xl text-center mb-12 text-slate-600">Select your industry to see our specialized strategy for {city.name}.</p>

            <div className="grid md:grid-cols-3 gap-4">
                {INDUSTRIES.map(industry => (
                    <Link
                        key={industry.slug}
                        href={`/kansas/local-services/${city.slug}/${industry.slug}`}
                        className="block p-6 border rounded-xl hover:shadow-lg hover:border-green-600 transition-all bg-white"
                    >
                        <div className="flex items-center gap-3 mb-2">
                            <industry.icon className="w-6 h-6 text-green-600" />
                            <h2 className="text-lg font-bold">{industry.name}</h2>
                        </div>
                        <p className="text-sm text-slate-500">Growth Strategy for {city.name}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
}
