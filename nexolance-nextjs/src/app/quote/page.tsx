import { Metadata } from 'next';
import SmartQuoteForm from '@/components/forms/SmartQuoteForm';
import { Mail, Phone, MapPin, Check } from 'lucide-react';
import { CONTACT_INFO } from '@/data/constants';
import { Container, Row, Col, Card } from 'react-bootstrap';

import { generateSmartMetadata } from '@/lib/seo-config';

export const metadata: Metadata = generateSmartMetadata({ path: '/quote' });

export default function QuotePage() {
    return (
        <div className="bg-light py-5 py-lg-10">

            <Container>
                <div className="text-center max-w-3xl mx-auto mb-5">
                    <h1 className="display-4 fw-extrabold text-dark mb-4">Let's Grow Your Business</h1>
                    <p className="lead text-muted">
                        Fill out the form below or call us directly. We'll analyze your current digital presence and provide a custom strategy within 24 hours.
                    </p>
                </div>

                <Row className="g-5 justify-content-center">
                    {/* Main Form Area */}
                    <Col lg={7}>
                        <SmartQuoteForm />
                    </Col>

                    {/* Sidebar */}
                    <Col lg={4}>
                        {/* Contact Info */}
                        <Card className="border-0 shadow-sm p-4 mb-4">
                            <h3 className="fw-bold mb-4">Contact Us</h3>
                            <div className="d-flex align-items-start mb-4">
                                <div className="p-3 bg-primary bg-opacity-10 rounded-3 text-primary me-3">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h5 className="fw-bold mb-1">Email Us</h5>
                                    <a href={`mailto:${CONTACT_INFO.email}`} className="text-muted text-decoration-none">{CONTACT_INFO.email}</a>
                                </div>
                            </div>
                            <div className="d-flex align-items-start mb-4">
                                <div className="p-3 bg-primary bg-opacity-10 rounded-3 text-primary me-3">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h5 className="fw-bold mb-1">Call Us</h5>
                                    <a href={`tel:${CONTACT_INFO.phoneRaw}`} className="text-muted text-decoration-none">{CONTACT_INFO.phone}</a>
                                </div>
                            </div>
                            <div className="d-flex align-items-start">
                                <div className="p-3 bg-primary bg-opacity-10 rounded-3 text-primary me-3">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h5 className="fw-bold mb-1">Visit Us</h5>
                                    <p className="text-muted mb-0">{CONTACT_INFO.address}</p>
                                </div>
                            </div>
                        </Card>

                        {/* Why Nexolance Card */}
                        <Card className="bg-dark text-white border-0 shadow-lg p-4 position-relative overflow-hidden">
                            <div
                                className="position-absolute top-0 end-0 opacity-10 bg-primary rounded-circle"
                                style={{ width: '150px', height: '150px', transform: 'translate(50px, -50px)' }}
                            ></div>
                            <h4 className="fw-bold mb-4 position-relative z-1">Why Nexolance?</h4>
                            <ul className="list-unstyled mb-0 position-relative z-1">
                                {[
                                    "No Long-term Contracts",
                                    "100% Transparency",
                                    "Weekly Reporting",
                                    "Kansas Local Experts"
                                ].map((item, i) => (
                                    <li key={i} className="d-flex align-items-center mb-3 text-secondary">
                                        <Check size={18} className="text-success me-3" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}
