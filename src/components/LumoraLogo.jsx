import React from 'react';

/**
 * Iconic open-circle power/beacon glyph used as the "o" in LumoraVibe
 * and as the footer mark from the November 2026 brand deck.
 */
export function LumoraMark({ className = 'w-5 h-5', strokeWidth = 2.4 }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M11.2 9.2a9.5 9.5 0 1 0 9.6 0"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M16 4.5v10"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * LumoraVibe wordmark matching the November 2026 corporate deck typography
 * with the signature illuminated "o" beacon emblem.
 */
export function LumoraWordmark({ size = 'md', className = '' }) {
  const sizes = {
    sm: {
      text: 'text-lg tracking-[-0.025em]',
      mark: 'w-[16px] h-[16px] -mx-[0.5px] translate-y-[0.5px]',
      stroke: 2.6,
    },
    md: {
      text: 'text-2xl tracking-[-0.03em]',
      mark: 'w-[21px] h-[21px] -mx-[0.5px] translate-y-[0.5px]',
      stroke: 2.5,
    },
    lg: {
      text: 'text-4xl sm:text-5xl tracking-[-0.035em]',
      mark: 'w-[34px] h-[34px] sm:w-[42px] sm:h-[42px] mx-[0.5px] translate-y-[1px]',
      stroke: 2.4,
    },
  };

  const s = sizes[size] || sizes.md;

  return (
    <span
      className={`inline-flex items-baseline font-semibold text-[#9A5B2A] select-none ${s.text} ${className}`}
    >
      <span>Lum</span>
      <span className="inline-flex items-center justify-center self-center">
        <LumoraMark className={s.mark} strokeWidth={s.stroke} />
      </span>
      <span>raVibe</span>
    </span>
  );
}
