import { LOCATIONS } from '@/data/constants';
import { notFound } from 'next/navigation';
import SmartQuoteForm from '@/components/forms/SmartQuoteForm';

// Static Params
export async function generateStaticParams() {
    return LOCATIONS.map((loc) => ({
        city: loc.slug,
    }));
}

export async function generateMetadata({ params }: { params: { city: string } }) {
    const city = LOCATIONS.find(c => c.slug === params.city);
    if (!city) return { title: 'Not Found' };
    return {
        title: `SEO Services in ${city.name} | Nexolance`,
        description: `Rank #1 in ${city.name} with our data-driven SEO strategies.`
    };
}

export default function CitySEOPage({ params }: { params: { city: string } }) {
    const city = LOCATIONS.find(c => c.slug === params.city);
    if (!city) notFound();

    return (
        <div className="bg-white py-20">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-bold mb-6">SEO Services in {city.name}, KS</h1>
                <p className="text-xl mb-8">Dominate the local search results in {city.name} (Zip: {city.zipCodes[0]}).</p>
                <div className="flex flex-col lg:flex-row gap-12">
                    <div className="lg:w-2/3 prose max-w-none">
                        <p>Specifically designed for businesses near {city.landmarks[0]}, our SEO campaigns are built to deliver ROI.</p>
                    </div>
                    <div className="lg:w-1/3">
                        <SmartQuoteForm />
                    </div>
                </div>
            </div>
        </div>
    );
}
