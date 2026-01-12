import Link from 'next/link';
import { LOCATIONS } from '@/data/constants';
import { MapPin } from 'lucide-react';
import { Metadata } from 'next';
import { Row, Col, Card } from 'react-bootstrap';
import { generateSmartMetadata } from '@/lib/seo-config';
import StandardPage from '@/components/layout/StandardPage';

export async function generateMetadata(): Promise<Metadata> {
    return generateSmartMetadata({ path: '/kansas/locations' });
}

export default function LocationsIndexPage() {
    return (
        <StandardPage>
            <h2 className="display-4 fw-bold mb-5 text-center text-dark">Service Locations</h2>
            <Row className="g-4">
                {LOCATIONS.map((city) => (
                    <Col key={city.slug} md={6} lg={4} xl={3}>
                        <Card className="h-100 border-0 shadow-sm p-4 hover-lift">
                            <div className="d-flex align-items-center gap-3 mb-4">
                                <div className="p-2 bg-primary bg-opacity-10 rounded-3 text-primary">
                                    <MapPin size={24} />
                                </div>
                                <h3 className="h5 fw-bold text-dark mb-0">{city.name}</h3>
                            </div>

                            <div className="list-group list-group-flush mb-4">
                                <Link href={`/kansas/seo-services/${city.slug}`} className="list-group-item list-group-item-action border-0 px-0 py-2 text-muted small hover-primary transition-all">
                                    SEO Services
                                </Link>
                                <Link href={`/kansas/local-services/${city.slug}`} className="list-group-item list-group-item-action border-0 px-0 py-2 text-muted small hover-success transition-all">
                                    Industry Solutions
                                </Link>
                                <Link href={`/kansas/web-design/${city.slug}`} className="list-group-item list-group-item-action border-0 px-0 py-2 text-muted small hover-danger transition-all">
                                    Web Design
                                </Link>
                            </div>

                            <Link href={`/locations/${city.slug}`} className="btn btn-light w-100 fw-bold py-2 mt-auto">
                                View Market Profile
                            </Link>
                        </Card>
                    </Col>
                ))}
            </Row>
        </StandardPage>
    );
}
