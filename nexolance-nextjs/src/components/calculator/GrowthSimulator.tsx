'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function GrowthSimulator() {
    const [traffic, setTraffic] = useState(1000);
    const [conversion, setConversion] = useState(2);
    const [value, setValue] = useState(500);

    const currentRevenue = (traffic * (conversion / 100) * value);
    const projectedRevenue = (traffic * 2.5 * ((conversion * 1.5) / 100) * value);
    const growth = projectedRevenue - currentRevenue;

    return (
        <div className="card shadow-2xl border-0 overflow-hidden bg-white" style={{ borderRadius: '3rem' }}>
            <div className="row g-0">
                {/* Inputs Side */}
                <div className="col-lg-7 p-4 p-md-5 border-end">
                    <div className="d-flex align-items-center gap-3 mb-5">
                        <div className="bg-primary bg-opacity-10 p-3 rounded-4 text-primary">
                            <span className="h4 mb-0 fw-black">ROI</span>
                        </div>
                        <div>
                            <h3 className="h4 fw-black text-dark mb-1">Growth Controls</h3>
                            <p className="small text-muted mb-0">Adjust parameters to see potential lift.</p>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <div className="mb-5">
                            <div className="d-flex justify-content-between align-items-end mb-3">
                                <label className="fw-black small text-uppercase text-primary letter-spacing-lg">Monthly Traffic</label>
                                <span className="h4 mb-0 fw-black text-dark">{traffic.toLocaleString()} <small className="text-muted fw-bold" style={{ fontSize: '0.9rem' }}>Visitors</small></span>
                            </div>
                            <input
                                type="range"
                                className="form-range custom-range"
                                min="100"
                                max="10000"
                                step="100"
                                value={traffic}
                                onChange={(e) => setTraffic(parseInt(e.target.value))}
                            />
                        </div>

                        <div className="mb-5">
                            <div className="d-flex justify-content-between align-items-end mb-3">
                                <label className="fw-black small text-uppercase text-primary letter-spacing-lg">Conversion Rate</label>
                                <span className="h4 mb-0 fw-black text-dark">{conversion}% <small className="text-muted fw-bold" style={{ fontSize: '0.9rem' }}>Leads</small></span>
                            </div>
                            <input
                                type="range"
                                className="form-range custom-range"
                                min="0.1"
                                max="10"
                                step="0.1"
                                value={conversion}
                                onChange={(e) => setConversion(parseFloat(e.target.value))}
                            />
                        </div>

                        <div className="mb-0">
                            <div className="d-flex justify-content-between align-items-end mb-3">
                                <label className="fw-black small text-uppercase text-primary letter-spacing-lg">Avg Ticket Size</label>
                                <span className="h4 mb-0 fw-black text-dark">${value.toLocaleString()} <small className="text-muted fw-bold" style={{ fontSize: '0.9rem' }}>USD</small></span>
                            </div>
                            <input
                                type="range"
                                className="form-range custom-range"
                                min="10"
                                max="5000"
                                step="10"
                                value={value}
                                onChange={(e) => setValue(parseInt(e.target.value))}
                            />
                        </div>
                    </div>
                </div>

                {/* Results Side */}
                <div className="col-lg-5 bg-light d-flex flex-column justify-content-center p-4 p-md-5 text-center">
                    <div className="mb-5">
                        <p className="small text-uppercase fw-black text-primary letter-spacing-lg mb-4">Projected Annual Growth</p>
                        <motion.div
                            key={growth}
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="bg-white p-4 rounded-5 shadow-lg border-bottom border-primary border-5"
                        >
                            <h2 className="display-4 fw-black text-dark mb-0">
                                +${Math.round(growth * 12).toLocaleString()}
                            </h2>
                            <p className="fw-bold text-success mb-0 mt-2">Estimated Yearly Increase</p>
                        </motion.div>
                    </div>

                    <div className="bg-primary text-white p-4 rounded-5 shadow-lg">
                        <p className="small mb-2 opacity-80 fw-bold">Typical Nexolance Lift</p>
                        <div className="d-flex justify-content-around align-items-center">
                            <div>
                                <h4 className="fw-black mb-0">2.5x</h4>
                                <span className="small opacity-75">Traffic</span>
                            </div>
                            <div className="vr opacity-20"></div>
                            <div>
                                <h4 className="fw-black mb-0">1.5x</h4>
                                <span className="small opacity-75">Conv.</span>
                            </div>
                        </div>
                    </div>

                    <p className="mt-4 small text-muted opacity-60">
                        *Calculated using industry-standard growth benchmarks for Kansas SMBs.
                    </p>
                </div>
            </div>
        </div>
    );
}
