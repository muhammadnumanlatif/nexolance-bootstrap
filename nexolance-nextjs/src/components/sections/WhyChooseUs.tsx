'use client';

import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { ShieldCheck, TrendingUp, Search, HeartHandshake, CheckCircle2, Star } from 'lucide-react';

interface WhyChooseUsProps {
    title: string;
    description: string;
    features: { title: string; desc: string }[];
}

export default function WhyChooseUs({ title, description, features }: WhyChooseUsProps) {
    const icons = [Search, TrendingUp, HeartHandshake, ShieldCheck];

    return (
        <section className="py-5 py-lg-18 section-light position-relative overflow-hidden">
            {/* Nexolance Branding Overlay */}
            <div className="position-absolute top-0 end-0 p-5 mt-5 opacity-5 d-none d-xl-block">
                <div className="display-1 fw-black text-primary" style={{ letterSpacing: '-0.05em', transform: 'rotate(90deg) translateY(-100%)', transformOrigin: 'top right' }}>AUTHORITY</div>
            </div>

            <Container className="position-relative z-1">
                <Row className="mb-5 mb-lg-15">
                    <Col lg={10}>
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <div className="d-flex align-items-center gap-3 mb-5">
                                <div className="p-3 bg-primary rounded-4 text-white shadow-lg animate-float">
                                    <Star size={24} fill="currentColor" />
                                </div>
                                <div>
                                    <span className="h6 text-uppercase fw-black text-primary letter-spacing-lg d-block mb-1">The Nexolance Advantage</span>
                                    <div className="h-2px w-50 bg-primary opacity-20"></div>
                                </div>
                            </div>
                            <h2 className="display-1 fw-black text-dark mb-4 tracking-tighter lh-1">
                                {title.includes('Growth for') ? (
                                    <>Common-Sense Growth <br /><span className="text-gradient">for Your Market</span></>
                                ) : title}
                            </h2>
                            <p className="lead text-muted" style={{ maxWidth: '850px', fontSize: '1.5rem', lineHeight: '1.8' }}>
                                {description}
                            </p>
                        </motion.div>
                    </Col>
                </Row>

                <Row className="g-4 g-xl-6">
                    {features.map((f, i) => {
                        const Icon = icons[i] || ShieldCheck;
                        return (
                            <Col md={6} lg={3} key={i}>
                                <motion.div
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: i * 0.15 }}
                                    viewport={{ once: true }}
                                    className="h-100"
                                >
                                    <div className="h-100 p-5 bg-white rounded-6 border border-light shadow-2xl-hover transition-all group position-relative overflow-hidden">
                                        {/* Animated Corner accent */}
                                        <div className="position-absolute top-0 end-0 w-24 h-24 bg-primary opacity-0 group-hover:opacity-5 transition-all duration-700 rounded-circle m-n4"></div>

                                        <div className="mb-5 d-inline-flex p-4 rounded-5 transition-all shadow-sm border border-primary border-opacity-10 group-hover:bg-primary group-hover:text-white group-hover:scale-110"
                                            style={{ backgroundColor: 'rgba(59, 130, 246, 0.08)', color: '#3B82F6' }}>
                                            <Icon size={48} strokeWidth={2} />
                                        </div>

                                        <h3 className="h3 fw-black text-dark mb-4 tracking-tight">{f.title}</h3>
                                        <p className="text-secondary mb-0 fw-medium" style={{ lineHeight: '1.9', fontSize: '1.2rem' }}>
                                            {f.desc}
                                        </p>
                                    </div>
                                </motion.div>
                            </Col>
                        );
                    })}
                </Row>
            </Container>
        </section>
    );
}
