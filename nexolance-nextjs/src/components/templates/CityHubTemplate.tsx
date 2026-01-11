'use client';

import React from 'react';
import Link from 'next/link';
import { City } from '@/data/cities';
import { services } from '@/data/services'; // Ensure this export exists or use getAllServices
import Breadcrumbs from '@/components/layout/Breadcrumbs';

interface CityHubTemplateProps {
    cityData: City;
}

export default function CityHubTemplate({ cityData }: CityHubTemplateProps) {
    return (
        <>
            <Breadcrumbs
                items={[
                    { name: 'Home', url: '/' },
                    { name: 'Kansas', url: '/' },
                    { name: cityData.name, url: `/kansas/${cityData.slug}` },
                ]}
            />

            {/* Hero Section */}
            <section className="hero-section bg-dark text-white py-5">
                <div className="container text-center">
                    <h1 className="display-4 fw-bold mb-3">Digital Marketing in {cityData.name}, Kansas</h1>
                    <p className="lead mb-4 text-light-50 mx-auto" style={{ maxWidth: '800px' }}>
                        {cityData.description} Helping {cityData.name} businesses grow with data-driven SEO and web design strategies.
                    </p>
                    <div className="d-flex justify-content-center gap-3">
                        <Link href="/contact" className="btn btn-primary btn-lg fw-bold px-5">Get Free Audit</Link>
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-5">
                <div className="container">
                    <h2 className="text-center mb-5 fw-bold">Our Services in {cityData.name}</h2>
                    <div className="row g-4">
                        {services.map((service, index) => (
                            <div key={index} className="col-md-6 col-lg-4">
                                <Link href={`/kansas/${cityData.slug}/${service.slug}`} className="text-decoration-none">
                                    <div className="card h-100 border-0 shadow-sm hover-shadow transition-all">
                                        <div className="card-body p-4">
                                            <div className="icon-wrapper mb-3 text-primary display-6">
                                                <i className="bi bi-rocket-takeoff"></i>
                                            </div>
                                            <h3 className="h5 fw-bold text-dark">{service.name}</h3>
                                            <p className="text-muted small mb-0">{service.shortDescription}</p>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Local Information */}
            <section className="bg-light py-5">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8 mx-auto">
                            <h2 className="fw-bold mb-4 text-center">About {cityData.name}</h2>
                            <div className="bg-white p-4 rounded shadow-sm">
                                <h4 className="h6 fw-bold text-uppercase text-muted mb-3">Local Market Intelligence</h4>
                                <ul className="list-unstyled mb-0">
                                    {cityData.localFacts.map((fact, index) => (
                                        <li key={index} className="mb-2 d-flex align-items-start">
                                            <i className="bi bi-geo-alt-fill text-primary me-2 mt-1"></i>
                                            <span>{fact}</span>
                                        </li>
                                    ))}
                                </ul>
                                <hr className="my-4" />
                                <h4 className="h6 fw-bold text-uppercase text-muted mb-3">Nearby Areas Served</h4>
                                <div className="d-flex flex-wrap gap-2">
                                    {cityData.nearbyCities.map((neighborhood, idx) => (
                                        <span key={idx} className="badge bg-secondary">{neighborhood}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-5 bg-primary text-white text-center">
                <div className="container">
                    <h2 className="fw-bold mb-4">Partner with {cityData.name}'s Top Agency</h2>
                    <p className="lead mb-4">Ready to dominate your local market? Let's talk strategy.</p>
                    <Link href="/contact" className="btn btn-light btn-lg fw-bold px-5">Get Started</Link>
                </div>
            </section>
        </>
    );
}
