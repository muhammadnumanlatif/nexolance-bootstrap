
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, MessageSquare, Check, X } from 'lucide-react';
import MetaHead from '../components/seo/MetaHead';

const ReviewHub = () => {
    const [rating, setRating] = useState(0);
    const [feedback, setFeedback] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleRating = (val) => {
        setRating(val);
        if (val === 5) {
            // Redirect logic for 5 stars
            setTimeout(() => {
                window.location.href = "https://g.page/r/CX-8E5Jw8t_UEAE/review"; // Replace with real GBP link
            }, 1500);
        }
    };

    const handleSubmitPrivate = (e) => {
        e.preventDefault();
        // Simulate sending to backend
        setSubmitted(true);
    };

    return (
        <div className="pt-32 pb-20 px-6 min-h-screen flex items-center justify-center">
            <MetaHead
                title="Review Nexolance | Client Feedback Hub"
                description="Share your experience working with Nexolance. We value your feedback to improve our digital services."
                path="/review"
            />

            <div className="max-w-xl w-full">
                <div className="glass-card p-10 border-white/10 text-center relative overflow-hidden">
                    {/* Background Glow */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-emerald-500/20 blur-[60px]" />

                    <h1 className="text-3xl font-black text-white italic tracking-tight mb-4 relative z-10">How did we do?</h1>
                    <p className="text-slate-400 mb-8 relative z-10">Your feedback steers our ship. Please rate your experience.</p>

                    <div className="flex justify-center gap-4 mb-8 relative z-10">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                onClick={() => handleRating(star)}
                                onMouseEnter={() => setRating(star)} // Hover effect
                                className="transition-transform hover:scale-110 focus:outline-none"
                            >
                                <Star
                                    size={32}
                                    className={`${rating >= star ? 'fill-yellow-400 text-yellow-400' : 'text-slate-600'} transition-colors`}
                                />
                            </button>
                        ))}
                    </div>

                    <div className="min-h-[150px] relative z-10">
                        {rating === 5 && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                className="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-xl"
                            >
                                <h3 className="text-emerald-400 font-bold uppercase tracking-widest mb-2 flex items-center justify-center gap-2">
                                    <Check size={16} /> Perfect!
                                </h3>
                                <p className="text-sm text-slate-300">Redirecting you to Google to share your success story publicly...</p>
                            </motion.div>
                        )}

                        {(rating > 0 && rating < 5 && !submitted) && (
                            <motion.form
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                onSubmit={handleSubmitPrivate}
                                className="text-left"
                            >
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Tell us what went wrong (Private)</label>
                                <textarea
                                    value={feedback}
                                    onChange={(e) => setFeedback(e.target.value)}
                                    className="w-full h-32 bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-emerald-500/50 outline-none mb-4"
                                    placeholder="We appreciate your honesty..."
                                />
                                <button type="submit" className="w-full py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-all">
                                    Submit Feedback
                                </button>
                            </motion.form>
                        )}

                        {submitted && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                                className="p-6 bg-slate-800 rounded-xl"
                            >
                                <MessageSquare size={32} className="text-emerald-500 mx-auto mb-4" />
                                <h3 className="text-white font-bold">Thank You.</h3>
                                <p className="text-slate-400 text-sm">We've received your feedback and management will review it directly.</p>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReviewHub;
