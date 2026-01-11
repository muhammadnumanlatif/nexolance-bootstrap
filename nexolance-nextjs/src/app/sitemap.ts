import { MetadataRoute } from 'next';
import { getAllCities } from '@/data/cities';
import { getAllServices } from '@/data/services';
import { getAllIndustries } from '@/data/industries';

export const dynamic = 'force-static';

const BASE_URL = 'https://nexolance.vercel.app';

// Define the split structure
const SITEMAP_CHUNKS = [
    { id: 'base', name: 'Core Pages & Services' },
    { id: 'cities', name: 'Location Hubs' },
    { id: 'location-services', name: 'Location Service Pages' },
    { id: 'location-industries', name: 'Location Industry Pages' },
];

export async function generateSitemaps() {
    return SITEMAP_CHUNKS.map((chunk) => ({ id: chunk.id }));
}

export default async function sitemap({
    id,
}: {
    id: string;
}): Promise<MetadataRoute.Sitemap> {
    const cities = getAllCities();
    const services = getAllServices();
    const industries = getAllIndustries();

    const routes: MetadataRoute.Sitemap = [];

    switch (id) {
        case 'base':
            // Core Routes
            routes.push(
                {
                    url: BASE_URL,
                    lastModified: new Date(),
                    changeFrequency: 'yearly',
                    priority: 1,
                },
                {
                    url: `${BASE_URL}/about`,
                    lastModified: new Date(),
                    changeFrequency: 'monthly',
                    priority: 0.8,
                },
                {
                    url: `${BASE_URL}/services`,
                    lastModified: new Date(),
                    changeFrequency: 'monthly',
                    priority: 0.8,
                },
                {
                    url: `${BASE_URL}/privacy`,
                    lastModified: new Date(),
                    changeFrequency: 'yearly',
                    priority: 0.5,
                },
                {
                    url: `${BASE_URL}/terms`,
                    lastModified: new Date(),
                    changeFrequency: 'yearly',
                    priority: 0.5,
                }
            );
            // Main Service Pages (if you had them separate from location pages, e.g., /services/seo)
            // Assuming they exist based on generic links, adding generic placeholders for main service pages
            services.forEach(service => {
                routes.push({
                    url: `${BASE_URL}/services/${service.slug}`,
                    lastModified: new Date(),
                    changeFrequency: 'weekly',
                    priority: 0.9,
                });
            });
            break;

        case 'cities':
            cities.forEach((city) => {
                routes.push({
                    url: `${BASE_URL}/kansas/${city.slug}`,
                    lastModified: new Date(),
                    changeFrequency: 'weekly',
                    priority: 0.9,
                });
            });
            break;

        case 'location-services':
            cities.forEach((city) => {
                services.forEach((service) => {
                    routes.push({
                        url: `${BASE_URL}/kansas/${city.slug}/${service.slug}`,
                        lastModified: new Date(),
                        changeFrequency: 'monthly',
                        priority: 0.8,
                    });
                });
            });
            break;

        case 'location-industries':
            cities.forEach((city) => {
                industries.forEach((industry) => {
                    routes.push({
                        url: `${BASE_URL}/kansas/${city.slug}/local-seo/${industry.slug}`,
                        lastModified: new Date(),
                        changeFrequency: 'monthly',
                        priority: 0.7,
                    });
                });
            });
            break;
    }

    return routes;
}
