'use client';

import { useEffect, useRef } from 'react';
import { PHOTOS } from '../lib/data';

export default function DepthShowcase() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = mq.matches;
    let raf = 0;
    let mx = 0;
    let my = 0;
    let tmx = 0;
    let tmy = 0;
    let sp = 0;
    let curSp = 0;

    const paint = () => {
      el.style.setProperty('--mx', mx.toFixed(3));
      el.style.setProperty('--my', my.toFixed(3));
      el.style.setProperty('--sp', curSp.toFixed(3));
    };

    const tick = () => {
      raf = 0;
      mx += (tmx - mx) * 0.09;
      my += (tmy - my) * 0.09;
      curSp += (sp - curSp) * 0.12;
      paint();
      const delta = Math.abs(tmx - mx) + Math.abs(tmy - my) + Math.abs(sp - curSp);
      if (delta > 0.002 && !reduced) raf = requestAnimationFrame(tick);
      else {
        mx = tmx;
        my = tmy;
        curSp = sp;
        paint();
      }
    };
    const kick = () => {
      if (reduced) {
        paint();
        return;
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      if (reduced || e.pointerType === 'touch') return;
      const r = el.getBoundingClientRect();
      tmx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      tmy = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
      kick();
    };
    const onLeave = () => {
      tmx = 0;
      tmy = 0;
      kick();
    };
    const onScroll = () => {
      if (reduced) return;
      const r = el.getBoundingClientRect();
      const center = r.top + r.height / 2;
      const half = window.innerHeight / 2 + r.height / 2;
      sp = Math.max(-1, Math.min(1, (window.innerHeight / 2 - center) / half));
      kick();
    };
    const onMq = () => {
      reduced = mq.matches;
      if (reduced) {
        cancelAnimationFrame(raf);
        raf = 0;
        mx = 0;
        my = 0;
        tmx = 0;
        tmy = 0;
        sp = 0;
        curSp = 0;
        paint();
      }
    };

    paint();
    onScroll();
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    if (mq.addEventListener) mq.addEventListener('change', onMq);
    else mq.addListener(onMq);

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      if (mq.removeEventListener) mq.removeEventListener('change', onMq);
      else mq.removeListener(onMq);
    };
  }, []);

  return (
    <section className="depth" ref={ref} id="floor" aria-labelledby="depth-title">
      <div className="depth__media">
        <img
          className="depth__photo"
          src={PHOTOS.depth}
          alt="Athlete swinging a kettlebell in a dark gym"
          width="1600"
          height="1067"
          loading="lazy"
          data-testid="depth-photo"
        />
      </div>
      <div className="depth__scrim" aria-hidden="true" />
      <div className="depth__glow" aria-hidden="true" />
      <div className="depth__ghost" aria-hidden="true">STRONG</div>

      <div className="depth__type">
        <p className="kicker">THE FLOOR</p>
        <h2 id="depth-title" className="depth__title">
          PICK IT
          <br />
          UP.
        </h2>
        <p className="depth__line">Real iron. Real coaching.</p>
        <div className="depth__ctas">
          <a href="/programs/" className="btn btn--solid">Find your program</a>
          <a href="/training-lab/" className="btn btn--ghost">Open load lab</a>
        </div>
      </div>

      <div className="depth__float" aria-hidden="true">
        <span className="depth__shadow" />
        <img
          className="depth__cut"
          src="/ironpulse-barbell-kettlebell-cut.webp"
          alt=""
          width="1100"
          height="734"
          draggable="false"
        />
      </div>
    </section>
  );
}
