import { MetadataRoute } from 'next';

export const dynamic = 'force-static';
import { LOCATIONS, SERVICES, INDUSTRIES } from '@/data/constants';

const SITE_URL = 'https://nexolance.agency';

export default function sitemap(): MetadataRoute.Sitemap {
    const routes = [
        '',
        '/about',
        '/contact',
        '/quote',
        '/kansas/locations',
        '/kansas/local-services',
        '/kansas/seo-services',
        '/kansas/web-design',
        '/kansas/ecommerce-services',
    ].map(route => ({
        url: `${SITE_URL}${route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: route === '' ? 1 : 0.8,
    }));

    // City + Service combinations
    const cityServiceRoutes: MetadataRoute.Sitemap = [];
    LOCATIONS.forEach(city => {
        SERVICES.forEach(service => {
            cityServiceRoutes.push({
                url: `${SITE_URL}/kansas/${service.slug}/${city.slug}`,
                lastModified: new Date(),
                changeFrequency: 'monthly' as const,
                priority: 0.7,
            });
        });
    });

    // City + Industry combinations (Local SEO)
    const industryRoutes: MetadataRoute.Sitemap = [];
    LOCATIONS.slice(0, 10).forEach(city => { // Top 10 cities for industry pages to avoid sitemap bloat initially
        INDUSTRIES.forEach(industry => {
            industryRoutes.push({
                url: `${SITE_URL}/kansas/local-services/${city.slug}/${industry.slug}`,
                lastModified: new Date(),
                changeFrequency: 'monthly' as const,
                priority: 0.6,
            });
        });
    });

    return [...routes, ...cityServiceRoutes, ...industryRoutes];
}
