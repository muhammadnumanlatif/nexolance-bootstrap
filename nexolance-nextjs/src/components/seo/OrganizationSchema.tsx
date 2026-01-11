
export default function OrganizationSchema() {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Nexolance',
        alternateName: 'Nexolance Digital',
        url: 'https://nexolance.vercel.app',
        logo: 'https://nexolance.vercel.app/images/nexolance-logo.png',
        contactPoint: {
            '@type': 'ContactPoint',
            telephone: '+1-XXX-XXX-XXXX',
            contactType: 'customer service',
            areaServed: 'US',
            availableLanguage: ['en'],
        },
        sameAs: [
            'https://www.facebook.com/nexolance',
            'https://www.linkedin.com/company/nexolance',
            'https://twitter.com/nexolance',
        ],
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}
