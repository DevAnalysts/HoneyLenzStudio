import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Star, Clock, Trophy } from 'lucide-react';

interface HeroProps {
  onNavigate: (tab: string) => void;
  onOpenQuickQuote: () => void;
}

const HERO_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=2000',
    title: 'Capturing Your Most Precious Moments',
    subtitle: 'Luxury Fine Art Wedding & Engagement Photography Worldwide',
    tag: 'Weddings & Engagements'
  },
  {
    url: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=2000',
    title: 'Turning Memories Into Timeless Stories',
    subtitle: 'Premier Commercial Fashion, Magazine Editorials & Global Destination Shoots',
    tag: 'Fashion & Destinations'
  },
  {
    url: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=2000',
    title: 'Precision Creative Event Coverage',
    subtitle: 'Elite Multi-Camera Corporate Summiteers, Banquets, & Gala Highlights',
    tag: 'Corporate & Celebrations'
  }
];

export default function Hero({ onNavigate, onOpenQuickQuote }: HeroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-zinc-950" id="hero-section-container">
      {/* Background Cinematic Slide Carousel */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/90 via-zinc-950/70 to-zinc-950/40 z-10" />
            <img
              src={HERO_IMAGES[currentIndex].url}
              alt={HERO_IMAGES[currentIndex].tag}
              className="w-full h-full object-cover object-center transform"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Floating Ambient Light Rings */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Hero Core Copy & Actions */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-white w-full">
        <div className="max-w-3xl">
          {/* Active Tag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center space-x-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/15 text-xs font-semibold tracking-wider uppercase text-amber-400 mb-6"
            id="hero-active-tag"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span>{HERO_IMAGES[currentIndex].tag}</span>
          </motion.div>

          {/* Animated Headline Slider */}
          <div className="min-h-[160px] md:min-h-[180px] flex items-end">
            <AnimatePresence mode="wait">
              <motion.h1
                key={currentIndex}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-sans tracking-tight leading-tight uppercase"
                id="hero-animated-title"
              >
                {HERO_IMAGES[currentIndex].title}
              </motion.h1>
            </AnimatePresence>
          </div>

          {/* Core Subtext */}
          <AnimatePresence mode="wait">
            <motion.p
              key={currentIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-6 text-lg md:text-xl text-zinc-300 font-sans font-light leading-relaxed max-w-2xl"
              id="hero-dynamic-subtitle"
            >
              {HERO_IMAGES[currentIndex].subtitle}
            </motion.p>
          </AnimatePresence>

          {/* Call-to-actions */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            id="hero-buttons-container"
          >
            <button
              onClick={() => onNavigate('booking')}
              className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-zinc-950 font-bold uppercase tracking-wider text-xs rounded-full flex items-center justify-center space-x-2 transition-all duration-300 shadow-xl shadow-amber-500/20 hover:-translate-y-0.5"
              id="hero-book-now-btn"
            >
              <span>Book Session Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigate('portfolio')}
              className="px-8 py-4 bg-transparent hover:bg-white/10 text-white font-bold uppercase tracking-wider text-xs rounded-full border border-white/30 flex items-center justify-center space-x-2 transition-all duration-300 hover:border-white"
              id="hero-view-portfolio-btn"
            >
              <span>View Portfolio</span>
            </button>

            <button
              onClick={onOpenQuickQuote}
              className="px-8 py-4 bg-zinc-900/80 hover:bg-zinc-900 text-zinc-300 hover:text-white font-bold uppercase tracking-wider text-xs rounded-full border border-zinc-700/50 flex items-center justify-center space-x-2 transition-all duration-300"
              id="hero-get-quote-btn"
            >
              <span>Get Free Quote</span>
            </button>
          </motion.div>
        </div>

        {/* Studio Achievements Block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8"
          id="hero-metrics-grid"
        >
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-amber-500/10 rounded-lg text-amber-400">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <p className="font-sans text-xl font-bold tracking-tight">12+ Years</p>
              <p className="font-sans text-xs text-zinc-400 uppercase tracking-widest">Global Experience</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="p-3 bg-teal-500/10 rounded-lg text-teal-400">
              <Star className="w-6 h-6" />
            </div>
            <div>
              <p className="font-sans text-xl font-bold tracking-tight">4.9 / 5.0 Star</p>
              <p className="font-sans text-xs text-zinc-400 uppercase tracking-widest">Avg Custom Rating</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="p-3 bg-purple-500/10 rounded-lg text-purple-400">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="font-sans text-xl font-bold tracking-tight">24-48 Hours</p>
              <p className="font-sans text-xs text-zinc-400 uppercase tracking-widest">Sneak Peek Release</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="p-3 bg-rose-500/10 rounded-lg text-rose-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="font-sans text-xl font-bold tracking-tight">800+ Events</p>
              <p className="font-sans text-xs text-zinc-400 uppercase tracking-widest">Happily Completed</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
