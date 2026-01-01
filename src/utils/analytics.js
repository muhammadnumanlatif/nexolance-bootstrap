import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Google Analytics 4 Tracking
export const initGA4 = (measurementId) => {
    if (typeof window === 'undefined') return;

    // Load gtag script
    const script = document.createElement('script');
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    script.async = true;
    document.head.appendChild(script);

    // Initialize gtag
    window.dataLayer = window.dataLayer || [];
    function gtag() {
        window.dataLayer.push(arguments);
    }
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', measurementId, {
        page_path: window.location.pathname,
    });
};

// Track page views
export const usePageTracking = () => {
    const location = useLocation();

    useEffect(() => {
        if (typeof window.gtag !== 'undefined') {
            window.gtag('config', 'G-99MGFVFZ7L', {
                page_path: location.pathname + location.search,
            });
        }
    }, [location]);
};

// Track custom events
export const trackEvent = (eventName, eventParams = {}) => {
    if (typeof window.gtag !== 'undefined') {
        window.gtag('event', eventName, eventParams);
    }
};

// Track form submissions
export const trackFormSubmission = (formName, formData = {}) => {
    trackEvent('form_submission', {
        form_name: formName,
        ...formData
    });
};

// Track CTA clicks
export const trackCTAClick = (ctaName, ctaLocation) => {
    trackEvent('cta_click', {
        cta_name: ctaName,
        cta_location: ctaLocation
    });
};

// Track scroll depth
export const useScrollDepthTracking = () => {
    useEffect(() => {
        const milestones = [25, 50, 75, 100];
        const tracked = new Set();

        const handleScroll = () => {
            const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrolled = window.scrollY;
            const scrollPercent = (scrolled / scrollHeight) * 100;

            milestones.forEach(milestone => {
                if (scrollPercent >= milestone && !tracked.has(milestone)) {
                    tracked.add(milestone);
                    trackEvent('scroll_depth', {
                        depth_percentage: milestone,
                        page_path: window.location.pathname
                    });
                }
            });
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
};

// Microsoft Clarity Integration
export const initClarity = (projectId) => {
    if (typeof window === 'undefined') return;

    (function (c, l, a, r, i, t, y) {
        c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments) };
        t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
        y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, "clarity", "script", projectId);
};

// Track outbound links
export const trackOutboundLink = (url, linkText) => {
    trackEvent('outbound_click', {
        link_url: url,
        link_text: linkText
    });
};

// Track video plays (for future video testimonials)
export const trackVideoPlay = (videoTitle) => {
    trackEvent('video_play', {
        video_title: videoTitle
    });
};
