import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const HERO_SLIDES = [
  {
    src: '/images/bg-factory-hero.jpg',
    alt: 'Industrial manufacturing complex at night with chimneys and orange illumination',
    grade: 'industrial-amber-grade',
  },
  {
    src: '/images/hero-foundry.jpg',
    alt: 'Molten metal pouring with glowing orange sparks in dark foundry',
    grade: 'contrast-110 brightness-90',
  },
  {
    src: '/images/hero-furnace.jpg',
    alt: 'Industrial induction melting furnace glowing warm orange',
    grade: 'contrast-110 brightness-90',
  },
];

interface CinematicHeroBackgroundProps {
  videoSrc?: string;
}

export const CinematicHeroBackground: React.FC<CinematicHeroBackgroundProps> = ({
  videoSrc,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 800], [0, prefersReduced ? 0 : 72]);

  useEffect(() => {
    if (prefersReduced) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7500);
    return () => clearInterval(interval);
  }, [prefersReduced]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0B090C]">
      {/* Subtle parallax + slow zoom industrial factory & foundry crossfade */}
      <motion.div style={{ y: parallaxY }} className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={HERO_SLIDES[activeIndex].src}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.8, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <img
              src={HERO_SLIDES[activeIndex].src}
              alt={HERO_SLIDES[activeIndex].alt}
              className={`w-full h-full object-cover object-center ${HERO_SLIDES[activeIndex].grade} ${
                prefersReduced ? '' : 'animate-ken-burns'
              }`}
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Optional background video layer */}
      {videoSrc && (
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/images/bg-factory-hero.jpg"
          onCanPlayThrough={() => setVideoReady(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      )}

      {/* Dramatic orange & amber industrial lighting wash */}
      <div
        className="absolute inset-0 bg-gradient-to-tr from-[#0B090C]/70 via-[#F36B16]/12 to-[#FF8A24]/18 mix-blend-screen pointer-events-none"
        aria-hidden="true"
      />

      {/* Semi-transparent black overlay & balanced #0B090C edge fades so factory lights shine through */}
      <div className="absolute inset-0 bg-[rgba(0,0,0,0.28)]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B090C]/85 via-[#0B090C]/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B090C] via-transparent to-[#0B090C]/55" />

      {/* Subtle atmospheric smoke & warm orange horizon glow */}
      <div
        className={`absolute -bottom-28 right-0 w-[680px] h-[460px] rounded-full bg-[#F36B16]/18 blur-[150px] pointer-events-none ${
          prefersReduced ? '' : 'animate-smoke-drift'
        }`}
        aria-hidden="true"
      />
      <div
        className="absolute top-1/4 left-1/3 w-[520px] h-[320px] rounded-full bg-[#FF8A24]/10 blur-[140px] pointer-events-none"
        aria-hidden="true"
      />
    </div>
  );
};
