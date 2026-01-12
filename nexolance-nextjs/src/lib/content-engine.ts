import { LOCATIONS, SERVICES, INDUSTRIES } from '@/data/constants';

export interface SectionContent {
    hero: {
        title: string;
        subheading: string;
        introduction: string;
        badge: string;
        stats: { value: string; label: string }[];
    };
    introduction: {
        title: string;
        paragraphs: string[];
    };
    whyChooseUs: {
        title: string;
        description: string;
        features: { title: string; desc: string }[];
    };
    serviceDetails: {
        title: string;
        description: string;
        items: { title: string; desc: string }[];
    };
    benefits: {
        title: string;
        description: string;
        items: { title: string; desc: string; icon: string }[];
    };
    process: {
        title: string;
        description: string;
        steps: { title: string; desc: string }[];
        timeline: string;
    };
    localArea: {
        title: string;
        cityInsight: string;
        whyLocalMatters: string;
        areas: string[];
    };
    industries: {
        title: string;
        description: string;
        badges: string[];
        expertiseText: string;
    };
    faq: {
        title: string;
        items: { question: string; answer: string }[];
    };
    cta: {
        title: string;
        description: string;
        benefits: string[];
    };
}

export function generatePageContent(city?: any, service?: any, industry?: any): SectionContent {
    const cityName = city?.name || 'Kansas';
    const serviceName = service?.name || 'Digital Growth';
    const industryName = industry?.name || 'Local Business';
    const multiplier = (city?.multiplier || 1.0) * (service?.multiplier || 1.0) * (industry?.multiplier || 1.0);

    return {
        hero: {
            title: `${serviceName} in ${cityName}, Kansas`,
            subheading: `Dominate the ${cityName} market with our common-sense, result-driven ${serviceName} strategies.`,
            introduction: `Most ${industryName} owners in ${cityName} are doing great work, but they're staying hidden on page 2 of Google. Our ${serviceName} approach is simple: we put you right in front of the neighbors who are ready to hire you TODAY.`,
            badge: `📍 Trusted by ${industryName} Professionals in ${cityName}`,
            stats: [
                { value: `${Math.round(25 * multiplier)}%`, label: "Avg. Conversion Increase" },
                { value: `${Math.round(40 * (city?.multiplier || 1.0))}+`, label: `${cityName} Firms Served` },
                { value: "10+ Years", label: "Local SEO Expertise" }
            ]
        },
        introduction: {
            title: `Professional ${serviceName} for ${cityName} Businesses`,
            paragraphs: [
                `In a place like ${cityName}, your reputation is everything. At Nexolance, we make sure your online presence reflects the hard work you do offline. We don't believe in "tricks" or "black box" secrets. We believe in being the most helpful answer when someone in ${cityName} searches for a ${industryName}.`,
                `Whether you're right near ${city?.landmarks?.[0] || 'the heart of town'} or serving the wider Kansas area, we help you win by being local, being relevant, and being found. Our goal isn't just a high rank; it's making sure when a neighbor needs ${industryName}, your name is the first one they see and the only one they trust.`,
                `Our approach to ${serviceName} is rooted in deep Kansas market knowledge. We analyze search intent—understanding that search habits in ${cityName} differ from Big Tech hubs. We optimize for the way your local customers actually think and talk.`
            ]
        },
        whyChooseUs: {
            title: `Why ${cityName} Businesses Choose Nexolance`,
            description: `We're not a national agency that treats you like a number. We're your Kansas growth partners, focused on practical results that actually matter to a ${industryName} owner.`,
            features: [
                { title: "Local Market Knowledge", desc: `We live and work here. We know which neighborhoods near ${city?.landmarks?.[1] || 'your shop'} are searching for you right now.` },
                { title: "Proven Track Record", desc: `We've helped dozens of ${industryName} firms in ${cityName} double their phone calls through data-backed strategies.` },
                { title: "Transparent Reporting", desc: `No monthly reports full of confusing charts. We tell you exactly what's working and what we're doing to help you grow.` },
                { title: "Data-Driven Strategies", desc: `We use advanced tools to track ${cityName} search trends, ensuring our decisions are based on real local data, not guesses.` },
                { title: "Dedicated Support", desc: `You get a direct line to our strategy team. We respond to every ${cityName} partner within 24 hours—guaranteed.` },
                { title: "Customized Solutions", desc: `We don't do "cookie-cutter." Your ${serviceName} plan is custom-built for the specific competitive landscape of ${cityName}.` }
            ]
        },
        serviceDetails: {
            title: `What's Included in Our ${serviceName}?`,
            description: `A one-size-fits-all plan doesn't work for a ${cityName} ${industryName}. We look at what your customers are *actually* typing into Google and make sure you're the first thing they see.`,
            items: [
                { title: "Google Map Dominance", desc: `We optimize your GMB profile to ensure you appear in the "Local 3-Pack" when ${cityName} neighbors search for help near them.` },
                { title: "Intent-Based Content", desc: `We create website pages that answer the specific questions ${cityName} residents ask, building your authority locally.` },
                { title: "Technical Performance", desc: `We fix speed issues and mobile errors, ensuring your ${cityName} customers have a smooth experience on any device.` },
                { title: "Local Link Building", desc: `We connect your business with other authoritative ${cityName} and Kansas websites to boost your local trust signals.` },
                { title: "Conversion Optimization", desc: `Getting traffic is only half the battle. We turn ${cityName} visitors into actual phone calls for your ${industryName} office.` },
                { title: "Reputation Management", desc: `We help you gather and showcase honest reviews from your ${cityName} clients to build instant credibility.` }
            ]
        },
        benefits: {
            title: `Benefits of ${serviceName} for Your ${cityName} Business`,
            description: `Dominating the search results in ${cityName} for ${industryName} isn't just about pride—it's about the peace of mind that comes with a steady stream of new customers.`,
            items: [
                { title: "Measurable Growth", desc: `Clients see an average of 40% increase in organic leads within the first 6 months.`, icon: "📈" },
                { title: "Higher ROI", desc: `Stop wasting money on broad ads. Target the ${cityName} neighbors who are ready to buy right now.`, icon: "💰" },
                { title: "Market Advantage", desc: `Push past your competitors and become the recognized leader in the ${cityName} ${industryName} sector.`, icon: "🎯" },
                { title: "Save Precious Time", desc: `Focus on doing your best work for ${cityName} neighbors while we handle the digital heavy lifting.`, icon: "⏱️" },
                { title: "Build Local Trust", desc: `Being #1 on Google in ${cityName} is the modern version of a recommendation over the backyard fence.`, icon: "🔒" }
            ]
        },
        process: {
            title: `Our ${serviceName} Process`,
            description: `We don't hide behind a mystery process. We follow 6 simple steps to get your ${industryName} name in front of more ${cityName} neighbors.`,
            steps: [
                { title: "The 'Reality Check'", desc: `We audit your current status and see exactly where your ${cityName} competitors are winning.` },
                { title: "Growth Blueprint", desc: `We map out the specific ${cityName} search terms that will bring you the highest quality leads.` },
                { title: "On-Page Evolution", desc: `We optimize your website content to speak directly to the needs and values of ${cityName} residents.` },
                { title: "Local Authority Build", desc: `We establish your presence on Google Maps and Kansas-specific directories to prove you're a local staple.` },
                { title: "Content Engine", desc: `We produce helpful articles and guides that establish you as the top ${industryName} expert in ${cityName}.` },
                { title: "Optimize & scale", desc: `We analyze the lead data to double down on what's working and keep you at the top of ${cityName} searches.` }
            ],
            timeline: "Most clients see initial results within 3-4 months, with full market dominance taking 6-12 months of consistent work."
        },
        localArea: {
            title: `Serving ${cityName} and Surrounding Kansas Communities`,
            cityInsight: `${cityName} is a unique market where community trust is the currency of business. Whether people are near ${city?.landmarks?.[0] || 'the local center'} or in the outskirts, they prefer doing business with someone who understands Kansas values.`,
            whyLocalMatters: `A provider from another state won't understand the specific search patterns of ${cityName} neighbors. We know the local zip codes, the local landmarks like ${city?.landmarks?.[1] || 'the historic district'}, and how our community shops.`,
            areas: [
                `${cityName} - All ZIP codes`,
                ... (city?.zipCodes || []),
                ... (city?.landmarks || []),
                "Surrounding Kansas Neighborhoods"
            ]
        },
        industries: {
            title: `${cityName} Industries We Serve`,
            description: `We've helped businesses across diverse industries in ${cityName} achieve their ${serviceName} goals.`,
            badges: ["Legal Services", "Healthcare & Medical", "Home Services", "Real Estate", "Professional Firms"],
            expertiseText: `We specialize in ${industryName} professionals because we know that in your line of work, trust is everything. Whether you're an established firm in ${cityName} or a growing practice, we tailor our ${serviceName} strategy to match your specific industry's buyer journey.`
        },
        faq: {
            title: `Frequently Asked Questions`,
            items: [
                { question: `How much does ${serviceName} cost in ${cityName}?`, answer: `Pricing is tailored to your competitive landscape. We focus on showing ROI, so our ${serviceName} basically pays for itself by bringing in new ${cityName} customers.` },
                { question: `How long before I see new customers from ${cityName}?`, answer: `You'll usually see movement in the first few weeks, but real market dominance for ${industryName} typically takes 4-6 months of honest work.` },
                { question: `What makes ${serviceName} in ${cityName} different?`, answer: `Kansas search behavior is more intent-focused. People in ${cityName} look for helpful, local answers rather than flashy ads.` },
                { question: `Do you work with businesses outside of ${cityName}?`, answer: `Yes, we serve the entire state of Kansas, though we specialize in dominating specific local city markets like ${cityName}.` },
                { question: `Can I see examples of your previous work?`, answer: `Absolutely. We can show you exactly how we've helped other ${industryName} professionals in ${cityName} and across Kansas reach the top of Google.` }
            ]
        },
        cta: {
            title: `Ready to Transform Your ${cityName} Business with ${serviceName}?`,
            description: `Don't let your competitors take the best leads in ${cityName} while you stay hidden. Let's start an honest, intent-based plan that puts you at the top.`,
            benefits: [
                "Free consultation with no obligation",
                "Custom strategy tailored to your business",
                "Transparent pricing and clear ROI",
                "Results-driven approach with proven track record"
            ]
        }
    };
}
