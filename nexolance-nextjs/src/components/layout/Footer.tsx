'use client';

import Link from 'next/link';
import { Container, Row, Col } from 'react-bootstrap';
import { CONTACT_INFO } from '@/data/constants';
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="footer-main text-white py-5">
            <Container>
                <Row className="gy-5">
                    <Col lg={4} className="mb-4 mb-lg-0">
                        <div className="d-flex align-items-center mb-4">
                            <div className="bg-gradient-primary text-white p-1 rounded-3 me-3" style={{ width: '42px', height: '42px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(59, 130, 246, 0.2)' }}>
                                <span className="h4 mb-0 fw-black">N</span>
                            </div>
                            <h5 className="fw-black mb-0 h3 text-white tracking-tighter">Nexolance</h5>
                        </div>
                        <p className="text-light opacity-50 mb-4" style={{ maxWidth: '320px', lineHeight: '1.8' }}>
                            Kansas's premier digital growth partner. We combine data-driven SEO with exceptional web design to dominate local markets.
                        </p>
                        <div className="d-flex gap-2">
                            <a href={CONTACT_INFO.facebook} className="social-icon-btn" aria-label="Facebook">
                                <Facebook size={18} />
                            </a>
                            <a href={CONTACT_INFO.twitter} className="social-icon-btn" aria-label="Twitter">
                                <Twitter size={18} />
                            </a>
                            <a href={CONTACT_INFO.linkedin} className="social-icon-btn" aria-label="LinkedIn">
                                <Linkedin size={18} />
                            </a>
                        </div>
                    </Col>

                    <Col sm={6} lg={2} className="offset-lg-1">
                        <h6 className="footer-heading">Services</h6>
                        <ul className="list-unstyled">
                            <li className="mb-3">
                                <Link href="/kansas/seo-services" className="footer-link">
                                    SEO Services
                                </Link>
                            </li>
                            <li className="mb-3">
                                <Link href="/kansas/local-services" className="footer-link">
                                    Local SEO
                                </Link>
                            </li>
                            <li className="mb-3">
                                <Link href="/kansas/ecommerce-services" className="footer-link">
                                    E-commerce SEO
                                </Link>
                            </li>
                            <li className="mb-3">
                                <Link href="/kansas/web-design" className="footer-link">
                                    Web Design
                                </Link>
                            </li>
                        </ul>
                    </Col>

                    <Col sm={6} lg={2}>
                        <h6 className="footer-heading">Company</h6>
                        <ul className="list-unstyled">
                            <li className="mb-3">
                                <Link href="/about" className="footer-link">
                                    About Us
                                </Link>
                            </li>
                            <li className="mb-3">
                                <Link href="/quote" className="footer-link">
                                    Get a Quote
                                </Link>
                            </li>
                            <li className="mb-3">
                                <Link href="/privacy" className="footer-link">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li className="mb-3">
                                <Link href="/terms" className="footer-link">
                                    Terms of Service
                                </Link>
                            </li>
                        </ul>
                    </Col>

                    <Col lg={3}>
                        <h6 className="footer-heading">Contact</h6>
                        <div className="text-light opacity-50 small">
                            <div className="d-flex align-items-center mb-4">
                                <div className="bg-primary bg-opacity-10 p-2 rounded-3 me-3">
                                    <Phone size={16} className="text-primary" />
                                </div>
                                <span>{CONTACT_INFO.phone}</span>
                            </div>
                            <div className="d-flex align-items-center mb-4">
                                <div className="bg-primary bg-opacity-10 p-2 rounded-3 me-3">
                                    <Mail size={16} className="text-primary" />
                                </div>
                                <span>{CONTACT_INFO.email}</span>
                            </div>
                            <div className="d-flex align-items-start">
                                <div className="bg-primary bg-opacity-10 p-2 rounded-3 me-3 mt-1">
                                    <MapPin size={16} className="text-primary" />
                                </div>
                                <span>{CONTACT_INFO.address}</span>
                            </div>
                        </div>
                    </Col>
                </Row>

                <hr className="border-secondary opacity-10 my-5" />

                <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
                    <p className="text-secondary small opacity-50 mb-0">
                        &copy; {new Date().getFullYear()} Nexolance Agency. All rights reserved.
                    </p>
                    <p className="text-secondary small opacity-50 mb-0">
                        Serving 100% of Kansas Hubs
                    </p>
                </div>
            </Container>
        </footer>
    );
}
