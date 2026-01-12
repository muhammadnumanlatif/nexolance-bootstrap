import { LOCATIONS, SERVICES } from '@/data/constants';
import { notFound } from 'next/navigation';
import { generateSmartMetadata } from '@/lib/seo-config';
import StandardPage from '@/components/layout/StandardPage';

export async function generateStaticParams() {
    return LOCATIONS.map((loc) => ({
        city: loc.slug,
    }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }) {
    const { city: citySlug } = await params;
    const city = LOCATIONS.find(c => c.slug === citySlug);
    const service = SERVICES.find(s => s.slug === 'web-design');

    if (!city || !service) return { title: 'Not Found' };

    return generateSmartMetadata({ city, service, path: `/kansas/web-design/${citySlug}` });
}

export default async function CityWebDesignPage({ params }: { params: Promise<{ city: string }> }) {
    const { city: citySlug } = await params;
    const city = LOCATIONS.find(c => c.slug === citySlug);

    if (!city) notFound();

    return <StandardPage city={citySlug} service="web-design" />;
}
