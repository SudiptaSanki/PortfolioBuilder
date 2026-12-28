'use client';

import { useEffect, useRef, useState } from 'react';
import { PROCESS, METRICS } from '../lib/data.js';

/* Studio Process & Sustainability Metrics. Lean, typographic, visual-first:
   a four-step ribbon on the left and four measured bars on the right. */
export default function ProcessMetrics({ reduced }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (reduced) { setInView(true); return undefined; }
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined') { setInView(true); return undefined; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { setInView(true); io.disconnect(); } });
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <section
      ref={ref}
      id="method"
      className={`method section${inView ? ' is-inview' : ''}`}
      aria-labelledby="method-title"
      data-testid="method-section"
    >
      <div className="wrap">
        <div className="method__head">
          <p className="kicker"><span>04</span> Method &amp; metrics</p>
          <h2 className="h2" id="method-title">Slow drawing,<br /><em>measured building.</em></h2>
          <p className="lede">Twelve months from first site walk to keys. Every claim below is measured after the first full year of occupancy.</p>
        </div>

        <div className="method__grid">
          <ol className="process" aria-label="Studio process">
            {PROCESS.map((p) => (
              <li key={p.n} className="process__step" data-testid={`process-${p.n}`} data-hover>
                <span className="process__n">{p.n}</span>
                <div className="process__body">
                  <div className="process__row">
                    <h3>{p.title}</h3>
                    <span className="process__when">{p.when}</span>
                  </div>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="metrics" aria-label="Sustainability metrics">
            <p className="metrics__cap">Verified performance — 2024–25 completions, n = 14</p>
            {METRICS.map((m) => (
              <div key={m.label} className="metric" data-testid="metric">
                <div className="metric__top">
                  <span className="metric__value">{m.value}</span>
                  <div>
                    <p className="metric__label">{m.label}</p>
                    <p className="metric__note">{m.note}</p>
                  </div>
                </div>
                <div className="metric__bar" role="presentation">
                  <i style={{ '--w': `${m.pct}%` }} />
                </div>
              </div>
            ))}
            <p className="metrics__foot">Method: operational data logged hourly; embodied carbon by one-click LCA (EN 15978, stages A1–A5).</p>
          </div>
        </div>
      </div>
    </section>
  );
}
