import { LOCATIONS } from '@/data/constants';
import { notFound } from 'next/navigation';
import SmartQuoteForm from '@/components/forms/SmartQuoteForm';

export async function generateStaticParams() {
    return LOCATIONS.map((loc) => ({
        city: loc.slug,
    }));
}

export async function generateMetadata({ params }: { params: { city: string } }) {
    const city = LOCATIONS.find(c => c.slug === params.city);
    if (!city) return { title: 'Not Found' };
    return {
        title: `Ecommerce SEO in ${city.name} | Nexolance`,
        description: `Scale your online store in ${city.name} with our expert Ecommerce SEO.`
    };
}

export default function CityEcommercePage({ params }: { params: { city: string } }) {
    const city = LOCATIONS.find(c => c.slug === params.city);
    if (!city) notFound();

    return (
        <div className="bg-white py-20">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-bold mb-6">Ecommerce SEO in {city.name}</h1>
                <p className="text-xl mb-8">Drive more sales to your online store from customers in {city.name}.</p>
                <div className="flex flex-col lg:flex-row gap-12">
                    <div className="lg:w-2/3 prose max-w-none">
                        <p>Our strategies are tailored for the {city.multiplier}x growth potential in the {city.name} market.</p>
                    </div>
                    <div className="lg:w-1/3">
                        <SmartQuoteForm />
                    </div>
                </div>
            </div>
        </div>
    );
}
