import { City } from '@/data/cities';

interface LocalBusinessSchemaProps {
    city: City;
}

export default function LocalBusinessSchema({ city }: LocalBusinessSchemaProps) {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        '@id': `https://nexolance.vercel.app/kansas/${city.slug}/#business`,
        name: `Nexolance - ${city.name} Office`,
        image: `https://nexolance.vercel.app/images/nexolance-${city.slug}.jpg`,
        url: `https://nexolance.vercel.app/kansas/${city.slug}`,
        telephone: '+1-XXX-XXX-XXXX', // Replace with real phone
        priceRange: '$$',
        address: {
            '@type': 'PostalAddress',
            streetAddress: '123 Main Street', // Update with real address
            addressLocality: city.name,
            addressRegion: city.stateAbbr,
            postalCode: city.zipCodes[0],
            addressCountry: 'US',
        },
        geo: {
            '@type': 'GeoCoordinates',
            latitude: city.latitude,
            longitude: city.longitude,
        },
        openingHoursSpecification: [
            {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                opens: '09:00',
                closes: '17:00',
            },
        ],
        sameAs: [
            'https://www.facebook.com/nexolance',
            'https://www.linkedin.com/company/nexolance',
            'https://twitter.com/nexolance',
        ],
        aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.8',
            reviewCount: '27',
        },
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}
