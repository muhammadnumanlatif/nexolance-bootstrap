'use client';

import Link from 'next/link';
import { Container, Row, Col } from 'react-bootstrap';
import { Home, Compass, Map, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function NotFound() {
    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light position-relative overflow-hidden">
            {/* Background Ambience */}
            <div className="position-absolute w-100 h-100 pointer-events-none">
                <div className="position-absolute top-0 start-0 w-100 h-100 bg-gradient-to-br from-blue-50 to-white opacity-50"></div>
                <div className="position-absolute top-50 start-50 translate-middle w-100 h-100" style={{ background: 'radial-gradient(circle at center, rgba(37, 99, 235, 0.05) 0%, transparent 70%)' }}></div>
            </div>

            <Container className="position-relative z-1">
                <Row className="justify-content-center text-center">
                    <Col lg={8} xl={6}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="d-inline-flex align-items-center justify-content-center p-4 bg-white rounded-circle shadow-lg mb-5">
                                <Compass size={48} className="text-primary animate-pulse" />
                            </div>

                            <h1 className="display-1 fw-black text-dark mb-2 tracking-tighter" style={{ fontSize: 'clamp(4rem, 8vw, 8rem)' }}>
                                404
                            </h1>
                            <h2 className="h3 fw-bold text-muted mb-5 tracking-tight">Lost in the Prairie?</h2>

                            <p className="lead text-muted mb-5 mx-auto" style={{ maxWidth: '480px' }}>
                                The page you are looking for seems to have drifted off into the Kansas sunset. Let's get you back on the right path.
                            </p>

                            <div className="d-flex flex-column flex-sm-row align-items-center justify-content-center gap-3">
                                <Link
                                    href="/"
                                    className="btn btn-primary btn-lg rounded-pill px-5 py-3 fw-bold d-flex align-items-center gap-2 hover-lift shadow-lg"
                                >
                                    <Home size={20} />
                                    Return Home
                                </Link>
                                <Link
                                    href="/kansas/locations"
                                    className="btn btn-white btn-lg rounded-pill px-5 py-3 fw-bold d-flex align-items-center gap-2 hover-lift shadow-sm border"
                                >
                                    <Map size={20} />
                                    View Service Map
                                </Link>
                            </div>
                        </motion.div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}
