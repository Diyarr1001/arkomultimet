import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  subtitle: string;
  image: string;
  imageAlt: string;
}

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  accentWord,
  subtitle,
  image,
  imageAlt,
}) => {
  const prefersReduced = useReducedMotion();

  const renderTitle = () => {
    if (!accentWord || !title.includes(accentWord)) {
      return title;
    }
    const parts = title.split(accentWord);
    return (
      <>
        {parts[0]}
        <span className="text-[#F36B21]">{accentWord}</span>
        {parts.slice(1).join(accentWord)}
      </>
    );
  };

  return (
    <section className="relative w-full min-h-[54vh] lg:min-h-[60vh] flex items-end overflow-hidden border-b border-white/10 bg-transparent">
      {/* Full-bleed background image */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={image}
          alt={imageAlt}
          className={`w-full h-full object-cover object-center opacity-75 scale-[1.03] ${
            prefersReduced ? '' : 'animate-ken-burns'
          }`}
        />
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.45)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B090C] via-[#0B090C]/45 to-[#0B090C]/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B090C]/85 via-[#0B090C]/40 to-transparent" />
        <div className="absolute -bottom-24 right-1/4 w-[480px] h-[280px] rounded-full bg-[#F36B16]/18 blur-[130px] pointer-events-none" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full edge-container pt-32 pb-14 lg:pb-20">
        <motion.div
          initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl space-y-5"
        >
          <div className="inline-flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#F36B21]" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F36B21]">
              {eyebrow}
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-white">
            {renderTitle()}
          </h1>

          <p className="text-base sm:text-lg text-[#B7B7B7] max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
