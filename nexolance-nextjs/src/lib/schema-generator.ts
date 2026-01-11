import { LOCATIONS, SERVICES, INDUSTRIES } from '@/data/constants';

const BASE_URL = 'https://nexolance.com';

type SchemaContext = {
    city?: typeof LOCATIONS[0];
    service?: typeof SERVICES[0];
    industry?: typeof INDUSTRIES[0];
};

export function generateStructuredData(context: SchemaContext) {
    const { city, service, industry } = context;

    // Base Organization Schema
    const baseSchema = {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: 'Nexolance',
        url: BASE_URL,
        logo: `${BASE_URL}/logo.png`,
        image: `${BASE_URL}/og-image.jpg`,
        priceRange: '$$',
        address: {
            '@type': 'PostalAddress',
            addressRegion: 'KS',
            addressCountry: 'US'
        },
        contactPoint: {
            '@type': 'ContactPoint',
            telephone: '+1-816-367-9231',
            email: 'contact@nexolance.agency',
            contactType: 'sales',
            areaServed: 'KS'
        }
    };

    // If City Page -> LocalBusiness with specific detailed address/area
    if (city) {
        return {
            ...baseSchema,
            name: `Nexolance - ${city.name}`,
            areaServed: {
                '@type': 'City',
                name: city.name,
                sameAs: `https://en.wikipedia.org/wiki/${city.name.replace(' ', '_')},_Kansas`
            },
            description: `SEO and Web Design services specifically for business owners in ${city.name}, Kansas.`,
            aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.9',
                reviewCount: '127'
            }
        };
    }

    // If Service Page -> Service Schema
    if (service) {
        return {
            '@context': 'https://schema.org',
            '@type': 'Service',
            serviceType: service.name,
            provider: baseSchema,
            areaServed: {
                '@type': 'State',
                name: 'Kansas'
            },
            description: `Professional ${service.name} services optimizing for ${service.multiplier}x ROI.`
        };
    }

    // Default Organization
    return {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Nexolance',
        url: BASE_URL,
        sameAs: [
            'https://www.facebook.com/nexolance',
            'https://twitter.com/nexolance',
            'https://www.linkedin.com/company/nexolance'
        ]
    };
}
