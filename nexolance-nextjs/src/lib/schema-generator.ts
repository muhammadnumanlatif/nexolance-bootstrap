import { LOCATIONS, SERVICES, INDUSTRIES } from '@/data/constants';

const SITE_URL = 'https://nexolance.agency';
const SITE_NAME = 'Nexolance';

export function generateLocalBusinessSchema(city: any) {
    return {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        'name': `${SITE_NAME} ${city.name}`,
        'url': `${SITE_URL}/kansas/locations`,
        'logo': `${SITE_URL}/icon.png`,
        'image': `${SITE_URL}/images/office-${city.slug}.jpg`,
        'description': `Top-rated SEO and Web Design agency serving ${city.name}, Kansas.`,
        'address': {
            '@type': 'PostalAddress',
            'addressLocality': city.name,
            'addressRegion': 'KS',
            'addressCountry': 'US',
            'postalCode': city.zipCodes[0]
        },
        'geo': {
            '@type': 'GeoCoordinates',
            'latitude': city.coordinates?.lat || 38.935, // Placeholder if real coords aren't in constants
            'longitude': city.coordinates?.lng || -94.67
        },
        'areaServed': {
            '@type': 'City',
            'name': city.name
        },
        'telephone': '+1-816-367-9231'
    };
}

export function generateServiceSchema(service: any, city?: any) {
    const cityName = city ? city.name : 'Kansas';
    return {
        '@context': 'https://schema.org',
        '@type': 'Service',
        'name': `${service.name} in ${cityName}`,
        'serviceType': service.name,
        'provider': {
            '@type': 'LocalBusiness',
            'name': SITE_NAME,
            'url': SITE_URL
        },
        'areaServed': {
            '@type': 'State',
            'name': 'Kansas'
        },
        'description': service.shortDescription
    };
}

export function generateFAQSchema(faqItems: { question: string, answer: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': faqItems.map(item => ({
            '@type': 'Question',
            'name': item.question,
            'acceptedAnswer': {
                '@type': 'Answer',
                'text': item.answer
            }
        }))
    };
}

export function generateBreadcrumbSchema(items: { name: string, item: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': items.map((item, index) => ({
            '@type': 'ListItem',
            'position': index + 1,
            'name': item.name,
            'item': `${SITE_URL}${item.item}`
        }))
    };
}
export function generateOrganizationSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        'name': SITE_NAME,
        'url': SITE_URL,
        'logo': `${SITE_URL}/icon.png`,
        'sameAs': [
            'https://facebook.com/nexolance',
            'https://twitter.com/nexolance',
            'https://linkedin.com/company/nexolance'
        ],
        'contactPoint': {
            '@type': 'ContactPoint',
            'telephone': '+1-816-367-9231',
            'contactType': 'customer service'
        }
    };
}
