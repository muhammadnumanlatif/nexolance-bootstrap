import { City, getCityByName } from '@/data/cities';
import { Service } from '@/data/services';
import { Industry } from '@/data/industries';

// --- Section Generators ---

/**
 * Generates the Introduction Section for Service Pages
 * Guidelines: 150-200 words, establish authority, primary benefit, city context
 */
export function generateServiceIntro(city: City, service: Service): string {
  return `
    <p class="lead">Turn more website visitors into customers with professional <strong>${service.name}</strong> services in <strong>${city.name}, Kansas</strong>. At Nexolance, we specialize in comprehensive strategies that maximize your ROI from organic search, paid advertising, and local visibility.</p>
    
    <p>Looking to dominate search results and attract more qualified leads in ${city.name}? Nexolance provides customized ${service.name.toLowerCase()} solutions specifically designed for B2B companies in the ${city.name} area. Our data-driven approach combines technical expertise with a deep understanding of the local market to deliver measurable results that drive real business growth.</p>
    
    <p>As a leading digital agency serving <strong>${city.name}</strong> and surrounding communities including <strong>${city.nearbyCities.slice(0, 2).join(' and ')}</strong>, we understand what it takes to outrank competitors and capture valuable market share. Whether you're a startup or an established enterprise, our proven strategies align with Google's latest algorithm updates to ensure long-term, sustainable success.</p>
  `;
}

/**
 * Generates the "Why Choose Us" Section
 * Guidelines: 6 specific points: Local Expertise, Proven Track, Transparent Reporting, Data-Driven, Support, Custom Solutions
 */
export function generateWhyChooseUs(city: City, service: Service): string {
  return `
    <div class="row">
      <div class="col-md-4 mb-4">
        <div class="feature-card h-100 p-4 bg-white rounded shadow-sm border">
          <div class="icon mb-3 h2 text-primary"><i class="bi bi-geo-alt"></i></div>
          <h4>Local ${city.name} Expertise</h4>
          <p>We're not just another national agency. We have deep roots in the ${city.name} business landscape, understanding local competition and consumer behavior in keywords like "${service.name} ${city.name}".</p>
        </div>
      </div>
      <div class="col-md-4 mb-4">
        <div class="feature-card h-100 p-4 bg-white rounded shadow-sm border">
          <div class="icon mb-3 h2 text-primary"><i class="bi bi-graph-up-arrow"></i></div>
          <h4>Proven Track Record</h4>
          <p>Our clients in Kansas see an average <strong>40% increase</strong> in organic traffic within the first 6 months. We deliver results that impact your bottom line.</p>
        </div>
      </div>
      <div class="col-md-4 mb-4">
        <div class="feature-card h-100 p-4 bg-white rounded shadow-sm border">
          <div class="icon mb-3 h2 text-primary"><i class="bi bi-file-text"></i></div>
          <h4>Transparent Reporting</h4>
          <p>No smoke and mirrors. You get detailed monthly reports showing exactly where your budget is going and the specific KPIs we're hitting for your ${city.name} business.</p>
        </div>
      </div>
      <div class="col-md-4 mb-4">
        <div class="feature-card h-100 p-4 bg-white rounded shadow-sm border">
          <div class="icon mb-3 h2 text-primary"><i class="bi bi-cpu"></i></div>
          <h4>Data-Driven Strategies</h4>
          <p>We don't guess. We use advanced analytics to make informed decisions, ensuring every dollar spent on ${service.name} yields maximum ROI.</p>
        </div>
      </div>
      <div class="col-md-4 mb-4">
        <div class="feature-card h-100 p-4 bg-white rounded shadow-sm border">
          <div class="icon mb-3 h2 text-primary"><i class="bi bi-people"></i></div>
          <h4>Dedicated Support</h4>
          <p>You'll have a dedicated account manager available 9am-5pm CST. We pride ourselves on rapid response times and proactive communication.</p>
        </div>
      </div>
      <div class="col-md-4 mb-4">
        <div class="feature-card h-100 p-4 bg-white rounded shadow-sm border">
          <div class="icon mb-3 h2 text-primary"><i class="bi bi-puzzle"></i></div>
          <h4>Customized Solutions</h4>
          <p>Every ${city.name} business is unique. We build a custom ${service.name} strategy tailored to your industry, goals, and budget—no cookie-cutter packages.</p>
        </div>
      </div>
    </div>
  `;
}

/**
 * Generates the Local Area Information Section
 * Guidelines: 150-200 words, why location matters, specific nearby cities/neighborhoods
 */
