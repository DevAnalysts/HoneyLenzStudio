import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BLOG_POSTS } from '../data';
import { BlogPost } from '../types';
import { Search, Calendar, User, Clock, Share2, CornerDownRight, X, Heart, Eye } from 'lucide-react';

export default function BlogSection() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);

  // Keep track of client-side article likes and views
  const [likesState, setLikesState] = useState<Record<string, number>>({
    'b1': 42,
    'b2': 31,
    'b3': 58
  });
  const [sharedState, setSharedState] = useState<Record<string, boolean>>({});

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikesState(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1
    }));
  };

  const handleShare = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSharedState(prev => ({
      ...prev,
      [id]: true
    }));
    setTimeout(() => {
      setSharedState(prev => ({
        ...prev,
        [id]: false
      }));
    }, 2000);
  };

  // Extract all tags from database
  const allTags = Array.from(new Set(BLOG_POSTS.flatMap(b => b.tags)));

  // Filter blog list
  const filteredBlogs = BLOG_POSTS.filter(b => {
    const matchesSearch = b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          b.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          b.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = selectedTag ? b.tags.includes(selectedTag) : true;
    return matchesSearch && matchesTag;
  });

  return (
    <div className="py-20 bg-zinc-50 dark:bg-zinc-950 transition-colors duration-300" id="blog-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-amber-500 font-extrabold bg-amber-500/10 px-3 py-1.5 rounded-full">
            KNOWLEDGE BASE
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase font-sans tracking-tight text-zinc-900 dark:text-white">
            SEO Photography Tips & Insights
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm">
            Educating visual planners worldwide. Study sunset calculation algorithms, creative modeling stances, and digital color science directly from our top artisans.
          </p>
        </div>

        {/* Inputs and Tags Filter Rows */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-10 items-center border-b border-zinc-250 dark:border-zinc-800 pb-6" id="blog-nav-bar">
          {/* Keyword seek box */}
          <div className="md:col-span-4 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search blog content..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-850 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all text-zinc-900 dark:text-white"
            />
          </div>

          {/* Collated Tag lists */}
          <div className="md:col-span-8 flex flex-wrap items-center gap-1.5 md:justify-end" id="blog-tags-list">
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-black mr-2">Top keywords:</span>
            <button
              onClick={() => setSelectedTag('')}
              className={`px-3.5 py-1.5 text-[10px] font-bold uppercase rounded-lg transition-all ${
                selectedTag === ''
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                  : 'bg-white border border-zinc-150 text-zinc-500 dark:bg-zinc-900 dark:border-zinc-800'
              }`}
            >
              All Topics
            </button>
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3.5 py-1.5 text-[10px] font-bold uppercase rounded-lg transition-all ${
                  selectedTag === tag
                    ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                    : 'bg-white border border-zinc-150 text-zinc-500 dark:bg-zinc-900 dark:border-zinc-800'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>

        {/* Blogs cards catalog list */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="blog-posts-cols-grid">
          {filteredBlogs.map((post: BlogPost, idx: number) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.5 }}
              onClick={() => setActiveArticle(post)}
              className="group cursor-pointer bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-850 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:border-amber-500/20 transition-all duration-300 flex flex-col justify-between"
              id={`blog-card-${post.id}`}
            >
              <div>
                {/* Header Image */}
                <div className="h-52 overflow-hidden relative shrink-0">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-zinc-950/85 backdrop-blur-md text-amber-400 font-mono text-[9px] uppercase tracking-widest font-extrabold px-3 py-1 rounded-full border border-zinc-800">
                    {post.category}
                  </div>
                </div>

                {/* Text specs */}
                <div className="p-6 space-y-4">
                  {/* Meta counts row */}
                  <div className="flex items-center space-x-4 text-[10px] text-zinc-400 font-mono uppercase font-bold">
                    <span className="flex items-center">
                      <Calendar className="w-3.5 h-3.5 mr-1 text-zinc-400" />
                      {post.date}
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1 text-zinc-400" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-base font-extrabold uppercase font-sans tracking-tight text-zinc-950 dark:text-white transition-colors group-hover:text-amber-500 leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-6 pt-0 border-t border-zinc-100/50 dark:border-zinc-800/50 flex items-center justify-between mt-4">
                <span className="text-[10px] font-mono uppercase tracking-widest font-black text-amber-500 inline-flex items-center">
                  <span>Read Article</span>
                  <CornerDownRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                </span>

                <div className="flex items-center space-x-3 text-zinc-400 text-xs">
                  <button
                    onClick={(e) => handleLike(post.id, e)}
                    className="flex items-center space-x-1 hover:text-rose-500 p-1 rounded-md transition-colors"
                    title="Like article"
                  >
                    <Heart className="w-4 h-4 fill-rose-500/0 hover:fill-rose-500 transition-colors" />
                    <span>{likesState[post.id] || 0}</span>
                  </button>

                  <button
                    onClick={(e) => handleShare(post.id, e)}
                    className="flex items-center space-x-1 hover:text-blue-500 p-1 rounded-md transition-colors"
                    title="Share article links"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>{sharedState[post.id] ? 'Copied!' : 'Share'}</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Empty blogs query fallback */}
        {filteredBlogs.length === 0 && (
          <div className="py-20 text-center space-y-2 bg-white dark:bg-zinc-900 rounded-3xl border border-dashed border-zinc-200 dark:border-zinc-800">
            <p className="text-zinc-400 block text-xs">No articles match your keyword filters.</p>
          </div>
        )}

        {/* Article Reader Drawer Panel Modal */}
        <AnimatePresence>
          {activeArticle && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-zinc-950/80 backdrop-blur-md flex items-center justify-center p-4"
              id="blog-reader-backdrop"
              onClick={() => setActiveArticle(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-y-auto shadow-2xl p-6 sm:p-8 space-y-6"
                id="blog-reader-card"
              >
                {/* Header title */}
                <div className="flex items-center justify-between pb-4 border-b border-zinc-150 dark:border-zinc-800">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-amber-500 font-extrabold bg-amber-500/10 px-3 py-1 rounded-full">
                    {activeArticle.category}
                  </span>
                  <button
                    onClick={() => setActiveArticle(null)}
                    className="p-2 bg-zinc-50 dark:bg-zinc-800 dark:text-zinc-300 rounded-full hover:bg-zinc-100 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Cover visual banner */}
                <div className="h-64 sm:h-80 w-full overflow-hidden rounded-2xl relative shrink-0 shadow-lg">
                  <img
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Sub Metadata rows */}
                <div className="flex flex-wrap gap-4 text-xs text-zinc-400 font-mono uppercase pb-2 border-b border-zinc-150 dark:border-zinc-800" id="reader-metadata-stats">
                  <span className="flex items-center">
                    <User className="w-4 h-4 mr-1 text-amber-500" />
                    By {activeArticle.author}
                  </span>
                  <span className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1 text-teal-400" />
                    {activeArticle.date}
                  </span>
                  <span className="flex items-center">
                    <Clock className="w-4 h-4 mr-1 text-purple-400" />
                    {activeArticle.readTime}
                  </span>
                </div>

                {/* Title and contents heading */}
                <div className="space-y-4">
                  <h3 className="text-xl sm:text-2xl font-extrabold uppercase font-sans tracking-tight text-zinc-950 dark:text-white leading-tight">
                    {activeArticle.title}
                  </h3>
                  <p className="text-zinc-650 dark:text-zinc-300 text-sm leading-relaxed font-sans pt-2">
                    {activeArticle.content}
                  </p>
                  <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed font-sans pt-2">
                     Furthermore, styling shoot schedules to match exact astronomical sun positions guarantees our digital artists have unmatched raw color densities to edit. Always pre-consult on target landscapes with your senior photographer!
                  </p>
                </div>

                {/* Keywords tags row footer */}
                <div className="pt-4 flex flex-wrap gap-1.5" id="reader-metadata-tags">
                  {activeArticle.tags.map(tg => (
                    <span key={tg} className="px-3.5 py-1 bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg text-[10px] text-zinc-500 font-mono tracking-wide">
                      #{tg}
                    </span>
                  ))}
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
