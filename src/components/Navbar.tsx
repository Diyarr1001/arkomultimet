import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X, ArrowUpRight, Mail, Sun, Moon } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArkoLogo } from './ArkoLogo';
import { ScrollProgress } from './Visuals';
import { NAV_ITEMS } from '../data/company';
import { useTheme } from '../hooks/useTheme';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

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
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#0B090C]/92 backdrop-blur-xl border-b border-white/10 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.18)]'
          : 'bg-gradient-to-b from-[#0B090C]/95 via-[#0B090C]/55 to-transparent py-5'
      }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Official ARKO Wordmark */}
        <Link
          to="/"
          className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B16]"
          aria-label="ARKO Multimet Home"
        >
          <ArkoLogo
            variant="wordmark"
            className="h-8 sm:h-9 lg:h-10 w-[112px] sm:w-[126px] lg:w-[140px]"
            tone="white"
          />
        </Link>

        {/* Desktop Navigation (lg and above, all items visible without wrapping) */}
        <nav
          className="hidden lg:flex items-center gap-4 xl:gap-7"
          aria-label="Main Navigation"
        >
          {NAV_ITEMS.filter((item) => item.path !== '/contact').map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`group relative py-1.5 whitespace-nowrap text-[12px] xl:text-[13px] font-medium uppercase tracking-[0.1em] xl:tracking-[0.12em] transition-colors ${
                  isActive ? 'text-white' : 'text-[#B7B7B7] hover:text-white'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 bottom-0 h-[2px] bg-[#F36B16] transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right CTA, Theme Toggle & Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center justify-center p-2.5 rounded-sm border border-white/15 bg-[#171419]/80 hover:border-[#FF7626] text-white transition-colors"
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-[#FF7626]" /> : <Moon className="w-4 h-4 text-[#FF7626]" />}
          </button>

          <Link
            to="/contact"
            className="ui-button ui-button-primary hidden sm:inline-flex items-center gap-2 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.12em] px-4 lg:px-5 py-2.5"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Contact Us</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2 text-white border border-white/15 bg-[#171419]/90 hover:border-[#F36B16] transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Navigation Drawer */}
      <ScrollProgress />
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden absolute left-0 right-0 top-full h-[calc(100dvh-100%)] bg-[#0B090C]/98 backdrop-blur-lg border-t border-white/10 overflow-y-auto px-5 sm:px-8 py-6 flex flex-col justify-between"
          >
            <div className="flex flex-col divide-y divide-white/10">
              {NAV_ITEMS.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`py-3.5 flex items-center justify-between text-lg font-display uppercase tracking-[0.08em] ${
                      isActive ? 'text-[#F36B16]' : 'text-white hover:text-[#F36B16]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-60" />
                  </Link>
                );
              })}
              <Link
                to="/careers"
                className={`py-3.5 flex items-center justify-between text-lg font-display uppercase tracking-[0.08em] ${
                  location.pathname === '/careers'
                    ? 'text-[#F36B16]'
                    : 'text-[#B7B7B7] hover:text-[#F36B16]'
                }`}
              >
                <span>Careers</span>
                <ArrowUpRight className="w-4 h-4 opacity-60" />
              </Link>
            </div>

            <div className="pt-6 pb-4 border-t border-white/10 space-y-4">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#F36B16] hover:bg-[#FF8A24] text-white text-sm font-semibold uppercase tracking-[0.12em] px-6 py-3.5 transition-colors"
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
