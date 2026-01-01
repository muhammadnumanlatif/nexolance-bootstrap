import { TrendingUp, Globe, Sofa, ShoppingCart, Bird } from 'lucide-react';

export const CASE_STUDIES = [
    {
        id: "SYNC_NODE_300",
        title: "300% Revenue Pivot",
        tag: "E-commerce SEO",
        desc: "Comprehensive SEO strategy for an e-commerce website resulting in dramatic growth in 2 months. We re-architected the entire category structure and implemented high-velocity content clusters.",
        metrics: [
            { label: "REVENUE_DELTA", value: "+300%", status: "OPTIMIZED" },
            { label: "CLICK_VELOCITY", value: "+150%", status: "STABLE" },
            { label: "ENGAGEMENT", value: "92%", status: "HIGH" },
            { label: "TIMELINE", value: "2 MONTHS", status: "COMPLETE" }
        ],
        images: [
            "/assets/case-studies/Screenshot_6-scaled.webp",
            "/assets/case-studies/Screenshot_1-scaled.webp",
            "/assets/case-studies/1-scaled.webp"
        ],
        icon: TrendingUp,
        color: "emerald"
    },
    {
        id: "SYNC_NODE_DE_HUB",
        title: "German Hub Sync",
        tag: "German SEO",
        desc: "Tarpofix achieved +216% click increase for premium trailer covers. This operation involved translating technical intent into high-authority German search clusters.",
        metrics: [
            { label: "CLICK_VELOCITY", value: "+216%", status: "PEAK" },
            { label: "IMPR_DELTA", value: "+177%", status: "SCALING" },
            { label: "RANK_STABILITY", value: "PAGE 1", status: "LOCKED" },
            { label: "TIMELINE", value: "3 MONTHS", status: "COMPLETE" }
        ],
        images: [
            "/assets/case-studies/Screenshot_114-scaled.webp",
            "/assets/case-studies/Screenshot_5-scaled.webp"
        ],
        icon: Globe,
        color: "purple"
    },
    {
        id: "SYNC_NODE_CH_SOFA",
        title: "Swiss Furniture Boost",
        tag: "Swiss Market",
        desc: "Kaqtu.ch expanded to 2.7K high-value rankings. We synchronized Swiss-German search patterns with e-commerce inventory availability for real-time conversion.",
        metrics: [
            { label: "CLICK_DELTA", value: "+69%", status: "RISING" },
            { label: "KEYWORDS_SYNC", value: "2.7K", status: "ACTIVE" },
            { label: "MKT_SHARE", value: "+29%", status: "CAPTURED" },
            { label: "TIMELINE", value: "3 MONTHS", status: "COMPLETE" }
        ],
        images: [
            "/assets/case-studies/Screenshot_19-scaled.webp",
            "/assets/case-studies/Screenshot_20-scaled.webp",
            "/assets/case-studies/Screenshot_21-scaled.webp"
        ],
        icon: Sofa,
        color: "cyan"
    },
    {
        id: "SYNC_NODE_SALES_40K",
        title: "$40k Sales Injection",
        tag: "Conversion SEO",
        desc: "Full audit generated $40,000 in additional organic sales. We targeted zero-volume high-intent long-tail keywords that bypass traditional competitor bidding.",
        metrics: [
            { label: "SALES_TOTAL", value: "$40k+", status: "VERIFIED" },
            { label: "TRAFFIC_DELTA", value: "+30.3%", status: "STABLE" },
            { label: "CONV_RATE", value: "+12%", status: "OPTIMIZED" },
            { label: "TIMELINE", value: "6 MONTHS", status: "COMPLETE" }
        ],
        images: [
            "/assets/case-studies/2025-09-23_154400-scaled.webp",
            "/assets/case-studies/Screenshot_14-scaled.webp"
        ],
        icon: ShoppingCart,
        color: "blue"
    },
    {
        id: "SYNC_NODE_BIRD_SC",
        title: "Bird Supply Scaling",
        tag: "Niche Authority",
        desc: "100% content revamp for bird supplies brand. We utilized programmatic content logic to generate unique landing pages for over 200 bird species-specific products.",
        metrics: [
            { label: "GROWTH_INDEX", value: "+200%", status: "AGGRESSIVE" },
            { label: "RANK_INDEX", value: "1st PAGE", status: "DOMINANT" },
            { label: "CONTENT_SYNC", value: "100%", status: "DEPLOYED" },
            { label: "TIMELINE", value: "10 MONTHS", status: "ONGOING" }
        ],
        images: [
            "/assets/case-studies/Screenshot_3-scaled.webp",
            "/assets/case-studies/Bird-Supplies-SEO-optimization-scaled.webp"
        ],
        icon: Bird,
        color: "orange"
    }
];
