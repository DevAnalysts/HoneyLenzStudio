import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO_DATA } from '../data';
import { PortfolioItem } from '../types';
import { Eye, MapPin, Calendar, User, X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export default function PortfolioGallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  const categories = ['All', 'Weddings', 'Events', 'Fashion', 'Portraits', 'Corporate'];

  const filteredItems = selectedCategory === 'All'
    ? PORTFOLIO_DATA
    : PORTFOLIO_DATA.filter(item => item.category === selectedCategory);

  const handleNextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex !== null) {
      setSelectedPhotoIndex((selectedPhotoIndex + 1) % filteredItems.length);
    }
  };

  const handlePrevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex !== null) {
      setSelectedPhotoIndex((selectedPhotoIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <div className="py-20 bg-zinc-50 dark:bg-zinc-950 transition-colors duration-300" id="portfolio-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-amber-500 font-extrabold bg-amber-500/10 px-3 py-1.5 rounded-full">
            VISUAL ARCHIVE
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase font-sans tracking-tight text-zinc-900 dark:text-white">
            Curated Master Portfolio
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm">
            Browse through some of our recent editorial events, golden-hour couples registries, aesthetic modeling highlights, and corporate gatherings.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-10" id="portfolio-category-filter-tabs">
          {categories.map((catKey) => (
            <button
              key={catKey}
              onClick={() => setSelectedCategory(catKey)}
              className={`px-5 py-2 text-xs font-bold tracking-wider uppercase rounded-full transition-all duration-300 ${
                selectedCategory === catKey
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-md scale-105'
                  : 'bg-white text-zinc-600 border border-zinc-100 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-400 dark:border-zinc-800 dark:hover:bg-zinc-800'
              }`}
            >
              {catKey}
            </button>
          ))}
        </div>

        {/* Grid Masonry Gallery layout */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          id="portfolio-grid-masonry"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item: PortfolioItem, idx: number) => {
              // Find index in overall list
              const actualIdxInFiltered = idx;

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setSelectedPhotoIndex(actualIdxInFiltered)}
                  className="group relative cursor-pointer bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-zinc-100 dark:border-zinc-800 aspect-4/3"
                  id={`portfolio-item-${item.id}`}
                >
                  {/* Photo content */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />

                  {/* Dark Overlaid Hover Details */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <span className="font-mono text-[9px] font-black tracking-widest text-amber-400 uppercase py-1">
                      {item.category}
                    </span>
                    <h3 className="text-base font-extrabold uppercase font-sans text-white tracking-wide">
                      {item.title}
                    </h3>

                    <div className="flex items-center space-x-3 text-[10px] text-zinc-300 mt-2 font-sans">
                      <span className="flex items-center">
                        <MapPin className="w-3 h-3 mr-1 text-amber-500" />
                        {item.location}
                      </span>
                    </div>

                    <div className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md text-white rounded-full">
                      <Eye className="w-4 h-4" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Empty State Illustration */}
        {filteredItems.length === 0 && (
          <div className="py-20 text-center space-y-3 bg-white dark:bg-zinc-900 rounded-3xl border border-dashed border-zinc-200 dark:border-zinc-800">
            <span className="text-zinc-400 dark:text-zinc-600 block text-sm">No portfolio items in this category currently.</span>
          </div>
        )}

        {/* Lightbox Overlay Preview Modal */}
        <AnimatePresence>
          {selectedPhotoIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPhotoIndex(null)}
              className="fixed inset-0 z-50 bg-zinc-950/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
              id="portfolio-lightbox-modal"
            >
              {/* Lighbox Top control headers */}
              <div className="flex items-center justify-between text-white py-2">
                <div className="flex items-center space-x-3">
                  <span className="p-2 bg-amber-500/10 text-amber-400 rounded-lg">
                    <Sparkles className="w-5 h-5" />
                  </span>
                  <div>
                    <h4 className="text-sm font-bold font-sans uppercase tracking-wider">
                      {filteredItems[selectedPhotoIndex].title}
                    </h4>
                    <p className="font-mono text-[10px] text-zinc-400 tracking-widest uppercase">
                      Category &bull; {filteredItems[selectedPhotoIndex].category}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedPhotoIndex(null)}
                  className="p-3 bg-white/10 hover:bg-white/25 text-white rounded-full transition-colors"
                  id="lightbox-close-btn"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Lightbox Mid Image Slider Content */}
              <div className="flex-1 flex items-center justify-between relative max-w-5xl mx-auto w-full">
                {/* Prev Slider controller */}
                <button
                  onClick={handlePrevPhoto}
                  className="absolute left-2 sm:left-4 z-20 p-3.5 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors backdrop-blur-sm"
                  id="lightbox-prev-btn"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Main Preview */}
                <div className="w-full flex justify-center py-4 text-center">
                  <motion.img
                    key={selectedPhotoIndex}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    src={filteredItems[selectedPhotoIndex].image}
                    alt={filteredItems[selectedPhotoIndex].title}
                    className="max-h-[65vh] max-w-full sm:max-w-4Q object-contain rounded-2xl shadow-2xl border border-white/5"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Next Slider controller */}
                <button
                  onClick={handleNextPhoto}
                  className="absolute right-2 sm:right-4 z-20 p-3.5 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors backdrop-blur-sm"
                  id="lightbox-next-btn"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              {/* Lightbox Bottom informational stats */}
              <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl max-w-3xl mx-auto w-full p-4 grid grid-cols-3 gap-4 text-white text-center text-xs">
                <div className="flex flex-col items-center justify-center">
                  <MapPin className="w-4 h-4 text-amber-400 mb-1" />
                  <span className="text-zinc-400 text-[10px] uppercase font-mono tracking-widest font-bold">Location</span>
                  <span className="font-sans font-medium mt-0.5">{filteredItems[selectedPhotoIndex].location}</span>
                </div>

                <div className="flex flex-col items-center justify-center border-x border-white/10">
                  <Calendar className="w-4 h-4 text-teal-400 mb-1" />
                  <span className="text-zinc-400 text-[10px] uppercase font-mono tracking-widest font-bold">Captured</span>
                  <span className="font-sans font-medium mt-0.5">{filteredItems[selectedPhotoIndex].date}</span>
                </div>

                <div className="flex flex-col items-center justify-center">
                  <User className="w-4 h-4 text-purple-400 mb-1" />
                  <span className="text-zinc-400 text-[10px] uppercase font-mono tracking-widest font-bold">Artist</span>
                  <span className="font-sans font-medium mt-0.5">{filteredItems[selectedPhotoIndex].photographer}</span>
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
