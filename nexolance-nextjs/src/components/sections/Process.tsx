'use client';

import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Search, Map, Cpu, Zap, ArrowRight, MousePointer2, Settings, BarChart } from 'lucide-react';

interface ProcessProps {
    title: string;
    description: string;
    steps: { title: string; desc: string }[];
    timeline: string;
}

export default function Process({ title, description, steps, timeline }: ProcessProps) {
    const icons = [Search, Map, Settings, Cpu, BarChart, Zap];

    return (
        <section className="py-5 py-lg-18 section-light position-relative overflow-hidden">
            <Container className="position-relative z-1">
                <div className="text-center mb-5 mb-lg-15">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <div className="d-inline-flex align-items-center gap-3 px-4 py-2 bg-primary bg-opacity-10 text-primary rounded-pill mb-4 shadow-sm border border-primary border-opacity-10">
                            <span className="animate-pulse">●</span>
                            <span className="small fw-black letter-spacing-lg">THE NEXOLANCE BLUEPRINT</span>
                        </div>
                        <h2 className="display-1 fw-black text-dark mb-4 tracking-tighter lh-1">{title}</h2>
                        <p className="lead text-muted mx-auto" style={{ maxWidth: '850px', fontSize: '1.5rem', lineHeight: '1.7' }}>{description}</p>
                    </motion.div>
                </div>

                <Row className="g-4 g-xl-6">
                    {steps.map((step, i) => {
                        const Icon = icons[i] || Zap;
                        return (
                            <Col lg={4} md={6} key={i}>
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: i * 0.1 }}
                                    viewport={{ once: true }}
                                    className="h-100"
                                >
                                    <div className="process-card group h-100 p-5 bg-white rounded-6 border border-light shadow-2xl-hover transition-all position-relative overflow-hidden">
                                        <div className="mb-5 d-flex align-items-center justify-content-between">
                                            <div className="d-inline-flex p-4 bg-primary bg-opacity-10 text-primary rounded-5 group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                                                <Icon size={32} strokeWidth={2.5} />
                                            </div>
                                            <div className="display-4 fw-black opacity-10 text-dark">0{i + 1}</div>
                                        </div>

                                        <h3 className="h3 fw-black text-dark mb-3 tracking-tight">{step.title}</h3>
                                        <p className="text-secondary mb-0 fw-medium" style={{ lineHeight: '1.9', fontSize: '1.15rem' }}>
                                            {step.desc}
                                        </p>
                                    </div>
                                </motion.div>
                            </Col>
                        );
                    })}
                </Row>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="mt-5 mt-lg-12 p-5 bg-dark text-white rounded-6 text-center shadow-2xl border border-white border-opacity-10"
                >
                    <div className="row align-items-center">
                        <div className="col-lg-8 text-lg-start mb-4 mb-lg-0">
                            <span className="small fw-black text-primary letter-spacing-xl text-uppercase mb-2 d-block">Project Timeline</span>
                            <h4 className="h2 fw-black mb-0 opacity-90">{timeline}</h4>
                        </div>
                        <div className="col-lg-4 text-lg-end">
                            <a href="/quote" className="btn btn-primary btn-lg px-5 py-3 rounded-pill fw-black shadow-lg">Start Today <ArrowRight className="ms-2" /></a>
                        </div>
                    </div>
                </motion.div>
            </Container>

            <style jsx>{`
                .process-card:hover {
                    border-color: rgba(37, 99, 235, 0.3) !important;
                    transform: translateY(-8px);
                }
                @keyframes pulse {
                    0% { opacity: 1; }
                    50% { opacity: 0.4; }
                    100% { opacity: 1; }
                }
                .animate-pulse {
                    animation: pulse 2s infinite;
                }
            `}</style>
        </section>
    );
}
