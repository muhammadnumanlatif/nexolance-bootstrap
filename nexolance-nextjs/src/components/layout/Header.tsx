'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Container, Nav, Navbar, NavDropdown, Row, Col } from 'react-bootstrap';
import { Search, MapPin, Globe, Briefcase, ChevronDown, Menu, X, ShieldCheck, Scale, Info, ArrowRight, Star, Heart, Wrench, Hammer, Gavel, Stethoscope, Sun, Moon } from 'lucide-react';
import { useTheme } from '../ThemeProvider';
import { LOCATIONS, SERVICES, INDUSTRIES } from '@/data/constants';
import GlobalSearch from './GlobalSearch';

export default function Header() {
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const majorCities = LOCATIONS.slice(0, 9);
    const mainServices = SERVICES.slice(0, 4);

    // Group industries for mega menu
    const industryCategories = [
        { name: 'Legal', icon: Gavel, items: INDUSTRIES.filter(i => i.slug.includes('law') || i.slug.includes('defense') || i.slug.includes('planning')).slice(0, 4) },
        { name: 'Medical', icon: Stethoscope, items: INDUSTRIES.filter(i => i.slug.includes('clinics') || i.slug.includes('surgery') || i.slug.includes('care') || i.slug.includes('spa') || i.slug.includes('veterinary')).slice(0, 4) },
        { name: 'Home Services', icon: Wrench, items: INDUSTRIES.filter(i => i.slug.includes('hvac') || i.slug.includes('roofing') || i.slug.includes('plumbing') || i.slug.includes('electrical') || i.slug.includes('remodeling') || i.slug.includes('landscaping')).slice(0, 4) },
        { name: 'Professional', icon: Briefcase, items: INDUSTRIES.filter(i => i.slug.includes('real-estate') || i.slug.includes('financial') || i.slug.includes('insurance') || i.slug.includes('accounting')).slice(0, 4) }
    ];

    return (
        <>
            <Navbar
                expand="lg"
                sticky="top"
                className={`transition-all ${scrolled ? 'shadow-md py-2 border-bottom' : 'py-3'} ${theme === 'dark' ? 'bg-black text-white' : 'bg-white'}`}
                style={{ zIndex: 1000 }}
            >
                <Container>
                    <Navbar.Brand as={Link} href="/" className="fw-bold text-dark d-flex align-items-center me-4">
                        <div className="bg-primary text-white p-1 rounded-3 me-2 d-flex align-items-center justify-content-center shadow-lg" style={{ width: '40px', height: '40px' }}>
                            <span className="h4 mb-0 fw-black">N</span>
                        </div>
                        <span className="h3 mb-0 tracking-tighter fw-black text-dark">Nexolance<span className="text-primary">.</span></span>
                    </Navbar.Brand>

                    <div className="d-flex align-items-center gap-3 order-lg-last">
                        <button
                            className="btn btn-light rounded-circle p-2 d-flex align-items-center justify-content-center border shadow-sm hover-lift transition-all"
                            onClick={() => setIsSearchOpen(true)}
                            aria-label="Global Search"
                            style={{ width: '42px', height: '42px' }}
                        >
                            <Search size={20} className={theme === 'dark' ? 'text-white' : 'text-dark'} strokeWidth={2.5} />
                        </button>

                        <button
                            className="btn btn-light rounded-circle p-2 d-flex align-items-center justify-content-center border shadow-sm hover-lift transition-all"
                            onClick={toggleTheme}
                            aria-label="Toggle Theme"
                            style={{ width: '42px', height: '42px' }}
                        >
                            {theme === 'dark' ? <Sun size={20} className="text-warning" /> : <Moon size={20} className="text-dark" />}
                        </button>

                        <Link href="/quote" className="btn btn-primary px-4 fw-black rounded-pill d-none d-sm-block shadow-lg hover-lift transition-all">
                            Get Free Quote
                        </Link>

                        <Navbar.Toggle aria-controls="main-nav" className="border-0 shadow-none p-2 bg-light rounded-3 ms-2">
                            <Menu size={24} className="text-dark" />
                        </Navbar.Toggle>
                    </div>

                    <Navbar.Collapse id="main-nav">
                        <Nav className="mx-auto align-items-lg-center gap-1">
                            <Nav.Link as={Link} href="/" className="px-3 fw-black text-uppercase small letter-spacing-lg">Home</Nav.Link>

                            {/* Services Mega Menu */}
                            <NavDropdown title="SERVICES" id="services-mega" className="mega-menu px-2 fw-black text-uppercase small letter-spacing-lg">
                                <div className="p-2">
                                    <Row className="g-4">
                                        <Col lg={8}>
                                            <div className="d-flex align-items-center gap-2 mb-4">
                                                <div className="p-2 bg-primary bg-opacity-10 rounded-3 text-primary">
                                                    <Star size={18} fill="currentColor" />
                                                </div>
                                                <span className="h6 fw-black text-uppercase letter-spacing-lg mb-0">Our Core Excellence</span>
                                            </div>
                                            <Row className="g-3">
                                                {mainServices.map(service => (
                                                    <Col md={6} key={service.slug}>
                                                        <Link href={`/kansas/${service.slug}`} className="mega-menu-link group">
                                                            <div className="icon-box shadow-sm border">
                                                                <Globe size={18} />
                                                            </div>
                                                            <div>
                                                                <span className="title">{service.name}</span>
                                                                <span className="desc text-truncate d-block" style={{ maxWidth: '220px' }}>{service.shortDescription}</span>
                                                            </div>
                                                        </Link>
                                                    </Col>
                                                ))}
                                            </Row>
                                        </Col>
                                        <Col lg={4} className="border-start ps-lg-4 d-none d-lg-block">
                                            <div className="p-4 bg-light rounded-5 h-100 border border-dashed">
                                                <div className="badge bg-primary px-3 py-1 rounded-pill mb-3 small fw-black">ADVISORY</div>
                                                <h4 className="h5 fw-black text-dark mb-3">Not sure where to start?</h4>
                                                <p className="small text-muted mb-4 lh-lg">We provide honest, common-sense audits for local business owners in Kansas.</p>
                                                <Link href="/about" className="btn btn-dark btn-sm w-100 rounded-pill fw-black py-2 shadow-sm">
                                                    Market Analysis <ArrowRight className="ms-1" size={14} />
                                                </Link>
                                            </div>
                                        </Col>
                                    </Row>
                                </div>
                            </NavDropdown>

                            {/* Locations Mega Menu */}
                            <NavDropdown title="LOCATIONS" id="locations-mega" className="mega-menu px-2 fw-black text-uppercase small letter-spacing-lg">
                                <div className="p-2">
                                    <Row className="g-4">
                                        <Col lg={9}>
                                            <div className="d-flex align-items-center gap-2 mb-4">
                                                <div className="p-2 bg-primary bg-opacity-10 rounded-3 text-primary">
                                                    <MapPin size={18} fill="currentColor" />
                                                </div>
                                                <span className="h6 fw-black text-uppercase letter-spacing-lg mb-0">Active Kansas Hubs</span>
                                            </div>
                                            <Row className="g-2">
                                                {majorCities.map(city => (
                                                    <Col md={4} key={city.slug}>
                                                        <Link href={`/kansas/seo-services/${city.slug}`} className="mega-menu-link group">
                                                            <div className="icon-box shadow-sm border">
                                                                <MapPin size={18} />
                                                            </div>
                                                            <div>
                                                                <span className="title">{city.name}</span>
                                                                <span className="desc">Local Strategy</span>
                                                            </div>
                                                        </Link>
                                                    </Col>
                                                ))}
                                            </Row>
                                        </Col>
                                        <Col lg={3} className="border-start ps-lg-4 d-none d-lg-block">
                                            <div className="text-center py-4 text-white rounded-5 shadow-lg h-100 d-flex flex-column justify-content-center"
                                                style={{ background: 'linear-gradient(135deg, #2563EB 0%, #3B82F6 100%)' }}>
                                                <div className="display-4 fw-black mb-0">{LOCATIONS.length}</div>
                                                <div className="small fw-black text-uppercase letter-spacing-lg mb-4 opacity-80">Cities Served</div>
                                                <div className="px-4">
                                                    <Link href="/kansas/locations" className="btn btn-white btn-sm w-100 rounded-pill fw-black text-primary py-2 shadow-sm">Map View</Link>
                                                </div>
                                            </div>
                                        </Col>
                                    </Row>
                                </div>
                            </NavDropdown>

                            {/* Industries Mega Menu */}
                            <NavDropdown title="INDUSTRIES" id="industries-mega" className="mega-menu px-2 fw-black text-uppercase small letter-spacing-lg">
                                <div className="p-2">
                                    <Row className="g-4">
                                        {industryCategories.map(cat => (
                                            <Col lg={3} md={6} key={cat.name}>
                                                <div className="d-flex align-items-center gap-2 mb-4">
                                                    <div className="p-2 bg-primary bg-opacity-10 rounded-3 text-primary">
                                                        <cat.icon size={18} />
                                                    </div>
                                                    <span className="h6 fw-black text-uppercase letter-spacing-lg mb-0">{cat.name}</span>
                                                </div>
                                                <div className="d-flex flex-column gap-1">
                                                    {cat.items.map(ind => (
                                                        <Link key={ind.slug} href={`/kansas/local-services/wichita/${ind.slug}`} className="mega-menu-link p-2 group">
                                                            <div>
                                                                <span className="title small">{ind.name}</span>
                                                            </div>
                                                        </Link>
                                                    ))}
                                                    <Link href="/kansas/local-services" className="small text-primary fw-black text-uppercase letter-spacing-lg text-decoration-none mt-3 ps-2 group-hover:translate-x-1 transition-all">
                                                        View All <ArrowRight size={12} className="ms-1" />
                                                    </Link>
                                                </div>
                                            </Col>
                                        ))}
                                    </Row>
                                </div>
                            </NavDropdown>

                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>

            <GlobalSearch isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

            <style jsx global>{`
                .mega-menu .dropdown-menu {
                    border: none;
                    background: ${theme === 'dark' ? '#0f172a' : '#ffffff'};
                    border-top: 2px solid #3B82F6;
                    box-shadow: 0 40px 80px -20px rgba(0, 0, 0, 0.4) !important;
                    padding: 2.5rem !important;
                    border-radius: 0 0 2rem 2rem !important;
                }
                
                .mega-menu-link {
                    padding: 1rem;
                    border-radius: 1rem;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    border: 1px solid transparent;
                }
                
                .mega-menu-link:hover {
                    background: ${theme === 'dark' ? 'rgba(255,255,255,0.05)' : '#f8fafc'};
                    border-color: ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : '#f1f5f9'};
                    transform: translateY(-2px);
                }
                
                .mega-menu-link .icon-box {
                    background: ${theme === 'dark' ? 'rgba(255,255,255,0.05)' : '#ffffff'};
                    color: #3B82F6;
                    border-radius: 0.75rem;
                    width: 44px;
                    height: 44px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-right: 1.25rem;
                    transition: all 0.3s ease;
                    border: 1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : '#f1f5f9'};
                }
                
                .mega-menu-link:hover .icon-box {
                    background: #3B82F6;
                    color: #ffffff;
                    border-color: #3B82F6;
                }
                
                .mega-menu-link .title {
                    font-weight: 900;
                    color: ${theme === 'dark' ? '#ffffff' : '#0f172a'};
                    display: block;
                    font-size: 0.9375rem;
                    letter-spacing: -0.01em;
                }

                .mega-menu-link:hover .title {
                    color: #2563EB;
                }
                
                .mega-menu-link .desc {
                    font-size: 0.75rem;
                    color: #64748b;
                    font-weight: 500;
                    margin-top: 0.25rem;
                }
                
                .mega-menu-link:hover .desc {
                    color: #2563EB;
                    opacity: 0.8;
                }
                
                .dropdown-toggle::after {
                    transition: transform 0.3s ease;
                }
                
                .show .dropdown-toggle::after {
                    transform: rotate(180deg);
                }
            `}</style>
        </>
    );
}
