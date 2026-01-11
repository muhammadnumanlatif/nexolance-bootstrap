export interface Industry {
    name: string;
    slug: string;
    shortDescription: string;
    icon: string;
    challenges: string[];
    solutions: string[];
    keyServices: string[];
}

export const industries: Industry[] = [
    {
        name: 'Personal Injury Law',
        slug: 'personal-injury-law',
        shortDescription: 'Attracting high-value cases for attorneys and law firms across Kansas.',
        icon: 'gavel',
        challenges: ['Extreme competition', 'High cost per lead', 'Trust barriers', 'Need for urgency'],
        solutions: ['Local dominance', 'Review management', 'Trust-based content', 'Direct response SEO'],
        keyServices: ['Local SEO', 'PPC Management', 'Content Marketing'],
    },
    {
        name: 'Dental Clinics',
        slug: 'dental-clinics',
        shortDescription: 'Helping dentists fill their chairs with new patients through local visibility.',
        icon: 'smile',
        challenges: ['Patient retention', 'Local competition', 'Insurance complexities', 'No-shows'],
        solutions: ['"Near me" rankings', 'Appointment ease', 'Patient testimonials', 'Service pages'],
        keyServices: ['Local SEO', 'Web Design', 'Social Media'],
    },
    {
        name: 'Real Estate Agents',
        slug: 'real-estate',
        shortDescription: 'Building personal brands for top-producing agents and brokers.',
        icon: 'home',
        challenges: ['Market saturation', 'Zillow dominance', 'Lead quality', 'Visual requirements'],
        solutions: ['Hyper-local content', 'Agent branding', 'Listing promotion', 'Video marketing'],
        keyServices: ['Social Media', 'Content Marketing', 'Web Design'],
    },
    {
        name: 'HVAC Companies',
        slug: 'hvac',
        shortDescription: 'Driving emergency calls and maintenance contracts for heating and cooling pros.',
        icon: 'thermometer',
        challenges: ['Seasonality', 'After-hours demand', 'Price shoppers', 'Technician recruitment'],
        solutions: ['Seasonal campaigns', 'Emergency SEO', 'Service area pages', 'PPC functionality'],
        keyServices: ['Local SEO', 'PPC Management', 'Landing Pages'],
    },
    {
        name: 'Plumbers',
        slug: 'plumbing',
        shortDescription: 'Generating urgent service calls for local plumbing businesses.',
        icon: 'tool',
        challenges: ['Emergency nature', 'Trust issues', 'Competition', 'Service area logistics'],
        solutions: ['Mobile optimization', 'Click-to-call focus', 'Credibility markers', 'Local maps'],
        keyServices: ['Local SEO', 'PPC Management', 'Web Design'],
    },
    {
        name: 'Roofing Contractors',
        slug: 'roofing',
        shortDescription: 'Capturing leads for roof replacement and repair, especially after storms.',
        icon: 'umbrella',
        challenges: ['Storm chasers', 'High ticket trust', 'Insurance claims', 'Reputation'],
        solutions: ['Trust building', 'Storm landing pages', 'Gallery showcases', 'Review generation'],
        keyServices: ['Local SEO', 'Landing Pages', 'PPC Management'],
    },
    {
        name: 'Chiropractors',
        slug: 'chiropractors',
        shortDescription: 'Connecting pain relief seekers with holistic care providers.',
        icon: 'activity',
        challenges: ['Education gap', 'Competition', 'Retention', 'Holistic vs Medical'],
        solutions: ['Educational content', 'Symptom-based SEO', 'Patient reviews', 'Local wellness'],
        keyServices: ['Content Marketing', 'Local SEO', 'Social Media'],
    },
    {
        name: 'Construction',
        slug: 'construction',
        shortDescription: 'Showcasing projects and capabilities for general contractors and builders.',
        icon: 'hard-hat',
        challenges: ['Long sales cycle', 'Visual proof', 'Bidding process', 'Project management'],
        solutions: ['Portfolio focus', 'Case studies', 'B2B SEO', 'Trust signals'],
        keyServices: ['Web Design', 'SEO Services', 'Content Marketing'],
    },
    {
        name: 'Financial Advisors',
        slug: 'financial-advisors',
        shortDescription: 'Building authority and trust for wealth management professionals.',
        icon: 'trending-up',
        challenges: ['Compliance (SEC/FINRA)', 'Trust building', 'High net worth targeting', 'Complexity'],
        solutions: ['Authoritative content', 'Local presence', 'Professional design', 'Educational guides'],
        keyServices: ['Content Marketing', 'Web Design', 'SEO Services'],
    },
    {
        name: 'Insurance Agencies',
        slug: 'insurance',
        shortDescription: 'Generating quotes for auto, home, and commercial insurance agents.',
        icon: 'shield',
        challenges: ['Commoditization', 'National competition', 'Price sensitivity', 'Lead volume'],
        solutions: ['Niche targeting', 'Local agent appeal', 'Quote ease', 'Review building'],
        keyServices: ['Local SEO', 'PPC Management', 'Landing Pages'],
    },
    {
        name: 'Manufacturing',
        slug: 'manufacturing',
        shortDescription: 'Connecting Kansas manufacturers with B2B buyers and distributors.',
        icon: 'box',
        challenges: ['Niche audiences', 'Technical specs', 'Long lead times', 'Global competition'],
        solutions: ['Technical SEO', 'Product catalogs', 'Lead gen forms', 'Trade show support'],
        keyServices: ['SEO Services', 'Web Design', 'Content Marketing'],
    },
];

export function getAllIndustries(): Industry[] {
    return industries;
}

export function getIndustryData(slug: string): Industry | undefined {
    return industries.find(industry => industry.slug === slug);
}
