
import { Container } from 'react-bootstrap';

export const metadata = {
    title: 'Terms of Service | Nexolance',
    description: 'Terms of Service for Nexolance digital agency.',
};

export default function TermsPage() {
    return (
        <Container className="py-5">
            <h1 className="mb-4">Terms of Service</h1>
            <p>Last Updated: {new Date().toLocaleDateString()}</p>
            <h2>1. Acceptance of Terms</h2>
            <p>By accessing or using our website, you agree to be bound by these Terms of Service.</p>
            <h2>2. Use of Services</h2>
            <p>You agree to use our services only for lawful purposes.</p>
            <h2>3. Intellectual Property</h2>
            <p>The content on this website is the property of Nexolance.</p>
        </Container>
    );
}
