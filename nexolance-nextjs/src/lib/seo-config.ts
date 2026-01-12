import { LOCATIONS, SERVICES, INDUSTRIES } from '@/data/constants';
import { Metadata } from 'next';

const SITE_NAME = 'Nexolance';
const SITE_URL = 'https://nexolance.agency';
const DEFAULT_LOCALE = 'en_US';

type PageContext = {
    city?: typeof LOCATIONS[0];
    service?: typeof SERVICES[0];
    industry?: typeof INDUSTRIES[0];
    path?: string; // Add path for dynamic canonicals
};

export function generateSmartMetadata(context: PageContext): Metadata {
    const { city, service, industry, path = '' } = context;

    let title = `${SITE_NAME} | Premier Digital Marketing Agency in Kansas`;
    let description = 'Nexolance helps Kansas businesses dominate local search, generate qualified leads, and grow revenue through data-driven SEO and independent strategies.';

    // 1. Location Specific
    if (city && !service && !industry) {
        title = `SEO & Web Design in ${city.name}, KS | ${SITE_NAME}`;
        description = `Top-rated SEO agency serving ${city.name} (${city.zipCodes[0]}). We help businesses near ${city.landmarks[0]} dominate local search results.`;
    }

    // 2. Service Specific
    if (service && !city && !industry) {
        title = `${service.name} Strategies | ${SITE_NAME} Kansas`;
        description = `Professional ${service.name} designed to grow your Kansas business. customized strategies that deliver high ROI.`;
    }

    // 3. Industry Specific
    if (industry && !city && !service) {
        title = `SEO for ${industry.name} | ${SITE_NAME} Kansas`;
        description = `Specialized digital marketing for ${industry.name}. We understand the unique challenges of the ${industry.name} industry in Kansas.`;
    }

    // 4. City + Service
    if (city && service) {
        title = `${service.name} in ${city.name}, KS | ${SITE_NAME}`;
        description = `Rank #1 in ${city.name} for ${service.name}. Data-driven strategies tailored for the ${city.name} market multiplier.`;
    }

    // 5. City + Industry
    if (city && industry) {
        title = `${industry.name} Marketing in ${city.name}, KS | ${SITE_NAME}`;
        description = `Grow your ${industry.name} practice in ${city.name} with our specialized local SEO strategies. Exclusive to 1 partner per zone.`;
    }

    const canonicalUrl = `${SITE_URL}${path}`;

    return {
        title,
        description,
        robots: {
            index: true,
            follow: true,
            nocache: true,
            googleBot: {
                index: true,
                follow: true,
                'max-video-preview': -1,
                'max-image-preview': 'large',
                'max-snippet': -1,
            },
        },
        openGraph: {
            title,
            description,
            url: canonicalUrl,
            siteName: SITE_NAME,
            locale: DEFAULT_LOCALE,
            type: 'website',
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
        },
        icons: {
            icon: '/icon.png',
            apple: '/apple-icon.png',
        },
        alternates: {
            canonical: canonicalUrl,
        }
    };
}
