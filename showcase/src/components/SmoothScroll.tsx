'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

declare global {
  interface Window {
    __pbLenis?: Lenis | null;
  }
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const isDesktopViewport = window.innerWidth >= 1024;
    const cores = navigator.hardwareConcurrency || 4;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 4;

    if (prefersReduced || !finePointer || !isDesktopViewport || cores < 4 || memory < 4) {
      window.__pbLenis = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    window.__pbLenis = lenis;
    let rafId = 0;

    function raf(time: number) {
      if (document.hidden) {
        rafId = 0;
        return;
      }
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    const handleVisibility = () => {
      if (document.hidden) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else if (!rafId) {
        rafId = requestAnimationFrame(raf);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    rafId = requestAnimationFrame(raf);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      if (rafId) cancelAnimationFrame(rafId);
      lenis.destroy();
      if (window.__pbLenis === lenis) {
        window.__pbLenis = null;
      }
    };
  }, []);

  return <>{children}</>;
}
