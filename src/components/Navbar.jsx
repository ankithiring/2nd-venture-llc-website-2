import React, { useState, useEffect, useRef } from 'react';
import { Phone, ArrowRight } from 'lucide-react';

export const Navbar = ({ navigation, company, contact }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);

      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // Bottom of page detection
      if (scrollY + windowHeight >= documentHeight - 120) {
        setActiveHash('#contact');
        return;
      }

      // Top of page
      if (scrollY < 100) {
        setActiveHash('');
        return;
      }

      const scrollPosition = scrollY + 120;
      const sectionElements = navigation
        .map(item => {
          const el = document.getElementById(item.href.substring(1));
          return el ? { href: item.href, top: el.getBoundingClientRect().top + scrollY } : null;
        })
        .filter(Boolean)
        .sort((a, b) => a.top - b.top);

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        if (scrollPosition >= sectionElements[i].top) {
          setActiveHash(sectionElements[i].href);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navigation]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const headerHeight = headerRef.current ? headerRef.current.offsetHeight : 60;

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'py-2.5 bg-white/85 dark:bg-[#0B0F19]/85 backdrop-blur-xl border-b border-slate-200/80 dark:border-white/[0.08] shadow-[0_1px_3px_0_rgba(0,0,0,0.04)] dark:shadow-[0_1px_3px_0_rgba(0,0,0,0.4)]'
          : 'py-3.5 bg-white/60 dark:bg-[#0B0F19]/60 backdrop-blur-lg border-b border-slate-200/40 dark:border-white/[0.04]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-11 sm:h-12">
          
          {/* Brand Identity / Logo — Apple / Linear Minimalism */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group focus:outline-none flex-shrink-0"
            aria-label={`${company.name} Home`}
          >
            <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-blue-600 text-white font-heading font-black text-sm shadow-sm shadow-blue-500/25 group-hover:scale-105 transition-transform duration-200">
              <span>2V</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-heading font-extrabold text-[15px] sm:text-base tracking-tight text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                2nd Venture
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 hidden sm:inline-block">
                Staffing
              </span>
            </div>
          </a>

          {/* Centered Desktop Nav Links — Apple / Linear Floating Pill */}
          <nav className="hidden lg:flex items-center gap-0.5 p-1 rounded-full bg-slate-900/[0.04] dark:bg-white/[0.06] border border-slate-900/[0.06] dark:border-white/[0.08] backdrop-blur-md">
            {navigation.map((item) => {
              const isActive = activeHash === item.href;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={`px-3.5 py-1 text-xs font-semibold rounded-full transition-all duration-150 ${
                    isActive
                      ? 'text-white bg-blue-600 shadow-xs shadow-blue-500/30'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.08]'
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </nav>

          {/* Right Action Stack — Consolidated, Streamlined, No Clutter */}
          <div className="hidden md:flex items-center gap-3 flex-shrink-0">
            {/* Direct Phone Line */}
            {contact?.phone && (
              <a
                href={`tel:${contact.phone}`}
                className="hidden xl:inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors px-2.5 py-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-white/[0.05]"
                title={`Call Recruitment: ${contact.phone}`}
              >
                <Phone className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>{contact.phone}</span>
              </a>
            )}

            {/* Single High-End Primary Button */}
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4.5 py-1.5 sm:px-5 sm:py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-full shadow-sm shadow-blue-600/25 hover:shadow-md hover:shadow-blue-600/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 group"
            >
              <span>Hire Talent</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Mobile Right: Minimalist Hamburger Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-9 h-9 rounded-lg bg-slate-900/[0.04] dark:bg-white/[0.06] border border-slate-900/[0.06] dark:border-white/[0.08] flex flex-col items-center justify-center gap-1 focus:outline-none transition-colors hover:border-blue-500"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              <span
                className={`w-4 h-0.5 bg-slate-800 dark:bg-slate-200 rounded-full transition-all duration-300 ease-in-out ${
                  mobileMenuOpen ? 'rotate-45 translate-y-1.5 bg-blue-600 dark:bg-blue-400' : ''
                }`}
              />
              <span
                className={`w-4 h-0.5 bg-slate-800 dark:bg-slate-200 rounded-full transition-all duration-200 ease-in-out ${
                  mobileMenuOpen ? 'opacity-0 scale-x-0' : 'opacity-100'
                }`}
              />
              <span
                className={`w-4 h-0.5 bg-slate-800 dark:bg-slate-200 rounded-full transition-all duration-300 ease-in-out ${
                  mobileMenuOpen ? '-rotate-45 -translate-y-1.5 bg-blue-600 dark:bg-blue-400' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu — High-End Glass */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          style={{ top: `${headerHeight}px` }}
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-fadeIn"
            style={{ top: `${headerHeight}px` }}
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer Body */}
          <div className="relative z-50 bg-white/95 dark:bg-[#0B0F19]/95 backdrop-blur-2xl border-b border-slate-200 dark:border-white/[0.08] shadow-2xl px-5 pt-3 pb-6 animate-slideDownDrawer max-h-[calc(100vh-64px)] overflow-y-auto">
            {/* Quick Header */}
            <div className="flex items-center justify-between pb-2.5 mb-2 border-b border-slate-200/80 dark:border-white/[0.08]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 font-heading">
                Menu
              </span>
              <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                IT Staffing Solutions
              </span>
            </div>

            {/* Links */}
            <nav className="flex flex-col gap-1">
              <a
                href="#home"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold rounded-xl transition-all ${
                  activeHash === '' || activeHash === '#home'
                    ? 'text-white bg-blue-600 shadow-xs'
                    : 'text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.06]'
                }`}
              >
                <span>Home</span>
                <ArrowRight className="w-3.5 h-3.5 opacity-60" />
              </a>

              {navigation.map((item) => {
                const isActive = activeHash === item.href;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold rounded-xl transition-all ${
                      isActive
                        ? 'text-white bg-blue-600 shadow-xs'
                        : 'text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.06]'
                    }`}
                  >
                    <span>{item.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="mt-4 pt-3.5 border-t border-slate-200/80 dark:border-white/[0.08] flex flex-col gap-2.5">
              {contact?.phone && (
                <a
                  href={`tel:${contact.phone}`}
                  className="flex items-center justify-center gap-2 w-full py-2.5 px-4 text-xs font-semibold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.08] rounded-xl"
                >
                  <Phone className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  <span>Call Recruitment: {contact.phone}</span>
                </a>
              )}

              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2.5 px-4 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-md shadow-blue-600/25"
              >
                <span>Hire Talent</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
