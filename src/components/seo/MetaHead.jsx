import { Helmet } from 'react-helmet-async';

const MetaHead = ({ title, description, path, image }) => {
    const siteUrl = 'https://nexolance.agency';
    const fullUrl = `${siteUrl}${path}`;
    const defaultImage = `${siteUrl}/og-image.jpg`; // Placeholder logic
    const ogImage = image || `https://dynamic-og.com?title=${encodeURIComponent(title)}&theme=dark`;

    return (
        <Helmet>
            <title>{title} | Nexolance Kansas</title>
            <meta name="description" content={description} />

            {/* Google Site Verification */}
            <meta name="google-site-verification" content="ry4XPC4qylilpHqQ2AbQ6sFVr0xL_r3M3dr1sJ0-eAU" />

            {/* Open Graph */}
            <meta property="og:type" content="website" />
            <meta property="og:url" content={fullUrl} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={ogImage} />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={ogImage} />

            <link rel="canonical" href={fullUrl} />

            {/* LocalBusiness Schema */}
            <script type="application/ld+json">
                {JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "LocalBusiness",
                    "name": "Nexolance Agency",
                    "description": "Kansas SEO & Digital Marketing Agency specializing in Local SEO, AEO, and Conversion Optimization",
                    "url": siteUrl,
                    "telephone": "+1-816-367-9231",
                    "email": "contact@nexolance.agency",
                    "address": {
                        "@type": "PostalAddress",
                        "streetAddress": "8301 State Line Rd ste 220 2665",
                        "addressLocality": "Kansas City",
                        "addressRegion": "MO",
                        "postalCode": "64114",
                        "addressCountry": "US"
                    },
                    "geo": {
                        "@type": "GeoCoordinates",
                        "latitude": "38.9897",
                        "longitude": "-94.6275"
                    },
                    "areaServed": [
                        {
                            "@type": "City",
                            "name": "Leawood"
                        },
                        {
                            "@type": "City",
                            "name": "Overland Park"
                        },
                        {
                            "@type": "City",
                            "name": "Kansas City"
                        },
                        {
                            "@type": "State",
                            "name": "Kansas"
                        }
                    ],
                    "priceRange": "$$",
                    "openingHours": "Mo-Fr 09:00-18:00",
                    "aggregateRating": {
                        "@type": "AggregateRating",
                        "ratingValue": "5.0",
                        "reviewCount": "47"
                    },
                    "sameAs": [
                        "https://g.page/r/CX-8E5Jw8t_UEAE"
                    ]
                })}
            </script>

            {/* Breadcrumb Schema */}
            <script type="application/ld+json">
                {JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "BreadcrumbList",
                    "itemListElement": [
                        {
                            "@type": "ListItem",
                            "position": 1,
                            "name": "Home",
                            "item": siteUrl
                        },
                        {
                            "@type": "ListItem",
                            "position": 2,
                            "name": title,
                            "item": fullUrl
                        }
                    ]
                })}
            </script>
        </Helmet>
    );
};

export default MetaHead;
