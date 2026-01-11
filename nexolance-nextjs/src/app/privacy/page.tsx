
import { Container } from 'react-bootstrap';

export const metadata = {
    title: 'Privacy Policy | Nexolance',
    description: 'Privacy Policy for Nexolance digital agency.',
};

export default function PrivacyPage() {
    return (
        <Container className="py-5">
            <h1 className="mb-4">Privacy Policy</h1>
            <p>Last Updated: {new Date().toLocaleDateString()}</p>
            <h2>1. Information We Collect</h2>
            <p>We collect information you provide directly to us, such as when you fill out a form or communicate with us.</p>
            <h2>2. How We Use Information</h2>
            <p>We use the information we collect to provide, maintain, and improve our services.</p>
            <h2>3. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us.</p>
        </Container>
    );
}
