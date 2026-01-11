import { Metadata } from 'next';
import { City } from '@/data/cities';

// --- Main Metadata Configuration ---

export const defaultMetadata: Metadata = {
    metadataBase: new URL('https://nexolance.vercel.app'),
    title: {
        default: 'Kansas Digital Marketing, SEO & Web Design Agency | Nexolance',
        template: '%s | Nexolance Digital Agency',
    },
    description: 'Top-rated digital marketing agency in Kansas. We specialize in SEO, local marketing, and web design to help businesses get more customers. Get a free quote.',
    keywords: ['digital marketing agency kansas', 'SEO experts', 'web design company', 'local SEO services', 'internet marketing'],
    authors: [{ name: 'Nexolance' }],
    creator: 'Nexolance',
    publisher: 'Nexolance',
    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: 'https://nexolance.vercel.app',
        siteName: 'Nexolance',
        title: 'Kansas Digital Marketing, SEO & Web Design Agency | Nexolance',
        description: 'Grow your business with Kansas\'s mostly trusted digital marketing experts. SEO, Web Design, and PPC strategies that work.',
        images: [
            {
                url: 'https://placehold.co/1200x630/0b1120/ffffff.png?text=Nexolance+Digital+Agency',
                width: 1200,
                height: 630,
                alt: 'Nexolance - Kansas Digital Marketing Experts',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Kansas Digital Marketing, SEO & Web Design Agency | Nexolance',
        description: 'Grow your business with Kansas\'s mostly trusted digital marketing experts. SEO, Web Design, and PPC strategies that work.',
        creator: '@nexolance',
        images: ['https://placehold.co/1200x630/0b1120/ffffff.png?text=Nexolance'],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    verification: {
        google: 'your-google-verification-code',
    },
};

export function generateLocationMetadata(
    cityData: City,
    serviceData?: { name: string; slug: string },
    industryData?: { name: string; slug: string }
): Metadata {
    const cityName = cityData.name;
    const stateName = cityData.state;
    const stateAbbr = cityData.stateAbbr;

    // 1. Construct Title & Description
    let title = '';
    let description = '';

    if (serviceData) {
        // Format: [Service] in [City], [State] | [Business Name]
        title = `${serviceData.name} in ${cityName}, ${stateName} | Nexolance`;
        description = `Expert ${serviceData.name.toLowerCase()} services in ${cityName}, ${stateName}. Increase conversions, reduce bounce rates, and grow your business with Nexolance. Contact us today.`;
    } else if (industryData) {
        title = `${industryData.name} Marketing in ${cityName}, ${stateName} | Nexolance`;
        description = `Specialized ${industryData.name.toLowerCase()} marketing services in ${cityName}, ${stateName}. We help ${industryData.name.toLowerCase()} businesses get more clients with proven local SEO strategies.`;
    } else {
        // Hub Page
        title = `Digital Marketing in ${cityName}, ${stateName} | Nexolance`;
        description = `Premier digital marketing agency serving ${cityName}, ${stateName}. SEO, Web Design, and Local Growth strategies for ${cityName} businesses.`;
    }

    const canonicalPath = `/kansas/${cityData.slug}${serviceData ? `/${serviceData.slug}` : ''}${industryData ? `/local-seo/${industryData.slug}` : ''}`;
    const url = `https://nexolance.vercel.app${canonicalPath}`;

    // 2. Return Constructed Metadata with ALL Guide Requirements
    return {
        title,
        description,
        alternates: {
            canonical: url,
        },
        openGraph: {
            title,
            description,
            type: 'website',
            url,
            siteName: 'Nexolance',
            locale: 'en_US',
            images: [
                {
                    url: `https://placehold.co/1200x630/0b1120/ffffff.png?text=${encodeURIComponent(cityName)}`,
                    width: 1200,
                    height: 630,
                    alt: `${cityName} Digital Marketing Services`,
                }
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [`https://placehold.co/1200x630/0b1120/ffffff.png?text=${encodeURIComponent(cityName)}`],
        },
        // Geo Meta Tags (implemented via 'other' because Next.js doesn't have typed support for all geo tags in main object sometimes, 
        // but 'other' is the standard escape hatch)
        other: {
            'geo.region': `US-${stateAbbr}`,
            'geo.placename': cityName,
            'geo.position': `${cityData.latitude};${cityData.longitude}`,
            'ICBM': `${cityData.latitude}, ${cityData.longitude}`,
            'DC.title': title, // Dublin Core
            'geo.country': 'US',
        }
    };
}
