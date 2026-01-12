'use client';

import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, CheckCircle2 } from 'lucide-react';

interface FinalCTAProps {
    title: string;
    description: string;
    benefits: string[];
    phone?: string;
}

export default function FinalCTA({ title, description, benefits, phone }: FinalCTAProps) {
    const displayPhone = phone || '(816) 367-9231';
    const rawPhone = displayPhone.replace(/\D/g, '');

    return (
        <section className="py-5 py-lg-20 bg-primary text-white position-relative overflow-hidden">
            {/* Cinematic background accents */}
            <div className="position-absolute top-0 start-0 w-100 h-100 opacity-20" style={{ zIndex: 0 }}>
                <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: 'radial-gradient(circle at 10% 10%, rgba(255,255,255,0.2) 0%, transparent 50%)' }}></div>
            </div>

            <Container className="position-relative z-1">
                <Row className="align-items-center g-5">
                    <Col lg={8}>
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="display-2 fw-black mb-4 tracking-tighter lh-1">{title}</h2>
                            <p className="lead mb-5 opacity-90" style={{ maxWidth: '700px', fontSize: '1.6rem', lineHeight: '1.6' }}>
                                {description}
                            </p>

                            <div className="row g-3">
                                {benefits.map((benefit, i) => (
                                    <Col md={6} key={i}>
                                        <div className="d-flex align-items-center gap-3">
                                            <CheckCircle2 size={24} className="text-white" />
                                            <span className="h5 fw-bold mb-0 opacity-90">{benefit}</span>
                                        </div>
                                    </Col>
                                ))}
                            </div>
                        </motion.div>
                    </Col>

                    <Col lg={4}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="bg-white p-5 rounded-6 shadow-2xl text-center"
                        >
                            <a href="/quote" className="btn btn-primary btn-lg w-100 py-4 fw-black rounded-pill shadow-lg hover-lift mb-4" style={{ fontSize: '1.25rem' }}>
                                Get Free Consultation
                            </a>
                            <a href={`tel:+1${rawPhone}`} className="btn btn-outline-dark btn-lg w-100 py-4 fw-black rounded-pill border-2 hover-lift d-flex align-items-center justify-content-center gap-2" style={{ fontSize: '1.25rem' }}>
                                <Phone size={24} /> Call: {displayPhone}
                            </a>
                            <p className="mt-4 mb-0 text-muted small fw-black text-uppercase letter-spacing-lg">
                                Available Mon-Fri, 9am-5pm CST
                            </p>
                        </motion.div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
