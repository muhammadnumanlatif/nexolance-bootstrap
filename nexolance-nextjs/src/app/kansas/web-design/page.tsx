import { LOCATIONS } from '@/data/constants';
import Link from 'next/link';
import { Metadata } from 'next';
import { Row, Col, Card } from 'react-bootstrap';
import StandardPage from '@/components/layout/StandardPage';

export async function generateMetadata(): Promise<Metadata> {
    return {
        title: `Kansas Web Design Agency | Serving all ${LOCATIONS.length} Major Hubs`,
        description: `High-performance, mobile-first web design services for businesses in ${LOCATIONS.map(c => c.name).slice(0, 4).join(', ')} and surrounding Kansas areas.`,
    };
}

export default function WebDesignIndex() {
    return (
        <StandardPage service="web-design">
            <h2 className="display-4 fw-bold mb-5 text-center text-dark">Kansas Web Design Agency</h2>
            <Row className="g-4">
                {LOCATIONS.map(city => (
                    <Col key={city.slug} md={6} lg={4}>
                        <Link key={city.slug} href={`/kansas/web-design/${city.slug}`} className="text-decoration-none">
                            <Card className="p-4 border shadow-sm hover-shadow transition-all h-100">
                                <h2 className="h4 fw-bold text-dark mb-1">{city.name} Web Design</h2>
                                <p className="text-muted small mb-0">Build your digital presence in {city.name}</p>
                            </Card>
                        </Link>
                    </Col>
                ))}
            </Row>
        </StandardPage>
    );
}
