'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ArrowLeft, CheckCircle, AlertCircle, Loader2, ArrowRight } from 'lucide-react';

const steps = [
    {
        id: 'goal',
        question: "What is your primary goal?",
        options: [
            { value: 'seo', label: 'More Organic Traffic (SEO)' },
            { value: 'local', label: 'Dominate Local Maps' },
            { value: 'leads', label: 'Get More Leads/Calls' },
            { value: 'website', label: 'New Website Design' },
        ]
    },
    {
        id: 'budget',
        question: "What is your estimated budget?",
        options: [
            { value: 'under-1k', label: '$500 - $1,000 /mo' },
            { value: '1k-3k', label: '$1,000 - $3,000 /mo' },
            { value: '3k-plus', label: '$3,000+ /mo' },
            { value: 'unsure', label: 'Not sure yet' },
        ]
    },
    {
        id: 'details',
        question: "How can we reach you?",
        type: 'form'
    }
];

export default function SmartQuoteForm() {
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState({
        goal: '',
        budget: '',
        name: '',
        email: '',
        phone: '',
        website: ''
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const handleOptionSelect = (key: string, value: string) => {
        setFormData(prev => ({ ...prev, [key]: value }));
        nextStep();
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            const newErrors = { ...errors };
            delete newErrors[name];
            setErrors(newErrors);
        }
    };

    const nextStep = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(prev => prev + 1);
        } else {
            handleFinalSubmit();
        }
    };

    const prevStep = () => {
        if (currentStep > 0) {
            setCurrentStep(prev => prev - 1);
        }
    };

    const handleFinalSubmit = async () => {
        const newErrors: Record<string, string> = {};
        if (!formData.name) newErrors.name = "Name is required";
        if (!formData.email) newErrors.email = "Email is required";
        else if (!validateEmail(formData.email)) newErrors.email = "Invalid business email";
        if (!formData.phone) newErrors.phone = "Phone is required";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setIsSubmitting(true);
        try {
            const response = await fetch("https://formspree.io/f/mjggbdbp", {
                method: "POST",
                headers: { "Content-Type": "application/json", "Accept": "application/json" },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setIsSubmitted(true);
            } else {
                throw new Error("Submission failed");
            }
        } catch (error) {
            alert("Something went wrong. Please try calling us directly.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSubmitted) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="card shadow-2xl border-0 p-5 text-center bg-white rounded-6"
            >
                <div className="mb-4 d-inline-flex p-4 bg-success bg-opacity-10 text-success rounded-circle">
                    <CheckCircle size={64} />
                </div>
                <h3 className="display-6 fw-black mb-3 text-dark tracking-tighter">Plan Received!</h3>
                <p className="text-muted lead mb-0">Our lead strategist will contact you within 24 business hours.</p>
            </motion.div>
        )
    }

    const stepData = steps[currentStep];

    return (
        <div className="card glass-card overflow-hidden h-100 border-0 shadow-2xl rounded-6">
            <div className="progress rounded-0" style={{ height: '8px', backgroundColor: 'rgba(59, 130, 246, 0.05)' }}>
                <motion.div
                    className="progress-bar bg-primary"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                    transition={{ duration: 0.5 }}
                ></motion.div>
            </div>

            <div className="card-body p-4 p-lg-5">
                <div className="d-flex align-items-center justify-content-between mb-5">
                    {currentStep > 0 && (
                        <button onClick={prevStep} className="btn btn-link text-muted p-0 hover-primary transition-all">
                            <ArrowLeft size={24} />
                        </button>
                    )}
                    <span className="small fw-black text-primary text-uppercase letter-spacing-lg ms-auto">
                        {currentStep + 1} / {steps.length}
                    </span>
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentStep}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <h3 className="h2 fw-black text-dark mb-5 tracking-tighter lh-tight">{stepData.question}</h3>

                        {stepData.options && (
                            <div className="vstack gap-3">
                                {stepData.options.map((option) => (
                                    <button
                                        key={option.value}
                                        onClick={() => handleOptionSelect(stepData.id, option.value)}
                                        className="btn btn-light text-start p-4 border border-light shadow-sm-hover transition-all rounded-4 bg-white d-flex align-items-center justify-content-between group"
                                    >
                                        <span className="fw-bold text-dark h5 mb-0">{option.label}</span>
                                        <div className="bg-primary bg-opacity-10 p-2 rounded-circle text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                            <ChevronRight size={20} />
                                        </div>
                                    </button>
                                ))}
                            </div>
                        )}

                        {stepData.type === 'form' && (
                            <div className="row g-3">
                                {[
                                    { name: 'name', label: 'Full Name', type: 'text' },
                                    { name: 'email', label: 'Business Email', type: 'email' },
                                    { name: 'phone', label: 'Phone Number', type: 'tel' },
                                    { name: 'website', label: 'Website URL (Optional)', type: 'url' }
                                ].map((field) => (
                                    <div className="col-12" key={field.name}>
                                        <div className={`form-floating position-relative ${errors[field.name] ? 'is-invalid' : ''}`}>
                                            <input
                                                type={field.type}
                                                name={field.name}
                                                placeholder={field.label}
                                                value={formData[field.name as keyof typeof formData]}
                                                onChange={handleInputChange}
                                                className={`form-control border-light shadow-sm rounded-4 px-4 ${errors[field.name] ? 'border-danger' : ''}`}
                                                style={{ height: '70px' }}
                                            />
                                            <label className="text-muted ps-4">{field.label}</label>
                                            {errors[field.name] && (
                                                <div className="position-absolute end-0 top-50 translate-middle-y me-3 text-danger">
                                                    <AlertCircle size={20} />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}

                                <div className="col-12 mt-4 text-center">
                                    <button
                                        onClick={handleFinalSubmit}
                                        disabled={isSubmitting}
                                        className="btn btn-primary btn-lg w-100 py-4 fw-black rounded-pill shadow-xl d-flex align-items-center justify-content-center gap-2"
                                    >
                                        {isSubmitting ? (
                                            <Loader2 size={24} className="animate-spin" />
                                        ) : (
                                            <>Get My Customized Strategy <ArrowRight size={24} /></>
                                        )}
                                    </button>
                                    <p className="small text-muted mt-3 mb-0 fw-medium">
                                        🔒 Your data is secure and never shared.
                                    </p>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
