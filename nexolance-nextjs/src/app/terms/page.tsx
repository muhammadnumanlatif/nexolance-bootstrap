
import { Container } from 'react-bootstrap';
import { Metadata } from 'next';
import { generateSmartMetadata } from '@/lib/seo-config';

export const metadata: Metadata = generateSmartMetadata({ path: '/terms' });

export default function TermsPage() {
    return (
        <div className="bg-light min-vh-100 py-10">
            <Container className="bg-white p-5 p-lg-10 rounded-6 shadow-sm border">
                <div className="d-inline-flex px-4 py-2 bg-primary bg-opacity-10 text-primary rounded-pill mb-4 border border-primary border-opacity-10">
                    <span className="small fw-black letter-spacing-lg text-uppercase">Professional Standards</span>
                </div>
                <h1 className="display-3 fw-black text-dark mb-4 tracking-tighter">Terms of Service</h1>
                <p className="lead text-muted mb-8">Last Updated: {new Date().toLocaleDateString()}</p>

                <div className="legal-content vstack gap-5 text-muted lh-lg" style={{ fontSize: '1.1rem' }}>
                    <section>
                        <h2 className="h3 fw-black text-dark tracking-tight mb-3">1. Engagement of Service</h2>
                        <p>By accessing Nexolance.agency, you agree to these professional standards. We provide digital marketing consultation and strategic execution. Our "Neighborly Logic" approach means we promise to provide honest, data-backed advice at all times.</p>
                    </section>

                    <section>
                        <h2 className="h3 fw-black text-dark tracking-tight mb-3">2. Mutual Respect & Integrity</h2>
                        <p>We work exclusively with businesses that maintain high standards of service in the Kansas community. We reserve the right to decline partnerships with entities that do not align with our ethical guidelines or community standards.</p>
                    </section>

                    <section>
                        <h2 className="h3 fw-black text-dark tracking-tight mb-3">3. Lead Generation Disclaimer</h2>
                        <p>While our strategies are designed for market dominance, digital growth is subject to search engine algorithm fluctuations and local market shifts. Our ROI forecasts are projections based on historical data and current Kansas market conditions, not absolute guarantees of revenue.</p>
                    </section>

                    <section>
                        <h2 className="h3 fw-black text-dark tracking-tight mb-3">4. Intellectual Property</h2>
                        <p>The "Nexolance" name, the "Architectural Blueprint" process, and the custom content generated for your specific city/industry are the intellectual property of Nexolance Agency and its partners.</p>
                    </section>

                    <section>
                        <h2 className="h3 fw-black text-dark tracking-tight mb-3">5. Termination & Honor</h2>
                        <p>Either party may terminate a consultation relationship with 30 days' notice. We believe in professional honor; all final results and data generated during our partnership remain the property of the client upon full settlement of account.</p>
                    </section>
                </div>
            </Container>
        </div>
    );
}
