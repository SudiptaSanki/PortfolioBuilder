'use client';

import { useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CASES, FILTERS } from '../lib/content.js';
import CoverCanvas from './CoverCanvas';
import CaseDialog from './CaseDialog';

export default function CaseArchive() {
  const [filter, setFilter] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);
  const openerRef = useRef(null);

  const shown = useMemo(
    () => CASES.filter((c) => filter === 'All' || c.type === filter),
    [filter]
  );

  function openCase(gi, el) {
    openerRef.current = el;
    setActiveIndex(gi);
  }

  function handleClosed() {
    setActiveIndex(null);
    const op = openerRef.current;
    if (op) requestAnimationFrame(() => op.focus());
  }

  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <header className="sec-head">
          <div className="sec-heading">
            <h2 id="work-title" className="sec-title">
              Case Archive
            </h2>
            <p className="sec-lede">
              Six recent commissions in ordered dither, glyph rendering and print-first web.
            </p>
          </div>
          <div className="filter-row">
            <div className="filters" role="group" aria-label="Filter cases by discipline">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  className={`filter-btn${filter === f ? ' is-active' : ''}`}
                  aria-pressed={filter === f}
                  data-testid={`filter-${f.toLowerCase()}`}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
            <span className="filter-count" aria-live="polite" data-testid="filter-count">
              {shown.length} {shown.length === 1 ? 'project' : 'projects'}
            </span>
          </div>
        </header>

        <ul className="work-grid" data-testid="work-grid" data-filter={filter} key={filter}>
          {shown.map((c, i) => {
            const gi = CASES.indexOf(c);
            return (
              <li className="work-item" key={c.id} style={{ '--span': c.span, '--i': i }}>
                <button
                  type="button"
                  className="work-card"
                  data-testid="work-card"
                  data-case={c.id}
                  aria-haspopup="dialog"
                  onClick={(e) => openCase(gi, e.currentTarget)}
                >
                  <span className="work-media" style={{ aspectRatio: c.ratio }}>
                    <CoverCanvas artKey={c.art} />
                    <span className="work-cta" aria-hidden="true">
                      <span>Open colophon</span>
                      <ArrowUpRight size={15} strokeWidth={2.2} />
                    </span>
                  </span>
                  <span className="work-meta">
                    <span className="work-name">{c.name}</span>
                    <span className="work-kind">{c.type}</span>
                    <span className="work-year">{c.year}</span>
                  </span>
                  <span className="work-line">{c.line}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <CaseDialog index={activeIndex} onChange={setActiveIndex} onClosed={handleClosed} />
    </section>
  );
}