export function generateLocalAreaContent(city: City): string {
  const nearbyLinks = city.nearbyCities.map(cityName => {
    const neighbor = getCityByName(cityName);
    if (neighbor) {
      return `<li><i class="bi bi-check-circle text-success me-2"></i><a href="/kansas/${neighbor.slug}" class="text-decoration-none text-dark hover-primary">${cityName}</a></li>`;
    }
    return `<li><i class="bi bi-check-circle text-success me-2"></i>${cityName}</li>`;
  }).join('');

  return `
    <p class="lead">${city.name} is a thriving hub for business in Kansas, known for ${city.localFacts[0].toLowerCase()}. As a key player in the regional economy, businesses here need a strong digital presence to compete.</p>
    
    <h3 class="mt-4">Why Local Optimization Matters in ${city.name}</h3>
    <p>Consumers in ${city.name} are searching for "near me" services more than ever. ${city.description} By optimizing for the local ${city.name} market (Zip Codes: ${city.zipCodes.slice(0, 3).join(', ')}), you connect with high-intent buyers right in your backyard.</p>
    
    <h3 class="mt-4">Areas We Serve Around ${city.name}</h3>
    <p>We actively serve clients throughout the metropolitan area, including:</p>
    <div class="row">
      <div class="col-md-6">
        <ul class="list-unstyled">
          ${nearbyLinks}
        </ul>
      </div>
      <div class="col-md-6">
        <ul class="list-unstyled">
           <li><i class="bi bi-check-circle text-success me-2"></i>Downtown ${city.name}</li>
           <li><i class="bi bi-check-circle text-success me-2"></i>Greater ${city.name} Area</li>
           <li><i class="bi bi-check-circle text-success me-2"></i>Surrounding Counties</li>
        </ul>
      </div>
    </div>
  `;
}

/**
 * Generates Industry-Specific Content
 * Guidelines: 250 words intro, specific challenges, specific solutions
 */
export function generateIndustrySpecificContent(city: City, industry: Industry): string {
  return `
    <p class="lead">Are you a <strong>${industry.name}</strong> business in <strong>${city.name}, Kansas</strong> looking to attract more qualified clients? Nexolance specializes in local SEO strategies designed specifically for the ${industry.name.toLowerCase()} sector.</p>
    
    <p>We understand the unique challenges you face in the ${city.name} market, from <strong>${industry.challenges[0].toLowerCase()}</strong> to <strong>${industry.challenges[1].toLowerCase()}</strong>. Generic marketing doesn't work here. You need a strategy that builds trust, demonstrates expertise, and puts your business in front of clients at the exact moment they need your help.</p>
    
    <h3 class="mt-4">Unique Challenges for ${industry.name} in ${city.name}</h3>
    <ul class="list-group list-group-flush mb-4">
      ${industry.challenges.map(c => `<li class="list-group-item bg-transparent"><i class="bi bi-exclamation-triangle text-warning me-2"></i><strong>${c}:</strong> We tackle this by proving your local authority and reliability.</li>`).join('')}
    </ul>

    <h3 class="mt-4">How We Help You Dominate the Local Market</h3>
    <p>Our approach combines industry-specific keyword research (like "${industry.keyServices[0]} in ${city.name}") with high-authority local link building. We help you:</p>
     <ul class="list-group list-group-flush mb-4">
      ${industry.solutions.map(s => `<li class="list-group-item bg-transparent"><i class="bi bi-check-circle-fill text-success me-2"></i>${s}</li>`).join('')}
    </ul>
  `;
}

/**
 * Generates FAQs
 * Guidelines: 7-10 questions, specific to City + Service/Industry
 */
export function generateFAQs(city: City, serviceOrIndustryName: string): { question: string, answer: string }[] {
  return [
    {
      question: `How much does ${serviceOrIndustryName} cost in ${city.name}?`,
      answer: `Pricing in ${city.name} typically varies based on competition and scope. At Nexolance, we provide custom quotes tailored to your specific goals. Most ${city.name} businesses invest between $1,500 and $5,000 monthly for a comprehensive package that delivers measurable ROI. Contact us for a free, no-obligation quote.`
    },
    {
      question: `How long does it take to see results in the ${city.name} market?`,
      answer: `Most ${city.name} clients see initial traction in 2-3 months, with significant growth in leads and revenue by months 4-6. Local SEO is a compounding strategy; the longer you invest, the stronger your dominance in the local ${city.name} search results becomes.`
    },
    {
      question: `Do you work with other ${serviceOrIndustryName} businesses in ${city.name}?`,
      answer: `We adhere to strict conflict-of-interest policies. In smaller suburbs like ${city.nearbyCities[0]}, we often work with only one partner per niche to ensure we can fully dedicate our aggressive growth strategies to their success. In larger markets like ${city.name}, we may take on non-competing segments.`
    },
    {
      question: `What makes Nexolance different from other ${city.name} agencies?`,
      answer: `Unlike generalist agencies, we specialize in high-intent B2B and service-based growth. Our strategies are built on data, not guesses. We combine deep local ${city.name} market knowledge with enterprise-level SEO tactics to give small and medium businesses an unfair advantage.`
    },
    {
      question: `Do you require long-term contracts for ${city.name} clients?`,
      answer: `We believe our results should keep you as a client, not a piece of paper. While we recommend a 6-month initial commitment to see the SEO flyerwheel effect, we offer flexible engagement models suited for ${city.name} business needs.`
    },
    {
      question: `Can you guarantee #1 rankings in ${city.name}?`,
      answer: `No ethical agency can guarantee specific Google rankings due to algorithm fluidity. However, we DO guarantee a transparent, proven process that has consistently successfully improved visibility, traffic, and leads for our clients across Kansas.`
    },
    {
      question: `Do I really need local SEO if I'm in ${city.name}?`,
      answer: `Absolutely. "Near me" searches have exploded. If a customer in ${city.name} searches for your service and you aren't in the "Local Pack" (map results), you are invisible to over 50% of potential buyers. We fix that.`
    }
  ];
}
