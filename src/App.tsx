import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Logo from './components/Logo';
import Hero from './components/Hero';
import About from './components/About';
import ServicesBar from './components/ServicesBar';
import PortfolioGallery from './components/PortfolioGallery';
import PricingPackages from './components/PricingPackages';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import ContactSection from './components/ContactSection';
import InteractiveBooking from './components/InteractiveBooking';
import BlogSection from './components/BlogSection';

import { 
  ArrowUp, 
  MessageSquare, 
  X, 
  Search, 
  Compass, 
  Camera, 
  ShieldCheck, 
  Check, 
  Calendar, 
  BookOpen, 
  Heart, 
  Sparkles,
  Info
} from 'lucide-react';

import { SERVICES_DATA, PRICING_PACKAGES, PORTFOLIO_DATA, BLOG_POSTS } from './data';
import { PricingPackage } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [darkMode, setDarkMode] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  // Dynamic global search modal
  const [globalSearchOpen, setGlobalSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Floating WhatsApp conversation simulator
  const [whatsappExpanded, setWhatsappExpanded] = useState(false);
  const [whatsappMsgInput, setWhatsappMsgInput] = useState('');

  // Booking details preselect syncs
  const [preselectedSrv, setPreselectedSrv] = useState('');
  const [preselectedPkg, setPreselectedPkg] = useState('');

  // Newsletter states
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Monitor Dark vs Light changes
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Monitor scroll for Back-To-Top trigger
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Pre-select service routing
  const handleSelectServiceFromSrv = (srvId: string) => {
    setPreselectedSrv(srvId);
    setPreselectedPkg(''); // clear package
    setActiveTab('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Pre-select package routing
  const handleSelectPackageFromPkg = (pkg: PricingPackage) => {
    setPreselectedPkg(pkg.id);
    setPreselectedSrv(''); // clear service
    setActiveTab('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearPreselections = () => {
    setPreselectedSrv('');
    setPreselectedPkg('');
  };

  // Newsletter submittal
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    localStorage.setItem('lumina_newsletter', newsletterEmail);
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => {
      setNewsletterSubscribed(false);
    }, 4000);
  };

  // Global search compiler
  const handleSearchNavigation = (tabKey: string, matchedContentId?: string) => {
    setActiveTab(tabKey);
    setGlobalSearchOpen(false);
    setSearchQuery('');
    
    // Smooth scrolling to section after brief render tick
    setTimeout(() => {
      const el = document.getElementById(`${tabKey}-page`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 100);
  };

  // Dynamic filter lists for overall searches
  const filteredServices = SERVICES_DATA.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredPackages = PRICING_PACKAGES.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredPortfolios = PORTFOLIO_DATA.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredBlogs = BLOG_POSTS.filter(b => 
    b.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    b.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalSearchResults = searchQuery ? (
    filteredServices.length + filteredPackages.length + filteredPortfolios.length + filteredBlogs.length
  ) : 0;

  return (
    <div className="min-h-screen flex flex-col justify-between bg-white dark:bg-zinc-950 font-sans transition-colors duration-300" id="lumina-studio-framework">
      
      {/* Top Banner Notice */}
      <div className="bg-zinc-950 text-white text-center py-2 px-4 border-b border-zinc-900 text-xs tracking-wider uppercase flex items-center justify-center space-x-2">
        <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
        <span>Summer Bookings Open! Secure dates 12 months in advance &bull; 48h Digital Sneak Peeks</span>
      </div>

      {/* Main Responsive Header */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onSearchRequest={() => setGlobalSearchOpen(true)}
      />

      {/* Primary Page Router / Display Viewport */}
      <main className="flex-1" id="primary-view-orchestrator">
        {activeTab === 'home' && (
          <div className="space-y-0" id="home-view-block">
            <Hero 
              onNavigate={(tab) => {
                setActiveTab(tab);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenQuickQuote={() => {
                setActiveTab('contact');
                setTimeout(() => {
                  const el = document.getElementById('contact-page');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
            />
            <About />
            <ServicesBar onSelectService={handleSelectServiceFromSrv} />
            <PortfolioGallery />
            <PricingPackages onSelectPackage={handleSelectPackageFromPkg} />
            <Testimonials />
            <BlogSection />
            <FAQ />
            <ContactSection />
          </div>
        )}

        {activeTab === 'about' && <About />}
        
        {activeTab === 'services' && (
          <ServicesBar onSelectService={handleSelectServiceFromSrv} />
        )}

        {activeTab === 'portfolio' && <PortfolioGallery />}

        {activeTab === 'packages' && (
          <PricingPackages onSelectPackage={handleSelectPackageFromPkg} />
        )}

        {activeTab === 'blog' && <BlogSection />}

        {activeTab === 'testimonials' && <Testimonials />}

        {activeTab === 'faq' && <FAQ />}

        {activeTab === 'contact' && <ContactSection />}

        {activeTab === 'booking' && (
          <InteractiveBooking 
            preselectedServiceId={preselectedSrv}
            preselectedPackageId={preselectedPkg}
            onClearPreselections={handleClearPreselections}
          />
        )}
      </main>

      {/* Persistent Elegant Luxury Footer */}
      <footer className="bg-zinc-950 text-white pt-20 pb-8 border-t border-zinc-900 font-sans" id="studio-primary-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-zinc-900">
          
          {/* Col 1 Brand bio */}
          <div className="space-y-5" id="footer-branding-column">
            <div className="flex items-center space-x-2.5">
              <div className="w-48 text-white">
                <Logo />
              </div>
            </div>

            <p className="text-zinc-400 text-xs leading-relaxed">
              Converting real-time life memoirs, high-profile wedlock registries, luxury model editorials, and global commercial timelines into uncompressed museum-grade prints.
            </p>

            <div className="flex items-center space-x-2 text-[10px] text-zinc-500 font-mono">
              <ShieldCheck className="w-4 h-4 text-amber-500" />
              <span>LICENSED AIRSPACE FAA PILOTS</span>
            </div>
          </div>

          {/* Col 2 Quick Navigate links */}
          <div className="space-y-4" id="footer-navigation-column">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-400">Navigate</h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-zinc-300">
              <button onClick={() => { setActiveTab('home'); handleScrollToTop(); }} className="text-left hover:text-amber-500 transition-colors">Home</button>
              <button onClick={() => { setActiveTab('about'); handleScrollToTop(); }} className="text-left hover:text-amber-500 transition-colors">About Us</button>
              <button onClick={() => { setActiveTab('services'); handleScrollToTop(); }} className="text-left hover:text-amber-500 transition-colors">Services</button>
              <button onClick={() => { setActiveTab('portfolio'); handleScrollToTop(); }} className="text-left hover:text-amber-500 transition-colors">Portfolio</button>
              <button onClick={() => { setActiveTab('packages'); handleScrollToTop(); }} className="text-left hover:text-amber-500 transition-colors">Packages</button>
              <button onClick={() => { setActiveTab('blog'); handleScrollToTop(); }} className="text-left hover:text-amber-500 transition-colors">Blog Tips</button>
              <button onClick={() => { setActiveTab('faq'); handleScrollToTop(); }} className="text-left hover:text-amber-500 transition-colors">FAQ</button>
              <button onClick={() => { setActiveTab('contact'); handleScrollToTop(); }} className="text-left hover:text-amber-500 transition-colors">Contacts</button>
            </div>
          </div>

          {/* Col 3 Categories filters */}
          <div className="space-y-4" id="footer-categories-column">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-400">Classifications</h4>
            <ul className="space-y-2 text-xs text-zinc-300">
              <li>Wedding Ceremonies</li>
              <li>Aesthetic Modeling Shoots</li>
              <li>Tech Corporate conferences</li>
              <li>Outdoor couples registries</li>
              <li>Fine Art Portrait Sessions</li>
            </ul>
          </div>

          {/* Col 4 Newsletter input */}
          <div className="space-y-4" id="footer-newsletter-column">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-400">The Lens Newsletter</h4>
            <p className="text-zinc-400 text-xs">
              Subscribe to study color grading developments, golden hour calendars, and priority slot availability.
            </p>

            {newsletterSubscribed ? (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] rounded-lg flex items-center space-x-1.5" id="news-success">
                <Check className="w-4 h-4 shrink-0" />
                <span>Subscription Locked! Welcome abroad.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="name@email.com"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="px-4.5 py-3 text-xs bg-zinc-90 w-full bg-zinc-900 border border-zinc-800 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 text-white"
                />
                <button
                  type="submit"
                  className="px-4.5 py-3 bg-white text-zinc-950 hover:bg-amber-500 hover:text-zinc-950 rounded-xl text-xs font-bold uppercase cursor-pointer transition-colors"
                >
                  Join
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Copy guidelines footer row */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500 font-mono">
          <p>© 2026 Honey Lenz Studios. All visual assets and print licenses archived globally.</p>
          <div className="flex space-x-4">
            <a href="#terms" className="hover:text-white transition-colors">Terms of Operations</a>
            <span>&bull;</span>
            <a href="#privacy" className="hover:text-white transition-colors">Privacy and Retouches</a>
          </div>
        </div>
      </footer>

      {/* Global Interactive Search Modal Overlay */}
      {globalSearchOpen && (
        <div 
          className="fixed inset-0 z-50 bg-zinc-950/85 backdrop-blur-md flex items-start justify-center pt-24 px-4"
          id="global-search-modal-viewport"
          onClick={() => setGlobalSearchOpen(false)}
        >
          <div 
            className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 max-w-2xl w-full shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
            id="global-search-container-box"
          >
            {/* Search Input block */}
            <div className="flex items-center space-x-3 pb-3 border-b border-zinc-200 dark:border-zinc-800">
              <Search className="w-5 h-5 text-amber-500 shrink-0" />
              <input
                type="text"
                autoFocus
                placeholder="Search packages, locations, services, blogs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-sm bg-transparent border-0 focus:outline-none text-zinc-900 dark:text-white"
              />
              <button 
                onClick={() => setGlobalSearchOpen(false)}
                className="p-1 text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Results summary indicators */}
            {searchQuery ? (
              <div className="max-h-[380px] overflow-y-auto space-y-4 pr-1" id="global-search-results-viewport">
                <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">
                  Matches found ({totalSearchResults})
                </p>

                {/* Match: Services */}
                {filteredServices.length > 0 && (
                  <div className="space-y-2">
                    <h5 className="text-[10px] text-amber-500 font-mono uppercase font-bold">Services ({filteredServices.length})</h5>
                    {filteredServices.map(srv => (
                      <div 
                        key={srv.id} 
                        onClick={() => handleSearchNavigation('services')}
                        className="p-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-850 rounded-xl cursor-pointer transition-colors text-zinc-900 dark:text-white text-xs flex justify-between"
                      >
                        <span className="font-bold">{srv.title}</span>
                        <span className="text-zinc-400 font-mono">${srv.startingPrice}+</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Match: Packages */}
                {filteredPackages.length > 0 && (
                  <div className="space-y-2">
                    <h5 className="text-[10px] text-teal-400 font-mono uppercase font-bold">Packages ({filteredPackages.length})</h5>
                    {filteredPackages.map(pkg => (
                      <div 
                        key={pkg.id} 
                        onClick={() => handleSearchNavigation('packages')}
                        className="p-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-850 rounded-xl cursor-pointer transition-colors text-zinc-900 dark:text-white text-xs flex justify-between"
                      >
                        <span className="font-bold">{pkg.name} Tier Package</span>
                        <span className="text-zinc-400">{pkg.price > 0 ? `$${pkg.price}` : 'Custom Proposal'}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Match: Portfolios */}
                {filteredPortfolios.length > 0 && (
                  <div className="space-y-2">
                    <h5 className="text-[10px] text-purple-400 font-mono uppercase font-bold">Portfolio Master ({filteredPortfolios.length})</h5>
                    {filteredPortfolios.map(p => (
                      <div 
                        key={p.id} 
                        onClick={() => handleSearchNavigation('portfolio')}
                        className="p-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-850 rounded-xl cursor-pointer transition-colors text-zinc-900 dark:text-white text-xs flex flex-col"
                      >
                        <span className="font-bold">{p.title}</span>
                        <span className="text-[10px] text-zinc-400">{p.location} &bull; {p.category}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Match: Blogs */}
                {filteredBlogs.length > 0 && (
                  <div className="space-y-2">
                    <h5 className="text-[10px] text-blue-400 font-mono uppercase font-bold">Insights Articles ({filteredBlogs.length})</h5>
                    {filteredBlogs.map(b => (
                      <div 
                        key={b.id} 
                        onClick={() => handleSearchNavigation('blog')}
                        className="p-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-850 rounded-xl cursor-pointer transition-colors text-zinc-900 dark:text-white text-xs flex flex-col"
                      >
                        <span className="font-bold">{b.title}</span>
                        <span className="text-[10px] text-zinc-400">{b.category}</span>
                      </div>
                    ))}
                  </div>
                )}

                {totalSearchResults === 0 && (
                  <div className="py-8 text-center text-zinc-400 text-xs">
                    No specifications or articles align with "{searchQuery}". Try "wedding", "Vogue" or "Premium".
                  </div>
                )}
              </div>
            ) : (
              <div className="py-8 text-center space-y-4" id="global-search-empty-prompt">
                <Compass className="w-10 h-10 text-zinc-300 dark:text-zinc-750 mx-auto animate-spin" />
                <p className="text-xs text-zinc-400 font-sans max-w-xs mx-auto">
                  Type words to instantly look up parameters, service files, price listings, locations, and blog recommendations across Honey Lenz website indices.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2">
                  <button onClick={() => setSearchQuery('wedding')} className="px-2.5 py-1 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-[10px] text-zinc-500 dark:text-zinc-300 rounded-lg font-mono">#wedding</button>
                  <button onClick={() => setSearchQuery('drone')} className="px-2.5 py-1 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-[10px] text-zinc-500 dark:text-zinc-300 rounded-lg font-mono">#drone</button>
                  <button onClick={() => setSearchQuery('premium')} className="px-2.5 py-1 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-[10px] text-zinc-500 dark:text-zinc-300 rounded-lg font-mono">#premium</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating Interactive WhatsApp Widget Panel */}
      <div className="fixed bottom-6 right-6 z-45" id="floating-whatsapp-widget">
        <div className="relative">
          {/* Main button trigger icon */}
          <button
            onClick={() => setWhatsappExpanded(!whatsappExpanded)}
            className="p-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-2xl hover:scale-105 transition-all animate-bounce cursor-pointer"
            title="Instant WhatsApp assistance"
            id="whatsapp-fab"
          >
            {whatsappExpanded ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
          </button>

          {/* Quick Chat Bubble drawer */}
          {whatsappExpanded && (
            <div className="absolute bottom-16 right-0 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl w-80 shadow-2xl overflow-hidden text-left" id="whatsapp-quick-chat">
              {/* Box header */}
              <div className="bg-emerald-600 text-white p-4.5 flex items-center space-x-3">
                <img
                  src="https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&q=80&w=150"
                  alt="Julien Mark avatar"
                  className="w-10 h-10 object-cover rounded-full border border-white/20"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-xs font-bold leading-tight uppercase font-sans">Julien Mark</h4>
                  <p className="text-[9px] text-emerald-150 font-mono tracking-widest uppercase font-semibold">Senior Artist &bull; Online</p>
                </div>
              </div>

              {/* Chat conversations body logs */}
              <div className="p-4 bg-zinc-50 dark:bg-zinc-950 space-y-3 h-44 overflow-y-auto" id="whatsapp-logs">
                <div className="p-3 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl text-xs text-zinc-750 dark:text-zinc-350 leading-relaxed font-sans max-w-[85%] self-start shadow-sm">
                  Hello! Julien here. We are editing shoots right now, but I can quote your event on-fly. Any questions regarding standard packages or sunset coordination formula?
                </div>
              </div>

              {/* Box Input drawer footer */}
              <div className="p-3 bg-white dark:bg-zinc-900 border-t border-zinc-150 dark:border-zinc-850 flex gap-2">
                <input
                  type="text"
                  placeholder="Draft your query text..."
                  value={whatsappMsgInput}
                  onChange={(e) => setWhatsappMsgInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      window.open(`https://wa.me/923208048625?text=${encodeURIComponent(whatsappMsgInput || 'Hello Honey Lenz Studio!')}`, '_blank');
                      setWhatsappMsgInput('');
                    }
                  }}
                  className="w-full px-3.5 py-2.5 text-xs bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-850 rounded-xl focus:border-amber-500 focus:outline-none text-zinc-900 dark:text-white"
                />
                <a
                  href={`https://wa.me/923208048625?text=${encodeURIComponent(whatsappMsgInput || 'Hello Honey Lenz Studio!')}`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setWhatsappMsgInput('')}
                  className="p-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl inline-flex items-center justify-center shadow-md cursor-pointer transition-colors"
                >
                  <Compass className="w-4 h-4 text-white rotate-45" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Persistent Back-To-Top trigger */}
      {showScrollTop && (
        <button
          onClick={handleScrollToTop}
          className="fixed bottom-6 left-6 p-3.5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 hover:bg-zinc-850 dark:hover:bg-zinc-100 rounded-full shadow-2xl transition-all cursor-pointer z-45"
          title="Scroll up to top header"
          id="scroll-to-top-fab"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

    </div>
  );
}
