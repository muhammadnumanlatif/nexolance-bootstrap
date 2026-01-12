import {
    MapPin, ShoppingCart, Cpu, FileText, Globe, MousePointerClick,
    Building2, Building, GraduationCap, Wheat, Shield, Activity,
    Gavel, Stethoscope, Home, Briefcase, Wrench, Truck, Monitor
} from 'lucide-react';

export const LOCATIONS = [
    // WEALTH HUBS
    { slug: "leawood", name: "Leawood", multiplier: 1.5, icon: Building2, landmarks: ["Town Center", "Park Place"], zipCodes: ["66211", "66209"] },
    { slug: "overland-park", name: "Overland Park", multiplier: 1.4, icon: Building2, landmarks: ["Corporate Woods", "Convention Center"], zipCodes: ["66210", "66212"] },
    { slug: "lenexa", name: "Lenexa", multiplier: 1.25, icon: Building2, landmarks: ["City Center"], zipCodes: ["66219"] },
    // GROWTH HUBS
    { slug: "olathe", name: "Olathe", multiplier: 1.2, icon: Activity, landmarks: ["Garmin HQ"], zipCodes: ["66061"] },
    { slug: "shawnee", name: "Shawnee", multiplier: 1.15, icon: Activity, landmarks: ["Midland Theatre"], zipCodes: ["66203"] },
    { slug: "prairie-village", name: "Prairie Village", multiplier: 1.3, icon: Home, landmarks: ["The Shops"], zipCodes: ["66208"] },
    { slug: "gardner", name: "Gardner", multiplier: 1.05, icon: Activity, landmarks: ["New Century AirCenter"], zipCodes: ["66030"] },
    // METRO
    { slug: "kansas-city", name: "Kansas City (KCK)", multiplier: 1.0, icon: Building, landmarks: ["Legends Outlets", "KU Med"], zipCodes: ["66101"] },
    // UNIVERSITY
    { slug: "lawrence", name: "Lawrence", multiplier: 1.0, icon: GraduationCap, landmarks: ["KU Campus", "Mass St"], zipCodes: ["66044"] },
    { slug: "manhattan", name: "Manhattan", multiplier: 0.95, icon: GraduationCap, landmarks: ["Aggieville"], zipCodes: ["66502"] },
    // STATE HUBS
    { slug: "topeka", name: "Topeka", multiplier: 0.95, icon: Shield, landmarks: ["State Capitol"], zipCodes: ["66603"] },
    { slug: "wichita", name: "Wichita", multiplier: 1.0, icon: Wheat, landmarks: ["Old Town"], zipCodes: ["67201"] },
    { slug: "salina", name: "Salina", multiplier: 0.9, icon: Wheat, landmarks: ["Stiefel Theatre"], zipCodes: ["67401"] },
    { slug: "hutchinson", name: "Hutchinson", multiplier: 0.9, icon: Wheat, landmarks: ["Cosmosphere"], zipCodes: ["67501"] },
    { slug: "leavenworth", name: "Leavenworth", multiplier: 0.95, icon: Shield, landmarks: ["Fort Leavenworth"], zipCodes: ["66048"] }
];

export const SERVICES = [
    { slug: "seo-services", name: "Google Ranking", shortDescription: "Get found on the first page of Google when customers search for you.", multiplier: 1.0, icon: Globe, hasIndustries: false },
    { slug: "local-services", name: "Local Area SEO", shortDescription: "Be the #1 choice for neighbors searching in your specific zip code.", multiplier: 1.0, icon: MapPin, hasIndustries: true },
    { slug: "ecommerce-services", name: "Store Growth", shortDescription: "Turn your online shop into a high-revenue sales machine.", multiplier: 1.3, icon: ShoppingCart, hasIndustries: false },
    { slug: "web-design", name: "Modern Websites", shortDescription: "Fast, professional websites built to turn visitors into phone calls.", multiplier: 1.2, icon: Monitor, hasIndustries: false }
];

export const INDUSTRIES = [
    // Legal (Chart Proof)
    { slug: "personal-injury-law", name: "Personal Injury", multiplier: 3.0, icon: Gavel, proofType: "chart" },
    { slug: "criminal-defense", name: "Criminal Defense", multiplier: 2.5, icon: Gavel, proofType: "chart" },
    { slug: "family-law", name: "Family Law", multiplier: 2.2, icon: Gavel, proofType: "chart" },
    { slug: "estate-planning", name: "Estate Planning", multiplier: 2.0, icon: Gavel, proofType: "chart" },
    // Medical (Chart Proof)
    { slug: "dental-clinics", name: "Dental Clinics", multiplier: 2.5, icon: Stethoscope, proofType: "chart" },
    { slug: "cosmetic-surgery", name: "Cosmetic Surgery", multiplier: 2.8, icon: Stethoscope, proofType: "chart" },
    { slug: "chiropractic-care", name: "Chiropractors", multiplier: 2.0, icon: Stethoscope, proofType: "chart" },
    { slug: "med-spa", name: "Med Spas", multiplier: 2.2, icon: Stethoscope, proofType: "chart" },
    { slug: "veterinary-services", name: "Veterinarians", multiplier: 1.8, icon: Stethoscope, proofType: "chart" },
    // Home Services (Map Proof)
    { slug: "hvac-services", name: "HVAC", multiplier: 1.2, icon: Wrench, proofType: "map" },
    { slug: "roofing-companies", name: "Roofing", multiplier: 1.3, icon: Home, proofType: "map" },
    { slug: "plumbing-services", name: "Plumbing", multiplier: 1.2, icon: Wrench, proofType: "map" },
    { slug: "electrical-contractors", name: "Electricians", multiplier: 1.2, icon: Wrench, proofType: "map" },
    { slug: "home-remodeling", name: "Remodeling", multiplier: 1.4, icon: Home, proofType: "map" },
    { slug: "landscaping-design", name: "Landscaping", multiplier: 1.1, icon: Wheat, proofType: "map" },
    // Professional (Chart Proof)
    { slug: "real-estate", name: "Real Estate", multiplier: 1.1, icon: Briefcase, proofType: "chart" },
    { slug: "financial-planning", name: "Financial Planning", multiplier: 1.5, icon: Briefcase, proofType: "chart" },
    { slug: "insurance-agencies", name: "Insurance", multiplier: 1.4, icon: Shield, proofType: "chart" },
    { slug: "accounting-cpa", name: "Accounting & CPA", multiplier: 1.3, icon: Briefcase, proofType: "chart" }
];

export const CONTACT_INFO = {
    phone: "+1 (816) 367-9231",
    phoneRaw: "+18163679231",
    email: "contact@nexolance.agency",
    address: "123 Market St, Wichita, KS",
    facebook: "https://www.facebook.com/nexolance",
    twitter: "https://twitter.com/nexolance",
    linkedin: "https://www.linkedin.com/company/nexolance"
};
