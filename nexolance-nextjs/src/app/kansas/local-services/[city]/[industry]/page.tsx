import { LOCATIONS, INDUSTRIES } from '@/data/constants';
import { notFound } from 'next/navigation';
import SmartQuoteForm from '@/components/forms/SmartQuoteForm';
import { CheckCircle } from 'lucide-react';

export async function generateStaticParams() {
    const params: { city: string; industry: string }[] = [];
    LOCATIONS.forEach(city => {
        INDUSTRIES.forEach(industry => {
            params.push({ city: city.slug, industry: industry.slug });
        });
    });
    return params;
}

export async function generateMetadata({ params }: { params: { city: string; industry: string } }) {
    const city = LOCATIONS.find(c => c.slug === params.city);
    const industry = INDUSTRIES.find(i => i.slug === params.industry);

    if (!city || !industry) return { title: 'Not Found' };

    return {
        title: `${industry.name} SEO in ${city.name} | Nexolance`,
        description: `Top-rated SEO and marketing for ${industry.name} businesses in ${city.name}, KS.`
    };
}

export default function CityIndustryPage({ params }: { params: { city: string; industry: string } }) {
    const city = LOCATIONS.find(c => c.slug === params.city);
    const industry = INDUSTRIES.find(i => i.slug === params.industry);

    if (!city || !industry) notFound();

    const IndustryIcon = industry.icon;

    return (
        <div className="bg-white">
            <section className="bg-slate-900 py-20 text-white">
                <div className="container mx-auto px-4 text-center">
                    <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-full mb-6 backdrop-blur-sm">
                        <IndustryIcon className="w-6 h-6 text-primary mr-2" />
                        <span className="font-bold">{industry.name} Specialists in {city.name}</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
                        Grow Your <span className="text-green-400">{industry.name}</span> Business in {city.name}
                    </h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                        We help {industry.name} professionals in {city.zipCodes[0]} dominate local search and book more appointments.
                    </p>
                </div>
            </section>

            <section className="py-20 container mx-auto px-4">
                <div className="flex flex-col lg:flex-row gap-12">
                    <div className="lg:w-2/3">
                        <h2 className="text-3xl font-bold mb-6">Why {city.name} {industry.name} Choose Us</h2>
                        <p className="text-lg text-slate-600 mb-8">
                            The market for {industry.name} in {city.name} is competitive. Our {industry.proofType === 'map' ? 'Map-First' : 'Authority-First'} strategy
                            ensures you stand out near {city.landmarks[0]} and throughout the region.
                        </p>

                        <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 mb-8">
                            <h3 className="font-bold text-xl mb-4">Our {city.name} Guarantee</h3>
                            <ul className="space-y-3">
                                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-green-500 mr-3" /> Exclusive to 1 partner per {city.name} zone</li>
                                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-green-500 mr-3" /> {industry.multiplier}x Higher ROI than general agencies</li>
                                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-green-500 mr-3" /> Targeted leads from {city.zipCodes.join(', ')}</li>
                            </ul>
                        </div>
                    </div>
                    <div className="lg:w-1/3">
                        <SmartQuoteForm />
                    </div>
                </div>
            </section>
        </div>
    );
}
