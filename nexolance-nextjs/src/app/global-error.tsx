'use client';

import { RefreshCcw, ServerCrash } from 'lucide-react';
import { Container, Row, Col } from 'react-bootstrap';

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <html>
            <body>
                <div className="min-vh-100 d-flex align-items-center justify-content-center bg-dark text-white">
                    <Container>
                        <Row className="justify-content-center text-center">
                            <Col lg={6}>
                                <div className="d-inline-flex p-4 bg-white bg-opacity-10 rounded-circle mb-4">
                                    <ServerCrash size={40} className="text-danger" />
                                </div>
                                <h1 className="display-4 fw-black mb-3">Critical System Error</h1>
                                <p className="lead opacity-75 mb-5">
                                    Our system encountered a critical failure. Please try refreshing the page.
                                </p>
                                <button
                                    onClick={() => reset()}
                                    className="btn btn-primary rounded-pill px-5 py-3 fw-bold d-inline-flex align-items-center gap-2 hover-lift"
                                >
                                    <RefreshCcw size={20} />
                                    Restart Application
                                </button>
                            </Col>
                        </Row>
                    </Container>
                </div>
            </body>
        </html>
    );
}
