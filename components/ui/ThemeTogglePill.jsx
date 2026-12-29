'use client';

import React from 'react';
import { cn } from '@/lib/utils';

const SUN_RAY_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

function SunEightDotsIcon({ active }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={cn('theme-svg-icon theme-sun-icon', active && 'is-active')}
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="4.2"
        fill="currentColor"
        className={cn('theme-sun-disc', active && 'is-active')}
      />
      {SUN_RAY_ANGLES.map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const radius = 7.6;
        const cx = Number((12 + radius * Math.cos(rad)).toFixed(3));
        const cy = Number((12 + radius * Math.sin(rad)).toFixed(3));
        return (
          <circle
            key={angle}
            cx={cx}
            cy={cy}
            r="1.15"
            fill="currentColor"
            opacity={active ? 0.95 : 0.75}
          />
        );
      })}
    </svg>
  );
}

function MoonWithWavesIcon({ active }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={cn('theme-svg-icon theme-moon-icon', active && 'is-active')}
      aria-hidden="true"
    >
      <path
        d="M14.8 4.2C11.1 4.2 8.2 7.1 8.2 10.7C8.2 11.7 8.4 12.6 8.8 13.4C10.1 13.1 11.2 13.6 12.1 14.1C13.1 14.6 14.1 14.6 15.2 14.0C16.2 13.4 17.3 13.5 18.4 14.1C19.2 13.1 19.7 11.9 19.9 10.5C17.2 10.7 14.9 8.6 14.9 5.9C14.9 5.3 15.0 4.7 15.2 4.2C15.1 4.2 14.9 4.2 14.8 4.2Z"
        fill="currentColor"
      />
      <path
        d="M5.2 15.6C6.4 14.7 7.7 14.7 8.9 15.6C10.1 16.5 11.4 16.5 12.6 15.6C13.8 14.7 15.1 14.7 16.3 15.6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn('theme-moon-wave-top', active && 'is-active')}
      />
      <path
        d="M6.8 18.8C7.9 18.0 9.1 18.0 10.2 18.8C11.3 19.6 12.5 19.6 13.6 18.8C14.7 18.0 15.9 18.0 17.0 18.8"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn('theme-moon-wave-bottom', active && 'is-active')}
      />
    </svg>
  );
}

export function ThemeTogglePill({
  isDark,
  onToggle,
  showLabel = true,
  size = 'md',
  className = '',
}) {
  const isSmall = size === 'sm';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={
        isDark
          ? 'Dark mode active — Switch to Daylight Blueprint light mode'
          : 'Light mode active — Switch to Midnight Blueprint dark mode'
      }
      title={
        isDark
          ? 'Midnight Blueprint (Dark) — Click for Light Mode'
          : 'Daylight Blueprint (Light) — Click for Dark Mode'
      }
      onClick={onToggle}
      className={cn('theme-pill-btn', className)}
    >
      {showLabel && (
        <span className="theme-pill-label">
          <span
            key={isDark ? 'dark-label' : 'light-label'}
            className="theme-pill-label-text"
          >
            {isDark ? 'Dark' : 'Light'}
          </span>
        </span>
      )}

      <span className={cn('theme-pill-frame', isSmall && 'is-sm')}>
        <span className="theme-pill-well">
          <span className={cn('theme-pill-thumb', isDark && 'is-dark')}>
            <span className="theme-pill-rim" />
          </span>

          <span className={cn('theme-pill-station', !isDark && 'is-active')}>
            <SunEightDotsIcon active={!isDark} />
          </span>

          <span className={cn('theme-pill-station', isDark && 'is-active')}>
            <MoonWithWavesIcon active={isDark} />
          </span>
        </span>
      </span>
    </button>
  );
}
