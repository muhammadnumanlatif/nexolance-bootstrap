'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, X, MapPin, Globe, Briefcase, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { LOCATIONS, SERVICES, INDUSTRIES } from '@/data/constants';
import { motion, AnimatePresence } from 'framer-motion';

type Result = {
    type: 'City' | 'Service' | 'Industry';
    name: string;
    slug: string;
    href: string;
};

export default function GlobalSearch({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<Result[]>([]);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isOpen) {
            // Slight delay to ensure focus works after animation starts
            const timer = setTimeout(() => {
                inputRef.current?.focus();
            }, 100);
            document.body.style.overflow = 'hidden';
            return () => clearTimeout(timer);
        } else {
            document.body.style.overflow = 'auto';
            setQuery('');
        }
    }, [isOpen]);

    useEffect(() => {
        if (!query.trim()) {
            setResults([]);
            return;
        }

        const q = query.toLowerCase();

        // Use type assertions to satisfy the Result junction type
        const cityResults: Result[] = LOCATIONS
            .filter(c => c.name.toLowerCase().includes(q))
            .map(c => ({
                type: 'City' as const,
                name: c.name,
                slug: c.slug,
                href: `/kansas/locations`
            }))
            .slice(0, 5);

        const serviceResults: Result[] = SERVICES
            .filter(s => s.name.toLowerCase().includes(q))
            .map(s => ({
                type: 'Service' as const,
                name: s.name,
                slug: s.slug,
                href: `/kansas/${s.slug}`
            }))
            .slice(0, 5);

        const industryResults: Result[] = INDUSTRIES
            .filter(i => i.name.toLowerCase().includes(q))
            .map(i => ({
                type: 'Industry' as const,
                name: i.name,
                slug: i.slug,
                href: `/kansas/local-services/wichita/${i.slug}`
            }))
            .slice(0, 5);

        setResults([...cityResults, ...serviceResults, ...industryResults]);
    }, [query]);

    return (
        <AnimatePresence>
            {isOpen && (
                <div
                    className="search-overlay"
                    onClick={onClose}
                    role="dialog"
                    aria-modal="true"
                >
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="search-container"
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="search-input-group">
                            <Search className="text-secondary ms-3" size={24} />
                            <input
                                ref={inputRef}
                                type="text"
                                placeholder="Search cities, services, or industries..."
                                value={query}
                                onChange={e => setQuery(e.target.value)}
                            />
                            <button className="btn border-0 p-2 me-2" onClick={onClose} aria-label="Close search">
                                <X size={24} />
                            </button>
                        </div>

                        {(query.trim() || results.length > 0) && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="search-results"
                            >
                                {results.length > 0 ? (
                                    results.map((res, i) => (
                                        <Link
                                            key={`${res.type}-${res.slug}-${i}`}
                                            href={res.href}
                                            onClick={onClose}
                                            className="search-result-item"
                                        >
                                            <div className="d-flex align-items-center justify-content-between">
                                                <div>
                                                    <span className="type">{res.type}</span>
                                                    <span className="name">{res.name}</span>
                                                </div>
                                                <ArrowRight size={16} className="text-secondary opacity-50" />
                                            </div>
                                        </Link>
                                    ))
                                ) : (
                                    <div className="text-center py-5 text-muted">
                                        No results found for "{query}"
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
