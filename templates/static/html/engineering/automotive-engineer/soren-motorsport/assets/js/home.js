/* ==========================================================================
   Soren Motorsport — home: multi-layer 3D parallax stage
   Each plane sits at its own Z depth and drifts at its own rate.
   ========================================================================== */
(() => {
  'use strict';

  const stage = document.querySelector('[data-stage]');
  const hero = document.querySelector('[data-hero]');
  if (!stage || !hero) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* plane: [z-depth px, base scale, scroll rate] */
  const planes = [
    { el: stage.querySelector('.stage-bg'), z: -150, scale: 1.13, rate: 0.10, tilt: 10 },
    { el: stage.querySelector('.stage-haze'), z: -90, scale: 1.04, rate: 0.18, tilt: 16 },
    { el: stage.querySelector('.hero-copy'), z: 25, scale: 1, rate: -0.10, tilt: 22 },
    { el: stage.querySelector('.stage-car'), z: 70, scale: 1, rate: -0.26, tilt: 34 }
  ].filter(p => p.el);

  /* debug switch — ?planes=bg|copy|car narrows the stage while profiling */
  const only = new URLSearchParams(location.search).get('planes');
  const active = only
    ? planes.filter((p) => only.split(',').includes(
        p.el.classList.contains('stage-bg') ? 'bg'
        : p.el.classList.contains('hero-copy') ? 'copy'
        : p.el.classList.contains('stage-car') ? 'car' : 'haze'))
    : planes;

  let scrollY = 0;
  let px = 0;
  let py = 0;
  let raf = 0;

  const apply = () => {
    raf = 0;
    const h = stage.offsetHeight || 1;
    const p = Math.min(scrollY / h, 1.6);

    active.forEach((plane) => {
      const drift = scrollY * plane.rate;
      const lift = plane.el.classList.contains('hero-copy') ? -p * 26 : 0;
      const fade = plane.el.classList.contains('hero-copy') ? Math.max(0, 1 - p * 1.15) : 1;
      plane.el.style.transform =
        `translate3d(${(px * plane.tilt).toFixed(2)}px, ${(drift + py * plane.tilt * 0.35 + lift).toFixed(2)}px, 0) scale(${plane.scale})`;
      if (plane.el.classList.contains('hero-copy')) plane.el.style.opacity = fade.toFixed(3);
    });

    hero.style.setProperty('--hero-p', p.toFixed(3));
  };

  const schedule = () => {
    if (!raf) raf = requestAnimationFrame(apply);
  };

  const onScroll = () => {
    scrollY = window.scrollY || 0;
    schedule();
  };

  const onPointer = (e) => {
    const rect = stage.getBoundingClientRect();
    px = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    py = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    schedule();
  };

  const resetPointer = () => { px = 0; py = 0; schedule(); };

  const enable = () => {
    window.addEventListener('scroll', onScroll, { passive: true });
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      stage.addEventListener('pointermove', onPointer, { passive: true });
      stage.addEventListener('pointerleave', resetPointer, { passive: true });
    }
    window.addEventListener('resize', schedule);
    onScroll();
  };

  const disable = () => {
    window.removeEventListener('scroll', onScroll);
    stage.removeEventListener('pointermove', onPointer);
    stage.removeEventListener('pointerleave', resetPointer);
    window.removeEventListener('resize', schedule);
    active.forEach((plane) => {
      plane.el.style.transform = '';
      plane.el.style.opacity = '';
    });
    hero.style.removeProperty('--hero-p');
  };

  if (reduce.matches) {
    disable();
  } else {
    enable();
  }

  if (typeof reduce.addEventListener === 'function') {
    reduce.addEventListener('change', (e) => { e.matches ? disable() : enable(); });
  }
})();
