
import { Metadata } from 'next';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';

export const metadata: Metadata = {
    title: 'Get a Free Quote | Nexolance Kansas',
    description: 'Ready to grow your business? Contact Nexolance for a free digital marketing strategy session and quote. Serving all Kansas businesses.',
};

export default function QuotePage() {
    return (
        <div className="container py-5">
            <div className="row justify-content-center text-center mb-5">
                <div className="col-lg-8">
                    <h1 className="display-4 fw-bold mb-3">Let's Grow Your Business</h1>
                    <p className="lead text-muted">
                        Fill out the form below or call us directly. We'll analyze your current digital presence and provide a custom strategy within 24 hours.
                    </p>
                </div>
            </div>

            <div className="row justify-content-center">
                <div className="col-lg-6 mb-5 mb-lg-0">
                    <div className="card shadow-sm border-0 h-100">
                        <div className="card-body p-4 p-md-5">
                            <h3 className="mb-4">Request Your Strategy</h3>
                            <form action="https://formspree.io/f/mjggbdbp" method="POST">
                                <div className="mb-3">
                                    <label htmlFor="name" className="form-label">Full Name</label>
                                    <input type="text" className="form-control" id="name" name="name" required placeholder="John Doe" />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="email" className="form-label">Business Email</label>
                                    <input type="email" className="form-control" id="email" name="email" required placeholder="john@company.com" />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="phone" className="form-label">Phone Number</label>
                                    <input type="tel" className="form-control" id="phone" name="phone" placeholder="(555) 123-4567" />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="website" className="form-label">Website URL (Optional)</label>
                                    <input type="url" className="form-control" id="website" name="website" placeholder="https://www.example.com" />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="message" className="form-label">How can we help?</label>
                                    <textarea className="form-control" id="message" name="message" rows={4} placeholder="Tell us about your goals..."></textarea>
                                </div>
                                <div className="d-grid">
                                    <button type="submit" className="btn btn-primary btn-lg">Get Free Quote</button>
                                </div>
                                <p className="text-muted small text-center mt-3 mb-0">
                                    We respect your privacy. No spam, ever.
                                </p>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="col-lg-4">
                    <div className="mb-4">
                        <div className="card border-0 bg-light">
                            <div className="card-body p-4">
                                <div className="d-flex align-items-center mb-3">
                                    <div className="bg-white p-2 rounded-circle shadow-sm me-3 text-primary">
                                        <i className="bi bi-envelope-fill fs-4"></i>
                                    </div>
                                    <div>
                                        <h5 className="mb-0">Email Us</h5>
                                        <a href="mailto:hello@nexolance.com" className="text-decoration-none text-muted">hello@nexolance.com</a>
                                    </div>
                                </div>
                                <div className="d-flex align-items-center mb-3">
                                    <div className="bg-white p-2 rounded-circle shadow-sm me-3 text-primary">
                                        <i className="bi bi-telephone-fill fs-4"></i>
                                    </div>
                                    <div>
                                        <h5 className="mb-0">Call Us</h5>
                                        <a href="tel:+15550000000" className="text-decoration-none text-muted">(555) 000-0000</a>
                                    </div>
                                </div>
                                <div className="d-flex align-items-center">
                                    <div className="bg-white p-2 rounded-circle shadow-sm me-3 text-primary">
                                        <i className="bi bi-geo-alt-fill fs-4"></i>
                                    </div>
                                    <div>
                                        <h5 className="mb-0">Visit Us</h5>
                                        <p className="mb-0 text-muted">123 Market St, Wichita, KS</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card bg-dark text-white border-0 shadow">
                        <div className="card-body p-4 text-center">
                            <h4 className="mb-3">Why Nexolance?</h4>
                            <ul className="list-unstyled text-start mx-auto" style={{ maxWidth: '250px' }}>
                                <li className="mb-2"><i className="bi bi-check2 text-success me-2"></i> No Long-term Contracts</li>
                                <li className="mb-2"><i className="bi bi-check2 text-success me-2"></i> 100% Transparency</li>
                                <li className="mb-2"><i className="bi bi-check2 text-success me-2"></i> Weekly Reporting</li>
                                <li className="mb-2"><i className="bi bi-check2 text-success me-2"></i> Kansas Local Experts</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
