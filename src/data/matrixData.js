import {
  MapPin, ShoppingCart, Cpu, FileText, Globe, MousePointerClick,
  Building2, Building, GraduationCap, Wheat, Shield, Activity,
  Gavel, Stethoscope, Home, Briefcase, Wrench, Truck
} from 'lucide-react';

export const LOCATIONS = [
  // WEALTH HUBS
  { slug: "leawood", name: "Leawood", multiplier: 1.5, icon: Building2, landmarks: ["Town Center Plaza", "Park Place", "Hallbrook"], zipCodes: ["66211", "66209", "66224"] },
  { slug: "overland-park", name: "Overland Park", multiplier: 1.4, icon: Building2, landmarks: ["Corporate Woods", "Convention Center", "Prairiefire"], zipCodes: ["66210", "66212", "66213"] },
  { slug: "lenexa", name: "Lenexa", multiplier: 1.25, icon: Building2, landmarks: ["Lenexa City Center", "Sonoma Plaza"], zipCodes: ["66219", "66215"] },
  // GROWTH HUBS
  { slug: "olathe", name: "Olathe", multiplier: 1.2, icon: Activity, landmarks: ["Garmin HQ", "Olathe Health"], zipCodes: ["66061", "66062"] },
  { slug: "shawnee", name: "Shawnee", multiplier: 1.15, icon: Activity, landmarks: ["Midland Theatre", "Shawnee Mission Park"], zipCodes: ["66203", "66216"] },
  { slug: "prairie-village", name: "Prairie Village", multiplier: 1.3, icon: Home, landmarks: ["The Shops of Prairie Village", "Corinth Square"], zipCodes: ["66208"] },
  { slug: "gardner", name: "Gardner", multiplier: 1.05, icon: Activity, landmarks: ["New Century AirCenter", "Intermodal"], zipCodes: ["66030"] },
  // METRO
  { slug: "kansas-city", name: "Kansas City (KCK)", multiplier: 1.0, icon: Building, landmarks: ["Legends Outlets", "KU Med", "Strawberry Hill"], zipCodes: ["66101", "66103"] },
  // UNIVERSITY
  { slug: "lawrence", name: "Lawrence", multiplier: 1.0, icon: GraduationCap, landmarks: ["KU Campus", "Mass St", "Allen Fieldhouse"], zipCodes: ["66044", "66049"] },
  { slug: "manhattan", name: "Manhattan", multiplier: 0.95, icon: GraduationCap, landmarks: ["Aggieville", "NBAF"], zipCodes: ["66502"] },
  // STATE HUBS
  { slug: "topeka", name: "Topeka", multiplier: 0.95, icon: Shield, landmarks: ["State Capitol", "Washburn University"], zipCodes: ["66603"] },
  { slug: "wichita", name: "Wichita", multiplier: 1.0, icon: Wheat, landmarks: ["Old Town", "Koch Industries"], zipCodes: ["67201", "67202"] },
  { slug: "salina", name: "Salina", multiplier: 0.9, icon: Wheat, landmarks: ["Stiefel Theatre", "Salina Airport"], zipCodes: ["67401"] },
  { slug: "hutchinson", name: "Hutchinson", multiplier: 0.9, icon: Wheat, landmarks: ["Cosmosphere", "Salt City"], zipCodes: ["67501"] },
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
  { slug: "accounting-cpa", name: "Accounting & CPA", multiplier: 1.3, icon: Briefcase, proofType: "chart" },
  // High-Value B2B Verticals (Top Priority)
  { slug: "manufacturing-marketing", name: "Manufacturing", multiplier: 2.0, icon: Cpu, proofType: "chart" },
  { slug: "animal-health-marketing", name: "Animal Health", multiplier: 2.5, icon: Stethoscope, proofType: "chart" },
  { slug: "construction-marketing", name: "AEC (Construction)", multiplier: 1.8, icon: Building, proofType: "map" }
];

export const CONTENT_MATRIX = {
  home: {
    hero: {
      badge: "Helping Kansas Businesses Grow",
      title: "We Help You Find More Customers and Grow Your Business.",
      subtitle: "Simple Approach. Real Results.",
      description: "Getting more customers online shouldn't be complicated. We build websites and marketing plans that work, helping your business become the top choice in your local area."
    },
    sections: {
      problem: {
        title: "Is your website working for you?",
        desc: "Many businesses have a website that nobody can find. We help you get noticed by the right people at the right time."
      },
      solution: {
        title: "Our Success Strategy",
        desc: "We focus on simple, effective marketing that turns website visitors into loyal customers for your business."
      }
    }
  },
  services: {
    "seo-services": {
      simpleWhy: "If you aren't on the first page of Google, you're missing out. We help you get to the top.",
      aeo: "Search engine optimization helps your website show up when people search for what you offer."
    },
    "local-seo": {
      simpleWhy: "Be the top choice in your city. We make sure your phone rings when local customers search for your services.",
      aeo: "We help local businesses dominate their neighborhood by showing up in Google Maps and local search results."
    },
    "ecommerce-seo": {
      simpleWhy: "Selling online is competitive. We help your products stand out so people choose to buy from you.",
      aeo: "We optimize your online store so more people find and buy your products through Google."
    },
    "landing-page-optimization": {
      simpleWhy: "Getting people to your site is just the start. We help turn those visitors into paying customers.",
      aeo: "We improve your website's design and message to make it easier for people to contact you or buy from you."
    }
  }
};

export const FAQS = [
  {
    q: "How do you calculate the price for my project?",
    a: "Our pricing is based on the specific needs of your business, including your location, the type of services you need, and how competitive your industry is. This ensures you get a fair price tailored to your goals.",
    keywords: ["quote", "price", "rate", "cost", "calculation", "how much"]
  },
  {
    q: "What makes your approach different from other agencies?",
    a: "We don't just focus on getting more visitors; we focus on getting more customers. We combine local expertise with a deep understanding of what makes people choose one business over another in Kansas.",
    keywords: ["difference", "local seo", "marketing", "approach", "what is"]
  },
  {
    q: "How long does it take to see results?",
    a: "Most projects are set up and running within 2 to 3 weeks. You'll start seeing improvements in your online presence and customer inquiries as our strategies take effect.",
    keywords: ["time", "long", "start", "initialization", "days", "when"]
  },
  {
    q: "Will my business show up in AI search tools like ChatGPT?",
    a: "Yes! We structure your website information so that the latest AI tools and search engines can easily find and recommend your business to people asking questions.",
    keywords: ["ai", "sge", "google", "aeo", "answer engine", "chatgpt"]
  },
  {
    q: "Which areas in Kansas do you serve?",
    a: "We work with businesses across the entire state of Kansas, including Leawood, Overland Park, Lenexa, Olathe, Wichita, Lawrence, and Topeka.",
    keywords: ["area", "location", "kansas", "city", "where", "leawood", "wichita", "overland park"]
  }
];
