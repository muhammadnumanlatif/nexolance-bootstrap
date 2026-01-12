'use client';

import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { CheckCircle2, ShieldCheck, Target, Layers } from 'lucide-react';

interface ServiceDetailsProps {
    title: string;
    description: string;
    items: { title: string; desc: string }[];
}

export default function ServiceDetails({ title, description, items }: ServiceDetailsProps) {
    return (
        <section className="py-5 py-lg-18 section-light position-relative overflow-hidden">
            {/* Cinematic background accent */}
            <div className="position-absolute top-0 start-0 h-100 bg-primary opacity-5" style={{ width: '4px' }}></div>

            <Container className="position-relative z-1">
                <div className="text-center mb-5 mb-lg-15">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <div className="d-inline-flex align-items-center gap-3 px-4 py-2 bg-primary bg-opacity-10 text-primary rounded-pill mb-4 shadow-sm border border-primary border-opacity-10">
                            <span className="small fw-black letter-spacing-lg">THE SOLUTION</span>
                        </div>
                        <h2 className="display-1 fw-black text-dark mb-4 tracking-tighter lh-1">{title}</h2>
                        <p className="lead text-muted mx-auto" style={{ maxWidth: '850px', fontSize: '1.4rem' }}>{description}</p>
                    </motion.div>
                </div>

                <Row className="g-4 g-xl-6">
                    {items.map((item, i) => (
                        <Col lg={6} key={i}>
                            <motion.div
                                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: i * 0.1 }}
                                viewport={{ once: true }}
                                className="h-100"
                            >
                                <div className="p-4 p-xl-5 bg-white rounded-6 border border-light shadow-sm-hover transition-all hover-lift active-border-primary">
                                    <div className="d-flex align-items-center gap-4 mb-3">
                                        <div className="bg-primary bg-opacity-10 p-2 rounded-circle text-primary">
                                            <CheckCircle2 size={24} strokeWidth={3} />
                                        </div>
                                        <h3 className="h4 fw-black text-dark mb-0">{item.title}</h3>
                                    </div>
                                    <p className="text-secondary mb-0 fw-medium ps-12" style={{ lineHeight: '1.9', fontSize: '1.15rem' }}>
                                        {item.desc}
                                    </p>
                                </div>
                            </motion.div>
                        </Col>
                    ))}
                </Row>

                <div className="mt-5 mt-lg-10 text-center">
                    <div className="d-inline-flex align-items-center gap-3 p-4 bg-primary text-white rounded-pill shadow-2xl animate-float">
                        <ShieldCheck size={24} />
                        <span className="h5 fw-black mb-0">100% Transparency & Real-Time Local Reporting</span>
                    </div>
                </div>
            </Container>

            <style jsx>{`
                .active-border-primary:hover {
                    border-color: rgba(37, 99, 235, 0.3) !important;
                }
                .ps-12 {
                    padding-left: 3rem;
                }
            `}</style>
        </section>
    );
}
