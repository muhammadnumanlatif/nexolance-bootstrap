import { LOCATIONS } from '@/data/constants';
import { notFound } from 'next/navigation';
import { generateSmartMetadata } from '@/lib/seo-config';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { MapPin, Globe, Award, Users } from 'lucide-react';
import { Metadata } from 'next';

export async function generateStaticParams() {
    return LOCATIONS.map((loc) => ({
        city: loc.slug,
    }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
    const { city: citySlug } = await params;
    const city = LOCATIONS.find(c => c.slug === citySlug);
    if (!city) return { title: 'Not Found' };
    return generateSmartMetadata({ city });
}

export default async function CityProfilePage({ params }: { params: Promise<{ city: string }> }) {
    const { city: citySlug } = await params;
    const city = LOCATIONS.find(c => c.slug === citySlug);
    if (!city) notFound();

    return (
        <div className="bg-white">
            <section className="bg-dark text-white py-5 py-lg-10 position-relative">
                <Container className="text-center position-relative z-1">
                    <Badge bg="primary" pill className="mb-4 px-3 py-2">
                        <MapPin className="me-2" size={16} />
                        Market Analysis: {city.name}
                    </Badge>
                    <h1 className="display-3 fw-bold mb-4">{city.name} Market Profile</h1>
                    <p className="lead text-secondary opacity-75 max-w-2xl mx-auto">
                        In-depth competitive landscape and growth potential for businesses in {city.name}, Kansas.
                    </p>
                </Container>
            </section>

            <section className="py-5 py-lg-10">
                <Container>
                    <Row className="g-4">
                        <Col md={4}>
                            <div className="p-4 border rounded-4 h-100 bg-light">
                                <Users className="text-primary mb-3" size={32} />
                                <h3 className="h5 fw-bold">Demographics</h3>
                                <p className="text-muted small">Targeting the high-intent segments in {city.zipCodes.join(', ')}.</p>
                            </div>
                        </Col>
                        <Col md={4}>
                            <div className="p-4 border rounded-4 h-100 bg-light">
                                <Globe className="text-success mb-3" size={32} />
                                <h3 className="h5 fw-bold">Market Reach</h3>
                                <p className="text-muted small">Dominate search results across {city.landmarks.join(' and ')}.</p>
                            </div>
                        </Col>
                        <Col md={4}>
                            <div className="p-4 border rounded-4 h-100 bg-light">
                                <Award className="text-warning mb-3" size={32} />
                                <h3 className="h5 fw-bold">Growth Multiplier</h3>
                                <p className="text-muted small">Current business environment supports a {city.multiplier}x digital ROI factor.</p>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>
        </div>
    );
}
