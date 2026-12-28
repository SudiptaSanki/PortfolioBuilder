import React, { useEffect, useRef, useState } from 'react';
import { HOURS, TIMES } from '../data/content.js';
import { getStudyURL } from '../lib/art.js';
import LazyArt from './LazyArt.jsx';

export default function Chronicle() {
  const sectionRef = useRef(null);
  const hoursRef = useRef(null);
  const hourEls = useRef([]);
  const [active, setActive] = useState(0);

  // connected scroll-linked reveals
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return undefined;
    const els = Array.from(root.querySelectorAll('.reveal'));
    const reduced =
      typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.setAttribute('data-shown', '1'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-shown', '1');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // rail fill and the one active hour (drives the glowing dot on the spine)
  useEffect(() => {
    const el = hoursRef.current;
    if (!el) return undefined;
    let raf = 0;
    const compute = () => {
      raf = 0;
      const vh = Math.max(1, window.innerHeight);
      const rect = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (vh * 0.56 - rect.top) / Math.max(1, rect.height)));
      el.style.setProperty('--rail', `${(p * 100).toFixed(1)}%`);
      let next = 0;
      hourEls.current.forEach((node, i) => {
        if (!node) return;
        const r = node.getBoundingClientRect();
        if (r.top < vh * 0.6) next = i;
      });
      setActive((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="chronicle" className="chronicle" ref={sectionRef} aria-labelledby="chronicle-title">
      <div className="wrap">
        <div className="section-intro reveal">
          <h2 id="chronicle-title" className="section-title">
            Four hours,
            <br />
            <em>one pond.</em>
          </h2>
          <p className="section-lede">
            Giverny Echo arranges its centennial retrospective the way a pond would: not by year, but by the
            angle of the light. Each room holds a single hour and asks you to stay until it changes.
          </p>
        </div>

        <div className="hours" ref={hoursRef}>
          <div className="hours-rail" aria-hidden="true">
            <span className="hours-rail-fill" />
          </div>

          {HOURS.map((hour, i) => {
            const pigments = (TIMES[hour.id]?.pigments || []).slice(0, 3);
            return (
              <article
                key={hour.id}
                ref={(node) => {
                  hourEls.current[i] = node;
                }}
                className={`hour reveal${i % 2 === 1 ? ' is-flipped' : ''}${active === i ? ' is-active' : ''}`}
                aria-labelledby={`hour-title-${hour.id}`}
              >
                <div className="hour-time">
                  <span className="hour-clock">{hour.hour}</span>
                  <span className="hour-name">{hour.time}</span>
                  <span className="hour-dots" aria-hidden="true">
                    {pigments.map((p) => (
                      <span key={p.name} style={{ background: p.hex }} />
                    ))}
                  </span>
                </div>

                <div className="hour-copy">
                  <h3 id={`hour-title-${hour.id}`} className="hour-title">
                    {hour.title}
                  </h3>
                  {hour.paragraphs.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                  <p className="hour-pigment">
                    <span>Pigments</span>
                    {hour.pigment}
                  </p>
                </div>

                <figure className="hour-art">
                  <div className="study-frame">
                    <LazyArt
                      getSrc={() => getStudyURL(hour, TIMES[hour.id])}
                      depKey={hour.id}
                      alt={`${hour.caption} — original painted pond study`}
                    />
                  </div>
                  <figcaption>{hour.caption}</figcaption>
                </figure>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
