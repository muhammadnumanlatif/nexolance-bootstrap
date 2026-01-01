import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { SERVICES, LOCATIONS, INDUSTRIES } from '../../data/matrixData';

const Breadcrumb = () => {
    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);

    if (location.pathname === '/') return null;

    const getDisplayName = (slug, index, allPaths) => {
        // Handle explicit overrides
        if (slug === 'kansas') return 'KANSAS_REGION';
        if (slug === 'directory') return 'NODE_DIRECTORY';
        if (slug === 'initialize-project') return 'GET_FREE_QUOTE';
        if (slug === 'quote') return 'ROI_ENGINE';
        if (slug === 'about') return 'ABOUT_OPERATIONS';
        if (slug === 'services') return 'PROTOCOLS';
        if (slug === 'policies') return 'LEGAL_RECORDS';

        // Match against data matrix
        const service = SERVICES.find(s => s.slug === slug);
        if (service) return service.name.toUpperCase();

        const city = LOCATIONS.find(l => l.slug === slug);
        if (city) return city.name.toUpperCase();

        const industry = INDUSTRIES.find(i => i.slug === slug);
        if (industry) return industry.name.toUpperCase();

        // Fallback: Format slug
        return slug.replace(/-/g, '_').toUpperCase();
    };

    return (
        <nav className="flex items-center gap-2 px-6 md:px-12 py-4 max-w-[1600px] mx-auto overflow-x-auto no-scrollbar">
            <Link
                to="/"
                className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-slate-500 hover:text-emerald-400 transition-colors uppercase tracking-widest group"
            >
                <Home size={12} className="group-hover:scale-110 transition-transform" />
                <span>NEXOLANCE</span>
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
    );
};

export default Breadcrumb;
