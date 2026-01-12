export interface Service {
    name: string;
    slug: string;
    shortDescription: string;
    icon: string;
    benefits: string[];
    process: string[];
    pricing: string;
}

export const services: Service[] = [
    {
        name: 'SEO Services',
        slug: 'seo-services',
        shortDescription: 'Comprehensive search engine optimization to improve rankings and drive organic traffic.',
        icon: 'search',
        benefits: ['Increased organic search visibility', 'Higher quality traffic', 'Improved local search rankings', 'Better ROI than paid ads', 'Long-term growth'],
        process: ['Audit', 'Keyword Research', 'On-Page Optimization', 'Technical Fixes', 'Content Creation', 'Link Building', 'Reporting'],
        pricing: 'Custom quotes based on needs',
    },
    {
        name: 'Local Services SEO',
        slug: 'local-services',
        shortDescription: 'Dominate your local market with specialized map pack and location-based optimization.',
        icon: 'map-marker',
        benefits: ['Top Google Maps rankings', 'Increased foot traffic', 'More local phone calls', 'Better online reputation', 'Community visibility'],
        process: ['GMB Optimization', 'Citation Building', 'Local Content', 'Review Management', 'Local Link Building', 'Tracking'],
        pricing: 'Starting at $1,500/month',
    },
    {
        name: 'Landing Page Optimization',
        slug: 'landing-page-optimization',
        shortDescription: 'High-converting landing page design and testing to maximize your ad spend ROI.',
        icon: 'target',
        benefits: ['Higher conversion rates', 'Lower cost per acquisition', 'Better user experience', 'Clearer messaging', 'Data-driven decisions'],
        process: ['Heuristic Analysis', 'A/B Testing Strategy', 'Copywriting', 'Design/Dev', 'Analytics Setup', 'Iterative Testing'],
        pricing: 'Project-based starting at $2,500',
    },
    {
        name: 'E-commerce SEO',
        slug: 'ecommerce-services',
        shortDescription: 'Drive more sales to your online store with product and category page optimization.',
        icon: 'shopping-cart',
        benefits: ['Increased product visibility', 'Higher average order value', 'Reduced cart abandonment', 'Brand authority', 'Scalable revenue'],
        process: ['Technical Audit', 'Product Schema', 'Category Optimization', 'Site Architecture', 'Buyer Intent Content', 'Link Acquisition'],
        pricing: 'Custom based on SKU count',
    },
    {
        name: 'PPC Management',
        slug: 'ppc-management',
        shortDescription: 'Expert management of Google Ads and Bing Ads to generate immediate qualified leads.',
        icon: 'mouse-pointer',
        benefits: ['Instant traffic', 'Precise targeting', 'Measurable ROI', 'Budget control', 'Competitor insights'],
        process: ['Account Setup', 'Keyword Selection', 'Ad Copywriting', 'Bid Management', 'Negative Keywords', 'Performance Reporting'],
        pricing: 'Percentage of ad spend',
    },
    {
        name: 'Content Marketing',
        slug: 'content-marketing',
        shortDescription: 'Build trust and authority with high-quality blog posts, whitepapers, and case studies.',
        icon: 'file-text',
        benefits: ['Thought leadership', 'Lead nurturing', 'SEO support', 'Brand awareness', 'Customer education'],
        process: ['Content Strategy', 'Editorial Calendar', 'Writing & Editing', 'Graphic Design', 'Distribution', 'Performance Analysis'],
        pricing: 'Retainers starting at $2,000/month',
    },
    {
        name: 'Web Design',
        slug: 'web-design',
        shortDescription: 'Stunning, fast, and mobile-responsive websites designed to convert visitors into customers.',
        icon: 'layout',
        benefits: ['Professional image', 'Mobile compatibility', 'Fast load times', 'SEO-friendly structure', 'Easy management'],
        process: ['Discovery', 'Wireframing', 'UI Design', 'Development', 'Testing', 'Launch'],
        pricing: 'Projects starting at $5,000',
    },
    {
        name: 'Social Media Marketing',
        slug: 'social-media-marketing',
        shortDescription: 'Engage your audience and build brand loyalty on platforms like LinkedIn, Facebook, and Instagram.',
        icon: 'thumbs-up',
        benefits: ['Direct audience engagement', 'Brand loyalty', 'Viral potential', 'Targeted advertising', 'Customer feedback'],
        process: ['Platform Strategy', 'Content Creation', 'Scheduling', 'Community Management', 'Paid Social Ads', 'Analytics'],
        pricing: 'Retainers starting at $1,500/month',
    },
];

export function getAllServices(): Service[] {
    return services;
}

export function getServiceData(slug: string): Service | undefined {
    return services.find(service => service.slug === slug);
}
