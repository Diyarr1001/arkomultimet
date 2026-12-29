import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import { SectionBackdrop } from './SectionBackdrop';

interface CtaBannerProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({
  eyebrow = 'Industrial Partnerships',
  title = 'READY TO DISCUSS NON-FERROUS CASTING REQUIREMENTS?',
  description = 'Connect with ARKO Multimet Private Limited in Five Star MIDC, Kagal, Kolhapur for technical discussions, alloy enquiries, and industrial collaboration.',
  primaryLabel = 'Contact Our Team',
  primaryTo = '/contact',
  secondaryLabel = 'Explore Capabilities',
  secondaryTo = '/products',
}) => {
  return (
    <section className="relative w-full bg-transparent border-t border-white/10 overflow-hidden">
      <SectionBackdrop variant="factory" />
      <div className="absolute inset-0 industrial-grid-bg opacity-35 pointer-events-none" />

      <div className="relative z-10 edge-container py-16 lg:py-24">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[#F36B21]" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F36B21]">
                  {eyebrow}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight leading-[1.02] text-white">
                {title}
              </h2>
              <p className="text-[#B7B7B7] text-base sm:text-lg leading-relaxed max-w-2xl">
                {description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                to={primaryTo}
                className="group inline-flex items-center gap-2.5 rounded-sm bg-[#FF7626] hover:bg-[#FF8E47] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>{primaryLabel}</span>
              </Link>
              <Link
                to={secondaryTo}
                className="group inline-flex items-center gap-2.5 rounded-sm border border-white/25 hover:border-[#FF7626] bg-[#202327]/80 text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-all"
              >
                <span>{secondaryLabel}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
