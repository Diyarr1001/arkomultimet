import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, ArrowUpRight } from 'lucide-react';
import { ArkoLogo } from './ArkoLogo';
import { COMPANY_INFO } from '../data/company';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 w-full bg-[#0B090C]/95 backdrop-blur-md border-t border-white/10 text-[#B7B7B7]">
      <div className="edge-container py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block" aria-label="ARKO Multimet Home">
              <ArkoLogo variant="main" className="h-24 w-[128px]" tone="silver" />
            </Link>
            <p className="text-sm leading-relaxed text-[#B7B7B7] max-w-sm">
              {COMPANY_INFO.name} is an industrial enterprise registered in the casting of
              non-ferrous metals ({COMPANY_INFO.nicCode}), focused on precision engineering,
              metallurgical discipline, and dependable industrial partnerships.
            </p>
            <div className="pt-1 flex items-center gap-3 text-xs font-mono-tech text-[#7A7D82]">
              <span className="inline-block w-2 h-2 bg-[#F36B16] shrink-0" />
              <span>CIN: {COMPANY_INFO.cin}</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="hover:text-[#F36B16] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#F36B16] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/manufacturing" className="hover:text-[#F36B16] transition-colors">
                  Manufacturing
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-[#F36B16] transition-colors">
                  Products &amp; Alloys
                </Link>
              </li>
              <li>
                <Link to="/industries" className="hover:text-[#F36B16] transition-colors">
                  Industries
                </Link>
              </li>
            </ul>
          </div>

          {/* Information Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Information
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/quality" className="hover:text-[#F36B16] transition-colors">
                  Quality
                </Link>
              </li>
              <li>
                <Link to="/infrastructure" className="hover:text-[#F36B16] transition-colors">
                  Infrastructure
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-[#F36B16] transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F36B16] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Registered Facility
            </h3>
            <div className="space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#F36B16] shrink-0 mt-1" />
                <address className="not-italic leading-relaxed">
                  {COMPANY_INFO.address.line1}
                  <br />
                  {COMPANY_INFO.address.line2}
                  <br />
                  {COMPANY_INFO.address.line3}
                </address>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#F36B16] shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.contactPlaceholders.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {COMPANY_INFO.contactPlaceholders.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#F36B16] shrink-0" />
                <span>{COMPANY_INFO.contactPlaceholders.phone}</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F36B16] hover:text-white transition-colors"
              >
                <span>Initiate Business Enquiry</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#070608]">
        <div className="edge-container py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#7A7D82]">
          <p>© 2026 ARKO Multimet Private Limited. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
