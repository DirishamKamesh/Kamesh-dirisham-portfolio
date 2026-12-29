'use client';

import { useSyncExternalStore, useCallback, useMemo } from 'react';
import { soundController } from '@/lib/sound';

export type PortfolioTheme = 'dark' | 'light';

export interface ThemeTokens {
  canvas: string;
  surface: string;
  elevated: string;
  headerBg: string;
  textPrimary: string;
  textSecondary: string;
  borderSubtle: string;
  borderStrong: string;
  accentPrimary: string;
  accentPrimaryFg: string;
  accentCta: string;
  accentCtaFg: string;
  iconRest: string;
  iconHover: string;
}

const STORAGE_KEY = 'dk-portfolio-theme';
const THEME_EVENT = 'dk-portfolio-theme-change';

const DARK_TOKENS: ThemeTokens = {
  canvas: '#0D1929',
  surface: '#14263F',
  elevated: '#1D3557',
  headerBg: 'rgba(20, 38, 63, 0.9)',
  textPrimary: '#F1FAEE',
  textSecondary: '#9CB8CC',
  borderSubtle: '#243E5C',
  borderStrong: '#457B9D',
  accentPrimary: '#A8DADC',
  accentPrimaryFg: '#0D1929',
  accentCta: '#E63946',
  accentCtaFg: '#F1FAEE',
  iconRest: '#9CB8CC',
  iconHover: '#A8DADC',
};

const LIGHT_TOKENS: ThemeTokens = {
  canvas: '#F1FAEE',
  surface: '#FFFFFF',
  elevated: '#E4F2EC',
  headerBg: 'rgba(241, 250, 238, 0.92)',
  textPrimary: '#1D3557',
  textSecondary: '#3B6B8A',
  borderSubtle: '#A8DADC',
  borderStrong: '#457B9D',
  accentPrimary: '#1D3557',
  accentPrimaryFg: '#F1FAEE',
  accentCta: '#E63946',
  accentCtaFg: '#F1FAEE',
  iconRest: '#1D3557',
  iconHover: '#E63946',
};

const listeners = new Set<() => void>();

function notifyThemeListeners() {
  listeners.forEach((listener) => listener());
}

export function getThemeSnapshot(): PortfolioTheme {
  if (typeof document === 'undefined') return 'dark';
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'light' || attr === 'dark') {
    return attr;
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore storage read errors
  }
  return 'dark';
}

function getServerSnapshot(): PortfolioTheme {
  return 'dark';
}

function subscribeToTheme(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};

  listeners.add(callback);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY && (event.newValue === 'light' || event.newValue === 'dark')) {
      document.documentElement.setAttribute('data-theme', event.newValue);
      document.documentElement.style.colorScheme = event.newValue;
      callback();
    }
  };

  const handleThemeEvent = () => callback();

  window.addEventListener(THEME_EVENT, handleThemeEvent);
  window.addEventListener('storage', handleStorage);

  // Observe root data-theme attribute mutations so any external or script change triggers immediate re-render
  let observer: MutationObserver | null = null;
  if (typeof MutationObserver !== 'undefined' && document.documentElement) {
    observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.type === 'attributes' && mutation.attributeName === 'data-theme') {
          callback();
          break;
        }
      }
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
  }

  return () => {
    listeners.delete(callback);
    window.removeEventListener(THEME_EVENT, handleThemeEvent);
    window.removeEventListener('storage', handleStorage);
    if (observer) {
      observer.disconnect();
    }
  };
}

export function applyPortfolioTheme(nextTheme: PortfolioTheme) {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-theme', nextTheme);
  document.documentElement.style.colorScheme = nextTheme;
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.setAttribute(
      'content',
      nextTheme === 'dark' ? '#0D1929' : '#F1FAEE'
    );
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
  } catch {
    // Ignore storage restrictions
  }
  notifyThemeListeners();
  window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: { theme: nextTheme } }));
}

export function useTheme() {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerSnapshot
  );

  const isDark = theme === 'dark';
  const isLight = theme === 'light';

  const toggleTheme = useCallback(() => {
    const current = getThemeSnapshot();
    const next: PortfolioTheme = current === 'dark' ? 'light' : 'dark';
    soundController.playSubtleTick(next === 'dark' ? 520 : 660);
    applyPortfolioTheme(next);
  }, []);

  const setTheme = useCallback((next: PortfolioTheme) => {
    soundController.playSubtleTick(next === 'dark' ? 520 : 660);
    applyPortfolioTheme(next);
  }, []);

  const tokens = useMemo<ThemeTokens>(
    () => (isDark ? DARK_TOKENS : LIGHT_TOKENS),
    [isDark]
  );

  return {
    theme,
    isDark,
    isLight,
    tokens,
    toggleTheme,
    setTheme,
  };
}

