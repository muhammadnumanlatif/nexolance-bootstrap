'use client';

import React from 'react';
import Link from 'next/link';
import { City } from '@/data/cities';
import { Industry } from '@/data/industries';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import { generateIndustrySpecificContent, generateWhyChooseUs, generateLocalAreaContent, generateFAQs } from '@/lib/content-generator';

interface LocationIndustryTemplateProps {
    cityData: City;
    industryData: Industry;
}

export default function LocationIndustryTemplate({
    cityData,
    industryData,
}: LocationIndustryTemplateProps) {
    const industrySpecificContent = generateIndustrySpecificContent(cityData, industryData);
    const whyChooseUsContent = generateWhyChooseUs(cityData, { name: 'Local SEO', slug: 'local-seo' } as any);
    const localAreaContent = generateLocalAreaContent(cityData);
    const faqs = generateFAQs(cityData, industryData.name);

    return (
        <>
            <Breadcrumbs
                items={[
                    { name: 'Home', url: '/' },
                    { name: 'Kansas', url: '/' },
                    { name: cityData.name, url: `/kansas/${cityData.slug}` },
                    { name: 'Local SEO', url: `/kansas/${cityData.slug}/local-seo` },
                    { name: industryData.name, url: `/kansas/${cityData.slug}/local-seo/${industryData.slug}` },
                ]}
            />

            {/* 1. HERO SECTION */}
            <section className="hero-section bg-dark text-white py-5">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-7 mb-5 mb-lg-0">
                            <h1 className="display-4 fw-bold mb-3">Local SEO for {industryData.name} in {cityData.name}, KS</h1>
                            <p className="lead mb-4 text-light-50">
                                {industryData.shortDescription} Specialized marketing strategies for {cityData.name} {industryData.name.toLowerCase()} businesses.
                            </p>
                            <p className="mb-4 text-light-50">
                                Attract more high-value clients and dominate the local pack in {cityData.name}. We help you outrank competitors and fill your pipeline.
                            </p>
                            <div className="d-flex flex-wrap gap-2 mt-4">
                                {industryData.keyServices.slice(0, 3).map((service, idx) => (
                                    <span key={idx} className="badge bg-primary fs-6 fw-normal px-3 py-2">{service}</span>
                                ))}
                            </div>
                        </div>

                        <div className="col-lg-5">
                            <div className="card border-0 shadow-lg">
                                <div className="card-body p-4 bg-white text-dark">
                                    <h3 className="card-title h4 fw-bold mb-3">Get Your {industryData.name} Growth Plan</h3>
                                    <p className="card-text small text-muted mb-4">100% Free Strategy Session. No Commitments.</p>
                                    <form action="https://formspree.io/f/mjggbdbp" method="POST">
                                        <div className="mb-3">
                                            <input type="text" className="form-control" name="name" placeholder="Practice/Business Name" required />
                                        </div>
                                        <div className="mb-3">
                                            <input type="email" className="form-control" name="email" placeholder="Email Address" required />
                                        </div>
                                        <div className="mb-3">
                                            <input type="tel" className="form-control" name="phone" placeholder="Phone Number" required />
                                        </div>
                                        <div className="d-grid">
                                            <button type="submit" className="btn btn-primary btn-lg">
                                                Get Free Strategy
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. INTRO & CHALLENGES SECTION */}
            <section className="content-section py-5">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-10 mx-auto" dangerouslySetInnerHTML={{ __html: industrySpecificContent }} />
                    </div>
                </div>
            </section>

            {/* 3. WHY CHOOSE US (Reusing components for consistency) */}
            <section className="why-choose-section bg-light py-5">
                <div className="container">
                    <h2 className="text-center mb-5 fw-bold">Why {cityData.name} {industryData.name} Providers Trust Us</h2>
                    <div dangerouslySetInnerHTML={{ __html: whyChooseUsContent }} />
                </div>
            </section>

            {/* 4. LOCAL AREA */}
            <section className="local-area-section py-5">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8 mx-auto text-center" dangerouslySetInnerHTML={{ __html: localAreaContent }} />
                    </div>
                </div>
            </section>

            {/* 5. FAQs */}
            <section className="faq-section bg-light py-5">
                <div className="container">
                    <h2 className="text-center mb-5 fw-bold">{industryData.name} Marketing FAQs</h2>
                    <div className="row justify-content-center">
                        <div className="col-lg-8">
                            <div className="accordion" id="faqIndustryAccordion">
                                {faqs.map((faq, index) => (
                                    <div className="accordion-item mb-3 border rounded shadow-sm" key={index}>
                                        <h3 className="accordion-header" id={`heading${index}`}>
                                            <button className="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target={`#collapse${index}`} aria-expanded="false" aria-controls={`collapse${index}`}>
                                                {faq.question}
                                            </button>
                                        </h3>
                                        <div id={`collapse${index}`} className="accordion-collapse collapse" aria-labelledby={`heading${index}`} data-bs-parent="#faqIndustryAccordion">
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

            {/* 6. CTA */}
            <section className="final-cta-section py-5 bg-dark text-white text-center">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-8">
                            <h2 className="fw-bold mb-4">Dominate the {industryData.name} Market in {cityData.name}</h2>
                            <p className="lead mb-4">Stop relying on referrals alone. Build a predictable client generation machine.</p>
                            <Link href="/contact" className="btn btn-primary btn-lg fw-bold px-5">Get Your Growth Plan</Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
