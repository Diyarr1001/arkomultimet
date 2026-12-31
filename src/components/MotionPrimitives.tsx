import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}) => {
  const prefersReduced = useReducedMotion();

  const initialOffset =
    prefersReduced || direction === 'none'
      ? { opacity: prefersReduced ? 1 : 0, x: 0, y: 0 }
      : direction === 'up'
        ? { opacity: 0, y: 24, x: 0 }
        : direction === 'left'
          ? { opacity: 0, x: -24, y: 0 }
          : { opacity: 0, x: 24, y: 0 };

  return (
    <motion.div
      initial={initialOffset}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: prefersReduced ? 0 : 0.65,
        delay: prefersReduced ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerGroup: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: prefersReduced ? 0 : 0.08,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      variants={{
        hidden: prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const ClipReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => {
  const prefersReduced = useReducedMotion();

  // The observer sits on the unclipped wrapper: a fully clipped element never counts as in view.
  return (
    <motion.div
      initial={prefersReduced ? 'visible' : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      className={className}
    >
      <motion.div
        className="h-full w-full"
        variants={{
          hidden: { clipPath: 'inset(0% 100% 0% 0%)' },
          visible: {
            clipPath: 'inset(0% 0% 0% 0%)',
            transition: {
              duration: prefersReduced ? 0 : 1.1,
              delay: prefersReduced ? 0 : delay,
              ease: [0.16, 1, 0.3, 1],
            },
          },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

export const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const prefersReduced = useReducedMotion();

  return (
    <motion.main
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: prefersReduced ? 0 : 0.35 }}
      className="relative min-h-screen w-full bg-transparent"
    >
      {/* Continuous subtle industrial background behind all sections */}
      <div
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#090A0C]"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#090A0C]/65 via-[#090A0C]/45 to-[#090A0C]/75" />
      </div>
      <div className="relative z-10">{children}</div>
    </motion.main>
  );
};
