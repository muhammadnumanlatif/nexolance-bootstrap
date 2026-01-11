'use client';

import Link from 'next/link';
import { Container, Row, Col } from 'react-bootstrap';

export default function Footer() {
    return (
        <footer className="bg-dark text-white py-5">
            <Container>
                <Row>
                    <Col md={3} className="mb-4">
                        <h5>Nexolance</h5>
                        <p className="text-muted small">
                            Kansas's Premier SEO & Digital Marketing Agency. Dedicated to growing local businesses through data and transparency.
                        </p>
                    </Col>
                    <Col md={3} className="mb-4">
                        <h6>Services</h6>
                        <ul className="list-unstyled">
                            <li>
                                <Link href="/services/seo-services" className="text-muted text-decoration-none hover-white">
                                    SEO Services
                                </Link>
                            </li>
                            <li>
                                <Link href="/services/local-seo" className="text-muted text-decoration-none hover-white">
                                    Local SEO
                                </Link>
                            </li>
                            <li>
                                <Link href="/services/landing-page-optimization" className="text-muted text-decoration-none hover-white">
                                    Web Design & Landing Pages
                                </Link>
                            </li>
                        </ul>
                    </Col>
                    <Col md={3} className="mb-4">
                        <h6>Kansas Cities</h6>
                        <ul className="list-unstyled">
                            <li>
                                <Link href="/kansas/leawood" className="text-muted text-decoration-none hover-white">
                                    Leawood SEO
                                </Link>
                            </li>
                            <li>
                                <Link href="/kansas/overland-park" className="text-muted text-decoration-none hover-white">
                                    Overland Park SEO
                                </Link>
                            </li>
                            <li>
                                <Link href="/kansas/wichita" className="text-muted text-decoration-none hover-white">
                                    Wichita SEO
                                </Link>
                            </li>
                        </ul>
                    </Col>
                    <Col md={3} className="mb-4">
                        <h6>Company</h6>
                        <ul className="list-unstyled">
                            <li>
                                <Link href="/about" className="text-muted text-decoration-none hover-white">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/terms" className="text-muted text-decoration-none hover-white">
                                    Terms of Service
                                </Link>
                            </li>
                            <li>
                                <Link href="/privacy" className="text-muted text-decoration-none hover-white">
                                    Privacy Policy
                                </Link>
                            </li>
                        </ul>
                    </Col>
                </Row>
                <hr className="border-secondary my-4" />
                <Row>
                    <Col className="text-center text-muted small">
                        <p className="mb-0">&copy; {new Date().getFullYear()} Nexolance. All rights reserved.</p>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
}
