// Maru Press — small motion helpers shared by the Svelte components.
// Everything here respects prefers-reduced-motion and writes styles directly
// (no component re-renders per frame).

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
export const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

export const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const finePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// One-time clip-path wipe as an element enters the viewport (headings, images).
// CSS lives in main.css under `.wipe` / `.wipe.is-in`.
export function wipeIn(params = {}) {
  return (node) => {
    if (typeof window === 'undefined') return;
    const delay = params.delay ?? 0;
    if (delay) node.style.setProperty('--wipe-delay', `${delay}ms`);
    node.classList.add('wipe');
    if (prefersReduced() || !('IntersectionObserver' in window)) {
      node.classList.add('is-in');
      return;
    }
    // Observe the parent: Chromium's IntersectionObserver treats a fully clipped
    // element (clip-path inset 0 100% 0 0) as not intersecting, so the clipped
    // heading itself never triggers. Its unclipped parent always does.
    const target = node.parentElement || node;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            node.classList.add('is-in');
            io.disconnect();
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.12 }
    );
    io.observe(target);
    return () => io.disconnect();
  };
}

// One-time quiet rise + fade (transform + opacity only, never contributes to CLS).
export function reveal(params = {}) {
  return (node) => {
    if (typeof window === 'undefined') return;
    const delay = params.delay ?? 0;
    if (delay) node.style.setProperty('--reveal-delay', `${delay}ms`);
    node.classList.add('reveal');
    if (prefersReduced() || !('IntersectionObserver' in window)) {
      node.classList.add('is-in');
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.disconnect();
          }
        }
      },
      { rootMargin: '0px 0px -5% 0px', threshold: 0.06 }
    );
    io.observe(node);
    return () => io.disconnect();
  };
}

// Restrained magnetic pull for one primary link, fine pointers only.
export function magnetic(strength = 0.16, maxPull = 4) {
  return (node) => {
    if (typeof window === 'undefined') return;
    if (!finePointer() || prefersReduced()) return;
    let rect = null;
    const enter = () => {
      rect = node.getBoundingClientRect();
    };
    const move = (ev) => {
      if (!rect) rect = node.getBoundingClientRect();
      const dx = clamp((ev.clientX - (rect.left + rect.width / 2)) * strength, -maxPull, maxPull);
      const dy = clamp((ev.clientY - (rect.top + rect.height / 2)) * strength, -maxPull, maxPull);
      node.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
    };
    const leave = () => {
      rect = null;
      node.style.transform = '';
    };
    node.addEventListener('pointerenter', enter);
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerleave', leave);
    node.addEventListener('blur', leave);
    return () => {
      node.removeEventListener('pointerenter', enter);
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerleave', leave);
      node.removeEventListener('blur', leave);
      node.style.transform = '';
    };
  };
}

// Scroll lock shared by the colophon dialog and the mobile menu sheet.
let lockCount = 0;
export function lockScroll() {
  if (typeof document === 'undefined') return;
  lockCount += 1;
  document.documentElement.classList.add('is-locked');
}
export function unlockScroll() {
  if (typeof document === 'undefined') return;
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) document.documentElement.classList.remove('is-locked');
}
