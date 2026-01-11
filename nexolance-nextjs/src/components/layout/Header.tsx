'use client';

import Link from 'next/link';
import { Container, Nav, Navbar, NavDropdown } from 'react-bootstrap';

export default function Header() {
    return (
        <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
            <Container>
                <Navbar.Brand as={Link} href="/">
                    Nexolance
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="main-nav" />
                <Navbar.Collapse id="main-nav">
                    <Nav className="ms-auto">
                        <Nav.Link as={Link} href="/services/seo-services">
                            SEO Services
                        </Nav.Link>
                        <Nav.Link as={Link} href="/services/landing-page-optimization">
                            Landing Pages
                        </Nav.Link>
                        <NavDropdown title="Kansas Locations" id="locations-dropdown">
                            <NavDropdown.Item as={Link} href="/kansas/leawood">
                                Leawood
                            </NavDropdown.Item>
                            <NavDropdown.Item as={Link} href="/kansas/overland-park">
                                Overland Park
                            </NavDropdown.Item>
                            <NavDropdown.Divider />
                            <NavDropdown.Item as={Link} href="/kansas/directory">
                                View All Cities
                            </NavDropdown.Item>
                        </NavDropdown>
                        <Nav.Link as={Link} href="/about">
                            About
                        </Nav.Link>
                        <Nav.Link as={Link} href="/quote">
                            Get Quote
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}
