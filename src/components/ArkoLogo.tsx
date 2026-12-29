import React from 'react';

interface ArkoLogoProps {
  variant?: 'main' | 'wordmark' | 'emblem';
  className?: string;
  tone?: 'silver' | 'white';
}

/**
 * Official ARKO Multimet logo rendered from the supplied Main and Wordmark artwork,
 * preserving original emblem geometry, custom ARKO letterforms, and MULTIMET spacing.
 */
export const ArkoLogo: React.FC<ArkoLogoProps> = ({
  variant = 'wordmark',
  className = 'h-10 w-auto',
  tone = 'silver',
}) => {
  const fill = tone === 'white' ? '#FFFFFF' : '#B7B7B7';

  if (variant === 'emblem') {
    return (
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="ARKO Multimet Emblem"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M24 6H96C105.941 6 114 14.0589 114 24V96C114 105.941 105.941 114 96 114H24C14.0589 114 6 105.941 6 96V24C6 14.0589 14.0589 6 24 6ZM24 14C18.4772 14 14 18.4772 14 24V34C32 34 48 26 62 14H24ZM74 14C56 32 35 42 14 42V55C34 55 56 44 74 28C86 18 96 14 106 18V14H74ZM106 28C94 24 80 31 66 44C51 58 32 66 14 65V83C14 92 22 100 32 100C49 100 61 88 61 74C61 61 48 53 33 56C47 50 64 56 71 69C77 80 89 88 106 87V28ZM106 96C90 97 76 92 67 82C61 93 48 106 32 106H96C101.523 106 106 101.523 106 96Z"
          fill={fill}
        />
      </svg>
    );
  }

  if (variant === 'main') {
    return (
      <svg
        viewBox="0 0 360 270"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`aspect-[4/3] shrink-0 ${className}`}
        role="img"
        aria-label="ARKO Multimet Private Limited"
      >
        {/* Top Rounded Emblem */}
        <g transform="translate(118, 8) scale(1.03)">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M24 6H96C105.941 6 114 14.0589 114 24V96C114 105.941 105.941 114 96 114H24C14.0589 114 6 105.941 6 96V24C6 14.0589 14.0589 6 24 6ZM24 14C18.4772 14 14 18.4772 14 24V34C32 34 48 26 62 14H24ZM74 14C56 32 35 42 14 42V55C34 55 56 44 74 28C86 18 96 14 106 18V14H74ZM106 28C94 24 80 31 66 44C51 58 32 66 14 65V83C14 92 22 100 32 100C49 100 61 88 61 74C61 61 48 53 33 56C47 50 64 56 71 69C77 80 89 88 106 87V28ZM106 96C90 97 76 92 67 82C61 93 48 106 32 106H96C101.523 106 106 101.523 106 96Z"
            fill={fill}
          />
        </g>

        {/* ARKO Custom Wordmark */}
        <g transform="translate(18, 152)">
          {/* A with center dot */}
          <path
            d="M34 4C37.5 4 40.5 6 42.5 9.5L68 54H57.5L36.8 17.5C35.5 15.2 32.5 15.2 31.2 17.5L10.5 54H0L25.5 9.5C27.5 6 30.5 4 34 4Z"
            fill={fill}
          />
          <circle cx="34" cy="44" r="5.2" fill={fill} />

          {/* R */}
          <path
            d="M84 6H122C136 6 145 14 145 25C145 34.5 137.5 41.5 125.5 43L146 54H131L111 42.5H93.5V54H84V6ZM93.5 14.5V34.5H120C129 34.5 135 30.5 135 24.5C135 18.5 129 14.5 120 14.5H93.5Z"
            fill={fill}
          />

          {/* K */}
          <path
            d="M164 6H174V28L204 6H219L187 29.5L221 54H205L174 31.5V54H164V6Z"
            fill={fill}
          />

          {/* O */}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M254 6H298C313 6 324 15.5 324 30C324 44.5 313 54 298 54H254C239 54 228 44.5 228 30C228 15.5 239 6 254 6ZM255 15C244.5 15 238 21 238 30C238 39 244.5 45 255 45H297C307.5 45 314 39 314 30C314 21 307.5 15 297 15H255Z"
            fill={fill}
          />
        </g>

        {/* MULTIMET Sub-wordmark */}
        <text
          x="180"
          y="242"
          textAnchor="middle"
          fill={fill}
          fontFamily="Inter, sans-serif"
          fontSize="16"
          fontWeight="600"
          letterSpacing="12"
        >
          MULTIMET
        </text>
      </svg>
    );
  }

  // Horizontal Wordmark for Header & Compact Placements
  return (
    <svg
      viewBox="0 0 360 104"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`aspect-[360/104] shrink-0 ${className}`}
      role="img"
      aria-label="ARKO Multimet"
    >
      <g transform="translate(18, 12)">
        {/* A with center dot */}
        <path
          d="M34 4C37.5 4 40.5 6 42.5 9.5L68 54H57.5L36.8 17.5C35.5 15.2 32.5 15.2 31.2 17.5L10.5 54H0L25.5 9.5C27.5 6 30.5 4 34 4Z"
          fill={fill}
        />
        <circle cx="34" cy="44" r="5.2" fill={fill} />

        {/* R */}
        <path
          d="M84 6H122C136 6 145 14 145 25C145 34.5 137.5 41.5 125.5 43L146 54H131L111 42.5H93.5V54H84V6ZM93.5 14.5V34.5H120C129 34.5 135 30.5 135 24.5C135 18.5 129 14.5 120 14.5H93.5Z"
          fill={fill}
        />

        {/* K */}
        <path
          d="M164 6H174V28L204 6H219L187 29.5L221 54H205L174 31.5V54H164V6Z"
          fill={fill}
        />

        {/* O */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M254 6H298C313 6 324 15.5 324 30C324 44.5 313 54 298 54H254C239 54 228 44.5 228 30C228 15.5 239 6 254 6ZM255 15C244.5 15 238 21 238 30C238 39 244.5 45 255 45H297C307.5 45 314 39 314 30C314 21 307.5 15 297 15H255Z"
          fill={fill}
        />
      </g>

      <text
        x="180"
        y="94"
        textAnchor="middle"
        fill={fill}
        fontFamily="Inter, sans-serif"
        fontSize="15.5"
        fontWeight="600"
        letterSpacing="12"
      >
        MULTIMET
      </text>
    </svg>
  );
};
