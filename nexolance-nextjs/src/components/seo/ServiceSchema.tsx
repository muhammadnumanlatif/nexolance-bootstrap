import { City } from '@/data/cities';
import { Service } from '@/data/services';
import { Industry } from '@/data/industries';

interface ServiceSchemaProps {
    service: Service | { name: string; slug: string; type?: string };
    city: City;
    industry?: Industry;
}

export default function ServiceSchema({
    service,
    city,
    industry
}: ServiceSchemaProps) {
    const serviceName = industry
        ? `Local SEO for ${industry.name}`
        : service.name;

    const schema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `https://nexolance.vercel.app/kansas/${city.slug}/${service.slug}${industry ? `/local-seo/${industry.slug}` : ''}#service`,
        serviceType: serviceName,
        provider: {
            '@type': 'LocalBusiness',
            name: 'Nexolance',
            address: {
                '@type': 'PostalAddress',
                addressLocality: city.name,
                addressRegion: city.stateAbbr,
                addressCountry: 'US',
            },
        },
        areaServed: {
            '@type': 'City',
            name: city.name,
            containedIn: {
                '@type': 'State',
                name: city.state,
            },
        },
        description: industry
            ? `Professional local SEO services for ${industry.name.toLowerCase()} in ${city.name}, Kansas.`
            : `Professional ${service.name.toLowerCase()} in ${city.name}, Kansas.`,
        offers: {
            '@type': 'Offer',
            availability: 'https://schema.org/InStock',
            price: '0',
            priceCurrency: 'USD',
            priceSpecification: {
                '@type': 'PriceSpecification',
                price: 'Contact for quote',
            },
        },
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}
