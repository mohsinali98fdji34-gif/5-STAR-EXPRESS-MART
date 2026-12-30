import React from 'react';

export default function BrandLogo({ variant = 'light', size = 'md', className = '' }) {
  const isDark = variant === 'dark'; // dark background -> white text
  const scaleClass =
    size === 'sm'
      ? 'h-9'
      : size === 'lg'
      ? 'h-14'
      : size === 'xl'
      ? 'h-20'
      : 'h-11';

  return (
    <div className={`inline-flex items-center gap-2 select-none ${scaleClass} ${className}`}>
      {/* Sculpted 5 + Star emblem matching storefront identity */}
      <svg
        viewBox="0 0 76 68"
        className="h-full w-auto shrink-0 drop-shadow-sm"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`logoGreen-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#22C55E" />
            <stop offset="55%" stopColor="#006837" />
            <stop offset="100%" stopColor="#064E3B" />
          </linearGradient>
          <linearGradient id={`logoGold-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFE100" />
            <stop offset="100%" stopColor="#EAB308" />
          </linearGradient>
        </defs>
        {/* Stylized '5' silhouette */}
        <path
          d="M12 8 H46 L42 20 H23 L20 30 C25 27 33 27 40 31 C49 36 52 46 47 55 C41 64 27 66 15 61 C8 58 4 53 3 47 L16 44 C17 48 21 51 26 52 C32 53 36 50 37 46 C38 41 34 37 28 37 C23 37 19 39 16 41 L6 38 L12 8 Z"
          fill={`url(#logoGreen-${variant})`}
        />
        {/* Dynamic Star cutting through the 5 */}
        <path
          d="M44 10 L49 24 L64 24 L52 33 L56 48 L44 39 L32 48 L36 33 L24 24 L39 24 Z"
          fill={isDark ? '#FFFFFF' : '#FFFFFF'}
          stroke={`url(#logoGold-${variant})`}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M44 15 L47.6 25.4 L58.6 25.4 L49.6 31.8 L53 42.2 L44 35.8 L35 42.2 L38.4 31.8 L29.4 25.4 L40.4 25.4 Z"
          fill={`url(#logoGold-${variant})`}
        />
      </svg>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-1.5">
          <span
            className={`font-display font-black tracking-tight uppercase ${
              size === 'sm' ? 'text-[10px]' : size === 'lg' ? 'text-xs' : 'text-[11px]'
            } ${isDark ? 'text-[#FACC15]' : 'text-[#052E16]'}`}
          >
            STARS
          </span>
          <span
            className={`font-display font-black italic tracking-tighter uppercase ${
              size === 'sm'
                ? 'text-lg'
                : size === 'lg'
                ? 'text-3xl'
                : size === 'xl'
                ? 'text-4xl'
                : 'text-2xl'
            } ${isDark ? 'text-[#4ADE80]' : 'text-[#006837]'}`}
          >
            EXPRESS
          </span>
        </div>
        <div className="flex items-center justify-end gap-1.5 -mt-0.5">
          <span
            className={`h-[2px] flex-1 rounded-full ${
              isDark ? 'bg-[#FACC15]/70' : 'bg-[#FACC15]'
            }`}
          />
          <span
            className={`font-display font-extrabold tracking-[0.22em] uppercase ${
              size === 'sm' ? 'text-[9px]' : size === 'lg' ? 'text-xs' : 'text-[10px]'
            } ${isDark ? 'text-white' : 'text-[#0A0A0A]'}`}
          >
            MART
          </span>
        </div>
      </div>
    </div>
  );
}
