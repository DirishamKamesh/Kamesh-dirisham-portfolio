'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { ArrowUp } from 'lucide-react';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { useTheme } from '@/hooks/useTheme';
import { soundController } from '@/lib/sound';
import { cn } from '@/lib/utils';

export function BackToTopButton() {
  const reducedMotion = useReducedMotionPref();
  const { theme } = useTheme();
  const [visible, setVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroEl =
        document.getElementById('hero-section') ||
        document.getElementById('hero-heading')?.closest('section');

      const threshold = heroEl
        ? Math.max(360, heroEl.offsetTop + heroEl.offsetHeight - 96)
        : 520;

      setVisible(scrollY > threshold);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        const pct = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
        setScrollProgress(pct);
      } else {
        setScrollProgress(0);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const scrollToTop = useCallback(() => {
    soundController.playSubtleTick(640);
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, [reducedMotion]);

  return (
    <div
      className={cn('back-to-top-wrap', visible && 'is-visible')}
      aria-hidden={!visible}
    >
      <button
        type="button"
        onClick={scrollToTop}
        data-theme-mode={theme}
        tabIndex={visible ? 0 : -1}
        aria-label="Back to top of page"
        title="Back to top"
        className="back-to-top-btn"
      >
        <span className="back-to-top-icon">
          <ArrowUp className="back-to-top-arrow" aria-hidden="true" />
        </span>

        <span className="back-to-top-label">TOP</span>

        <span aria-hidden="true" className="back-to-top-track">
          <span
            className="back-to-top-fill"
            style={{ width: `${scrollProgress}%` }}
          />
        </span>
      </button>
    </div>
  );
}
