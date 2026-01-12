import { LOCATIONS, INDUSTRIES, SERVICES } from '@/data/constants';
import { notFound } from 'next/navigation';
import { generateSmartMetadata } from '@/lib/seo-config';
import StandardPage from '@/components/layout/StandardPage';

export async function generateStaticParams() {
    const params: { city: string; industry: string }[] = [];
    LOCATIONS.forEach(city => {
        INDUSTRIES.forEach(industry => {
            params.push({ city: city.slug, industry: industry.slug });
        });
    });
    return params;
}

export async function generateMetadata({ params }: { params: Promise<{ city: string; industry: string }> }) {
    const { city: citySlug, industry: industrySlug } = await params;
    const city = LOCATIONS.find(c => c.slug === citySlug);
    const industry = INDUSTRIES.find(i => i.slug === industrySlug);
    const service = SERVICES.find(s => s.slug === 'local-services');

    if (!city || !industry) return { title: 'Not Found' };

    return generateSmartMetadata({ city, industry, service, path: `/kansas/local-services/${citySlug}/${industrySlug}` });
}

export default async function CityIndustryPage({ params }: { params: Promise<{ city: string; industry: string }> }) {
    const { city: citySlug, industry: industrySlug } = await params;
    const city = LOCATIONS.find(c => c.slug === citySlug);
    const industry = INDUSTRIES.find(i => i.slug === industrySlug);

    if (!city || !industry) notFound();

    return <StandardPage city={citySlug} industry={industrySlug} service="local-services" />;
}
