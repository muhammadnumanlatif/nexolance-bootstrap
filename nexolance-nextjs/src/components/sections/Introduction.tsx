'use client';

import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';

interface IntroductionProps {
    title: string;
    paragraphs: string[];
}

export default function Introduction({ title, paragraphs }: IntroductionProps) {
    return (
        <section className="py-5 py-lg-18 bg-white position-relative overflow-hidden">
            {/* Subtle branding element */}
            <div className="position-absolute top-0 end-0 h-100 bg-primary bg-opacity-5" style={{ width: '5%' }}></div>

            <Container>
                <Row className="justify-content-center">
                    <Col lg={10} xl={9}>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <div className="d-flex align-items-center gap-3 mb-5">
                                <div className="h-2px w-50 bg-primary opacity-20"></div>
                                <span className="small fw-black text-primary text-uppercase letter-spacing-xl">Authority</span>
                            </div>

                            <h2 className="display-3 fw-black text-dark mb-5 tracking-tighter lh-1">{title}</h2>

                            <div className="text-secondary mb-0" style={{ lineHeight: '2.1', fontSize: '1.4rem' }}>
                                {paragraphs.map((para, i) => (
                                    <p key={i} className={`mb-5 ${i === 0 ? 'lead fw-bold text-dark' : ''}`}>
                                        {para}
                                    </p>
                                ))}
                            </div>

                            {/* Trust Pillar */}
                            <div className="mt-8 p-5 bg-light rounded-6 border-start border-primary border-5 shadow-sm">
                                <span className="h5 fw-black text-dark d-block mb-2">Our Local Promise</span>
                                <p className="mb-0 text-muted fst-italic lead" style={{ fontSize: '1.2rem' }}>
                                    "We align your quality work with the search intent of your Kansas neighbors, turning passive searches into active phone calls."
                                </p>
                            </div>
                        </motion.div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
