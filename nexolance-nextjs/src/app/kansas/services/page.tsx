import Link from 'next/link';
import { SERVICES } from '@/data/constants';
import { ArrowRight } from 'lucide-react';
import { Metadata } from 'next';
import { Container, Row, Col, Card } from 'react-bootstrap';

export async function generateMetadata(): Promise<Metadata> {
    return {
        title: `Digital Marketing Services | ${SERVICES.length} Specialized Solutions for Kansas`,
        description: `Explore our comprehensive suite of ${SERVICES.map(s => s.name).join(', ')} services available throughout Kansas.`,
    };
}

export default function ServicesIndexPage() {
    return (
        <div className="bg-white">
            <section className="py-5 py-lg-10 bg-light border-bottom">

                <Container className="text-center">
                    <h1 className="display-4 fw-extrabold text-dark mb-4">Our Services</h1>
                    <p className="lead text-muted max-w-2xl mx-auto">
                        Data-driven strategies tailored for Kansas businesses. Choose a specialized service to learn more.
                    </p>
                </Container>
            </section>

            <section className="py-5 py-lg-10">
                <Container>
                    <Row className="g-4 justify-content-center">
                        <Col md={6} lg={5}>
                            <Link href="/kansas/seo-services" className="text-decoration-none">
                                <Card className="p-4 p-md-5 rounded-4 border-2 h-100 hover-shadow transition-all border-primary-subtle">
                                    <div className="d-flex align-items-center justify-content-between mb-3">
                                        <h2 className="display-6 fw-bold text-dark mb-0 h4">SEO Services</h2>
                                        <ArrowRight className="text-primary" />
                                    </div>
                                    <p className="text-muted mb-0">Rank #1 on Google across Kansas cities.</p>
                                </Card>
                            </Link>
                        </Col>

                        <Col md={6} lg={5}>
                            <Link href="/kansas/local-services" className="text-decoration-none">
                                <Card className="p-4 p-md-5 rounded-4 border-2 h-100 hover-shadow transition-all border-success-subtle">
                                    <div className="d-flex align-items-center justify-content-between mb-3">
                                        <h2 className="display-6 fw-bold text-dark mb-0 h4">Local Services SEO</h2>
                                        <ArrowRight className="text-success" />
                                    </div>
                                    <p className="text-muted mb-0">Industry-specific growth for niche markets.</p>
                                </Card>
                            </Link>
                        </Col>

                        <Col md={6} lg={5}>
                            <Link href="/kansas/ecommerce-services" className="text-decoration-none">
                                <Card className="p-4 p-md-5 rounded-4 border-2 h-100 hover-shadow transition-all border-info-subtle">
                                    <div className="d-flex align-items-center justify-content-between mb-3">
                                        <h2 className="display-6 fw-bold text-dark mb-0 h4">Ecommerce SEO</h2>
                                        <ArrowRight className="text-info" />
                                    </div>
                                    <p className="text-muted mb-0">Drive sales for your online store.</p>
                                </Card>
                            </Link>
                        </Col>

                        <Col md={6} lg={5}>
                            <Link href="/kansas/web-design" className="text-decoration-none">
                                <Card className="p-4 p-md-5 rounded-4 border-2 h-100 hover-shadow transition-all border-danger-subtle">
                                    <div className="d-flex align-items-center justify-content-between mb-3">
                                        <h2 className="display-6 fw-bold text-dark mb-0 h4">Web Design</h2>
                                        <ArrowRight className="text-danger" />
                                    </div>
                                    <p className="text-muted mb-0">High-converting websites optimized for speed.</p>
                                </Card>
                            </Link>
                        </Col>
                    </Row>
                </Container>
            </section>


        </div>
    );
}
