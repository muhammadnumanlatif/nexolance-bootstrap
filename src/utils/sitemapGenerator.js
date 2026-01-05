import { LOCATIONS, SERVICES, INDUSTRIES } from '../data/matrixData.js';
import { SITE_CONFIG } from '../config/siteConfig.js';
import { BLOG_POSTS } from '../data/blogPosts.js';

export const generateXMLSitemap = () => {
    const baseUrl = SITE_CONFIG.url;
    const currentDate = new Date().toISOString().split('T')[0];

    const urls = [];

    // Core pages with enhanced metadata
    const corePages = [
        {
            path: '/',
            priority: '1.0',
            changefreq: 'daily',
            mobile: true,
            images: ['/assets/logo.png']
        },
        {
            path: '/about',
            priority: '0.8',
            changefreq: 'monthly',
            mobile: true
        },
        {
            path: '/quote',
            priority: '0.9',
            changefreq: 'weekly',
            mobile: true
        },
        {
            path: '/initialize-project',
            priority: '0.9',
            changefreq: 'weekly',
            mobile: true
        },
        {
            path: '/kansas/directory',
            priority: '0.8',
            changefreq: 'weekly',
            mobile: true
        },
        {
            path: '/policies/refund',
            priority: '0.3',
            changefreq: 'yearly',
            mobile: true
        },
        {
            path: '/policies/service',
            priority: '0.3',
            changefreq: 'yearly',
            mobile: true
        },
        {
            path: '/glossary',
            priority: '0.7',
            changefreq: 'weekly',
            mobile: true
        },
        {
            path: '/growth-simulator',
            priority: '0.8',
            changefreq: 'weekly',
            mobile: true
        },
        {
            path: '/review',
            priority: '0.6',
            changefreq: 'weekly',
            mobile: true
        },
        {
            path: '/vault',
            priority: '0.5',
            changefreq: 'monthly',
            mobile: true
        }
    ];

    corePages.forEach(page => {
        urls.push({
            loc: `${baseUrl}${page.path}`,
            lastmod: currentDate,
            changefreq: page.changefreq,
            priority: page.priority,
            mobile: page.mobile,
            images: page.images || []
        });
    });

    // Service pages
    SERVICES.forEach(service => {
        urls.push({
            loc: `${baseUrl}/services/${service.slug}`,
            lastmod: currentDate,
            changefreq: 'weekly',
            priority: '0.9',
            mobile: true
        });
    });

    // City pages
    LOCATIONS.forEach(city => {
        // City hub
        urls.push({
            loc: `${baseUrl}/kansas/${city.slug}`,
            lastmod: currentDate,
            changefreq: 'weekly',
            priority: '0.8',
            mobile: true
        });

        // City + Service combinations
        SERVICES.forEach(service => {
            if (!service.hasIndustries) {
                urls.push({
                    loc: `${baseUrl}/kansas/${city.slug}/${service.slug}`,
                    lastmod: currentDate,
                    changefreq: 'weekly',
                    priority: '0.7',
                    mobile: true
                });
            }
        });

        // City + Local SEO + Industry combinations
        INDUSTRIES.forEach(industry => {
            urls.push({
                loc: `${baseUrl}/kansas/${city.slug}/local-seo/${industry.slug}`,
                lastmod: currentDate,
                changefreq: 'weekly',
                priority: '0.7',
                mobile: true
            });
        });
    });

    // Industry detail pages
    INDUSTRIES.forEach(industry => {
        urls.push({
            loc: `${baseUrl}/industries/${industry.slug}`,
            lastmod: currentDate,
            changefreq: 'monthly',
            priority: '0.6',
            mobile: true
        });
    });

    // Blog posts
    BLOG_POSTS.forEach(post => {
        urls.push({
            loc: `${baseUrl}/blog/${post.id}`,
            lastmod: post.date,
            changefreq: 'monthly',
            priority: '0.6',
            mobile: true
        });
    });

    // Generate XML with enhanced tags
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:mobile="http://www.google.com/schemas/sitemap-mobile/1.0"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map(url => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>${url.mobile ? '\n    <mobile:mobile/>' : ''}${url.images && url.images.length > 0 ? url.images.map(img => `
    <image:image>
      <image:loc>${baseUrl}${img}</image:loc>
    </image:image>`).join('') : ''}
  </url>`).join('\n')}
</urlset>`;

    return xml;
};

// Generate sitemap index for multiple sitemaps
export const generateSitemapIndex = () => {
    const baseUrl = SITE_CONFIG.url;
    const currentDate = new Date().toISOString();

    const sitemaps = [
        { loc: `${baseUrl}/sitemap.xml`, lastmod: currentDate },
        // Future sitemaps can be added here
        // { loc: `${baseUrl}/sitemap-images.xml`, lastmod: currentDate },
        // { loc: `${baseUrl}/sitemap-videos.xml`, lastmod: currentDate },
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemaps.map(sitemap => `  <sitemap>
    <loc>${sitemap.loc}</loc>
    <lastmod>${sitemap.lastmod}</lastmod>
  </sitemap>`).join('\n')}
</sitemapindex>`;

    return xml;
};

export const downloadSitemap = () => {
    const xml = generateXMLSitemap();
    const blob = new Blob([xml], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sitemap.xml';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
};

export const downloadSitemapIndex = () => {
    const xml = generateSitemapIndex();
    const blob = new Blob([xml], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sitemap-index.xml';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
};

export const getSitemapStats = () => {
    const baseUrl = SITE_CONFIG.url;
    let totalUrls = 0;

    // Core pages
    totalUrls += 11; // Home, About, Quote, Init, Directory, 2 Policies, Glossary, Sim, Review, Vault

    // Service pages
    totalUrls += SERVICES.length;

    // City pages
    totalUrls += LOCATIONS.length;

    // City + Service combinations (excluding local-seo which has industries)
    const servicesWithoutIndustries = SERVICES.filter(s => !s.hasIndustries);
    totalUrls += LOCATIONS.length * servicesWithoutIndustries.length;

    // City + Local SEO + Industry combinations
    totalUrls += LOCATIONS.length * INDUSTRIES.length;

    // Industry detail pages
    totalUrls += INDUSTRIES.length;

    // Blog posts
    totalUrls += BLOG_POSTS.length;

    return {
        totalUrls,
        locations: LOCATIONS.length,
        services: SERVICES.length,
        industries: INDUSTRIES.length,
        blogPosts: BLOG_POSTS.length,
        mobileOptimized: totalUrls, // All pages are mobile optimized
        lastGenerated: new Date().toISOString(),
        sitemapUrl: `${baseUrl}/sitemap.xml`,
        sitemapIndexUrl: `${baseUrl}/sitemap-index.xml`
    };
};

// Generate robots.txt dynamically
export const generateRobotsTxt = () => {
    const baseUrl = 'https://nexolance.agency';

    return `# Nexolance Agency - Comprehensive robots.txt
# ${baseUrl}
# Optimized for Search Engines, SEO Tools, and AI Models
# Last Updated: ${new Date().toISOString().split('T')[0]}

# ============================================
# GLOBAL RULES - All Bots Welcome
# ============================================
User-agent: *
Allow: /
Crawl-delay: 1

# ============================================
# MAJOR SEARCH ENGINES
# ============================================

# Google (Googlebot, Google-Extended for AI)
User-agent: Googlebot
Allow: /
Crawl-delay: 0

User-agent: Googlebot-Image
Allow: /

User-agent: Googlebot-Mobile
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: GoogleOther
Allow: /

# Bing (Microsoft)
User-agent: Bingbot
Allow: /
Crawl-delay: 0

User-agent: BingPreview
Allow: /

User-agent: msnbot
Allow: /

# Yahoo
User-agent: Slurp
Allow: /

# DuckDuckGo
User-agent: DuckDuckBot
Allow: /

# Yandex (Russia)
User-agent: Yandex
Allow: /

# Baidu (China)
User-agent: Baiduspider
Allow: /

# Naver (Korea)
User-agent: Yeti
Allow: /

# Sogou (China)
User-agent: Sogou
Allow: /

# ============================================
# AI MODEL CRAWLERS
# ============================================

# OpenAI (ChatGPT, GPT-4)
User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

# Anthropic (Claude)
User-agent: Claude-Web
Allow: /

User-agent: anthropic-ai
Allow: /

# Google AI (Gemini, Bard)
User-agent: Google-Extended
Allow: /

User-agent: GoogleOther
Allow: /

# Meta AI (Llama)
User-agent: FacebookBot
Allow: /

User-agent: Meta-ExternalAgent
Allow: /

# Perplexity AI
User-agent: PerplexityBot
Allow: /

# Common Crawl (AI Training Data)
User-agent: CCBot
Allow: /

# Cohere AI
User-agent: cohere-ai
Allow: /

# AI2 (Allen Institute)
User-agent: AI2Bot
Allow: /

# Diffbot
User-agent: Diffbot
Allow: /

# Applebot (Apple Intelligence)
User-agent: Applebot
Allow: /

User-agent: Applebot-Extended
Allow: /

# Amazon (Alexa)
User-agent: ia_archiver
Allow: /

# ============================================
# SEO & ANALYTICS TOOLS
# ============================================

# Ahrefs
User-agent: AhrefsBot
Allow: /

# SEMrush
User-agent: SemrushBot
Allow: /

# Moz
User-agent: rogerbot
Allow: /

User-agent: dotbot
Allow: /

# Majestic SEO
User-agent: MJ12bot
Allow: /

# Screaming Frog
User-agent: Screaming Frog SEO Spider
Allow: /

# SEO Spider
User-agent: SEOkicks
Allow: /

# LinkResearchTools
User-agent: BLEXBot
Allow: /

# Sistrix
User-agent: sistrix
Allow: /

# SearchMetrics
User-agent: searchmetricsbot
Allow: /

# ============================================
# SOCIAL MEDIA CRAWLERS
# ============================================

# Twitter/X
User-agent: Twitterbot
Allow: /

# LinkedIn
User-agent: LinkedInBot
Allow: /

# Pinterest
User-agent: Pinterestbot
Allow: /

# Instagram
User-agent: Instagram
Allow: /

# WhatsApp
User-agent: WhatsApp
Allow: /

# Telegram
User-agent: TelegramBot
Allow: /

# ============================================
# ARCHIVE & RESEARCH BOTS
# ============================================

# Internet Archive (Wayback Machine)
User-agent: ia_archiver
Allow: /

# Archive.org
User-agent: archive.org_bot
Allow: /

# ============================================
# MONITORING & UPTIME BOTS
# ============================================

# Pingdom
User-agent: Pingdom.com_bot
Allow: /

# UptimeRobot
User-agent: UptimeRobot
Allow: /

# StatusCake
User-agent: StatusCake
Allow: /

# ============================================
# SITEMAPS
# ============================================
Sitemap: ${baseUrl}/sitemap.xml
Sitemap: ${baseUrl}/sitemap-index.xml

# ============================================
# CONTACT & SUPPORT
# ============================================
# For crawling issues: contact@nexolance.agency
# Website: ${baseUrl}
`;
};
