import { useEffect, useState } from 'react';

export interface ScrollStateOptions {
  headerThreshold?: number;
  topButtonThreshold?: number;
}

export interface ScrollState {
  scrollY: number;
  isScrolled: boolean;
  showScrollToTop: boolean;
}

export function prefersReducedMotion(): boolean {
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function'
  ) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useScrollState(
  options: ScrollStateOptions = {},
): ScrollState {
  const headerThreshold = options.headerThreshold ?? 24;
  const topButtonThreshold = options.topButtonThreshold ?? 360;

  const [scrollY, setScrollY] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY : 0,
  );

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const nextY = window.scrollY;
      setScrollY((prev) => (prev === nextY ? prev : nextY));
    };

    const handleScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return {
    scrollY,
    isScrolled: scrollY > headerThreshold,
    showScrollToTop: scrollY > topButtonThreshold,
  };
}
