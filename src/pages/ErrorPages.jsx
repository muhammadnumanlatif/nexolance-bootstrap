import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Search, ArrowLeft, Zap, AlertTriangle, Lock, ServerCrash, RefreshCw } from 'lucide-react';
import MetaHead from '../components/seo/MetaHead';

// Generic Error Page Component
const ErrorPage = ({
    code,
    title,
    description,
    icon: Icon,
    iconColor = "text-red-500",
    badgeText = "ERROR_DETECTED",
    badgeColor = "red"
}) => {
    return (
        <div className="min-h-screen bg-kansas-night flex items-center justify-center px-6 relative overflow-hidden">
            <MetaHead
                title={`${code} - ${title}`}
                description={description}
                path={`/${code}`}
            />

            {/* Background Grid */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: 'linear-gradient(to right, rgba(16,185,129,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.1) 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                }} />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-2xl mx-auto text-center relative z-10"
            >
                {/* Error Icon */}
                <div className="mb-8 flex justify-center">
                    <div className={`w-24 h-24 bg-${badgeColor}-500/10 border-2 border-${badgeColor}-500 rounded-full flex items-center justify-center`}>
                        <Icon size={48} className={iconColor} />
                    </div>
                </div>

                {/* Error Code */}
                <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="mb-6"
                >
                    <h1 className={`text-[120px] md:text-[150px] font-black text-transparent bg-clip-text bg-gradient-to-r from-${badgeColor}-500 to-${badgeColor}-400 leading-none tracking-tighter`}>
                        {code}
                    </h1>
                </motion.div>

                {/* Error Badge */}
                <div className={`inline-flex items-center gap-2 px-4 py-2 bg-${badgeColor}-500/10 border border-${badgeColor}-500/20 rounded-full mb-6`}>
                    <Zap size={14} className={`text-${badgeColor}-500`} />
                    <span className={`text-[10px] font-mono font-bold text-${badgeColor}-400 uppercase tracking-widest`}>
                        {badgeText}
                    </span>
                </div>

                {/* Message */}
                <h2 className="text-3xl md:text-4xl font-black text-white uppercase italic tracking-tighter leading-tight mb-4">
                    {title}
                </h2>
                <p className="text-slate-400 text-base md:text-lg mb-12 max-w-lg mx-auto leading-relaxed">
                    {description}
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Link
                        to="/"
                        className="group flex items-center gap-3 px-8 py-4 bg-emerald-500 text-slate-950 rounded-2xl font-black uppercase italic text-sm shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:bg-emerald-400 transition-all"
                    >
                        <Home size={18} />
                        RETURN TO BASE
                        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                    </Link>

                    <Link
                        to="/kansas/directory"
                        className="group flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 text-white rounded-2xl font-black uppercase italic text-sm hover:bg-white/10 transition-all"
                    >
                        <Search size={18} />
                        BROWSE DIRECTORY
                    </Link>
                </div>

                {/* Helpful Links */}
                <div className="mt-16 p-6 bg-white/5 border border-white/10 rounded-2xl">
                    <h3 className="text-sm font-mono text-slate-500 uppercase tracking-widest mb-4">
                        Popular Nodes
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { label: 'Home', path: '/' },
                            { label: 'Services', path: '/services/seo-services' },
                            { label: 'ROI Calculator', path: '/quote' },
                            { label: 'Get Quote', path: '/initialize-project' }
                        ].map((link, idx) => (
                            <Link
                                key={idx}
                                to={link.path}
                                className="text-emerald-500 hover:text-emerald-400 text-sm font-bold transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Contact Info */}
                <div className="mt-8 text-slate-600 text-sm font-mono">
                    <p>Need help? Contact us at <a href="tel:+18163679231" className="text-emerald-500 hover:text-emerald-400">+1 816-367-9231</a></p>
                </div>
            </motion.div>
        </div>
    );
};

// 404 - Not Found
export const NotFound = () => (
    <ErrorPage
        code="404"
        title="This Node Doesn't Exist"
        description="The page you're looking for has been moved, deleted, or never existed in our digital grid."
        icon={Search}
        iconColor="text-emerald-500"
        badgeText="NODE_NOT_FOUND"
        badgeColor="emerald"
    />
);

// 403 - Forbidden
export const Forbidden = () => (
    <ErrorPage
        code="403"
        title="Access Denied"
        description="You don't have permission to access this resource. This area is restricted."
        icon={Lock}
        iconColor="text-yellow-500"
        badgeText="ACCESS_FORBIDDEN"
        badgeColor="yellow"
    />
);

// 500 - Internal Server Error
export const InternalServerError = () => (
    <ErrorPage
        code="500"
        title="Server Error"
        description="Something went wrong on our end. Our team has been notified and we're working on a fix."
        icon={ServerCrash}
        iconColor="text-red-500"
        badgeText="SERVER_ERROR"
        badgeColor="red"
    />
);

// 503 - Service Unavailable
export const ServiceUnavailable = () => (
    <ErrorPage
        code="503"
        title="Service Temporarily Unavailable"
        description="We're performing scheduled maintenance. We'll be back online shortly."
        icon={RefreshCw}
        iconColor="text-orange-500"
        badgeText="MAINTENANCE_MODE"
        badgeColor="orange"
    />
);

// 401 - Unauthorized
export const Unauthorized = () => (
    <ErrorPage
        code="401"
        title="Authentication Required"
        description="You need to be logged in to access this resource."
        icon={Lock}
        iconColor="text-blue-500"
        badgeText="AUTH_REQUIRED"
        badgeColor="blue"
    />
);

// 400 - Bad Request
export const BadRequest = () => (
    <ErrorPage
        code="400"
        title="Bad Request"
        description="The request could not be understood by the server. Please check your input and try again."
        icon={AlertTriangle}
        iconColor="text-yellow-500"
        badgeText="INVALID_REQUEST"
        badgeColor="yellow"
    />
);

// 408 - Request Timeout
export const RequestTimeout = () => (
    <ErrorPage
        code="408"
        title="Request Timeout"
        description="The server timed out waiting for the request. Please try again."
        icon={RefreshCw}
        iconColor="text-orange-500"
        badgeText="TIMEOUT_ERROR"
        badgeColor="orange"
    />
);

// 429 - Too Many Requests
export const TooManyRequests = () => (
    <ErrorPage
        code="429"
        title="Too Many Requests"
        description="You've made too many requests in a short period. Please wait a moment and try again."
        icon={AlertTriangle}
        iconColor="text-red-500"
        badgeText="RATE_LIMIT_EXCEEDED"
        badgeColor="red"
    />
);

// Default export is 404
export default NotFound;
