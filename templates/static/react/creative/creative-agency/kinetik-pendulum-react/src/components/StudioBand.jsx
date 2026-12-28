import { useEffect, useRef } from 'react';
import { STUDIO_PHOTOS } from '../data/content.js';
import { CAMERA_CUTOUT } from '../lib/cutout.js';

// 4-plane real-photo parallax band + local rembg camera cutout.
export default function StudioBand({ reduced }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const planes = Array.from(el.querySelectorAll('[data-depth]'));
    const reset = () => planes.forEach((n) => { n.style.transform = n.dataset.base || 'none'; });
    if (reduced) {
      reset();
      el.dataset.sy = '0.00';
      return undefined;
    }
    let raf = 0;
    let mx = 0;
    let my = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const span = (vh + r.height) / 2 || 1;
      const prog = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / span));
      el.dataset.sy = prog.toFixed(2);
      planes.forEach((n) => {
        const d = parseFloat(n.dataset.depth || '0');
        const x = (-mx * d).toFixed(1);
        const y = (-my * d * 0.45 + prog * d * 1.5).toFixed(1);
        n.style.transform = `${n.dataset.base || ''} translate3d(${x}px, ${y}px, 0)`.trim();
      });
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
    const onMove = (e) => {
      mx = (e.clientX / (window.innerWidth || 1)) * 2 - 1;
      my = (e.clientY / (window.innerHeight || 1)) * 2 - 1;
      schedule();
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('pointermove', onMove, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <section className="studio" id="studio" ref={ref} aria-labelledby="studio-title">
      <div className="studio-bg" data-depth="8">
        <img src={STUDIO_PHOTOS.far} alt="" aria-hidden="true" draggable="false" />
      </div>
      <div className="studio-plane p-glass" data-depth="16">
        <img src={STUDIO_PHOTOS.glass} alt="" aria-hidden="true" loading="lazy" draggable="false" />
      </div>
      <div className="studio-plane p-lens" data-depth="26">
        <img src={STUDIO_PHOTOS.lens} alt="" aria-hidden="true" loading="lazy" draggable="false" />
      </div>
      <div className="studio-plane p-arch" data-depth="34">
        <img src={STUDIO_PHOTOS.arch} alt="" aria-hidden="true" loading="lazy" draggable="false" />
      </div>
      <div className="studio-veil" aria-hidden="true" />
      <div className="studio-copy">
        <span className="eyebrow light">02 — Studio</span>
        <h2 id="studio-title">Motion with <span className="lime">mass.</span></h2>
        <p>Independent brand &amp; motion studio. Est. 2019.</p>
      </div>
      <div className="studio-cut" data-depth="46" data-base="translate(-50%, -50%)">
        <img src={CAMERA_CUTOUT} alt="" aria-hidden="true" width="1000" height="979" loading="lazy" draggable="false" />
      </div>
    </section>
  );
}
