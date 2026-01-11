import Link from 'next/link';
import { Container, Button } from 'react-bootstrap';

export default function NotFound() {
    return (
        <Container className="d-flex flex-column align-items-center justify-content-center min-vh-100 text-center py-5">
            <h1 className="display-1 fw-bold text-primary mb-3">404</h1>
            <h2 className="mb-4">Page Not Found</h2>
            <p className="lead mb-5 text-muted" style={{ maxWidth: '600px' }}>
                We couldn't find the page you were looking for. It might have been removed, renamed, or doesn't exist.
            </p>

            <div className="d-flex gap-3">
                <Link href="/" passHref>
                    <Button variant="primary" size="lg">Return Home</Button>
                </Link>
                <Link href="/services" passHref>
                    <Button variant="outline-dark" size="lg">View Services</Button>
                </Link>
            </div>
        </Container>
    );
}
