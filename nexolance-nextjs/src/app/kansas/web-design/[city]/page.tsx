import { LOCATIONS } from '@/data/constants';
import { notFound } from 'next/navigation';
import SmartQuoteForm from '@/components/forms/SmartQuoteForm';

export async function generateStaticParams() {
    return LOCATIONS.map((loc) => ({
        city: loc.slug,
    }));
}

import { generateSmartMetadata } from '@/lib/seo-config';
import { SERVICES } from '@/data/constants';

export async function generateMetadata({ params }: { params: { city: string } }) {
    const city = LOCATIONS.find(c => c.slug === params.city);
    const service = SERVICES.find(s => s.slug === 'landing-page-optimization'); // Using 'Landing Page CRO' as proxy for Web Design

    if (!city || !service) return { title: 'Not Found' };

    return generateSmartMetadata({ city, service });
}

export default function CityWebDesignPage({ params }: { params: { city: string } }) {
    const city = LOCATIONS.find(c => c.slug === params.city);
    if (!city) notFound();

    return (
        <div className="bg-white py-20">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-bold mb-6">Web Design in {city.name}</h1>
                <p className="text-xl mb-8">Build a website that converts visitors from {city.name} into loyal customers.</p>
                <div className="flex flex-col lg:flex-row gap-12">
                    <div className="lg:w-2/3 prose max-w-none">
                        <p>We create stunning, fast, and mobile-responsive websites tailored for the {city.name} market.</p>
                    </div>
                    <div className="lg:w-1/3">
                        <SmartQuoteForm />
                    </div>
                </div>
            </div>
        </div>
    );
}
