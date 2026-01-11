'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ArrowLeft, CheckCircle } from 'lucide-react';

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
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleOptionSelect = (key: string, value: string) => {
        setFormData(prev => ({ ...prev, [key]: value }));
        nextStep();
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const nextStep = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(prev => prev + 1);
        } else {
            submitForm();
        }
    };

    const prevStep = () => {
        if (currentStep > 0) {
            setCurrentStep(prev => prev - 1);
        }
    };

    const submitForm = async () => {
        try {
            const response = await fetch("https://formspree.io/f/mjggbdbp", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setIsSubmitted(true);
            } else {
                console.error("Form submission failed");
                alert("There was an error submitting your request. Please try again.");
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            alert("Something went wrong. Please check your connection and try again.");
        }
    };

    if (isSubmitted) {
        return (
            <div className="text-center p-10 bg-white rounded-2xl shadow-lg">
                <div className="flex justify-center mb-4">
                    <CheckCircle className="w-16 h-16 text-green-500" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Received!</h3>
                <p className="text-gray-600">Our strategists are analyzing your request and will contact you within 24 hours.</p>
            </div>
        )
    }

    const stepData = steps[currentStep];

    return (
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 min-h-[400px] flex flex-col">
            {/* Progress Bar */}
            <div className="w-full h-1 bg-gray-100">
                <div
                    className="h-full bg-primary transition-all duration-500 ease-out"
                    style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                />
            </div>

            <div className="p-8 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-8">
                    {currentStep > 0 && (
                        <button onClick={prevStep} className="text-gray-400 hover:text-gray-600">
                            <ArrowLeft size={20} />
                        </button>
                    )}
                    <span className="text-xs font-bold text-primary uppercase tracking-widest ml-auto">
                        Step {currentStep + 1} of {steps.length}
                    </span>
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentStep}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="flex-1"
                    >
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">{stepData.question}</h3>

                        {stepData.options && (
                            <div className="grid gap-3">
                                {stepData.options.map((option) => (
                                    <button
                                        key={option.value}
                                        onClick={() => handleOptionSelect(stepData.id, option.value)}
                                        className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-primary hover:bg-blue-50 transition-all text-left group"
                                    >
                                        <span className="font-medium text-gray-700 group-hover:text-primary">{option.label}</span>
                                        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </button>
                                ))}
                            </div>
                        )}

                        {stepData.type === 'form' && (
                            <div className="space-y-4">
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Full Name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                />
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Business Email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                />
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Phone Number"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                />
                                <input
                                    type="url"
                                    name="website"
                                    placeholder="Website URL (Optional)"
                                    value={formData.website}
                                    onChange={handleInputChange}
                                    className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                />

                                <button
                                    onClick={submitForm}
                                    disabled={!formData.name || !formData.email}
                                    className="w-full py-4 bg-primary text-white rounded-xl font-bold hover:bg-blue-800 transition-colors shadow-lg shadow-blue-900/20 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                                >
                                    Get Your Strategy Now
                                </button>
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
