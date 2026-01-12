import Link from 'next/link';
import { LOCATIONS } from '@/data/constants';
import { ArrowRight, MapPin } from 'lucide-react';
import OrganizationSchema from '@/components/seo/OrganizationSchema';
import { generateSmartMetadata } from '@/lib/seo-config';
import { Metadata } from 'next';
import { Container, Row, Col, Badge } from 'react-bootstrap';

export async function generateMetadata(): Promise<Metadata> {
    return generateSmartMetadata({ path: '/kansas' });
}

export default function KansasPage() {
    return (
        <>
            <OrganizationSchema />
            <section className="bg-dark text-white py-5 py-lg-10 position-relative overflow-hidden">

                <div className="hero-grid"></div>
                <Container className="position-relative z-1 text-center">
                    <Badge pill bg="primary" className="bg-opacity-10 text-primary border border-primary border-opacity-20 py-2 px-3 mb-4">
                        <MapPin className="me-2" size={18} />
                        Serving 100% of Kansas
                    </Badge>
                    <h1 className="display-3 fw-extrabold mb-4">
                        Kansas <span className="text-primary">Growth Engine</span>
                    </h1>
                    <p className="lead text-secondary opacity-75 max-w-2xl mx-auto mb-5">
                        Select your service needs or explore our local impact across the state.
                    </p>

                    <div className="d-flex flex-wrap justify-content-center gap-3">
                        <Link href="/kansas/locations" className="btn btn-primary btn-lg px-5 py-3 fw-bold rounded-3">
                            Browse by City <ArrowRight className="ms-2" size={20} />
                        </Link>
                        <Link href="/kansas/services" className="btn btn-outline-light btn-lg px-5 py-3 fw-bold rounded-3">
                            Browse by Service
                        </Link>
                    </div>
                </Container>
            </section>

            <section className="py-5 py-lg-10 bg-white">
                <Container>
                    <h2 className="display-6 fw-bold text-center text-dark mb-5">Our Regional Presence</h2>
                    <Row className="g-3 justify-content-center">
                        {LOCATIONS.map((city) => (
                            <Col key={city.slug} xs={6} md={4} lg={3}>
                                <Link href={`/kansas/locations`} className="text-decoration-none">
                                    <div className="p-4 bg-light rounded-4 text-center border border-transparent location-card transition-all">
                                        <h3 className="fw-bold text-dark mb-1 h5">{city.name}</h3>
                                        <p className="text-muted small mb-0">{city.zipCodes[0]}</p>
                                    </div>
                                </Link>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>


        </>
    );
}
