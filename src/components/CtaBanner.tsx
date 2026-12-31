import React from 'react';
import { Link } from 'react-router';
import { ArrowRight, Mail } from 'lucide-react';
import { Reveal } from './MotionPrimitives';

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
    <section className="section-charcoal relative w-full overflow-hidden">
      <div className="edge-container py-16 lg:py-24">
        <Reveal>
          <div className="flex flex-col items-start gap-10">
            <div className="max-w-5xl space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.24em]">{eyebrow}</p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-7xl font-extrabold uppercase leading-[0.95]">
                {title}
              </h2>
              <p className="text-base sm:text-lg font-medium leading-relaxed max-w-2xl">
                {description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                to={primaryTo}
                className="ui-button ui-button-primary inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold uppercase tracking-[0.14em] px-8 py-4"
              >
                <Mail className="w-4 h-4" />
                <span>{primaryLabel}</span>
              </Link>
              <Link
                to={secondaryTo}
                className="ui-button ui-button-secondary inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold uppercase tracking-[0.14em] px-8 py-4"
              >
                <span>{secondaryLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
