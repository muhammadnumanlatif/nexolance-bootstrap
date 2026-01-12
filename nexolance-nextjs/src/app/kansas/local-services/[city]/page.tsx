import { LOCATIONS, INDUSTRIES } from '@/data/constants';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container, Row, Col, Card } from 'react-bootstrap';

export async function generateStaticParams() {
    return LOCATIONS.map((loc) => ({
        city: loc.slug,
    }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }) {
    const { city: citySlug } = await params;
    const city = LOCATIONS.find(c => c.slug === citySlug);
    if (!city) return { title: 'Not Found' };
    return {
        title: `Industries We Serve in ${city.name} | Nexolance`,
        description: `Specialized digital marketing for industries in ${city.name}, KS.`
    };
}

export default async function CityIndustriesIndex({ params }: { params: Promise<{ city: string }> }) {
    const { city: citySlug } = await params;
    const city = LOCATIONS.find(c => c.slug === citySlug);
    if (!city) notFound();

    return (
        <Container className="py-5 py-lg-10">

            <h1 className="display-4 fw-bold mb-4 text-center">{city.name} Industry Specialists</h1>
            <p className="lead text-center mb-5 text-muted">Select your industry to see our specialized strategy for {city.name}.</p>

            <Row className="g-4">
                {INDUSTRIES.map(industry => (
                    <Col key={industry.slug} md={6} lg={4}>
                        <Link
                            key={industry.slug}
                            href={`/kansas/local-services/${city.slug}/${industry.slug}`}
                            className="text-decoration-none"
                        >
                            <Card className="p-4 border rounded-4 shadow-sm hover-shadow transition-all bg-white h-100">
                                <div className="d-flex align-items-center gap-3 mb-2">
                                    <industry.icon className="text-success" size={24} />
                                    <h2 className="h5 fw-bold text-dark mb-0">{industry.name}</h2>
                                </div>
                                <p className="text-muted small mb-0">Growth Strategy for {city.name}</p>
                            </Card>
                        </Link>
                    </Col>
                ))}
            </Row>


        </Container>
    );
}
