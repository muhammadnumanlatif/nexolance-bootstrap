'use client';

import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import SmartQuoteForm from '@/components/forms/SmartQuoteForm';
import AdaptiveTitle from '@/components/ui/AdaptiveTitle';

interface PageHeroProps {
    title: string;
    subheading: string;
    introduction: string;
    badge?: string;
    stats?: { value: string; label: string }[];
}

export default function PageHero({ title, subheading, introduction, badge, stats }: PageHeroProps) {
    return (
        <section className="hero-section text-white py-5 py-lg-15 overflow-hidden position-relative">
            {/* Cinematic background effects */}
            <div className="position-absolute top-0 start-0 w-100 h-100 overflow-hidden" style={{ zIndex: 0 }}>
                <div className="position-absolute top-0 start-50 translate-middle w-100 h-100 bg-primary opacity-20"
                    style={{ filter: 'blur(150px)', borderRadius: '50%', transform: 'translate(-50%, -50%) scale(1.5)' }}>
                </div>
            </div>

            <Container className="position-relative z-1">
                <Row className="align-items-center g-5 py-lg-5">
                    <Col lg={7} className="text-center text-lg-start">
                        {badge && (
                            <div className="d-inline-flex align-items-center bg-white bg-opacity-10 backdrop-blur border border-white border-opacity-20 px-4 py-2 rounded-pill mb-4 shadow-sm">
                                <span className="h1 mb-0 me-2" style={{ fontSize: '1rem' }}>⚡</span>
                                <span className="small fw-black text-uppercase tracking-widest text-white">{badge}</span>
                            </div>
                        )}

                        <div className="mb-4 d-flex justify-content-center justify-content-lg-start" style={{ minHeight: '140px' }}>
                            <AdaptiveTitle />
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <p className="lead fw-bold mb-4 text-primary opacity-90 tracking-tight" style={{ fontSize: '1.75rem' }}>
                                {subheading}
                            </p>

                            <p className="lead mb-5 text-light opacity-75" style={{ maxWidth: '650px', fontSize: '1.4rem', lineHeight: '1.8' }}>
                                {introduction}
                            </p>

                            {stats && (
                                <div className="d-flex flex-wrap gap-4 mt-5 mb-5 justify-content-center justify-content-lg-start">
                                    {stats.map((stat, i) => (
                                        <div key={i} className="stat-item">
                                            <div className="h2 fw-black text-white mb-0">{stat.value}</div>
                                            <div className="small text-uppercase letter-spacing-lg text-primary fw-black">{stat.label}</div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            <div className="d-flex flex-column flex-sm-row gap-4 justify-content-center justify-content-lg-start pt-2">
                                <a href="#roi-calculator" className="btn btn-primary btn-lg px-5 py-4 fw-black rounded-pill shadow-xl border-0 transition-all hover-lift" style={{ minWidth: '220px' }}>
                                    Growth Calculator <span className="ms-2">→</span>
                                </a>
                            </div>
                        </motion.div>
                    </Col>

                    <Col lg={5} className="position-relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="position-relative"
                        >
                            <div className="position-absolute top-50 start-50 translate-middle w-100 h-100 bg-primary opacity-20 blur-3xl rounded-full" style={{ zIndex: -1 }}></div>

                            <div className="glass-card p-4 p-md-5 border border-white border-opacity-10 shadow-2xl overflow-hidden"
                                style={{ borderRadius: '3rem', background: 'rgba(255, 255, 255, 0.03)', backdropFilter: 'blur(30px)' }}>
                                <div className="text-center mb-5">
                                    <h3 className="h4 fw-black text-white mb-2">Get Your Free Consultation</h3>
                                    <p className="small text-light opacity-60">Response within 24 hours | 💯 No obligation</p>
                                </div>
                                <SmartQuoteForm />
                            </div>
                        </motion.div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
