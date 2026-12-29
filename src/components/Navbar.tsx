import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArkoLogo } from './ArkoLogo';
import { NAV_ITEMS } from '../data/company';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#090909]/95 backdrop-blur-md border-b border-white/10 py-3'
          : 'bg-gradient-to-b from-[#090909]/85 via-[#090909]/45 to-transparent py-4'
      }`}
    >
      <div className="w-full px-4 sm:px-5 lg:px-6 flex items-center justify-between gap-4">
        {/* Official ARKO Wordmark */}
        <Link
          to="/"
          className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B21]"
          aria-label="ARKO Multimet Home"
        >
          <ArkoLogo variant="wordmark" className="h-9 sm:h-10 w-auto" tone="white" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-7" aria-label="Main Navigation">
          {NAV_ITEMS.filter((item) => item.path !== '/contact').map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`group relative py-1.5 text-[13px] font-medium uppercase tracking-[0.12em] transition-colors ${
                  isActive ? 'text-white' : 'text-[#B7B7B7] hover:text-white'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 bottom-0 h-[2px] bg-[#F36B21] transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Compact Desktop / Tablet Navigation (lg to xl) */}
        <nav className="hidden lg:flex xl:hidden items-center gap-5" aria-label="Primary Navigation">
          {NAV_ITEMS.filter(
            (item) =>
              item.path !== '/contact' &&
              item.path !== '/infrastructure'
          ).map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`group relative py-1.5 text-xs font-medium uppercase tracking-[0.1em] transition-colors ${
                  isActive ? 'text-white' : 'text-[#B7B7B7] hover:text-white'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 bottom-0 h-[2px] bg-[#F36B21] transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right CTA & Mobile Trigger */}
        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-2 bg-[#F36B21] hover:bg-[#FF7E38] text-white text-xs font-semibold uppercase tracking-[0.12em] px-5 py-2.5 transition-all duration-200"
          >
            <span>Contact Us</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2 text-white border border-white/15 bg-[#111214]/80 hover:border-[#F36B21] transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden fixed inset-x-0 top-[64px] bottom-0 bg-[#090909] border-t border-white/10 overflow-y-auto px-5 py-8 flex flex-col justify-between"
          >
            <div className="flex flex-col divide-y divide-white/10">
              {NAV_ITEMS.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`py-4 flex items-center justify-between text-lg font-display uppercase tracking-[0.08em] ${
                      isActive ? 'text-[#F36B21]' : 'text-white hover:text-[#F36B21]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-60" />
                  </Link>
                );
              })}
              <Link
                to="/careers"
                className={`py-4 flex items-center justify-between text-lg font-display uppercase tracking-[0.08em] ${
                  location.pathname === '/careers'
                    ? 'text-[#F36B21]'
                    : 'text-[#B7B7B7] hover:text-[#F36B21]'
                }`}
              >
                <span>Careers</span>
                <ArrowUpRight className="w-4 h-4 opacity-60" />
              </Link>
            </div>

            <div className="pt-8 border-t border-white/10 space-y-4">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#F36B21] hover:bg-[#FF7E38] text-white text-sm font-semibold uppercase tracking-[0.12em] px-6 py-3.5 transition-colors"
              >
                <span>Send Technical Enquiry</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <p className="text-xs text-[#7A7D82] leading-relaxed">
                Plot No. D-176, Five Star MIDC, Kagal, Kolhapur, Maharashtra – 416216, India.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
