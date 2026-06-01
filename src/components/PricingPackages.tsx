import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PRICING_PACKAGES } from '../data';
import { PricingPackage } from '../types';
import { Check, X, Shield, Star, Sparkles, Scale, Info } from 'lucide-react';

interface PricingPackagesProps {
  onSelectPackage: (pkg: PricingPackage) => void;
}

export default function PricingPackages({ onSelectPackage }: PricingPackagesProps) {
  const [showComparison, setShowComparison] = useState(false);
  const [selectedDurationFilter, setSelectedDurationFilter] = useState<'All' | 'Event' | 'Quick'>('All');

  // Simple category mapping based on typical packages
  const filteredPackages = PRICING_PACKAGES.filter(pkg => {
    if (selectedDurationFilter === 'Quick') {
      return pkg.coverageHours === 'Flexible' || (typeof pkg.coverageHours === 'number' && pkg.coverageHours <= 4);
    }
    if (selectedDurationFilter === 'Event') {
      return pkg.coverageHours === 'Flexible' || (typeof pkg.coverageHours === 'number' && pkg.coverageHours >= 8);
    }
    return true;
  });

  return (
    <div className="py-20 bg-white dark:bg-zinc-900 transition-colors duration-300" id="packages-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-amber-500 font-extrabold bg-amber-500/10 px-3 py-1.5 rounded-full">
            PRICING SYSTEMS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase font-sans tracking-tight text-zinc-900 dark:text-white">
            Premium Photography Packages
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm">
            Invest in timeless quality. Our pricing models feature transparent coverage guidelines without hidden surprises. Select the perfect tier or compile a custom quote.
          </p>
        </div>

        {/* Filters and Comparison Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-4 border-b border-zinc-100 dark:border-zinc-800" id="packages-nav-controls">
          {/* Quick filter tabs */}
          <div className="flex space-x-1.5" id="package-duration-filter-tabs">
            <button
              onClick={() => setSelectedDurationFilter('All')}
              className={`px-4 py-2 text-xs font-bold uppercase rounded-xl transition-all ${
                selectedDurationFilter === 'All'
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-sm'
                  : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800/50 dark:text-zinc-400'
              }`}
            >
              All Tiers
            </button>
            <button
              onClick={() => setSelectedDurationFilter('Quick')}
              className={`px-4 py-2 text-xs font-bold uppercase rounded-xl transition-all ${
                selectedDurationFilter === 'Quick'
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-sm'
                  : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800/50 dark:text-zinc-400'
              }`}
            >
              Solo / Intimate
            </button>
            <button
              onClick={() => setSelectedDurationFilter('Event')}
              className={`px-4 py-2 text-xs font-bold uppercase rounded-xl transition-all ${
                selectedDurationFilter === 'Event'
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow-sm'
                  : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800/50 dark:text-zinc-400'
              }`}
            >
              Grand Events
            </button>
          </div>

          {/* Trigger Side by Side comparison */}
          <button
            onClick={() => setShowComparison(!showComparison)}
            className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-zinc-950 text-xs font-bold uppercase tracking-wider rounded-xl flex items-center space-x-2 transition-colors cursor-pointer"
            id="packages-compare-btn"
          >
            <Scale className="w-4 h-4" />
            <span>{showComparison ? 'Hide Spec Comparison' : 'Compare Packages Side-by-Side'}</span>
          </button>
        </div>

        {/* Dynamic Matrix Specs Comparison Table Drawer */}
        <AnimatePresence>
          {showComparison && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              className="overflow-hidden mb-12"
              id="packages-comparison-table-drawer"
            >
              <div className="bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px] text-zinc-900 dark:text-white">
                  <thead>
                    <tr className="border-b border-zinc-200 dark:border-zinc-850">
                      <th className="py-4 text-xs font-mono uppercase tracking-widest text-zinc-400">Services & Specifications</th>
                      <th className="py-4 text-xs font-sans uppercase font-bold text-zinc-600 dark:text-zinc-300">Basic</th>
                      <th className="py-4 text-xs font-sans uppercase font-bold text-amber-500">Premium</th>
                      <th className="py-4 text-xs font-sans uppercase font-bold text-indigo-400">Luxury</th>
                      <th className="py-4 text-xs font-sans uppercase font-bold text-zinc-400">Custom</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-zinc-200/50 dark:border-zinc-800/50 text-xs">
                      <td className="py-3.5 font-bold font-sans">Estimated Base Pricing</td>
                      <td className="py-3.5 text-zinc-700 dark:text-zinc-300">$499</td>
                      <td className="py-3.5 text-amber-500 font-bold">$1,199</td>
                      <td className="py-3.5 text-zinc-700 dark:text-zinc-300">$2,499</td>
                      <td className="py-3.5 text-zinc-500 italic">Custom scope</td>
                    </tr>
                    <tr className="border-b border-zinc-200/50 dark:border-zinc-800/50 text-xs">
                      <td className="py-3.5 font-bold font-sans">Coverage On Site</td>
                      <td className="py-3.5 text-zinc-500">4 Hours</td>
                      <td className="py-3.5 text-zinc-700 dark:text-zinc-300 font-medium">8 Hours</td>
                      <td className="py-3.5 text-zinc-700 dark:text-zinc-300 font-medium">12 Hours (Full Day)</td>
                      <td className="py-3.5 text-teal-400 italic font-mono">Bespoke Options</td>
                    </tr>
                    <tr className="border-b border-zinc-200/50 dark:border-zinc-800/50 text-xs">
                      <td className="py-3.5 font-bold font-sans">Edited Handover Files</td>
                      <td className="py-3.5 text-zinc-500">150 Photos</td>
                      <td className="py-3.5 text-zinc-700 dark:text-zinc-300">350 Photos</td>
                      <td className="py-3.5 text-zinc-700 dark:text-zinc-300">650+ Photos</td>
                      <td className="py-3.5 italic">Flexible volume</td>
                    </tr>
                    <tr className="border-b border-zinc-200/50 dark:border-zinc-800/50 text-xs">
                      <td className="py-3.5 font-bold font-sans">Fine Leather Albums</td>
                      <td className="py-3.5"><X className="w-4 h-4 text-rose-500" /></td>
                      <td className="py-3.5"><Check className="w-5 h-5 text-emerald-500" /> <span className="text-[10px] text-zinc-400">Linen Heirloom</span></td>
                      <td className="py-3.5"><Check className="w-5 h-5 text-emerald-500" /> <span className="text-[10px] text-zinc-400">Premium Italian Leather</span></td>
                      <td className="py-3.5"><Check className="w-5 h-5 text-amber-500" /> <span className="text-[10px] text-zinc-400">Custom selections</span></td>
                    </tr>
                    <tr className="border-b border-zinc-200/50 dark:border-zinc-800/50 text-xs">
                      <td className="py-3.5 font-bold font-sans">4K Drone Skies</td>
                      <td className="py-3.5"><X className="w-4 h-4 text-rose-500" /></td>
                      <td className="py-3.5"><Check className="w-5 h-5 text-emerald-500" /> <span className="text-[10px] text-zinc-400">Landscape aerials</span></td>
                      <td className="py-3.5"><Check className="w-5 h-5 text-emerald-500" /> <span className="text-[10px] text-zinc-400">Full aerial shoot</span></td>
                      <td className="py-3.5"><Check className="w-5 h-5 text-amber-500" /> <span className="text-[10px] text-zinc-400">Add-on available</span></td>
                    </tr>
                    <tr className="border-b border-zinc-200/50 dark:border-zinc-800/50 text-xs">
                      <td className="py-3.5 font-bold font-sans">Cinema Video Highlights</td>
                      <td className="py-3.5"><X className="w-4 h-4 text-rose-500" /></td>
                      <td className="py-3.5"><X className="w-4 h-4 text-rose-500" /> <span className="text-[10px] text-zinc-400">Available as add-on</span></td>
                      <td className="py-3.5"><Check className="w-5 h-5 text-emerald-500" /> <span className="text-[10px] text-zinc-400">5-Min 4K Film Reel</span></td>
                      <td className="py-3.5"><Check className="w-5 h-5 text-emerald-500" /> <span className="text-[10px] text-zinc-400">Bespoke coverage</span></td>
                    </tr>
                    <tr className="text-xs">
                      <td className="py-3.5 font-bold font-sans">Delivery Wait Window</td>
                      <td className="py-3.5 text-zinc-500">3 Weeks</td>
                      <td className="py-3.5 text-zinc-700 dark:text-zinc-300 font-bold">14 Days (Express)</td>
                      <td className="py-3.5 text-zinc-700 dark:text-zinc-300 font-bold text-indigo-400">10 Days (Priority)</td>
                      <td className="py-3.5 italic">Dynamic</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pricing Cards Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" id="pricing-packages-cards-grid">
          {filteredPackages.map((pkg: PricingPackage, idx: number) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.5 }}
              className={`relative flex flex-col justify-between rounded-3xl p-6 bg-white dark:bg-zinc-950 border transition-all duration-300 ${
                pkg.popular
                  ? 'border-amber-500 shadow-xl shadow-amber-500/5 sm:scale-105 z-10'
                  : 'border-zinc-100 dark:border-zinc-800 hover:border-zinc-200 dark:hover:border-zinc-700 hover:shadow-lg'
              }`}
            >
              {/* Most popular sash indicator */}
              {pkg.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-500 text-zinc-950 font-mono text-[9px] uppercase tracking-widest font-extrabold px-3 py-1 rounded-full border border-white dark:border-zinc-950">
                  Most Popular
                </div>
              )}

              <div className="space-y-6">
                {/* Meta details */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-1">
                    {pkg.popular ? <Star className="w-4 h-4 text-amber-500 fill-amber-500" /> : <Shield className="w-4 h-4 text-zinc-400" />}
                    <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 font-bold">{pkg.name} Series</span>
                  </div>
                  <h3 className="text-xl font-bold font-sans tracking-tight text-zinc-900 dark:text-white uppercase">
                    {pkg.name} Package
                  </h3>
                  <p className="text-[11px] text-zinc-400 dark:text-zinc-500 leading-snug">
                    {pkg.tagline}
                  </p>
                </div>

                {/* Actual Price block */}
                <div className="py-4 border-y border-zinc-100 dark:border-zinc-900 flex items-baseline space-x-1 text-zinc-900 dark:text-white">
                  {pkg.isCustom ? (
                    <span className="text-2xl font-extrabold uppercase tracking-tight">Flexible Range</span>
                  ) : (
                    <>
                      <span className="text-4xl font-extrabold tracking-tight">${pkg.price}</span>
                      <span className="text-xs text-zinc-400">/ event</span>
                    </>
                  )}
                </div>

                {/* Summary Matrix Grid details */}
                <div className="grid grid-cols-2 gap-2 text-[10px] bg-zinc-50 dark:bg-zinc-900/50 p-3 rounded-xl border border-zinc-100 dark:border-zinc-900" id={`spec-matrix-summary-${pkg.id}`}>
                  <div>
                    <span className="block text-zinc-400 font-mono uppercase tracking-wider font-semibold">Hours</span>
                    <span className="font-sans font-bold text-zinc-800 dark:text-zinc-200">
                      {typeof pkg.coverageHours === 'number' ? `${pkg.coverageHours}h Cover` : pkg.coverageHours}
                    </span>
                  </div>
                  <div>
                    <span className="block text-zinc-400 font-mono uppercase tracking-wider font-semibold">Processed</span>
                    <span className="font-sans font-bold text-zinc-800 dark:text-zinc-200">
                      {typeof pkg.editedPhotos === 'number' ? `${pkg.editedPhotos} Photos` : pkg.editedPhotos}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-zinc-150 dark:border-zinc-800">
                    <span className="block text-zinc-400 font-mono uppercase tracking-wider font-semibold">Album</span>
                    <span className="font-sans font-bold text-zinc-800 dark:text-zinc-200">{pkg.albumIncluded ? 'Included' : 'None'}</span>
                  </div>
                  <div className="pt-2 border-t border-zinc-150 dark:border-zinc-800">
                    <span className="block text-zinc-400 font-mono uppercase tracking-wider font-semibold">Priority Delivery</span>
                    <span className="font-sans font-bold text-zinc-800 dark:text-zinc-200">{pkg.deliveryTime}</span>
                  </div>
                </div>

                {/* Full Features Bullets */}
                <ul className="space-y-2.5 pt-2">
                  {pkg.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start text-xs text-zinc-650 dark:text-zinc-400 font-sans">
                      <Check className="w-4 h-4 text-amber-500 shrink-0 mr-2 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Book trigger action */}
              <button
                onClick={() => onSelectPackage(pkg)}
                className={`mt-8 w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:scale-[1.01] ${
                  pkg.popular
                    ? 'bg-amber-500 text-zinc-950 hover:bg-amber-600 shadow-md shadow-amber-500/10'
                    : 'bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-zinc-800 dark:text-white'
                }`}
                id={`price-button-${pkg.id}`}
              >
                {pkg.isCustom ? 'Inquire Custom Proposal' : `Reserve ${pkg.name} Package`}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Studio quality stamp */}
        <div className="mt-16 text-center max-w-xl mx-auto p-4 bg-zinc-50 dark:bg-zinc-950 rounded-2xl border border-zinc-100 dark:border-zinc-900 flex items-center space-x-3.5 text-left text-xs text-zinc-500 dark:text-zinc-400">
          <Info className="w-5 h-5 text-amber-500 shrink-0" />
          <p>
             All digital assets are provided in raw uncompressed format alongside high-resolution color-graded JPEGs via secure digital clouds with **unlimited lifetime download licenses**.
          </p>
        </div>

      </div>
    </div>
  );
}
