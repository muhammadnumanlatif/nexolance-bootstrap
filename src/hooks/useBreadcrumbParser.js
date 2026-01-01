import { useLocation } from 'react-router-dom';
import { LOCATIONS, SERVICES, INDUSTRIES } from '../data/matrixData';

export const useBreadcrumbParser = () => {
    const { pathname } = useLocation();
    const parts = pathname.split('/').filter(Boolean);

    let citySlug, serviceSlug, industrySlug;

    if (parts[0] === 'services') {
        serviceSlug = parts[1];
    } else if (parts[0] === 'kansas') {
        citySlug = parts[1];
        serviceSlug = parts[2] || (citySlug ? 'local-seo' : null); // Default to local-seo if city is present but service isn't
        industrySlug = parts[3];
    }

    const city = LOCATIONS.find(l => l.slug === citySlug);
    const service = SERVICES.find(s => s.slug === (serviceSlug || (industrySlug ? 'local-seo' : null)));
    const industry = INDUSTRIES.find(i => i.slug === industrySlug);

    return { city, service, industry };
};
