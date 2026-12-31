import React, { useId } from 'react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';

export const Embers: React.FC<{ count?: number }> = ({ count = 22 }) => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
    {Array.from({ length: count }, (_, i) => (
      <span
        key={i}
        className="ember"
        style={
          {
            left: `${(i * 37) % 100}%`,
            animationDuration: `${5 + (i % 6)}s`,
            animationDelay: `-${(i * 1.3) % 9}s`,
            '--drift': `${((i % 5) - 2) * 45}px`,
          } as React.CSSProperties
        }
      />
    ))}
  </div>
);

export const Marquee: React.FC<{ items: string[] }> = ({ items }) => (
  <div className="marquee">
    <div className="marquee-track">
      {[0, 1].map((copy) => (
        <ul key={copy} className="marquee-group" aria-hidden={copy === 1 || undefined}>
          {[...items, ...items].map((item, i) => (
            <li key={`${item}-${i}`} aria-hidden={i >= items.length || undefined}>
              {item}
            </li>
          ))}
        </ul>
      ))}
    </div>
  </div>
);

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="scroll-progress"
    />
  );
};

export const DrawCheck: React.FC<{ delay?: number; className?: string }> = ({
  delay = 0,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  const draw = {
    initial: { pathLength: prefersReduced ? 1 : 0 },
    whileInView: { pathLength: 1 },
    viewport: { once: true },
  };

  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <motion.circle
        cx="24"
        cy="24"
        r="21"
        stroke="currentColor"
        strokeWidth="2"
        {...draw}
        transition={{ duration: 0.9, delay }}
      />
      <motion.path
        d="M14 25l7 7 14-16"
        stroke="currentColor"
        strokeWidth="4"
        {...draw}
        transition={{ duration: 0.5, delay: delay + 0.7 }}
      />
    </svg>
  );
};

export const MeltGlyph: React.FC = () => {
  const clipId = useId();
  return (
    <svg viewBox="0 0 220 130" className="glyph" aria-hidden="true">
      <clipPath id={clipId}>
        <path d="M58 34H162L146 118H74Z" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <g className="melt-level">
          <path
            className="melt-wave"
            d="M0 62q15-9 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0V180H0Z"
            fill="#ff6a13"
          />
          <circle className="bubble" cx="92" cy="104" r="4" fill="#ffd08a" />
          <circle className="bubble" cx="122" cy="110" r="3" fill="#ffd08a" />
          <circle className="bubble" cx="138" cy="98" r="2.5" fill="#ffd08a" />
        </g>
      </g>
      <path d="M58 34H162L146 118H74Z" fill="none" stroke="#ffcfa3" strokeWidth="3" />
      {[88, 110, 132].map((x, i) => (
        <path
          key={x}
          className="heat"
          style={{ animationDelay: `${i * 0.5}s` }}
          d={`M${x} 28q-8-7 0-13t0-13`}
          fill="none"
          stroke="#ff9a3d"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
};

export const AlloyGlyph: React.FC = () => (
  <svg viewBox="0 0 220 130" className="glyph" aria-hidden="true">
    {[
      { y: 86, fill: '#8b939c', label: 'CRC' },
      { y: 58, fill: '#6b5f7a', label: 'Mn' },
      { y: 30, fill: '#c8733a', label: 'Cu' },
    ].map((plate, i) => (
      <g key={plate.label} className="plate" style={{ animationDelay: `${i * 0.25}s` }}>
        <path d={`M40 ${plate.y}l60-22 60 22-60 22Z`} fill={plate.fill} />
        <path d={`M40 ${plate.y}v8l60 22v-8Z`} fill={plate.fill} opacity="0.7" />
        <path d={`M160 ${plate.y}v8l-60 22v-8Z`} fill={plate.fill} opacity="0.5" />
        <text x="174" y={plate.y + 6} fill="#17161a" fontSize="14" fontWeight="700">
          {plate.label}
        </text>
      </g>
    ))}
  </svg>
);

export const CaliperGlyph: React.FC = () => (
  <svg viewBox="0 0 220 130" className="glyph" aria-hidden="true" fill="none">
    <path d="M20 28H200" stroke="#9cc7ff" strokeWidth="3" />
    {Array.from({ length: 19 }, (_, i) => (
      <path key={i} d={`M${20 + i * 10} 28v${i % 5 === 0 ? 12 : 7}`} stroke="#9cc7ff" />
    ))}
    <rect x="72" y="62" width="76" height="46" stroke="#fff" strokeWidth="2" />
    <circle cx="110" cy="85" r="13" stroke="#fff" strokeDasharray="4 4" />
    <path className="jaw-left" d="M72 18V112H56V18Z" fill="#9cc7ff" fillOpacity="0.85" />
    <path className="jaw-right" d="M148 18V112H164V18Z" fill="#9cc7ff" fillOpacity="0.85" />
  </svg>
);

export const CheckFlowGlyph: React.FC = () => (
  <svg viewBox="0 0 320 90" className="glyph" aria-hidden="true">
    <path d="M40 34H280" stroke="#ffffff30" strokeWidth="4" />
    <path className="flow-fill" d="M40 34H280" stroke="#ff7626" strokeWidth="4" />
    {['Charge', 'Melt', 'Visual', 'Dimension'].map((label, i) => (
      <g key={label}>
        <circle
          className="flow-node"
          style={{ animationDelay: `${i * 1.3}s` }}
          cx={40 + i * 80}
          cy="34"
          r="13"
          strokeWidth="3"
        />
        <text x={40 + i * 80} y="74" textAnchor="middle" fill="#c2c5c9" fontSize="12">
          {label}
        </text>
      </g>
    ))}
  </svg>
);
