import { LOCATIONS } from '@/data/constants';
import Link from 'next/link';
import { Metadata } from 'next';
import { Row, Col, Card } from 'react-bootstrap';
import StandardPage from '@/components/layout/StandardPage';

export async function generateMetadata(): Promise<Metadata> {
    return {
        title: `Kansas SEO Services | Rank #1 in ${LOCATIONS.length} Major Cities`,
        description: `Specialized SEO strategies for local dominance in ${LOCATIONS.map(c => c.name).slice(0, 3).join(', ')} and beyond. Select your city to get started.`,
    };
}

export default function SeoServicesIndex() {
    return (
        <StandardPage service="seo-services">
            <h2 className="display-4 fw-bold mb-5 text-center text-dark">Kansas SEO Services Locations</h2>
            <Row className="g-4">
                {LOCATIONS.map(city => (
                    <Col key={city.slug} md={6} lg={4}>
                        <Link key={city.slug} href={`/kansas/seo-services/${city.slug}`} className="text-decoration-none">
                            <Card className="p-4 border shadow-sm hover-shadow transition-all h-100">
                                <h2 className="h4 fw-bold text-dark mb-1">{city.name} SEO</h2>
                                <p className="text-muted small mb-0">Rank #1 in {city.name}</p>
                            </Card>
                        </Link>
                    </Col>
                ))}
            </Row>
        </StandardPage>
    );
}
