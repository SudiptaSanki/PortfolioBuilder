import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { COMMISSIONS, CATEGORIES } from '../data/commissions.js';

export default function Commissions({ filter, setFilter }) {
  const [openId, setOpenId] = useState(null);
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  const shown = useMemo(
    () => (filter === 'All' ? COMMISSIONS : COMMISSIONS.filter((c) => c.category === filter)),
    [filter]
  );
  const index = openId ? shown.findIndex((c) => c.id === openId) : -1;
  const current = index >= 0 ? shown[index] : null;

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (current) {
      if (!d.open) {
        try {
          d.showModal();
        } catch (e) {
          d.setAttribute('open', '');
        }
        document.documentElement.classList.add('sheet-open');
        requestAnimationFrame(() => {
          if (closeRef.current) closeRef.current.focus();
        });
      }
      const panel = d.querySelector('.sheet__panel');
      if (panel) panel.scrollTop = 0;
    } else {
      if (d.open) {
        try {
          d.close();
        } catch (e) {
          d.removeAttribute('open');
        }
      }
      document.documentElement.classList.remove('sheet-open');
    }
  }, [current]);

  useEffect(
    () => () => {
      document.documentElement.classList.remove('sheet-open');
    },
    []
  );

  const close = () => setOpenId(null);

  const step = (dir) => {
    if (index < 0 || shown.length === 0) return;
    const next = shown[(index + dir + shown.length) % shown.length];
    setOpenId(next.id);
  };

  return (
    <section id="commissions" className="section commissions" aria-labelledby="commissions-title">
      <div className="wrap">
        <header className="sec-head reveal">
          <div className="sec-head__text">
            <h2 id="commissions-title" className="sec-title">
              Selected commissions
            </h2>
            <p className="sec-lead">
              Six recent pieces, from a two metre cast hand to a seven metre riverfront arch. Open any plate for
              materials, weight and the brief.
            </p>
          </div>
          <div className="filters" role="group" aria-label="Filter commissions by material">
            {CATEGORIES.map((c) => {
              const n = c === 'All' ? COMMISSIONS.length : COMMISSIONS.filter((x) => x.category === c).length;
              const on = filter === c;
              return (
                <button
                  key={c}
                  type="button"
                  className={`filters__btn ${on ? 'is-active' : ''}`}
                  aria-pressed={on}
                  data-filter={c}
                  onClick={() => setFilter(c)}
                >
                  {c}
                  <span className="filters__count">{n}</span>
                </button>
              );
            })}
          </div>
        </header>

        <div className="work-grid" data-active-filter={filter}>
          {shown.map((c, i) => (
            <article
              key={c.id}
              className="work-card reveal"
              style={{ '--ar': c.aspect, '--shift': `${c.shift}px`, '--d': `${i * 70}ms` }}
              data-card={c.id}
              data-cat={c.category}
            >
              <button
                type="button"
                className="work-card__btn"
                onClick={() => setOpenId(c.id)}
                aria-label={`Open specification sheet for ${c.title}`}
                data-work={c.id}
              >
                <img
                  className="work-card__img"
                  src={c.image}
                  alt={c.alt}
                  style={{ objectPosition: c.focal }}
                  draggable="false"
                  decoding="async"
                />
                <span className="work-card__shade" aria-hidden="true" />
                <span className="work-card__top">
                  <span className="work-card__code">{c.code}</span>
                  <span className="chip" data-cat={c.category}>
                    {c.category}
                  </span>
                </span>
                <span className="work-card__foot">
                  <span className="work-card__title">{c.title}</span>
                  <span className="work-card__meta">
                    {c.year} / {c.dimensions}
                  </span>
                </span>
                <span className="work-card__rule" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="sheet"
        aria-labelledby="sheet-title"
        data-sheet-dialog
        onClose={() => setOpenId(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            step(1);
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            step(-1);
          }
        }}
      >
        {current && (
          <div className="sheet__grid" data-sheet={current.id}>
            <div className="sheet__media">
              <img
                key={current.id}
                src={current.image}
                alt={current.alt}
                style={{ objectPosition: current.focal }}
                draggable="false"
              />
              <span className="sheet__plate" aria-hidden="true" />
              <span className="sheet__media-code" aria-hidden="true">
                {current.code}
              </span>
            </div>
            <div className="sheet__panel">
              <div className="sheet__top">
                <span className="chip" data-cat={current.category}>
                  {current.category}
                </span>
                <span className="sheet__year">{current.year}</span>
                <button
                  ref={closeRef}
                  type="button"
                  className="icon-btn sheet__close"
                  aria-label="Close specification sheet"
                  data-sheet-close
                  onClick={close}
                >
                  <X size={20} strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
              <h2 id="sheet-title" className="sheet__title">
                {current.title}
              </h2>
              <p className="sheet__sub">{current.location}</p>
              <p className="sheet__brief">{current.brief}</p>
              <dl className="sheet__specs">
                <div>
                  <dt>Material</dt>
                  <dd>{current.material}</dd>
                </div>
                <div>
                  <dt>Weight</dt>
                  <dd>{current.weight}</dd>
                </div>
                <div>
                  <dt>Dimensions</dt>
                  <dd>{current.dimensions}</dd>
                </div>
                <div>
                  <dt>Edition</dt>
                  <dd>{current.edition}</dd>
                </div>
              </dl>
              <div className="sheet__foot">
                <button type="button" className="btn btn--ghost btn--sm" onClick={() => step(-1)} data-sheet-prev>
                  <ChevronLeft size={16} strokeWidth={2} aria-hidden="true" />
                  Previous
                </button>
                <span className="sheet__count" data-sheet-count>
                  {index + 1} of {shown.length}
                </span>
                <button type="button" className="btn btn--ghost btn--sm" onClick={() => step(1)} data-sheet-next>
                  Next
                  <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
