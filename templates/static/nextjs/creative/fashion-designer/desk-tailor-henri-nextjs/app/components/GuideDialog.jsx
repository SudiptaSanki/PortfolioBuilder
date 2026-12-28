'use client';
import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { GUIDE, PERSON } from '../data/content.js';

// Printable measurement & price guide, opened from the fitting sheet.
export default function GuideDialog({ open, onClose }) {
  const dlg = useRef(null);

  useEffect(() => {
    const el = dlg.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  const backdrop = (e) => {
    if (e.target === dlg.current) dlg.current.close();
  };

  return (
    <dialog
      ref={dlg}
      className="sheet-dialog guide-dialog"
      aria-labelledby="guide-title"
      data-dialog="guide"
      onClose={() => {
        if (open) onClose();
      }}
      onClick={backdrop}
    >
      <div className="guide-wrap">
        <button type="button" className="dlg-close guide-close-btn guide-noprint" aria-label="Close measurement and price guide" data-guide-close onClick={() => dlg.current.close()}>
          <X size={18} strokeWidth={2} aria-hidden="true" />
        </button>
        <div className="guide-paper">
          <div className="guide-sheet">
            <p className="guide-venue">{GUIDE.venue}</p>
            <h2 id="guide-title" className="guide-title">{GUIDE.title}</h2>
            <p className="guide-lede">{GUIDE.lede}</p>

            <div className="guide-table-wrap">
              <table className="guide-table">
                <thead>
                  <tr>
                    <th scope="col">Commission</th>
                    <th scope="col">Cloth</th>
                    <th scope="col">Fittings</th>
                    <th scope="col">Lead</th>
                    <th scope="col">From</th>
                  </tr>
                </thead>
                <tbody>
                  {GUIDE.rows.map((r) => (
                    <tr key={r.garment}>
                      <th scope="row">{r.garment}</th>
                      <td>{r.cloth}</td>
                      <td className="num">{r.fittings}</td>
                      <td className="num">{r.lead}</td>
                      <td className="num strong">{r.from}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="guide-cols">
              <section aria-label={GUIDE.measuresTitle}>
                <h3>{GUIDE.measuresTitle}</h3>
                <ol className="guide-measures">
                  {GUIDE.measures.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ol>
              </section>
              <section aria-label={GUIDE.includedTitle}>
                <h3>{GUIDE.includedTitle}</h3>
                <ul className="guide-incl">
                  {GUIDE.included.map((m) => (
                    <li key={m.slice(0, 18)}>{m}</li>
                  ))}
                </ul>
              </section>
            </div>

            <p className="guide-note">{GUIDE.note}</p>
            <p className="guide-note">
              {PERSON.address} · {PERSON.email}
            </p>
          </div>
        </div>
        <div className="guide-actions guide-noprint">
          <button type="button" className="solid-btn" data-guide-print onClick={() => window.print()}>
            Print guide
          </button>
          <button type="button" className="soft-btn" data-guide-dismiss onClick={() => dlg.current.close()}>
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}
