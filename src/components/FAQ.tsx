import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQ_ITEMS } from '../data';
import { FAQItem } from '../types';
import { ChevronDown, Sparkles, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [expandedId, setExpandedId] = useState<string | null>('faq-1');
  const [selectedFaqCat, setSelectedFaqCat] = useState('All');

  // Collate category tags
  const faqCategories = ['All', 'Booking & Timeline', 'Delivery', 'Equipment', 'Pricing & Travel'];

  const filteredFaqs = selectedFaqCat === 'All'
    ? FAQ_ITEMS
    : FAQ_ITEMS.filter(faq => faq.category === selectedFaqCat);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="py-20 bg-white dark:bg-zinc-900 transition-colors duration-300" id="faq-page">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header Block */}
        <div className="text-center space-y-4 mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-amber-500 font-extrabold bg-amber-500/10 px-3 py-1.5 rounded-full">
            INTELLIGENT SUPPORT
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase font-sans tracking-tight text-zinc-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm">
            Got specific inquiries about uncompressed digital transfers, drone airspace permissions, or cancelation dates? Quickly audit our policies below.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-10" id="faq-filters-tab-row">
          {faqCategories.map((catKey) => (
            <button
              key={catKey}
              onClick={() => setSelectedFaqCat(catKey)}
              className={`px-4.5 py-2 text-xs font-bold tracking-wider uppercase rounded-xl transition-all duration-300 ${
                selectedFaqCat === catKey
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-sm'
                  : 'bg-zinc-150 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'
              }`}
            >
              {catKey}
            </button>
          ))}
        </div>

        {/* Expandable Accordion columns */}
        <div className="space-y-4" id="faq-accordions-list">
          {filteredFaqs.map((faq: FAQItem) => {
            const isExpanded = expandedId === faq.id;

            return (
              <div
                key={faq.id}
                className="bg-zinc-50 dark:bg-zinc-950 rounded-2xl border border-zinc-100 dark:border-zinc-850 overflow-hidden transition-all duration-300"
                id={`faq-accordion-item-${faq.id}`}
              >
                {/* Trigger button heading */}
                <button
                  type="button"
                  onClick={() => toggleExpand(faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between text-zinc-900 dark:text-white hover:bg-zinc-100/50 dark:hover:bg-zinc-900/50 transition-colors"
                >
                  <div className="flex items-center space-x-3.5 pr-4">
                    <HelpCircle className="w-5 h-5 text-amber-500 shrink-0" />
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-wide font-sans">
                      {faq.question}
                    </span>
                  </div>

                  <span className={`p-1.5 bg-zinc-200/50 dark:bg-zinc-800 rounded-full text-zinc-500 hover:text-zinc-950 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                {/* Sliding Content wrapper */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-5 pt-0 border-t border-zinc-100 dark:border-zinc-900 text-xs text-zinc-500 dark:text-zinc-400 font-sans leading-relaxed space-y-2">
                        <p>{faq.answer}</p>
                        <div className="flex items-center space-x-1.5 text-[10px] text-amber-500 font-mono font-bold uppercase pt-1">
                          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                          <span>Filed under: {faq.category}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* General inquiry support notice footer */}
        <div className="mt-12 text-center p-6 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-850 rounded-2xl">
          <p className="text-xs text-zinc-650 dark:text-zinc-400">
            Have different requirements or a customized travel flight scope? 
            <strong className="text-zinc-950 dark:text-white block sm:inline sm:ml-1 font-bold uppercase">Our live WhatsApp gateway is open, or submit directly via our Contact form.</strong>
          </p>
        </div>

      </div>
    </div>
  );
}
