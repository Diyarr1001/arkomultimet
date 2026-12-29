import React from 'react';
import { useReducedMotion } from 'framer-motion';

interface SectionBackdropProps {
  variant: 'molten' | 'factory' | 'furnace' | 'ambient';
}

/**
 * Background-only visual layer (z-0) that keeps industrial factory and molten-metal
 * photography clearly visible behind and between translucent cards while preserving text contrast.
 */
export const SectionBackdrop: React.FC<SectionBackdropProps> = ({ variant }) => {
  const prefersReduced = useReducedMotion();

  if (variant === 'ambient') {
    return (
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div
          className={`absolute -top-32 -right-32 w-[540px] h-[540px] rounded-full bg-[#F36B16]/12 blur-[150px] ${
            prefersReduced ? '' : 'animate-smoke-drift'
          }`}
        />
        <div className="absolute -bottom-40 -left-32 w-[480px] h-[480px] rounded-full bg-[#FF8A24]/10 blur-[140px]" />
      </div>
    );
  }

  const imageMap = {
    molten: {
      src: '/images/hero-foundry.jpg',
      position: 'object-right lg:object-center',
      opacity: 'opacity-90',
      grade: 'contrast-110 saturate-115 brightness-105',
      overlay: 'bg-gradient-to-r from-[#090A0C]/75 via-[#090A0C]/30 to-transparent',
    },
    factory: {
      src: '/images/bg-factory-hero.jpg',
      position: 'object-center',
      opacity: 'opacity-65',
      grade: 'industrial-amber-grade',
      overlay: 'bg-gradient-to-r from-[#090A0C]/90 via-[#090A0C]/70 to-[#090A0C]/50',
    },
    furnace: {
      src: '/images/hero-furnace.jpg',
      position: 'object-center',
      opacity: 'opacity-65',
      grade: 'contrast-110 saturate-110',
      overlay: 'bg-gradient-to-r from-[#090A0C]/90 via-[#090A0C]/70 to-[#090A0C]/50',
    },
  }[variant];

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <img
        src={imageMap.src}
        alt=""
        loading="lazy"
        className={`w-full h-full object-cover ${imageMap.position} ${imageMap.opacity} ${imageMap.grade} ${
          prefersReduced ? '' : 'animate-ken-burns'
        }`}
      />
      {/* Balanced dark overlay for readability without hiding photography */}
      <div className={`absolute inset-0 ${imageMap.overlay}`} />
      {/* Soft top/bottom edge blend */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0B090C]/80 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B090C]/80 to-transparent" />
      {/* Warm orange/amber industrial glow */}
      <div
        className={`absolute bottom-0 right-1/4 w-[520px] h-[320px] rounded-full bg-[#F36B16]/18 blur-[130px] ${
          prefersReduced ? '' : 'animate-smoke-drift'
        }`}
      />
    </div>
  );
};
