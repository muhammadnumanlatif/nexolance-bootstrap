'use client';

import { Container, Accordion } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { HelpCircle } from 'lucide-react';

interface FAQItem {
    question: string;
    answer: string;
}

interface FAQProps {
    title: string;
    items: FAQItem[];
}

export default function FAQ({ title, items }: FAQProps) {
    return (
        <section className="py-5 py-lg-12 section-light position-relative overflow-hidden">
            {/* Subtle side branding */}
            <div className="position-absolute top-50 start-0 translate-middle-y h-50 bg-primary opacity-5" style={{ width: '4px', borderRadius: '0 10px 10px 0' }}></div>

            <Container>
                <div className="mx-auto" style={{ maxWidth: '1000px' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-center mb-5 mb-lg-10"
                    >
                        <div className="d-inline-flex align-items-center gap-2 px-3 py-2 bg-primary bg-opacity-10 text-primary rounded-pill mb-4 small fw-black letter-spacing-lg">
                            <HelpCircle size={18} />
                            SUPPORT & STRATEGY
                        </div>
                        <h2 className="display-4 fw-black text-dark mb-4 tracking-tight">
                            {title.includes('Straight Talk') ? (
                                <>Straight Talk About <span className="text-gradient">Results</span></>
                            ) : title}
                        </h2>
                        <p className="lead text-muted mx-auto" style={{ maxWidth: '700px' }}>
                            We believe in total transparency. Here are the answers to the questions most Kansas business owners ask before partnering with us.
                        </p>
                    </motion.div>

                    <Accordion defaultActiveKey="0" className="faq-accordion border-0">
                        {items.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <Accordion.Item eventKey={i.toString()} className="mb-4 border-0 shadow-lg rounded-5 overflow-hidden bg-white transition-all hover-lift">
                                    <Accordion.Header className="fw-black py-3 px-4 h5 text-dark">
                                        {item.question}
                                    </Accordion.Header>
                                    <Accordion.Body className="text-muted bg-white pb-5 px-5 pt-0" style={{ lineHeight: '1.9', fontSize: '1.15rem' }}>
                                        <div className="p-4 bg-light bg-opacity-50 rounded-5 border-start border-primary border-4 mt-2">
                                            {item.answer}
                                        </div>
                                    </Accordion.Body>
                                </Accordion.Item>
                            </motion.div>
                        ))}
                    </Accordion>
                </div>
            </Container>
        </section>
    );
}
