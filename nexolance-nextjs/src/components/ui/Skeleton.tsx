'use client';

import { motion, HTMLMotionProps } from 'framer-motion';

export function Skeleton({ className, ...props }: HTMLMotionProps<"div">) {
    return (
        <motion.div
            initial={{ opacity: 0.5 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
            className={`bg-light rounded ${className}`}
            {...props}
        />
    );
}

export function StandardPageSkeleton() {
    return (
        <div className="standard-page-skeleton overflow-hidden">
            {/* Hero Skeleton */}
            <div className="bg-dark py-5 py-lg-15">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-7">
                            <Skeleton className="h-80px w-75 mb-4" />
                            <Skeleton className="h-40px w-50 mb-4" />
                            <Skeleton className="h-100px w-100 mb-5" />
                            <div className="d-flex gap-4">
                                <Skeleton className="h-60px w-200px rounded-pill" />
                            </div>
                        </div>
                        <div className="col-lg-5">
                            <Skeleton className="h-500px w-100 rounded-6" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Sections Skeleton */}
            <div className="py-12 bg-white">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-9">
                            <Skeleton className="h-60px w-100 mb-5" />
                            <Skeleton className="h-20px w-100 mb-2" />
                            <Skeleton className="h-20px w-100 mb-2" />
                            <Skeleton className="h-20px w-75 mb-5" />
                            <Skeleton className="h-200px w-100 rounded-5" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Grid Skeleton */}
            <div className="py-12 bg-light">
                <div className="container">
                    <div className="row g-4">
                        {[1, 2, 3, 4, 5, 6].map(i => (
                            <div className="col-lg-4" key={i}>
                                <Skeleton className="h-300px w-100 rounded-6" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
