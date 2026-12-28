'use client';

/**
 * Native hardware-accelerated browser scrolling (zero JS RAF scroll hijacking).
 * Removing Lenis eliminates continuous 16ms main-thread wheel loops that fought
 * trackpads, live preview modals, and marquee GPU compositing.
 */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
