import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
    const baseUrl = 'https://nexolance.vercel.app';

    return {
        rules: [
            {
                // Allow all major search engines and tools
                userAgent: '*',
                allow: '/',
                disallow: ['/private/', '/admin/', '/_next/', '/api/'],
            },
            {
                // Specific optimizations for Googlebot
                userAgent: 'Googlebot',
                allow: '/',
                disallow: ['/private/', '/admin/'],
            },
            {
                // Specific optimizations for Googlebot-Image
                userAgent: 'Googlebot-Image',
                allow: ['/images/', '/public/'],
            },
            {
                // Bing
                userAgent: 'Bingbot',
                allow: '/',
                disallow: ['/private/', '/admin/'],
            },
            {
                // SEO Tools (Explicitly allowing them as requested)
                userAgent: ['AhrefsBot', 'SemrushBot', 'DotBot', 'MJ12bot', 'Rogerbot'],
                allow: '/',
            }
        ],
        sitemap: `${baseUrl}/sitemap.xml`,
        host: baseUrl,
    };
}
