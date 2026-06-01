import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CLIENT_TESTIMONIALS } from '../data';
import { Review } from '../types';
import { Star, ChevronLeft, ChevronRight, PenTool, CheckCircle, User, Sparkles } from 'lucide-react';

export default function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [submittedReview, setSubmittedReview] = useState(false);

  // Form states
  const [formName, setFormName] = useState('');
  const [formEvent, setFormEvent] = useState('');
  const [formRating, setFormRating] = useState(5);
  const [formComment, setFormComment] = useState('');

  // Load reviews on mount (collating original and any local storage additions)
  useEffect(() => {
    const saved = localStorage.getItem('lumina_reviews');
    if (saved) {
      try {
        setReviews([...CLIENT_TESTIMONIALS, ...JSON.parse(saved)]);
      } catch {
        setReviews(CLIENT_TESTIMONIALS);
      }
    } else {
      setReviews(CLIENT_TESTIMONIALS);
    }
  }, []);

  const handleNext = () => {
    if (reviews.length > 0) {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }
  };

  const handlePrev = () => {
    if (reviews.length > 0) {
      setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formComment) return;

    const newReview: Review = {
      id: `custom-rev-${Date.now()}`,
      clientName: formName,
      eventType: formEvent || 'Special Event',
      rating: formRating,
      comment: formComment,
      image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200', // standard high-quality avatar placeholder
      date: 'Just now'
    };

    const updated = [...reviews, newReview];
    // Keep custom only in localStorage
    const customList = [];
    const saved = localStorage.getItem('lumina_reviews');
    if (saved) {
      try {
        customList.push(...JSON.parse(saved));
      } catch {}
    }
    customList.push(newReview);
    localStorage.setItem('lumina_reviews', JSON.stringify(customList));

    setReviews(updated);
    setCurrentIndex(updated.length - 1); // jump to newly added
    setSubmittedReview(true);
    setTimeout(() => {
      setSubmittedReview(false);
      setShowReviewForm(false);
      // Reset
      setFormName('');
      setFormEvent('');
      setFormRating(5);
      setFormComment('');
    }, 2000);
  };

  return (
    <div className="py-20 bg-zinc-50 dark:bg-zinc-950 transition-colors duration-300" id="testimonials-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-amber-500 font-extrabold bg-amber-500/10 px-3 py-1.5 rounded-full">
            HEARTFELT STORIES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase font-sans tracking-tight text-zinc-900 dark:text-white">
            Client Testimonials & Happiness
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm">
            Discover some of the honest emotional accounts our high-profile couples, editorial magazines, and global commercial partnerships share about working with the Honey Lenz team.
          </p>
        </div>

        {/* Testimonial Active Carousel Content slider */}
        {reviews.length > 0 && (
          <div className="max-w-4xl mx-auto relative group-hover:scale-100" id="testimonial-carousel-slider">
            <div className="relative bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl p-8 md:p-12 shadow-md">
              
              {/* Star Ratings wrapper */}
              <div className="flex items-center space-x-1 text-amber-500 mb-6" id="testimonial-active-stars">
                {Array.from({ length: reviews[currentIndex]?.rating || 5 }).map((_, rIdx) => (
                  <Star key={rIdx} className="w-5 h-5 fill-amber-500 text-amber-500" />
                ))}
              </div>

              {/* Glowing decorative ambient sphere */}
              <div className="absolute top-8 right-8 p-3 bg-amber-500/5 dark:bg-amber-500/10 text-amber-500 rounded-full">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>

              {/* Review Statement body */}
              <blockquote className="text-lg md:text-xl font-sans italic font-light text-zinc-700 dark:text-zinc-300 leading-relaxed">
                "{reviews[currentIndex]?.comment}"
              </blockquote>

              {/* Review Subtitle Info */}
              <div className="flex items-center space-x-4 mt-8" id="testimonial-active-profile">
                <img
                  src={reviews[currentIndex]?.image}
                  alt={reviews[currentIndex]?.clientName}
                  className="w-14 h-14 object-cover rounded-full border-2 border-amber-500/45 p-0.5 shadow-md"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-sm font-bold font-sans text-zinc-950 dark:text-white uppercase">
                    {reviews[currentIndex]?.clientName}
                  </h4>
                  <p className="text-xs font-mono font-medium text-amber-500 uppercase">
                    {reviews[currentIndex]?.eventType}
                  </p>
                  <p className="text-[10px] text-zinc-400 mt-0.5">
                    {reviews[currentIndex]?.date}
                  </p>
                </div>
              </div>

              {/* Manual navigation vectors inside the box */}
              <div className="absolute bottom-10 right-8 flex space-x-2" id="testimonial-manual-controls">
                <button
                  onClick={handlePrev}
                  className="p-2.5 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-800 dark:hover:bg-zinc-700 rounded-full text-zinc-650 dark:text-zinc-300 transition-colors cursor-pointer"
                  title="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2.5 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-800 dark:hover:bg-zinc-700 rounded-full text-zinc-650 dark:text-zinc-300 transition-colors cursor-pointer"
                  title="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

            </div>
          </div>
        )}

        {/* Live writing overlay form toggle */}
        <div className="mt-12 text-center" id="testimonial-leave-review-bar">
          <button
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="px-6 py-3 bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 hover:bg-zinc-800 text-xs font-bold uppercase tracking-wider rounded-xl inline-flex items-center space-x-2.5 transition-colors cursor-pointer"
            id="testimonial-open-form-btn"
          >
            <PenTool className="w-4 h-4" />
            <span>Write Us A Client Review</span>
          </button>
        </div>

        {/* Expandable client review feedback form portal */}
        <AnimatePresence>
          {showReviewForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-8 max-w-2xl mx-auto overflow-hidden text-left"
              id="testimonial-custom-review-inputs-panel"
            >
              <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-xl">
                <h3 className="text-base font-extrabold uppercase tracking-tight text-zinc-900 dark:text-white mb-4">
                  Share Your Creative Experience
                </h3>

                {submittedReview ? (
                  <div className="py-8 text-center space-y-3" id="testimonial-submission-success">
                    <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto animate-bounce" />
                    <h4 className="text-lg font-bold text-zinc-900 dark:text-white">Review Posted!</h4>
                    <p className="text-xs text-zinc-500">Your visual confirmation and testimonials are now live inside the showcase slider.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitReview} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-[10px] uppercase font-mono tracking-wider font-bold text-zinc-500">FullName</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Richard & Sarah"
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          className="w-full px-4 py-3 text-xs bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all text-zinc-900 dark:text-white"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[10px] uppercase font-mono tracking-wider font-bold text-zinc-500">Event and Location</label>
                        <input
                          type="text"
                          placeholder="e.g. Fine Fashion in Milano"
                          value={formEvent}
                          onChange={(e) => setFormEvent(e.target.value)}
                          className="w-full px-4 py-3 text-xs bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all text-zinc-900 dark:text-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[10px] uppercase font-mono tracking-wider font-bold text-zinc-500">Overall Rating</label>
                      <div className="flex space-x-1.5 text-zinc-300">
                        {[1, 2, 3, 4, 5].map((starIn) => (
                          <button
                            type="button"
                            key={starIn}
                            onClick={() => setFormRating(starIn)}
                            className="p-1 cursor-pointer hover:scale-110 transition-transform"
                          >
                            <Star className={`w-6 h-6 ${starIn <= formRating ? 'fill-amber-500 text-amber-500' : 'text-zinc-300 dark:text-zinc-700'}`} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[10px] uppercase font-mono tracking-wider font-bold text-zinc-500">Your Testimonial Review</label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Detail your experience with Honey Lenz's photographers..."
                        value={formComment}
                        onChange={(e) => setFormComment(e.target.value)}
                        className="w-full px-4 py-3 text-xs bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all text-zinc-900 dark:text-white resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-amber-500 hover:bg-amber-600 text-zinc-950 font-bold uppercase tracking-wider text-xs rounded-xl flex items-center justify-center space-x-2 shadow-md transition-colors"
                    >
                      <User className="w-4 h-4" />
                      <span>Post Testimonial Instantly</span>
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
