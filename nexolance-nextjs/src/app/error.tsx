'use client';

import { useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { RefreshCcw, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error);
    }, [error]);

    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
            <Container>
                <Row className="justify-content-center text-center">
                    <Col lg={6}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white p-5 rounded-5 shadow-2xl border border-light"
                        >
                            <div className="d-inline-flex p-3 bg-danger bg-opacity-10 text-danger rounded-circle mb-4">
                                <AlertTriangle size={32} />
                            </div>
                            <h2 className="h3 fw-black text-dark mb-3">Something went wrong!</h2>
                            <p className="text-muted mb-4">
                                We encountered an unexpected error. Our engineering team has been notified.
                            </p>
                            <button
                                onClick={() => reset()}
                                className="btn btn-dark rounded-pill px-4 py-3 fw-bold d-inline-flex align-items-center gap-2 hover-lift"
                            >
                                <RefreshCcw size={18} />
                                Try Again
                            </button>
                        </motion.div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}
