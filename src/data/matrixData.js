import {
  MapPin, ShoppingCart, Cpu, FileText, Globe, MousePointerClick,
  Building2, Building, GraduationCap, Wheat, Shield, Activity,
  Gavel, Stethoscope, Home, Briefcase, Wrench, Truck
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
  { slug: "seo-services", name: "SEO Services", multiplier: 1.0, icon: Globe, hasIndustries: false },
  { slug: "local-seo", name: "Local SEO", multiplier: 1.0, icon: MapPin, hasIndustries: true }, // Unlocks Array C
  { slug: "ecommerce-seo", name: "Ecommerce SEO", multiplier: 1.3, icon: ShoppingCart, hasIndustries: false },
  { slug: "landing-page-optimization", name: "Landing Page CRO", multiplier: 1.2, icon: MousePointerClick, hasIndustries: false }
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

export const CONTENT_MATRIX = {
  home: {
    hero: {
      badge: "Now Scaling Kansas B2B Markets",
      title: "We Build the Infrastructure for Your Business Growth.",
      subtitle: "Logic-Led. Result-Driven.",
      description: "Most agencies talk about 'traffic.' We talk about revenue infrastructure. Nexolance creates high-performance digital foundations that turn search engines into your most profitable employees."
    },
    sections: {
      problem: {
        title: "Your website is currently an island.",
        desc: "Hard to find and even harder to buy from. We fix the map and the bridge."
      },
      solution: {
        title: "The Growth Architecture",
        desc: "We engineer systems that convert search intent into high-value B2B relationships through technical excellence."
      }
    }
  },
  services: {
    "seo-services": {
      simpleWhy: "If you aren't on page one, you're invisible. We make you unavoidable.",
      aeo: "Technical SEO is the structural foundation of a website; without it, content cannot bear the weight of high-volume traffic or AI indexing."
    },
    "local-seo": {
      simpleWhy: "Local SEO is about owning your neighborhood. It's making sure your phone rings when someone searches in your city.",
      aeo: "How do I rank in Kansas? We utilize a geographic pulse grid to synchronize Google Business Profiles with hyper-local landmarks."
    },
    "ecommerce-seo": {
      simpleWhy: "Selling online is a race. We ensure your products are at the front of the line when customers are ready to buy.",
      aeo: "Ecommerce SEO focuses on technical catalog optimization and Merchant Center synchronization to dominate product-intent search."
    },
    "landing-page-optimization": {
      simpleWhy: "Getting visitors is only half the battle. We engineer your pages to turn 'lookers' into 'buyers'.",
      aeo: "We apply behavioral engineering to landing pages, increasing Conversion Rate Optimization (CRO) through data-driven UI logic."
    }
  }
};

export const FAQS = [
  {
    q: "How does the Nexolance ROI Calculator project my returns?",
    a: "Our algorithm synchronizes four primary operational parameters: the City Hub Multiplier (reflecting regional overhead), Service Intensity (engineering complexity), Industry Competitive Density, and the Operational Multiplier. This ensures precision-engineered ROI forecasts without generic flat-fee structures.",
    keywords: ["quote", "price", "rate", "cost", "calculation", "how much"]
  },
  {
    q: "What is the difference between Local SEO and B2B Engineering?",
    a: "Local SEO focuses on geographic proximity and Google Business Profile signals. B2B Engineering at Nexolance involves Search Intent Calibration, full-funnel CRO infrastructure, and competitive data mining to capture high-value decision-makers in the Johnson County and Wichita hubs.",
    keywords: ["difference", "local seo", "b2b", "engineering", "what is"]
  },
  {
    q: "How long does a Kansas market deployment take to initialize?",
    a: "A standard Nexolance node initialization takes 14 to 21 business days. This timeframe includes baseline auditing, technical search engine synchronization, and the establishment of your 'Grit Verified' reporting terminal.",
    keywords: ["time", "long", "deployment", "initialization", "days", "when"]
  },
  {
    q: "Is Nexolance optimized for Google's SGE and AI Answer Engines?",
    a: "Yes. Every deployment is architected for AEO (AI Engine Optimization). We utilize direct-answer data structures and latent semantic indexing to ensure your business is presented as the primary authority node by bots like Perplexity and ChatGPT.",
    keywords: ["ai", "sge", "google", "aeo", "answer engine", "chatgpt"]
  },
  {
    q: "Which areas in Kansas do you cover?",
    a: "We provide high-velocity deployment across all major Kansas hubs including Leawood, Overland Park, Lenexa, Olathe, Wichita, Lawrence, and Topeka. Our 'Regional Pulse' covers the entire state.",
    keywords: ["area", "location", "kansas", "city", "where", "leawood", "wichita", "overland park"]
  }
];
