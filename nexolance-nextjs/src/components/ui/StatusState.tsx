'use client';

import { motion } from 'framer-motion';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

interface StatusStateProps {
    status: 'loading' | 'success' | 'error' | 'idle';
    title?: string;
    message?: string;
    action?: React.ReactNode;
}

export function StatusState({ status, title, message, action }: StatusStateProps) {
    if (status === 'idle') return null;

    const config = {
        loading: {
            icon: Loader2,
            iconClass: 'animate-spin text-primary',
            bgClass: 'bg-primary bg-opacity-5',
            borderClass: 'border-primary border-opacity-10'
        },
        success: {
            icon: CheckCircle2,
            iconClass: 'text-success',
            bgClass: 'bg-success bg-opacity-5',
            borderClass: 'border-success border-opacity-10'
        },
        error: {
            icon: AlertCircle,
            iconClass: 'text-danger',
            bgClass: 'bg-danger bg-opacity-5',
            borderClass: 'border-danger border-opacity-10'
        }
    };

    const currentConfig = config[status];
    const Icon = currentConfig.icon;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`p-4 rounded-4 border ${currentConfig.bgClass} ${currentConfig.borderClass} text-center`}
        >
            <div className={`d-inline-flex p-3 rounded-circle bg-white shadow-sm mb-3 ${currentConfig.iconClass}`}>
                <Icon size={24} />
            </div>
            {title && <h4 className="h6 fw-bold text-dark mb-1">{title}</h4>}
            {message && <p className="small text-muted mb-0">{message}</p>}
            {action && <div className="mt-3">{action}</div>}
        </motion.div>
    );
}
