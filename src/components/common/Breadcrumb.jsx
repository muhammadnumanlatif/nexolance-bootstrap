import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { SERVICES, LOCATIONS, INDUSTRIES } from '../../data/matrixData';
import ScrollHint from './ScrollHint';

const Breadcrumb = () => {
    const location = useLocation();
    const breadcrumbRef = React.useRef(null);
    const pathnames = location.pathname.split('/').filter((x) => x);

    if (location.pathname === '/') return null;

    const getDisplayName = (slug, index, allPaths) => {
        // Handle explicit overrides
        if (slug === 'kansas') return 'Kansas';
        if (slug === 'directory') return 'Directory';
        if (slug === 'initialize-project') return 'Start Project';
        if (slug === 'quote') return 'Get Estimate';
        if (slug === 'about') return 'About Us';
        if (slug === 'services') return 'Services';
        if (slug === 'policies') return 'Legal';
        if (slug === 'refund') return 'Refund Policy';
        if (slug === 'service') return 'Service Terms';

        // Match against data matrix
        const service = SERVICES.find(s => s.slug === slug);
        if (service) return service.name;

        const city = LOCATIONS.find(l => l.slug === slug);
        if (city) return city.name;

        const industry = INDUSTRIES.find(i => i.slug === slug);
        if (industry) return industry.name;

        // Fallback: Format slug to Title Case
        return slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    };

    return (
        <div className="relative max-w-[1600px] mx-auto">
            <ScrollHint containerRef={breadcrumbRef} />
            <nav ref={breadcrumbRef} className="flex items-center gap-2 px-6 md:px-12 py-4 overflow-x-auto no-scrollbar">
                <Link
                    to="/"
                    className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-slate-500 hover:text-emerald-400 transition-colors uppercase tracking-widest group"
                >
                    <Home size={12} className="group-hover:scale-110 transition-transform" />
                    <span>Home</span>
                </Link>

                {pathnames.map((value, index) => {
                    const last = index === pathnames.length - 1;
                    const to = `/${pathnames.slice(0, index + 1).join('/')}`;
                    const isVirtual = value === 'services' || value === 'kansas' || value === 'policies';

                    return (
                        <React.Fragment key={to}>
                            <ChevronRight size={10} className="text-slate-700 flex-shrink-0" />
                            {last || isVirtual ? (
                                <span className={`text-[10px] font-mono font-bold uppercase tracking-widest whitespace-nowrap ${last ? 'text-emerald-500' : 'text-slate-500'}`}>
                                    {getDisplayName(value, index, pathnames)}
                                </span>
                            ) : (
                                <Link
                                    to={to}
                                    className="text-[10px] font-mono font-bold text-slate-500 hover:text-white transition-colors uppercase tracking-widest whitespace-nowrap"
                                >
                                    {getDisplayName(value, index, pathnames)}
                                </Link>
                            )}
                        </React.Fragment>
                    );
                })}
            </nav>
        </div>
    );
};

export default Breadcrumb;
