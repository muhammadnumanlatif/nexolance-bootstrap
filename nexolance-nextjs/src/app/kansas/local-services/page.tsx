import { LOCATIONS, INDUSTRIES } from '@/data/constants';
import Link from 'next/link';
import { Metadata } from 'next';
import { Row, Col, Card } from 'react-bootstrap';
import StandardPage from '@/components/layout/StandardPage';

export async function generateMetadata(): Promise<Metadata> {
    return {
        title: `Local Industry SEO in Kansas | Growing ${INDUSTRIES.length} Unique Niches`,
        description: `Specialized SEO growth strategies for ${INDUSTRIES[0].name}, ${INDUSTRIES[1].name}, and other key sectors across ${LOCATIONS.length} Kansas cities.`,
    };
}

export default function LocalServicesIndex() {
    return (
        <StandardPage service="local-services">
            <h2 className="display-4 fw-bold mb-5 text-center text-dark">Local Industry Solutions</h2>
            <Row className="g-4">
                {LOCATIONS.map(city => (
                    <Col key={city.slug} md={6} lg={4}>
                        <Link key={city.slug} href={`/kansas/local-services/${city.slug}`} className="text-decoration-none">
                            <Card className="p-4 border shadow-sm hover-shadow transition-all h-100">
                                <h2 className="h4 fw-bold text-dark mb-1">{city.name} Industries</h2>
                                <p className="text-muted small mb-0">View specialized niches in {city.name}</p>
                            </Card>
                        </Link>
                    </Col>
                ))}
            </Row>
        </StandardPage>
    );
}
