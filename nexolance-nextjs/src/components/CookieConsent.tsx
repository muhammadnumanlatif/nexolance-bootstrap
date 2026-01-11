
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CookieConsent() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const consented = localStorage.getItem('nexolance_cookie_consent');
        if (!consented) {
            setShow(true);
        }
    }, []);

    const acceptCookies = () => {
        localStorage.setItem('nexolance_cookie_consent', 'true');
        setShow(false);
    };

    if (!show) return null;

    return (
        <div className="fixed-bottom p-4 bg-dark text-white shadow-lg" style={{ zIndex: 9999 }}>
            <div className="container">
                <div className="d-flex flex-column flex-md-row align-items-center justify-content-between">
                    <div className="mb-3 mb-md-0 me-md-4">
                        <p className="mb-0">
                            We use cookies to improve your experience and analyze site traffic.
                            By continuing to use our site, you consent to our <Link href="/privacy" className="text-white text-decoration-underline">Privacy Policy</Link>.
                        </p>
                    </div>
                    <div>
                        <button onClick={acceptCookies} className="btn btn-primary fw-bold px-4">
                            Accept
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
