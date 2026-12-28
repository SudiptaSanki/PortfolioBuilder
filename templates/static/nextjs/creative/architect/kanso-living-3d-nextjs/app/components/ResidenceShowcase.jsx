'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { RESIDENCES, yen, residenceTotal } from '../lib/data.js';
import { Elevation, FloorPlan } from './ResidenceArt.jsx';

/* Horizontal Scroll Residence Showcase — six current works.
   Desktop: the section pins and vertical scroll drives the track sideways.
   Touch / short viewports / reduced motion: native horizontal scroll-snap. */
export default function ResidenceShowcase({ reduced, onInquire }) {
  const n = RESIDENCES.length;
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const viewportRef = useRef(null);
  const progressRef = useRef(null);
  const dialogRef = useRef(null);

  const [pinned, setPinned] = useState(false);
  const [extra, setExtra] = useState(0);
  const [index, setIndex] = useState(0);
  const [activeIndex, setActiveIndex] = useState(null);

  const active = activeIndex !== null ? RESIDENCES[activeIndex] : null;

  // Decide whether the pinned scroll-driven mode applies.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1000px) and (min-height: 680px)');
    const apply = () => setPinned(mq.matches && !reduced);
    apply();
    mq.addEventListener?.('change', apply);
    return () => mq.removeEventListener?.('change', apply);
  }, [reduced]);

  // Measure how far the track overflows the viewport whenever pinned / resized.
  useEffect(() => {
    if (!pinned) {
      if (trackRef.current) trackRef.current.style.transform = '';
      return undefined;
    }
    const track = trackRef.current;
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    if (!track || !section) return undefined;
    if (viewport) viewport.scrollLeft = 0;
    let raf = 0;

    const measure = () => {
      const max = Math.max(0, Math.ceil(track.scrollWidth - window.innerWidth + 28));
      setExtra((prev) => (prev === max ? prev : max));
      paint();
    };
    const paint = () => {
      raf = 0;
      const max = Math.max(0, Math.ceil(track.scrollWidth - window.innerWidth + 28));
      const top = section.getBoundingClientRect().top + window.scrollY;
      const span = section.offsetHeight - window.innerHeight;
      const p = span > 0 ? Math.max(0, Math.min(1, (window.scrollY - top) / span)) : 0;
      track.style.transform = `translate3d(${(-p * max).toFixed(1)}px, 0, 0)`;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${Math.max(0.04, p)})`;
      const idx = Math.round(p * (n - 1));
      setIndex((prev) => (prev === idx ? prev : idx));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pinned, n]);

  const onTrackScroll = useCallback(() => {
    if (pinned) return;
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;
    const cards = track.querySelectorAll('.res-card');
    if (!cards.length) return;
    const step = cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : cards[0].offsetWidth;
    const idx = Math.max(0, Math.min(n - 1, Math.round(viewport.scrollLeft / step)));
    setIndex((prev) => (prev === idx ? prev : idx));
  }, [pinned, n]);

  const goTo = useCallback((i) => {
    const target = Math.max(0, Math.min(n - 1, i));
    const behavior = reduced ? 'auto' : 'smooth';
    if (pinned) {
      const section = sectionRef.current;
      if (!section) return;
      const top = section.getBoundingClientRect().top + window.scrollY;
      const span = section.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + (span * target) / (n - 1), behavior });
    } else {
      const viewport = viewportRef.current;
      const card = trackRef.current?.querySelectorAll('.res-card')[target];
      if (viewport && card) {
        const left = Math.max(0, card.getBoundingClientRect().left - trackRef.current.getBoundingClientRect().left - 8);
        viewport.scrollTo({ left, behavior });
      }
    }
  }, [pinned, reduced, n]);

  // Dialog open/close lifecycle.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (activeIndex !== null && !d.open) {
      d.showModal();
      d.scrollTop = 0;
    }
    if (activeIndex === null && d.open) d.close();
  }, [activeIndex]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return undefined;
    const onClose = () => setActiveIndex(null);
    d.addEventListener('close', onClose);
    return () => d.removeEventListener('close', onClose);
  }, []);

  const closeDialog = useCallback(() => setActiveIndex(null), []);

  return (
    <section
      ref={sectionRef}
      id="residences"
      className={`showcase${pinned ? ' is-pinned' : ''}`}
      style={pinned ? { height: `calc(100vh + ${extra}px)` } : undefined}
      aria-labelledby="residences-title"
      data-testid="residences-section"
      data-pinned={pinned ? 'true' : 'false'}
    >
      <div className="showcase__sticky">
        <div className="wrap showcase__head">
          <div>
            <p className="kicker"><span>03</span> Current residences</p>
            <h2 className="h2" id="residences-title">Six houses,<br /><em>one climate logic.</em></h2>
          </div>
          <div className="showcase__nav">
            <p className="showcase__count" aria-live="polite">
              <b data-testid="residence-index">{String(index + 1).padStart(2, '0')}</b>
              <span>/ {String(n).padStart(2, '0')}</span>
            </p>
            <div className="showcase__arrows">
              <button type="button" className="arrow-btn" onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Previous residence" data-testid="res-prev" data-hover data-cursor="PREV">←</button>
              <button type="button" className="arrow-btn" onClick={() => goTo(index + 1)} disabled={index === n - 1} aria-label="Next residence" data-testid="res-next" data-hover data-cursor="NEXT">→</button>
            </div>
          </div>
        </div>

        <div className={`showcase__viewport${pinned ? ' is-pinned' : ''}`} ref={viewportRef} onScroll={onTrackScroll}>
          <div className="showcase__track" ref={trackRef} data-testid="res-track">
            {RESIDENCES.map((r, i) => (
              <article
                key={r.code}
                className={`res-card${i === index ? ' is-current' : ''}`}
                data-testid={`res-card-${i}`}
                aria-label={`${r.name}, ${r.place}`}
              >
                <div className="res-card__art">
                  <Elevation variant={r.viz} />
                  <span className="res-card__code">{r.code}</span>
                  <span className={`res-card__status${/Available|Immediate|One remaining/i.test(r.status) ? ' is-open' : ''}`}>{r.status}</span>
                </div>
                <div className="res-card__body">
                  <p className="res-card__place">{r.place}</p>
                  <h3 className="res-card__name">{r.name}</h3>
                  <p className="res-card__brief">{r.brief}</p>
                  <dl className="res-card__meta">
                    <div><dt>Gross</dt><dd>{r.area} m²</dd></div>
                    <div><dt>Site</dt><dd>{r.site} m²</dd></div>
                    <div><dt>Year</dt><dd>{r.year}</dd></div>
                  </dl>
                  <div className="res-card__foot">
                    <p className="res-card__price"><small>From</small>{yen(r.price)}</p>
                    <button
                      type="button"
                      className="res-card__btn"
                      onClick={() => setActiveIndex(i)}
                      data-testid={`res-open-${i}`}
                      data-hover
                      data-cursor="PLAN & PRICE"
                      aria-label={`Floorplan and pricing for ${r.name}`}
                    >
                      Floorplan &amp; pricing <span aria-hidden="true">↗</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="wrap showcase__foot">
          <div className="showcase__progress" aria-hidden="true"><i ref={progressRef} /></div>
          <div className="showcase__dots" role="tablist" aria-label="Residences">
            {RESIDENCES.map((r, i) => (
              <button
                key={r.code}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Go to ${r.name}`}
                className={`dot-btn${i === index ? ' is-active' : ''}`}
                onClick={() => goTo(i)}
                data-hover
              >
                <span>{r.code}</span>
              </button>
            ))}
          </div>
          <p className="showcase__hint" aria-hidden="true">{pinned ? 'Scroll to travel →' : 'Swipe →'}</p>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="modal res-modal"
        aria-labelledby="res-dialog-title"
        data-testid="residence-dialog"
        onClick={(e) => { if (e.target === dialogRef.current) closeDialog(); }}
      >
        {active && (
          <div className="modal__inner">
            <header className="modal__head">
              <div>
                <p className="kicker"><span>{active.code}</span>{active.place} · {active.year}</p>
                <h3 id="res-dialog-title" className="modal__title">{active.name}</h3>
              </div>
              <button type="button" className="modal__close" onClick={closeDialog} aria-label="Close floorplan and pricing" data-testid="res-close" data-hover data-cursor="ESC">✕</button>
            </header>

            <div className="res-modal__grid">
              <div className="res-modal__plan">
                <div className="res-modal__plan-frame">
                  <FloorPlan residence={active} />
                </div>
                <ul className="res-modal__features">
                  {active.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <dl className="res-modal__facts">
                  <div><dt>Layout</dt><dd>{active.beds}</dd></div>
                  <div><dt>Structure</dt><dd>{active.structure}</dd></div>
                  <div><dt>Orientation</dt><dd>{active.orientation}</dd></div>
                  <div><dt>Energy</dt><dd>{active.energy}</dd></div>
                  <div><dt>Tenure</dt><dd>{active.tenure}</dd></div>
                  <div><dt>Delivery</dt><dd>{active.delivery}</dd></div>
                </dl>
              </div>

              <div className="res-modal__sheet">
                <div className="sheet-block">
                  <h4>Room schedule</h4>
                  <table className="sheet-table" data-testid="room-schedule">
                    <tbody>
                      {active.rooms.map((r) => (
                        <tr key={r.name}>
                          <td>{r.name}</td>
                          <td className="num">{r.m2} m²</td>
                        </tr>
                      ))}
                      <tr className="is-total">
                        <td>Gross floor area</td>
                        <td className="num">{active.area} m²</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="sheet-block">
                  <h4>Pricing sheet</h4>
                  {(() => {
                    const t = residenceTotal(active);
                    return (
                      <table className="sheet-table" data-testid="pricing-sheet">
                        <tbody>
                          <tr><td>Residence base price</td><td className="num">{yen(active.price)}</td></tr>
                          {active.extras.map(([label, v]) => (
                            <tr key={label}><td>{label}</td><td className="num">{yen(v)}</td></tr>
                          ))}
                          <tr><td>Subtotal</td><td className="num">{yen(t.subtotal)}</td></tr>
                          <tr><td>Consumption tax (10%)</td><td className="num">{yen(t.tax)}</td></tr>
                          <tr className="is-total"><td>Total turnkey</td><td className="num" data-testid="pricing-total">{yen(t.total)}</td></tr>
                        </tbody>
                      </table>
                    );
                  })()}
                  <p className="sheet-note">Indicative pricing in JPY. Finishes from the Kanso material library are included in the interior package.</p>
                </div>

                <div className="res-modal__actions">
                  <button
                    type="button"
                    className="btn btn--amber"
                    onClick={() => { const r = active; closeDialog(); onInquire(r); }}
                    data-testid="reserve-viewing"
                    data-hover
                    data-cursor="VIEWING"
                  >
                    Request private viewing <span aria-hidden="true">↗</span>
                  </button>
                  <button type="button" className="btn btn--ghost" onClick={closeDialog} data-hover>Close</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
