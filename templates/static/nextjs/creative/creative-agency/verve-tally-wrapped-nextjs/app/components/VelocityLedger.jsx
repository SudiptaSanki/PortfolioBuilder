'use client';

import { useEffect, useRef } from 'react';
import { LEDGER } from '../lib/data.js';

/* Velocity-stretch kinetic ledger.
   Inspired by the velocity-based stretch shader in Codrops' Nov 2025 WebGL
   portfolio breakdown (Roman Jean-Elie): rows near the viewport centre stretch
   along Y and open their tracking in proportion to scroll speed, then ease out
   as the scroll settles. Pure DOM + CSS custom properties, no library. */

export default function VelocityLedger() {
  const sectionRef = useRef(null);
  const rowsRef = useRef([]);
  const fillRef = useRef(null);
  const readRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;

    let lastY = window.scrollY || 0;
    let sv = 0;
    let raf = 0;
    let visible = true;
    let lastShown = '';

    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    }, { rootMargin: '120px 0px' });
    io.observe(section);

    const frame = () => {
      const y = window.scrollY || 0;
      const dy = y - lastY;
      lastY = y;
      const raw = Math.min(1, Math.abs(dy) / 26);
      sv = sv * 0.84 + raw * 0.16;
      if (sv < 0.002) sv = 0;

      if (visible) {
        const vh = window.innerHeight || 900;
        const cy = vh / 2;
        for (let i = 0; i < rowsRef.current.length; i += 1) {
          const row = rowsRef.current[i];
          if (!row) continue;
          const r = row.getBoundingClientRect();
          const c = r.top + r.height / 2;
          const dist = Math.min(1, Math.abs(c - cy) / (vh * 0.62));
          const env = Math.cos(dist * Math.PI / 2);
          const st = sv * env;
          row.style.setProperty('--st', st.toFixed(3));
        }
        const v = Math.min(1, sv * 1.35);
        section.style.setProperty('--vel', v.toFixed(3));
        if (fillRef.current) fillRef.current.style.transform = `scaleX(${v.toFixed(3)})`;
        const label = `v ${v.toFixed(2)}`;
        if (readRef.current && label !== lastShown) {
          readRef.current.textContent = label;
          lastShown = label;
        }
        section.dataset.vel = v.toFixed(3);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return (
    <section className="ledger" ref={sectionRef} aria-labelledby="ledger-title" data-testid="ledger" data-vel="0">
      <div className="ledger__head">
        <div className="ledger__head-text">
          <p className="ledger__kicker">The year, line by line</p>
          <h2 id="ledger-title" className="ledger__h2">A wrap is just a year, told in the right order.</h2>
          <p className="ledger__sub">
            Seven moments we count with every client. Scroll fast — the ledger stretches with your speed.
          </p>
        </div>
        <div className="ledger__meter" aria-hidden="true">
          <div className="ledger__meter-top">
            <span className="ledger__meter-label">scroll velocity</span>
            <span className="ledger__meter-read" ref={readRef} data-testid="vel-readout">v 0.00</span>
          </div>
          <div className="ledger__meter-track">
            <span className="ledger__meter-fill" ref={fillRef} data-testid="vel-fill" />
          </div>
          <p className="ledger__meter-hint">Rows stretch near the centre of the screen as you scroll.</p>
        </div>
      </div>

      <div className="ledger__rows" role="list">
        {LEDGER.map((row, i) => (
          <article
            key={row.n}
            className="ledger__row"
            role="listitem"
            ref={(el) => { rowsRef.current[i] = el; }}
            data-testid={`ledger-row-${row.n}`}
          >
            <span className="ledger__n">{row.n}</span>
            <span className="ledger__period">{row.period}</span>
            <div className="ledger__main">
              <h3 className="ledger__title">{row.title}</h3>
              <p className="ledger__note">{row.note}</p>
            </div>
            <span className="ledger__tally">{row.tally}</span>
            <span className="ledger__stretch" aria-hidden="true" />
          </article>
        ))}
      </div>
    </section>
  );
}
