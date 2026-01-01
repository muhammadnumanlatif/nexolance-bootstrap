import React from 'react';
import { AlertTriangle, RefreshCw, Home, Bug, ServerCrash } from 'lucide-react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            hasError: false,
            error: null,
            errorInfo: null,
            errorType: 'unknown'
        };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        // Categorize error type
        const errorType = this.categorizeError(error);

        // Log error to console in development
        if (process.env.NODE_ENV === 'development') {
            console.group('🚨 Error Boundary Caught Error');
            console.error('Error:', error);
            console.error('Error Info:', errorInfo);
            console.error('Error Type:', errorType);
            console.groupEnd();
        }

        this.setState({
            error,
            errorInfo,
            errorType
        });

        // In production, send to error tracking service
        if (process.env.NODE_ENV === 'production') {
            this.logErrorToService(error, errorInfo, errorType);
        }
    }

    categorizeError(error) {
        const errorMessage = error.toString().toLowerCase();

        if (errorMessage.includes('network') || errorMessage.includes('fetch')) {
            return 'network';
        } else if (errorMessage.includes('chunk') || errorMessage.includes('loading')) {
            return 'chunk_load';
        } else if (errorMessage.includes('undefined') || errorMessage.includes('null')) {
            return 'reference';
        } else if (errorMessage.includes('syntax')) {
            return 'syntax';
        } else if (errorMessage.includes('timeout')) {
            return 'timeout';
        }

        return 'runtime';
    }

    logErrorToService(error, errorInfo, errorType) {
        // Example: Send to Sentry, LogRocket, or your own logging service
        // Sentry.captureException(error, {
        //     contexts: {
        //         react: {
        //             componentStack: errorInfo.componentStack
        //         }
        //     },
        //     tags: {
        //         errorType: errorType
        //     }
        // });

        // For now, just log to console in production
        console.error('[Production Error]', {
            error: error.toString(),
            type: errorType,
            timestamp: new Date().toISOString()
        });
    }

    getErrorMessage(errorType) {
        const messages = {
            network: {
                title: 'Network Connection Error',
                description: 'Unable to connect to our servers. Please check your internet connection and try again.',
                icon: ServerCrash,
                color: 'orange'
            },
            chunk_load: {
                title: 'Loading Error',
                description: 'Failed to load a required component. This usually happens after an update. Please refresh the page.',
                icon: RefreshCw,
                color: 'blue'
            },
            reference: {
                title: 'Data Error',
                description: 'An unexpected data error occurred. Our team has been notified.',
                icon: Bug,
                color: 'yellow'
            },
            syntax: {
                title: 'Code Error',
                description: 'A code error was detected. Our development team has been notified.',
                icon: Bug,
                color: 'red'
            },
            timeout: {
                title: 'Request Timeout',
                description: 'The request took too long to complete. Please try again.',
                icon: RefreshCw,
                color: 'orange'
            },
            runtime: {
                title: 'Unexpected Error',
                description: 'Something unexpected happened. Our team has been notified and is working on a fix.',
                icon: AlertTriangle,
                color: 'red'
            }
        };

        return messages[errorType] || messages.runtime;
    }

    handleReload = () => {
        // Clear error state and reload
        this.setState({ hasError: false, error: null, errorInfo: null });
        window.location.reload();
    };

    handleGoHome = () => {
        // Clear error state and go home
        this.setState({ hasError: false, error: null, errorInfo: null });
        window.location.href = '/';
    };

    render() {
        if (this.state.hasError) {
            const errorMessage = this.getErrorMessage(this.state.errorType);
            const Icon = errorMessage.icon;

            return (
                <div className="min-h-screen bg-kansas-night flex items-center justify-center px-6">
                    <div className="max-w-2xl mx-auto text-center">
                        {/* Error Icon */}
                        <div className="mb-8 flex justify-center">
                            <div className={`w-24 h-24 bg-${errorMessage.color}-500/10 border-2 border-${errorMessage.color}-500 rounded-full flex items-center justify-center`}>
                                <Icon size={48} className={`text-${errorMessage.color}-500`} />
                            </div>
                        </div>

                        {/* Error Badge */}
                        <div className={`inline-flex items-center gap-2 px-4 py-2 bg-${errorMessage.color}-500/10 border border-${errorMessage.color}-500/20 rounded-full mb-6`}>
                            <span className={`text-[10px] font-mono font-bold text-${errorMessage.color}-400 uppercase tracking-widest`}>
                                {this.state.errorType.toUpperCase()}_ERROR
                            </span>
                        </div>

                        {/* Message */}
                        <h1 className="text-3xl md:text-4xl font-black text-white uppercase italic tracking-tighter leading-tight mb-4">
                            {errorMessage.title}
                        </h1>
                        <p className="text-slate-400 text-base md:text-lg mb-8 max-w-lg mx-auto leading-relaxed">
                            {errorMessage.description}
                        </p>

                        {/* Error Details (Development Only) */}
                        {process.env.NODE_ENV === 'development' && this.state.error && (
                            <div className="mb-8 p-6 bg-slate-900 border border-red-500/30 rounded-2xl text-left overflow-auto max-h-64 custom-scrollbar">
                                <div className="flex items-center gap-2 mb-3">
                                    <Bug size={16} className="text-red-500" />
                                    <h3 className="text-red-500 font-mono text-sm font-bold">Development Error Details:</h3>
                                </div>
                                <pre className="text-slate-400 text-xs font-mono whitespace-pre-wrap">
                                    <strong>Error:</strong> {this.state.error.toString()}
                                    {'\n\n'}
                                    <strong>Component Stack:</strong>
                                    {this.state.errorInfo && this.state.errorInfo.componentStack}
                                </pre>
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <button
                                onClick={this.handleReload}
                                className="group flex items-center gap-3 px-8 py-4 bg-emerald-500 text-slate-950 rounded-2xl font-black uppercase italic text-sm shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:bg-emerald-400 transition-all"
                            >
                                <RefreshCw size={18} className="group-hover:rotate-180 transition-transform duration-500" />
                                RELOAD PAGE
                            </button>

                            <button
                                onClick={this.handleGoHome}
                                className="group flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 text-white rounded-2xl font-black uppercase italic text-sm hover:bg-white/10 transition-all"
                            >
                                <Home size={18} />
                                GO TO HOMEPAGE
                            </button>
                        </div>

                        {/* Contact Info */}
                        <div className="mt-12 p-6 bg-white/5 border border-white/10 rounded-2xl">
                            <p className="text-slate-400 text-sm mb-2">
                                If this problem persists, please contact us:
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-sm">
                                <a href="tel:+18163679231" className="text-emerald-500 hover:text-emerald-400 font-bold transition-colors">
                                    +1 816-367-9231
                                </a>
                                <span className="hidden sm:inline text-slate-700">|</span>
                                <a href="mailto:contact@nexolance.agency" className="text-emerald-500 hover:text-emerald-400 font-bold transition-colors">
                                    contact@nexolance.agency
                                </a>
                            </div>
                        </div>

                        {/* Error ID for support (Production) */}
                        {process.env.NODE_ENV === 'production' && (
                            <div className="mt-6 text-slate-600 text-xs font-mono">
                                Error ID: {Date.now().toString(36).toUpperCase()}
                            </div>
                        )}
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
