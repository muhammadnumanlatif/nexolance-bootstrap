
import { Metadata } from 'next';
import Image from 'next/image';
import { generateSmartMetadata } from '@/lib/seo-config';
import { Shield, Target, Users, Landmark, MapPin, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = generateSmartMetadata({ path: '/about' });

export default function AboutPage() {
    return (
        <div className="about-page">
            {/* Hero Section */}
            <section className="py-5 py-lg-15 bg-dark position-relative overflow-hidden">
                <div className="container position-relative z-1">
                    <div className="row align-items-center">
                        <div className="col-lg-7">
                            <div className="d-inline-flex align-items-center gap-3 px-4 py-2 bg-primary bg-opacity-10 text-primary rounded-pill mb-4 border border-primary border-opacity-10">
                                <span className="small fw-black letter-spacing-lg text-uppercase">The Kansas Difference</span>
                            </div>
                            <h1 className="display-1 fw-black text-white mb-4 tracking-tighter">
                                Built on Soil, <br />
                                <span className="text-primary">Powered by Data.</span>
                            </h1>
                            <p className="lead text-light opacity-75 mb-5 max-w-2xl" style={{ fontSize: '1.4rem', lineHeight: '1.6' }}>
                                Nexolance isn't just another agency. We are a common-sense digital partner for Kansas firms who value integrity, transparency, and measurable growth.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="position-absolute bottom-0 end-0 opacity-10 d-none d-lg-block">
                    <Landmark size={600} strokeWidth={0.5} className="text-primary" />
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-12 py-lg-20 bg-white">
                <div className="container">
                    <div className="row g-10 align-items-center">
                        <div className="col-lg-6">
                            <div className="position-relative">
                                <Image
                                    src="/images/kansas_tech_office.png"
                                    alt="Nexolance Kansas Innovation Hub"
                                    width={600}
                                    height={400}
                                    className="img-fluid rounded-6 shadow-2xl animate-float"
                                    style={{ border: '8px solid white' }}
                                    priority
                                />
                                <div className="position-absolute bottom-0 start-0 p-5 bg-primary text-white rounded-5 shadow-lg transform-translate-n-10 d-none d-md-block" style={{ marginBottom: '-30px', marginLeft: '-30px' }}>
                                    <h4 className="fw-black mb-1">100% Active</h4>
                                    <p className="small mb-0 opacity-80 letter-spacing-lg fw-bold">KANSAS-WIDE COVERAGE</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <h2 className="display-3 fw-black text-dark mb-5 tracking-tighter">A Neighborly Approach to Market Dominance</h2>
                            <p className="lead text-muted mb-5">
                                Founded in the heart of Kansas, we saw local businesses being underserved by national "big box" agencies that didn't understand our culture or our logic.
                            </p>
                            <div className="vstack gap-4">
                                {[
                                    { title: "No Tech Jargon", desc: "We explain strategies in plain English. If it doesn't make common sense, we don't do it." },
                                    { title: "Exclusive Partnerships", desc: "We only work with one partner per industry, per zone. We never represent your competition." },
                                    { title: "Kansas-Scale Depth", desc: "From the nuances of Wichita's local maps to Overland Park's competitive SEO, we know the terrain." }
                                ].map((item, i) => (
                                    <div key={i} className="d-flex align-items-start gap-4">
                                        <div className="p-3 bg-light rounded-circle text-primary shadow-sm">
                                            <CheckCircle2 size={24} />
                                        </div>
                                        <div>
                                            <h4 className="fw-black text-dark mb-1">{item.title}</h4>
                                            <p className="text-muted mb-0">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Grid */}
            <section className="py-12 py-lg-20 bg-light">
                <div className="container">
                    <div className="text-center mb-12">
                        <h2 className="display-4 fw-black text-dark tracking-tighter">Our Core Values</h2>
                        <div className="mx-auto bg-primary rounded-pill mt-3" style={{ width: '80px', height: '4px' }}></div>
                    </div>
                    <div className="row g-4">
                        {[
                            { icon: Shield, title: "Total Transparency", desc: "Every dollar is accounted for with real-time reporting you can actually read." },
                            { icon: Target, title: "ROI-First Strategy", desc: "Traffic is a vanity metric. We focus on phone calls, leads, and signed contracts." },
                            { icon: Users, title: "Neighborly Trust", desc: "We treat your business like our own. Honest advice, even if it means doing less." }
                        ].map((value, i) => (
                            <div key={i} className="col-lg-4">
                                <div className="card h-100 border-0 p-5 shadow-sm-hover hover-lift rounded-6 text-center bg-white">
                                    <div className="mx-auto p-4 bg-primary bg-opacity-10 text-primary rounded-circle mb-5 border border-primary border-opacity-10" style={{ width: 'fit-content' }}>
                                        <value.icon size={40} />
                                    </div>
                                    <h3 className="h2 fw-black text-dark mb-3 tracking-tighter">{value.title}</h3>
                                    <p className="text-muted lead mb-0" style={{ fontSize: '1.1rem' }}>{value.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
