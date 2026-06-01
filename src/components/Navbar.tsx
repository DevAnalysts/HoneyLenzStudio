import { useState } from 'react';
import { Camera, Sun, Moon, Menu, X, Search } from 'lucide-react';
import Logo from './Logo';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  darkMode: boolean;
  setDarkMode: (mode: boolean) => void;
  onSearchRequest: () => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  darkMode,
  setDarkMode,
  onSearchRequest
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'packages', label: 'Packages' },
    { id: 'blog', label: 'Blog' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-zinc-950/80 border-b border-zinc-100 dark:border-zinc-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Brand */}
          <div 
            onClick={() => handleNavClick('home')} 
            className="flex items-center cursor-pointer group"
            id="navbar-logo-branding"
          >
            <div className="w-52 h-14 md:w-56 md:h-14 flex items-center justify-start group-hover:scale-[1.02] transition-transform duration-300 animate-fade-in">
              <Logo className="w-full h-full text-zinc-900 dark:text-zinc-100" />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1" id="desktop-nav-items">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2 text-sm font-medium tracking-wide rounded-full transition-all duration-200 ${
                  activeTab === item.id
                    ? 'text-zinc-950 bg-zinc-100 dark:text-white dark:bg-zinc-900'
                    : 'text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-50 dark:hover:bg-zinc-900/50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Desktop Utilities */}
          <div className="hidden lg:flex items-center space-x-4" id="desktop-utilities">
            {/* Search Trigger */}
            <button
              onClick={onSearchRequest}
              className="p-2.5 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-50 dark:hover:bg-zinc-900 rounded-full transition-colors"
              title="Search portfolios, services, packages..."
              id="navbar-search-btn"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-50 dark:hover:bg-zinc-900 rounded-full transition-colors"
              title="Toggle theme direction"
              id="navbar-theme-toggle"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Booking CTA Button */}
            <button
              onClick={() => handleNavClick('booking')}
              className={`px-5 py-2.5 text-xs font-semibold tracking-wider uppercase rounded-full shadow-sm transition-all duration-300 ${
                activeTab === 'booking'
                  ? 'bg-amber-500 text-zinc-950 hover:bg-amber-600'
                  : 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-100'
              }`}
              id="navbar-booking-cta"
            >
              Book a Session
            </button>
          </div>

          {/* Mobile Actions Container */}
          <div className="flex items-center space-x-2 lg:hidden" id="mobile-nav-actions">
            <button
              onClick={onSearchRequest}
              className="p-2 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white rounded-full"
              id="mobile-search-trigger"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white rounded-full"
              id="mobile-theme-trigger"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white rounded-full"
              id="mobile-menu-trigger"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-20 left-0 w-full bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-900 py-4 px-6 shadow-xl transition-all" id="mobile-drawer-portal">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`py-3 px-4 text-left font-medium rounded-lg text-base transition-colors ${
                  activeTab === item.id
                    ? 'text-zinc-900 bg-zinc-100 dark:text-white dark:bg-zinc-900'
                    : 'text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('booking')}
              className="mt-4 w-full py-3.5 bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 text-center font-semibold rounded-lg tracking-wider uppercase text-sm"
              id="mobile-booking-drawer-cta"
            >
              Book a Session
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
