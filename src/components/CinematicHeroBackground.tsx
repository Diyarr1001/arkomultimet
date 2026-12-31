import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const HERO_SLIDES = [
  {
    src: '/images/hero-foundry-1280.webp',
    fallback: '/images/hero-foundry.jpg',
    alt: 'Illustrative non-ferrous molten metal pouring inside a foundry',
  },
  {
    src: '/images/hero-furnace-1280.webp',
    fallback: '/images/hero-furnace.jpg',
    alt: 'Illustrative industrial melting furnace glowing warm orange',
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

  useEffect(() => {
    if (prefersReduced || videoReady) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [prefersReduced, videoReady]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0D0E10]">
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={HERO_SLIDES[activeIndex].src}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 1.4, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <picture className="w-full h-full block">
              <source srcSet={HERO_SLIDES[activeIndex].src} type="image/webp" />
              <img
                src={HERO_SLIDES[activeIndex].fallback}
                alt={HERO_SLIDES[activeIndex].alt}
                className={`w-full h-full object-cover object-center ${
                  prefersReduced ? '' : 'animate-ken-burns'
                }`}
              />
            </picture>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Optional real plant video layer with poster fallback */}
      {videoSrc && (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/hero-foundry-1280.webp"
          onCanPlayThrough={() => setVideoReady(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      )}

      {/* Restrained graphite/charcoal scrims for WCAG AA text contrast */}
      <div className="absolute inset-0 bg-[#0D0E10]/55" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0D0E10]/92 via-[#0D0E10]/65 to-[#0D0E10]/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0D0E10] via-transparent to-[#0D0E10]/45"
        aria-hidden="true"
      />
    </div>
  );
};
