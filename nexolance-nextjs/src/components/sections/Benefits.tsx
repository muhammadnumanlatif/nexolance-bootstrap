'use client';

import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';

interface BenefitsProps {
    title: string;
    description: string;
    items: { title: string; desc: string; icon: string }[];
}

export default function Benefits({ title, description, items }: BenefitsProps) {
    return (
        <section className="py-5 py-lg-18 section-dark position-relative overflow-hidden">
            {/* Cinematic Background Elements */}
            <div className="position-absolute top-0 start-0 w-100 h-100" style={{ zIndex: 0 }}>
                <div className="position-absolute top-0 start-0 w-100 h-100 opacity-5"
                    style={{
                        backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                        backgroundSize: '60px 60px',
                        pointerEvents: 'none'
                    }}>
                </div>
                {/* Dynamic light glows */}
                <div className="position-absolute bottom-0 end-0 w-50 h-50 bg-primary opacity-10 blur-3xl rounded-circle"></div>
                <div className="position-absolute top-0 start-0 w-25 h-25 bg-blue-accent opacity-5 blur-3xl rounded-circle"></div>
            </div>

            <Container className="position-relative z-1">
                <Row className="mb-5 mb-lg-15 justify-content-center">
                    <Col lg={10} xl={8} className="text-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="display-1 fw-black mb-5 text-white tracking-tighter lh-1">{title}</h2>
                            <p className="lead text-white opacity-60 mx-auto" style={{ maxWidth: '850px', fontSize: '1.6rem', lineHeight: '1.7' }}>
                                {description}
                            </p>
                        </motion.div>
                    </Col>
                </Row>

                <Row className="g-4 g-xl-6 justify-content-center">
                    {items.map((item, i) => (
                        <Col lg={4} md={6} key={i}>
                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: i * 0.1 }}
                                viewport={{ once: true }}
                                className="h-100"
                            >
                                <div className="card-glass p-5 rounded-6 h-100 shadow-2xl transition-all hover-lift-lg border border-white border-opacity-10 overflow-hidden position-relative group">
                                    <div className="mb-5 display-4">{item.icon}</div>
                                    <h3 className="h2 fw-black mb-4 text-white tracking-tight">{item.title}</h3>
                                    <p className="text-white opacity-60 mb-0" style={{ lineHeight: '1.9', fontSize: '1.3rem' }}>
                                        {item.desc}
                                    </p>
                                    <div className="position-absolute bottom-0 end-0 m-n4 w-40 h-40 bg-primary opacity-0 group-hover:opacity-10 blur-3xl rounded-circle transition-all duration-700"></div>
                                </div>
                            </motion.div>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
}
