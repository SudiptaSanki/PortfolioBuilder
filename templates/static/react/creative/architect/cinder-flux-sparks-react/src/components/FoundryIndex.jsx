import { useState } from 'react';
import { EDITIONS, COLLABORATORS } from '../data/ledger.js';

const slug = (s) => s.toLowerCase().replace(/\s+/g, '-');

export default function FoundryIndex({ onAskOpenCall }) {
  const [active, setActive] = useState(0);
  const current = EDITIONS[active];

  return (
    <section id="index" className="section index" aria-labelledby="index-title">
      <div className="wrap">
        <header className="sec-head reveal">
          <div className="sec-head__text">
            <h2 id="index-title" className="sec-title">
              Foundry index
            </h2>
            <p className="sec-lead">
              Editioned pieces from the studio, the current open call and the people we build with. Point at a row to
              preview the edition.
            </p>
          </div>
          <button type="button" className="btn btn--ghost index__cta" data-open-call onClick={onAskOpenCall}>
            Ask about the open call
          </button>
        </header>

        <div className="index__grid">
          <aside className="preview reveal" aria-live="polite" style={{ '--d': '120ms' }} data-preview={current.code}>
            <div className="preview__media">
              <img key={current.code} src={current.image} alt="" style={{ objectPosition: current.focal }} draggable="false" />
            </div>
            <div className="preview__body">
              <div className="preview__top">
                <span className="preview__code">{current.code}</span>
                <span className={`status status--${slug(current.status)}`}>
                  <i aria-hidden="true" />
                  {current.status}
                </span>
              </div>
              <h3 className="preview__title">{current.title}</h3>
              <p className="preview__detail">{current.detail}</p>
              <p className="preview__meta">
                {current.category}, {current.year}
              </p>
            </div>
          </aside>

          <div className="ledger reveal">
            <div className="ledger__head" aria-hidden="true">
              <span>Code</span>
              <span>Edition</span>
              <span>Material</span>
              <span>Year</span>
              <span>Status</span>
            </div>
            <ul className="ledger__list">
              {EDITIONS.map((e, i) => (
                <li key={e.code}>
                  <button
                    type="button"
                    className={`ledger__row ${active === i ? 'is-active' : ''}`}
                    aria-pressed={active === i}
                    data-row={e.code}
                    onPointerEnter={(ev) => {
                      if (ev.pointerType === 'mouse') setActive(i);
                    }}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                  >
                    <span className="ledger__code">{e.code}</span>
                    <span className="ledger__title">{e.title}</span>
                    <span className="ledger__cat">{e.category}</span>
                    <span className="ledger__year">{e.year}</span>
                    <span className={`status status--${slug(e.status)}`}>
                      <i aria-hidden="true" />
                      {e.status}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="collab reveal">
          <h3 className="collab__title">Collaborators</h3>
          <ul className="collab__list">
            {COLLABORATORS.map((c) => (
              <li key={c.name}>
                <span className="collab__name">{c.name}</span>
                <span className="collab__role">{c.role}</span>
              </li>
            ))}
          </ul>
          <p className="collab__note">
            The open call runs twice a year for editioned kinetic works. The next window closes 14 February 2027.
          </p>
        </div>
      </div>
    </section>
  );
}
