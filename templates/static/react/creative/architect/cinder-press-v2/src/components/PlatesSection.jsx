import { useEffect, useRef } from 'react';
import { PLATES } from '../data/plates.js';
import { ArrowUpRight } from './Icons.jsx';

export default function PlatesSection({ onInspect, reduced }) {
  const gridRef = useRef(null);

  useEffect(() => {
    const root = gridRef.current;
    if (!root) return undefined;
    const items = Array.from(root.querySelectorAll('.plate'));
    if (reduced || typeof IntersectionObserver === 'undefined') {
      items.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -4% 0px' }
    );
    items.forEach((el) => io.observe(el));
    // Safety net: never leave a plate hidden if the observer never fires.
    const fallback = window.setTimeout(() => items.forEach((el) => el.classList.add('is-in')), 2400);
    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, [reduced]);

  return (
    <section className="plates" id="plates" aria-labelledby="plates-title">
      <div className="plates__head">
        <div className="plates__heading">
          <p className="kicker">
            <span className="kicker__sq" aria-hidden="true" />
            THE SPECIMEN BOOK — SIX PLATES
          </p>
          <h2 className="plates__title" id="plates-title">
            Six proofs, <em>pressed in violet.</em>
          </h2>
        </div>
        <p className="plates__hint">
          <span>Click any plate to inspect</span>
          <span className="plates__count">01 — 06</span>
        </p>
      </div>

      <div className="plates__grid" ref={gridRef} data-testid="plates-grid">
        {PLATES.map((p, i) => (
          <button
            key={p.id}
            className="plate reveal"
            type="button"
            data-plate={p.no}
            data-testid={`plate-${p.no}`}
            onClick={(e) => onInspect(i, e.currentTarget)}
            aria-label={`Inspect plate ${p.no} — ${p.title}`}
          >
            <span className="plate__media">
              <img
                src={p.img}
                alt={p.alt}
                width={p.w}
                height={p.h}
                loading="lazy"
                draggable="false"
                style={{ objectPosition: p.pos }}
              />
            </span>
            <span className="plate__shade" aria-hidden="true" />
            <span className="plate__top">
              <span className="plate__no">PL. {p.no}</span>
              <span className="plate__zoom" aria-hidden="true">
                <ArrowUpRight size={16} />
              </span>
            </span>
            <span className="plate__bottom">
              <span className="plate__kicker">{p.kicker}</span>
              <span className="plate__title">{p.title}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
