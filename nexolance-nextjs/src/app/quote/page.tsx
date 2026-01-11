import { Metadata } from 'next';
import SmartQuoteForm from '@/components/forms/SmartQuoteForm';
import { Mail, Phone, MapPin, Check } from 'lucide-react';
import { CONTACT_INFO } from '@/data/constants';

export const metadata: Metadata = {
    title: 'Get a Free Quote | Nexolance Kansas',
    description: 'Ready to grow your business? Contact Nexolance for a free digital marketing strategy session and quote. Serving all Kansas businesses.',
};

export default function QuotePage() {
    return (
        <div className="bg-slate-50 py-20">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Let's Grow Your Business</h1>
                    <p className="text-xl text-slate-600">
                        Fill out the form below or call us directly. We'll analyze your current digital presence and provide a custom strategy within 24 hours.
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
                    {/* Main Form Area */}
                    <div className="lg:w-2/3">
                        <SmartQuoteForm />
                    </div>

                    {/* Sidebar */}
                    <div className="lg:w-1/3 space-y-8">
                        {/* Contact Info */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                            <h3 className="font-bold text-xl text-slate-900 mb-6">Contact Us</h3>
                            <div className="space-y-6">
                                <div className="flex items-start">
                                    <div className="p-3 bg-blue-50 rounded-lg text-primary mr-4">
                                        <Mail className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-slate-900">Email Us</h5>
                                        <a href={`mailto:${CONTACT_INFO.email}`} className="text-slate-600 hover:text-primary transition-colors">{CONTACT_INFO.email}</a>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="p-3 bg-blue-50 rounded-lg text-primary mr-4">
                                        <Phone className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-slate-900">Call Us</h5>
                                        <a href={`tel:${CONTACT_INFO.phoneRaw}`} className="text-slate-600 hover:text-primary transition-colors">{CONTACT_INFO.phone}</a>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="p-3 bg-blue-50 rounded-lg text-primary mr-4">
                                        <MapPin className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-slate-900">Visit Us</h5>
                                        <p className="text-slate-600">{CONTACT_INFO.address}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Why Nexolance Card */}
                        <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
                            <h4 className="text-xl font-bold mb-6 relative z-10">Why Nexolance?</h4>
                            <ul className="space-y-3 relative z-10">
                                {[
                                    "No Long-term Contracts",
                                    "100% Transparency",
                                    "Weekly Reporting",
                                    "Kansas Local Experts"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center text-slate-300">
                                        <Check className="w-5 h-5 text-green-400 mr-3" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
