'use client';

import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { ShieldCheck, ArrowRight, Gavel, Stethoscope, Wrench, Building, Scale } from 'lucide-react';

interface IndustriesServedProps {
    title: string;
    description: string;
    badges: string[];
    expertiseText: string;
}

export default function IndustriesServed({ title, description, badges, expertiseText }: IndustriesServedProps) {
    const defaultIcons = [Gavel, Stethoscope, Wrench, Building, Scale];

    return (
        <section className="py-5 py-lg-18 section-light position-relative overflow-hidden">
            <Container>
                <div className="text-center mb-5 mb-lg-12">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <div className="d-inline-flex align-items-center gap-3 px-4 py-2 bg-primary bg-opacity-10 text-primary rounded-pill mb-4 shadow-sm border border-primary border-opacity-10">
                            <span className="small fw-black letter-spacing-lg">SECTOR DOMINANCE</span>
                        </div>
                        <h2 className="display-1 fw-black text-dark mb-4 tracking-tighter lh-1">{title}</h2>
                        <p className="lead text-muted mx-auto" style={{ maxWidth: '850px', fontSize: '1.4rem' }}>{description}</p>
                    </motion.div>
                </div>

                <Row className="g-3 g-xl-4 justify-content-center mb-5 mb-lg-12">
                    {badges.map((badge, i) => {
                        const Icon = defaultIcons[i % defaultIcons.length];
                        return (
                            <Col key={i} md={3} sm={6}>
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                    viewport={{ once: true }}
                                    className="p-4 bg-white rounded-6 shadow-sm border border-light text-center transition-all hover-lift active-border-primary h-100"
                                >
                                    <div className="bg-primary bg-opacity-10 text-primary p-3 rounded-circle d-inline-flex mb-3">
                                        <Icon size={24} />
                                    </div>
                                    <h3 className="h5 fw-black text-dark mb-0">{badge}</h3>
                                </motion.div>
                            </Col>
                        );
                    })}
                </Row>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="p-5 p-lg-10 bg-white rounded-6 shadow-2xl border-0 border-top-primary-5"
                >
                    <Row className="align-items-center g-5">
                        <Col lg={4}>
                            <h3 className="display-6 fw-black text-dark mb-0 lh-tight">Industry-Specific Expertise</h3>
                        </Col>
                        <Col lg={8}>
                            <p className="text-secondary mb-4 mb-lg-5" style={{ lineHeight: '1.9', fontSize: '1.25rem', fontWeight: '500' }}>
                                {expertiseText}
                            </p>
                            <div className="d-flex align-items-center gap-2 text-primary fw-black text-uppercase letter-spacing-lg">
                                <span>Tailored Strategies for Kansas Firms</span>
                                <ArrowRight size={18} />
                            </div>
                        </Col>
                    </Row>
                </motion.div>
            </Container>

            <style jsx>{`
                .active-border-primary:hover {
                    border-color: rgba(37, 99, 235, 0.4) !important;
                }
            `}</style>
        </section>
    );
}
