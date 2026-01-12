'use client';

import dynamic from 'next/dynamic';
import { Suspense, useState, useEffect } from 'react';
import { generatePageContent } from '@/lib/content-engine';
import { LOCATIONS, SERVICES, INDUSTRIES } from '@/data/constants';
import JsonLd from '@/components/seo/JsonLd';
import { generateLocalBusinessSchema, generateServiceSchema, generateFAQSchema, generateBreadcrumbSchema } from '@/lib/schema-generator';
import { StandardPageSkeleton } from '@/components/ui/Skeleton';

// Dynamic imports for bundle optimization (Enhancement 2: Performance)
const PageHero = dynamic(() => import('@/components/sections/PageHero'), { ssr: true });
const Introduction = dynamic(() => import('@/components/sections/Introduction'), { ssr: true });
const WhyChooseUs = dynamic(() => import('@/components/sections/WhyChooseUs'), { ssr: true });
const ServiceDetails = dynamic(() => import('@/components/sections/ServiceDetails'), { ssr: true });
const Benefits = dynamic(() => import('@/components/sections/Benefits'), { ssr: true });
const Process = dynamic(() => import('@/components/sections/Process'), { ssr: true });
const LocalArea = dynamic(() => import('@/components/sections/LocalInfo'), { ssr: true });
const IndustriesServed = dynamic(() => import('@/components/sections/IndustriesServed'), { ssr: true });
const FAQ = dynamic(() => import('@/components/sections/FAQ'), { ssr: true });
const FinalCTA = dynamic(() => import('@/components/sections/FinalCTA'), { ssr: true });
const GrowthSimulator = dynamic(() => import('@/components/calculator/GrowthSimulator'), { ssr: false });
const ExitIntentModal = dynamic(() => import('@/components/modals/ExitIntentModal'), { ssr: false });

interface StandardPageProps {
    city?: any;
    service?: any;
    industry?: any;
    children?: React.ReactNode;
}

export default function StandardPage({ city: cityProp, service: serviceProp, industry: industryProp, children }: StandardPageProps) {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const city = typeof cityProp === 'string'
        ? LOCATIONS.find(l => l.slug === cityProp)
        : (cityProp?.slug ? LOCATIONS.find(l => l.slug === cityProp.slug) : cityProp);

    const service = typeof serviceProp === 'string'
        ? SERVICES.find(s => s.slug === serviceProp)
        : (serviceProp?.slug ? SERVICES.find(s => s.slug === serviceProp.slug) : serviceProp);

    const industry = typeof industryProp === 'string'
        ? INDUSTRIES.find(i => i.slug === industryProp)
        : (industryProp?.slug ? INDUSTRIES.find(i => i.slug === industryProp.slug) : industryProp);

    const content = generatePageContent(city, service, industry);

    // Schema Generation
    const schemas = [];
    if (city) schemas.push(generateLocalBusinessSchema(city));
    if (service) schemas.push(generateServiceSchema(service, city));
    if (content.faq?.items) schemas.push(generateFAQSchema(content.faq.items));

    // Breadcrumbs
    const breadcrumbItems = [{ name: 'Home', item: '/' }];
    if (service) breadcrumbItems.push({ name: service.name, item: `/kansas/${service.slug}` });
    if (city) breadcrumbItems.push({ name: city.name, item: `/kansas/seo-services/${city.slug}` });
    schemas.push(generateBreadcrumbSchema(breadcrumbItems));

    // Performance Optimization: Render skeleton during hydration if needed
    if (!isMounted) return <StandardPageSkeleton />;

    return (
        <div className="standard-page">
            {schemas.map((s, i) => <JsonLd key={i} schema={s} />)}
            <ExitIntentModal />

            <Suspense fallback={<StandardPageSkeleton />}>
                <PageHero {...content.hero} />

                <Introduction {...content.introduction} />

                <WhyChooseUs {...content.whyChooseUs} />

                {children && (
                    <section className="py-5 bg-white border-top border-bottom">
                        <div className="container">
                            {children}
                        </div>
                    </section>
                )}

                <ServiceDetails {...content.serviceDetails} />

                <Benefits {...content.benefits} />

                <section id="roi-calculator" className="py-5 py-lg-18 bg-light border-top border-bottom position-relative overflow-hidden">
                    <div className="position-absolute top-0 end-0 p-5 mt-5 opacity-5">
                        <div className="display-1 fw-black text-primary">CALCULATE</div>
                    </div>
                    <div className="container position-relative z-1">
                        <div className="text-center mb-5 mb-lg-12">
                            <div className="d-inline-flex align-items-center gap-3 px-4 py-2 bg-primary bg-opacity-10 text-primary rounded-pill mb-4 shadow-sm border border-primary border-opacity-10">
                                <span className="small fw-black letter-spacing-lg">ROI FORECAST</span>
                            </div>
                            <h2 className="display-2 fw-black text-dark mb-4">Check Your Growth Potential</h2>
                            <p className="lead text-muted mx-auto" style={{ maxWidth: '800px', fontSize: '1.4rem' }}>
                                See exactly how many more neighbors you can reach in {city?.name || 'Kansas'} with our custom growth strategy.
                            </p>
                        </div>
                        <GrowthSimulator />
                    </div>
                </section>

                <Process {...content.process} />

                <LocalArea {...content.localArea} />

                <IndustriesServed {...content.industries} />

                <FAQ {...content.faq} />

                <FinalCTA {...content.cta} phone={"+1 (816) 367-9231"} />
            </Suspense>
        </div>
    );
}
