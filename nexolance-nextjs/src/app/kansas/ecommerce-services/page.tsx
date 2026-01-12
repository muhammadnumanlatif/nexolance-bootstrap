import { LOCATIONS } from '@/data/constants';
import Link from 'next/link';
import { Metadata } from 'next';
import { Row, Col, Card } from 'react-bootstrap';
import StandardPage from '@/components/layout/StandardPage';

export async function generateMetadata(): Promise<Metadata> {
    return {
        title: `Kansas Ecommerce SEO Experts | Serving ${LOCATIONS.length}+ Cities`,
        description: `Specialized Ecommerce SEO strategies for Kansas brands in ${LOCATIONS[0].name}, ${LOCATIONS[1].name}, and ${LOCATIONS.length - 2} other major hubs.`,
    };
}

export default function EcommerceServicesIndex() {
    return (
        <StandardPage service="ecommerce-services">
            <h2 className="display-4 fw-bold mb-5 text-center text-dark">Kansas Ecommerce Solutions</h2>
            <Row className="g-4">
                {LOCATIONS.map(city => (
                    <Col key={city.slug} md={6} lg={4}>
                        <Link key={city.slug} href={`/kansas/ecommerce-services/${city.slug}`} className="text-decoration-none">
                            <Card className="p-4 border shadow-sm hover-shadow transition-all h-100">
                                <h2 className="h4 fw-bold text-dark mb-1">{city.name} Ecommerce</h2>
                                <p className="text-muted small mb-0">Scale your brand in {city.name}</p>
                            </Card>
                        </Link>
                    </Col>
                ))}
            </Row>
        </StandardPage>
    );
}
