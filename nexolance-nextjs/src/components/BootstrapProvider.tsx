'use client';

import { useEffect } from 'react';

export default function BootstrapProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    useEffect(() => {
        // Import Bootstrap JS on client side
        require('bootstrap/dist/js/bootstrap.bundle.min.js');
    }, []);

    return <>{children}</>;
}
