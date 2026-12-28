import { useEffect, useRef } from 'react';
import cutout, { CUTOUT_ALT } from '../assets/cutoutData.js';
import Threads from './Threads.jsx';

export default function Hero({ reduced }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return undefined;
    if (reduced || (window.matchMedia && !window.matchMedia('(hover: hover) and (pointer: fine)').matches)) {
      el.style.setProperty('--px', '0');
      el.style.setProperty('--py', '0');
      return undefined;
    }
    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const tick = () => {
      cx += (tx - cx) * 0.09;
      cy += (ty - cy) * 0.09;
      el.style.setProperty('--px', cx.toFixed(4));
      el.style.setProperty('--py', cy.toFixed(4));
      if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };
    const onMove = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <section className="hero" ref={heroRef} data-hero aria-labelledby="hero-title">
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__grain" aria-hidden="true" />

      <div className="hero__stage">
        <div className="hero__frame" aria-hidden="true">
          <i className="hero__tick hero__tick--tl" />
          <i className="hero__tick hero__tick--tr" />
          <i className="hero__tick hero__tick--bl" />
          <i className="hero__tick hero__tick--br" />
        </div>

        <Threads />

        <h1 className="hero__title" id="hero-title">
          <span className="sr-only">Lead without losing yourself — Camila Reyes, executive coach and founder advisor</span>
          <span className="hero__script" aria-hidden="true">
            <span className="hero__script-inner">Lead</span>
          </span>
          <span className="hero__caps" aria-hidden="true">
            <span className="hero__line" style={{ '--i': 0 }}>
              <span>Without</span>
            </span>
            <span className="hero__line" style={{ '--i': 1 }}>
              <span>Losing</span>
            </span>
            <span className="hero__line" style={{ '--i': 2 }}>
              <span>Yourself</span>
            </span>
          </span>
        </h1>

        <div className="hero__figure">
          <img
            className="hero__img"
            src={cutout}
            alt={CUTOUT_ALT}
            width="737"
            height="1200"
            decoding="async"
            fetchPriority="high"
            draggable="false"
            data-cutout
          />
        </div>

        <a className="hero__scroll" href="#advisory" aria-label="Scroll to advisory formats" data-scroll-cue>
          <span>Scroll</span>
          <i aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
