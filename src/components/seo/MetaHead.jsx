import { Helmet } from 'react-helmet-async';
import { KNOWLEDGE_BASE } from '../../data/knowledgeBase';
import { SITE_CONFIG } from '../../config/siteConfig';

const MetaHead = ({ title, description, path, image, schemaType = 'WebPage', localOverride }) => {
    const siteUrl = SITE_CONFIG.url;

    // Ensure path starts with / and handle empty path
    const normalizedPath = path
        ? (path.startsWith('http') ? new URL(path).pathname : (path.startsWith('/') ? path : `/${path}`))
        : (typeof window !== 'undefined' ? window.location.pathname : '');

    const fullUrl = `${siteUrl}${normalizedPath}`;
    const defaultImage = `${siteUrl}/og-image.jpg`; // Placeholder logic
    const ogImage = image || `https://dynamic-og.com?title=${encodeURIComponent(title)}&theme=dark`;

    // AEO: Generate FAQ Schema from Knowledge Base if relevant
    const generateFAQSchema = () => {
        const topQuestions = KNOWLEDGE_BASE.slice(0, 5); // Use top 5 general questions
        return {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": topQuestions.map(item => ({
                "@type": "Question",
                "name": item.q,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": item.a
                }
            }))
        };
    };

    // GEO: Dynamic Location Data
    const getLocalData = () => {
        const defaultGeo = {
            latitude: "38.9897",
            longitude: "-94.6275",
            addressLocality: "Kansas City",
            postalCode: "64114",
            region: "MO"
        };

        if (localOverride) {
            return {
                ...defaultGeo,
                ...localOverride
            };
        }
        return defaultGeo;
    };

    const localData = getLocalData();

    return (
        <Helmet>
            <title>{title} | Nexolance Kansas</title>
            <meta name="description" content={description} />
            <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />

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

            {/* LocalBusiness Schema with GEO/AEO Enhancements */}
            <script type="application/ld+json">
                {JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "LocalBusiness",
                    "name": `${SITE_CONFIG.name}: ${SITE_CONFIG.description}`,
                    "description": "Top-rated Kansas City SEO and digital marketing agency specializing in ROI-driven strategies for local businesses, manufacturing, healthcare, and B2B services.",
                    "url": siteUrl,
                    "telephone": SITE_CONFIG.contact.phone,
                    "email": SITE_CONFIG.contact.email,
                    "address": {
                        "@type": "PostalAddress",
                        "streetAddress": SITE_CONFIG.contact.address.split(',')[0],
                        "addressLocality": localData.addressLocality,
                        "addressRegion": localData.region,
                        "postalCode": localData.postalCode,
                        "addressCountry": "US"
                    },
                    "geo": {
                        "@type": "GeoCoordinates",
                        "latitude": localData.latitude,
                        "longitude": localData.longitude
                    },
                    "hasMap": "https://maps.google.com/?q=8301+State+Line+Rd+ste+220+Kansas+City+MO+64114",
                    "areaServed": [
                        { "@type": "City", "name": "Leawood" },
                        { "@type": "City", "name": "Overland Park" },
                        { "@type": "City", "name": "Kansas City" },
                        { "@type": "State", "name": "Kansas" }
                    ],
                    "openingHours": "Mo-Fr 09:00-18:00",
                    "aggregateRating": {
                        "@type": "AggregateRating",
                        "ratingValue": "5.0",
                        "reviewCount": "47"
                    },
                    "sameAs": [
                        "https://g.page/r/CX-8E5Jw8t_UEAE"
                    ],
                    "founder": {
                        "@type": "Person",
                        "name": "Nexolance Founder",
                        "jobTitle": "Lead Strategist"
                    },
                    "hasOfferCatalog": {
                        "@type": "OfferCatalog",
                        "name": "Digital Marketing Services",
                        "itemListElement": [
                            {
                                "@type": "Offer",
                                "itemOffered": {
                                    "@type": "Service",
                                    "name": "SEO Services"
                                }
                            },
                            {
                                "@type": "Offer",
                                "itemOffered": {
                                    "@type": "Service",
                                    "name": "Local SEO"
                                }
                            }
                        ]
                    }
                })}
            </script>

            {/* AEO: FAQ Schema */}
            <script type="application/ld+json">
                {JSON.stringify(generateFAQSchema())}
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

            {/* AEO: Speakable Schema for Voice Search */}
            <script type="application/ld+json">
                {JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "WebPage",
                    "speakable": {
                        "@type": "SpeakableSpecification",
                        "cssSelector": ["h1", "h2", ".speakable-content"]
                    }
                })}
            </script>
        </Helmet>
    );
};

export default MetaHead;
