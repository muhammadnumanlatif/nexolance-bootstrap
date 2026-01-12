'use client';

import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Building2, MapPin, ShieldCheck, Heart } from 'lucide-react';

interface LocalAreaProps {
    title: string;
    cityInsight: string;
    whyLocalMatters: string;
    areas: string[];
}

export default function LocalArea({ title, cityInsight, whyLocalMatters, areas }: LocalAreaProps) {
    return (
        <section className="py-5 py-lg-18 section-light border-top border-bottom position-relative overflow-hidden">
            <Container>
                <div className="text-center mb-5 mb-lg-15">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <div className="d-inline-flex align-items-center gap-3 px-4 py-2 bg-primary bg-opacity-10 text-primary rounded-pill mb-4 shadow-sm border border-primary border-opacity-10">
                            <span className="small fw-black letter-spacing-lg">KANSAS ROOTS</span>
                        </div>
                        <h2 className="display-1 fw-black text-dark mb-4 tracking-tighter lh-1">{title}</h2>
                    </motion.div>
                </div>

                <Row className="g-5 g-lg-12">
                    <Col lg={7}>
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <p className="lead text-dark fw-bold mb-5" style={{ fontSize: '1.6rem', lineHeight: '1.6' }}>
                                {cityInsight}
                            </p>

                            <div className="mt-5 p-5 bg-white rounded-6 shadow-sm border border-light">
                                <div className="d-flex align-items-center gap-3 mb-4">
                                    <div className="bg-primary bg-opacity-10 p-2 rounded-circle text-primary">
                                        <Heart size={24} fill="currentColor" />
                                    </div>
                                    <h3 className="h4 fw-black text-dark mb-0">Why Local Strategy Matters</h3>
                                </div>
                                <p className="text-secondary mb-0 fw-medium" style={{ lineHeight: '1.9', fontSize: '1.15rem' }}>
                                    {whyLocalMatters}
                                </p>
                            </div>
                        </motion.div>
                    </Col>

                    <Col lg={5}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="bg-white p-5 p-xl-6 rounded-6 shadow-2xl border-0 h-100"
                        >
                            <div className="d-flex align-items-center gap-4 mb-6">
                                <div className="bg-dark text-white p-3 rounded-4 shadow-lg">
                                    <MapPin size={32} />
                                </div>
                                <div>
                                    <h3 className="h4 fw-black text-dark mb-1">Service Coverage</h3>
                                    <p className="small text-muted mb-0">Active neighborhoods & zones.</p>
                                </div>
                            </div>

                            <div className="d-flex flex-column gap-2">
                                {areas.map((area, i) => (
                                    <div key={i} className="d-flex align-items-center p-3 rounded-5 bg-light border border-white shadow-sm hover-lift transition-all">
                                        <div className="w-8 h-8 rounded-circle bg-primary bg-opacity-10 d-flex align-items-center justify-content-center me-3">
                                            <div className="w-2 h-2 rounded-circle bg-primary animate-pulse"></div>
                                        </div>
                                        <span className="fw-black text-dark opacity-80">{area}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
