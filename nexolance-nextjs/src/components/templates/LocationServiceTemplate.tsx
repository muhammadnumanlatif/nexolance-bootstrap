'use client';

import React from 'react';
import Link from 'next/link';
import { City } from '@/data/cities';
import { Service } from '@/data/services';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import { generateServiceIntro, generateWhyChooseUs, generateLocalAreaContent, generateFAQs } from '@/lib/content-generator';

interface LocationServiceTemplateProps {
    cityData: City;
    serviceData: Service;
}

export default function LocationServiceTemplate({
    cityData,
    serviceData,
}: LocationServiceTemplateProps) {
    const introContent = generateServiceIntro(cityData, serviceData);
    const whyChooseUsContent = generateWhyChooseUs(cityData, serviceData);
    const localAreaContent = generateLocalAreaContent(cityData);
    const faqs = generateFAQs(cityData, serviceData.name);

    return (
        <>
            <Breadcrumbs
                items={[
                    { name: 'Home', url: '/' },
                    { name: 'Kansas', url: '/' },
                    { name: cityData.name, url: `/kansas/${cityData.slug}` },
                    { name: serviceData.name, url: `/kansas/${cityData.slug}/${serviceData.slug}` },
                ]}
            />

            {/* 1. HERO SECTION (Above the fold) */}
            <section className="hero-section bg-dark text-white py-5">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-7 mb-5 mb-lg-0">
                            <h1 className="display-4 fw-bold mb-3">{serviceData.name} in {cityData.name}, Kansas</h1>
                            <p className="lead mb-4 text-light-50">
                                {serviceData.shortDescription} Specifically designed for {cityData.name} businesses.
                            </p>
                            <p className="mb-4 text-light-50">
                                Stop losing customers to competitors. Our data-driven {serviceData.name.toLowerCase()} strategies help you dominate local search results and drive measurable revenue growth.
                            </p>

                            <div className="hero-stats d-flex gap-4 mt-4 text-white">
                                <div className="stat-item border-start border-primary border-4 ps-3">
                                    <div className="h3 fw-bold mb-0">98%</div>
                                    <small>Client Retention</small>
                                </div>
                                <div className="stat-item border-start border-primary border-4 ps-3">
                                    <div className="h3 fw-bold mb-0">40%</div>
                                    <small>Avg. Traffic Increase</small>
                                </div>
                                <div className="stat-item border-start border-primary border-4 ps-3">
                                    <div className="h3 fw-bold mb-0">50+</div>
                                    <small>Kansas Clients</small>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-5">
                            <div className="card border-0 shadow-lg">
                                <div className="card-body p-4 bg-white text-dark">
                                    <h3 className="card-title h4 fw-bold mb-3">Get Your Free Consultation</h3>
                                    <p className="card-text small text-muted mb-4">No obligation. 100% free analysis.</p>
                                    <form action="https://formspree.io/f/mjggbdbp" method="POST">
                                        <div className="mb-3">
                                            <input type="text" className="form-control" name="name" placeholder="Full Name" required />
                                        </div>
                                        <div className="mb-3">
                                            <input type="email" className="form-control" name="email" placeholder="Email Address" required />
                                        </div>
                                        <div className="mb-3">
                                            <input type="tel" className="form-control" name="phone" placeholder="Phone Number" required />
                                        </div>
                                        <div className="mb-3">
                                            <input type="text" className="form-control" name="website" placeholder="Company Website" />
                                        </div>
                                        <div className="d-grid">
                                            <button type="submit" className="btn btn-primary btn-lg">
                                                Get Free Analysis
                                            </button>
                                        </div>
                                        <p className="text-center mt-3 mb-0">
                                            <small className="text-muted">⚡ Fast response within 24 hours</small>
                                        </p>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. INTRODUCTION SECTION */}
            <section className="content-section py-5">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-10 mx-auto" dangerouslySetInnerHTML={{ __html: introContent }} />
                    </div>
                </div>
            </section>

            {/* 3. WHY CHOOSE US SECTION */}
            <section className="why-choose-section bg-light py-5">
                <div className="container">
                    <h2 className="text-center mb-5 fw-bold">Why {cityData.name} Businesses Choose Nexolance</h2>
                    <div dangerouslySetInnerHTML={{ __html: whyChooseUsContent }} />
                </div>
            </section>

            {/* 4. SERVICE OFFERINGS SECTION */}
            <section className="whats-included-section py-5">
                <div className="container">
                    <h2 className="text-center mb-5 fw-bold">Our {serviceData.name} Includes</h2>
                    <div className="row">
                        {serviceData.process.map((step, index) => (
                            <div key={index} className="col-lg-6 mb-4">
                                <div className="d-flex">
                                    <div className="flex-shrink-0 me-3">
                                        <i className="bi bi-check-circle-fill text-primary h4"></i>
                                    </div>
                                    <div>
                                        <h4 className="h5 fw-bold">{step}</h4>
                                        <p className="text-muted">Comprehensive implementation of {step.toLowerCase()} strategies tailored for the {cityData.name} market to ensure maximum effectiveness.</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. Benefits Section */}
            <section className="benefits-section bg-dark text-white py-5">
                <div className="container">
                    <h2 className="text-center mb-5 fw-bold">Benefits for Your {cityData.name} Business</h2>
                    <div className="row g-4">
                        {serviceData.benefits.map((benefit, index) => (
                            <div key={index} className="col-md-6 col-lg-3">
                                <div className="card h-100 bg-secondary border-0">
                                    <div className="card-body text-center p-4">
                                        <div className="display-4 text-primary mb-3">
                                            <i className="bi bi-graph-up"></i>
                                        </div>
                                        <h4 className="h5 card-title text-white">{benefit}</h4>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 7. LOCAL AREA SECTION */}
            <section className="local-area-section bg-light py-5">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8 mx-auto text-center" dangerouslySetInnerHTML={{ __html: localAreaContent }} />
                    </div>
                </div>
            </section>

            {/* 8. FAQ SECTION */}
            <section className="faq-section py-5">
                <div className="container">
                    <h2 className="text-center mb-5 fw-bold">Frequently Asked Questions</h2>
                    <div className="row justify-content-center">
                        <div className="col-lg-8">
                            <div className="accordion" id="faqAccordion">
                                {faqs.map((faq, index) => (
                                    <div className="accordion-item mb-3 border rounded shadow-sm" key={index}>
                                        <h3 className="accordion-header" id={`heading${index}`}>
                                            <button className="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target={`#collapse${index}`} aria-expanded="false" aria-controls={`collapse${index}`}>
                                                {faq.question}
                                            </button>
                                        </h3>
                                        <div id={`collapse${index}`} className="accordion-collapse collapse" aria-labelledby={`heading${index}`} data-bs-parent="#faqAccordion">
                                            <div className="accordion-body text-muted">
                                                {faq.answer}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 10. FINAL CTA SECTION */}
            <section className="final-cta-section py-5 bg-primary text-white text-center">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-8">
                            <h2 className="fw-bold mb-4">Ready to Grow Your {cityData.name} Business?</h2>
                            <p className="lead mb-4">Don't let competitors take your customers. Get a custom {serviceData.name.toLowerCase()} strategy explicitly built for the {cityData.name} market.</p>
                            <div className="d-flex justify-content-center gap-3">
                                <Link href="/contact" className="btn btn-light btn-lg fw-bold px-5">Get Free Consultation</Link>
                                <a href="tel:5551234567" className="btn btn-outline-light btn-lg fw-bold px-5">Call Now</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
