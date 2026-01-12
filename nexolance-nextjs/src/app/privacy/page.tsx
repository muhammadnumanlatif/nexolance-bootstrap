
import { Container } from 'react-bootstrap';
import { Metadata } from 'next';
import { generateSmartMetadata } from '@/lib/seo-config';

export const metadata: Metadata = generateSmartMetadata({ path: '/privacy' });

export default function PrivacyPage() {
    return (
        <div className="bg-light min-vh-100 py-10">
            <Container className="bg-white p-5 p-lg-10 rounded-6 shadow-sm border">
                <div className="d-inline-flex px-4 py-2 bg-primary bg-opacity-10 text-primary rounded-pill mb-4 border border-primary border-opacity-10">
                    <span className="small fw-black letter-spacing-lg text-uppercase">Legal & Security</span>
                </div>
                <h1 className="display-3 fw-black text-dark mb-4 tracking-tighter">Privacy Policy</h1>
                <p className="lead text-muted mb-8">Last Updated: {new Date().toLocaleDateString()}</p>

                <div className="legal-content vstack gap-5 text-muted lh-lg" style={{ fontSize: '1.1rem' }}>
                    <section>
                        <h2 className="h3 fw-black text-dark tracking-tight mb-3">1. Transparency Commitment</h2>
                        <p>At Nexolance, we understand that trust is the foundation of every professional relationship in Kansas. We take your business data and privacy with the utmost seriousness. This policy outlines how we handle the information collected through our website and marketing forms.</p>
                    </section>

                    <section>
                        <h2 className="h3 fw-black text-dark tracking-tight mb-3">2. Information We Collect</h2>
                        <p>We only collect information that is necessary to provide you with a customized growth strategy or quote. This includes:</p>
                        <ul>
                            <li><strong>Contact Information:</strong> Name, business email, and phone number.</li>
                            <li><strong>Business Details:</strong> Website URL, industry, and marketing goals.</li>
                            <li><strong>Session Data:</strong> Non-personally identifiable information such as IP address and browser type to improve site performance.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="h3 fw-black text-dark tracking-tight mb-3">3. Growth Simulator Data</h2>
                        <p>Information entered into our "Growth Simulator" or "ROI Forecast" tools is used solely to generate your personalized report. We do not sell or lease this data to third-party list brokers.</p>
                    </section>

                    <section>
                        <h2 className="h3 fw-black text-dark tracking-tight mb-3">4. Cookies & Analytics</h2>
                        <p>We use Google Analytics and standard browser cookies to understand how neighbors interact with our site. This helps us ensure our "Neighborly Logic" remains relevant and easy to navigate.</p>
                    </section>

                    <section>
                        <h2 className="h3 fw-black text-dark tracking-tight mb-3">5. Contact Us</h2>
                        <p>If you have questions regarding your data or wish to have your information removed from our systems, please contact our Kansas hub directly at <a href="mailto:admin@nexolance.agency" className="text-primary fw-bold text-decoration-none">admin@nexolance.agency</a>.</p>
                    </section>
                </div>
            </Container>
        </div>
    );
}
