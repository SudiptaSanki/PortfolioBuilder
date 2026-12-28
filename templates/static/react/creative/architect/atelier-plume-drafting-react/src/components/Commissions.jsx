import { useState } from 'react';
import { COMMISSIONS } from '../data/commissions';
import { useInView } from '../hooks/useInView';
import SheetMeta from './SheetMeta';
import PlanDrawing from './PlanDrawing';

export default function Commissions({ onOpenCommission }) {
  const [activeId, setActiveId] = useState(COMMISSIONS[0].id);
  const active = COMMISSIONS.find((c) => c.id === activeId) || COMMISSIONS[0];
  const [headRef, headIn] = useInView({ threshold: 0.3 });
  const [regRef, regIn] = useInView({ threshold: 0.12 });

  return (
    <section id="commissions" className="section section--commissions" aria-labelledby="commissions-title">
      <SheetMeta sheet="SHEET A-02" title="Commission register" note="FIVE SHEETS · C-01 → C-05 · UPDATED 12-2026" />
      <div className="wrap">
        <header className={`sec-head${headIn ? ' is-in' : ''}`} ref={headRef}>
          <p className="sec-kicker">
            <span>02</span> Commissions
          </p>
          <div className="sec-head__row">
            <h2 id="commissions-title" className="sec-title">
              Five rooms on the
              <br />
              <em>commission register.</em>
            </h2>
            <div className="hand-anno sec-head__note" aria-hidden="true">
              <span>hover a row, click to open the sheet</span>
              <svg viewBox="0 0 96 40">
                <path pathLength="1" d="M90 8C66 6 42 12 14 32M14 32l13-2M14 32l2-12" />
              </svg>
            </div>
          </div>
          <p className="sec-lede">
            Every commission starts as a sheet like the one above. Pick a row to read the brief, the numbers and what
            we delivered. The same five are pinned on the pavilion; open them there and the dialog follows you.
          </p>
        </header>

        <div className={`register${regIn ? ' is-in' : ''}`} ref={regRef}>
          <div className="register__list" role="group" aria-label="Commission register rows">
            <div className="register__cols" aria-hidden="true">
              <span>NO.</span>
              <span>COMMISSION</span>
              <span>CITY</span>
              <span>AREA</span>
              <span>YEAR</span>
              <span />
            </div>
            {COMMISSIONS.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`reg-row${activeId === c.id ? ' is-active' : ''}`}
                data-row={c.no}
                onClick={() => {
                  setActiveId(c.id);
                  onOpenCommission(c.id);
                }}
                onMouseEnter={() => setActiveId(c.id)}
                onFocus={() => setActiveId(c.id)}
                aria-label={`Open case sheet ${c.no}, ${c.title} — ${c.subtitle}`}
              >
                <span className="reg-row__no">{c.no}</span>
                <span className="reg-row__main">
                  <span className="reg-row__name">{c.title}</span>
                  <span className="reg-row__sub">{c.subtitle}</span>
                </span>
                <span className="reg-row__thumb" aria-hidden="true">
                  <PlanDrawing no={c.no} className="plan--thumb" />
                </span>
                <span className="reg-row__cell reg-row__cell--city">{c.city}</span>
                <span className="reg-row__cell">{c.area}</span>
                <span className="reg-row__cell">{c.year}</span>
                <span className="reg-row__open" aria-hidden="true">
                  ↗
                </span>
              </button>
            ))}
          </div>

          <aside className="preview" aria-live="polite">
            <div className="preview__head">
              <span>COMMISSION {active.no}</span>
              <span>SHEET {active.sheet}</span>
              <span className="preview__status">{active.status}</span>
            </div>
            <div className="preview__plan" key={active.id}>
              <PlanDrawing no={active.no} title={active.title} />
            </div>
            <h3 className="preview__title">{active.title}</h3>
            <p className="preview__blurb">{active.blurb}</p>
            <dl className="preview__facts">
              <div>
                <dt>Sector</dt>
                <dd>{active.sector}</dd>
              </div>
              <div>
                <dt>City</dt>
                <dd>{active.city}</dd>
              </div>
              <div>
                <dt>Area</dt>
                <dd>{active.area}</dd>
              </div>
              <div>
                <dt>Build cost</dt>
                <dd>{active.budget}</dd>
              </div>
            </dl>
            <ul className="preview__scope">
              {active.scope.slice(0, 3).map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <button
              type="button"
              className="btn btn--ink btn--wide preview__cta"
              onClick={() => onOpenCommission(active.id)}
              data-preview-open
            >
              Open case sheet {active.no} <span aria-hidden="true">↗</span>
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
