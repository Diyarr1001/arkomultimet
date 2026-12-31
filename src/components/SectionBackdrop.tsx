import React from 'react';
import { useReducedMotion } from 'framer-motion';

interface SectionBackdropProps {
  variant: 'molten' | 'factory' | 'furnace' | 'ambient';
}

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

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-to-r from-[#090A0C]/20 via-transparent to-[#090A0C]/20" />
      <div
        className={`absolute bottom-0 right-1/4 w-[520px] h-[320px] rounded-full bg-[#F36B16]/18 blur-[130px] ${
          prefersReduced ? '' : 'animate-smoke-drift'
        }`}
      />
    </div>
  );
};
