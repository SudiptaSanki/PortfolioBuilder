import { useEffect, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import { EDITIONS } from '../data/site.js';
import useFocusTrap from '../hooks/useFocusTrap.js';
import FinishArt from './FinishArt.jsx';

export default function EditionsSection({ onReserveEdition }) {
  const [openId, setOpenId] = useState(null);
  const dialogRef = useRef(null);
  const openerRef = useRef(null);
  useFocusTrap(dialogRef);

  const edition = EDITIONS.find((e) => e.id === openId) || null;

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (edition && !d.open) d.showModal();
    if (!edition && d.open) d.close();
  }, [edition]);

  const close = () => {
    setOpenId(null);
    const op = openerRef.current;
    if (op && typeof op.focus === 'function') {
      try {
        op.focus({ preventScroll: true });
      } catch (err) {
        op.focus();
      }
    }
  };

  return (
    <section id="editions" className="section section--editions" aria-labelledby="editions-title">
      <div className="section__inner">
        <div className="section-head">
          <h2 id="editions-title" className="section-title">
            Three finishes, one chassis.
          </h2>
          <div className="section-head__side">
            <p className="section-lede">
              Same board, same switches, same eight screws. Pick how the outside reads on your desk.
            </p>
          </div>
        </div>

        <div className="edition-grid">
          {EDITIONS.map((ed) => (
            <article key={ed.id} className={`edition-card${openId === ed.id ? ' is-open' : ''}`}>
              <button
                type="button"
                className="edition-card__tap"
                aria-haspopup="dialog"
                onClick={(ev) => {
                  openerRef.current = ev.currentTarget;
                  setOpenId(ed.id);
                }}
              >
                <span className="edition-card__art">
                  <FinishArt edition={ed} />
                </span>
                <span className="edition-card__head">
                  <span className="edition-card__name">{ed.name}</span>
                  <span className="edition-card__price">{ed.priceText}</span>
                </span>
                <span className="edition-card__tag">{ed.tagline}</span>
                <span className="edition-card__foot">
                  <span className="edition-card__swatches" aria-hidden="true">
                    {ed.swatches.map((s) => (
                      <span key={s} className="edition-card__swatch" style={{ background: s }} />
                    ))}
                  </span>
                  <span className="edition-card__run">{ed.run}</span>
                  <span className="edition-card__open">Open spec sheet</span>
                </span>
              </button>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="finish-dialog"
        aria-labelledby="finish-dialog-title"
        data-edition={edition ? edition.id : ''}
        onClose={() => setOpenId(null)}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
      >
        {edition && (
          <div className="finish-dialog__panel">
            <div className="finish-dialog__bar">
              <div>
                <h2 id="finish-dialog-title" className="finish-dialog__name">
                  {edition.name}
                </h2>
                <p className="finish-dialog__price">
                  <span className="finish-dialog__amount">{edition.priceText}</span>
                  <span className="finish-dialog__run">{edition.run}</span>
                </p>
              </div>
              <button type="button" className="icon-btn" aria-label="Close spec sheet" onClick={close}>
                <X size={20} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="finish-dialog__art">
              <FinishArt edition={edition} />
            </div>

            <p className="finish-dialog__desc">{edition.description}</p>

            <div className="finish-dialog__cols">
              <div>
                <h3 className="finish-dialog__h">Finish and materials</h3>
                <dl className="finish-dialog__dl">
                  {edition.finish.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div>
                <h3 className="finish-dialog__h">In the box</h3>
                <ul className="finish-dialog__box">
                  {edition.box.map((item) => (
                    <li key={item}>
                      <Check size={15} strokeWidth={2} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <h3 className="finish-dialog__h">Ships</h3>
                <p className="finish-dialog__ships">{edition.ships}</p>
              </div>
            </div>

            <div className="finish-dialog__foot">
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => {
                  const id = edition.id;
                  close();
                  onReserveEdition(id);
                }}
              >
                Reserve in {edition.name}
              </button>
              <button type="button" className="btn btn--ghost" onClick={close}>
                Keep browsing
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
