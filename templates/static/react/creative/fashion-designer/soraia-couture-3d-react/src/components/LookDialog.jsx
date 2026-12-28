import { useEffect, useRef } from 'react';
import { SIZE_LABELS, SIZE_PREFIX } from '../data/looks';
import { setLock } from '../lib/scrollLock';

export default function LookDialog({ look, onClose, onCommission }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (look && !d.open) {
      d.showModal();
    } else if (!look && d.open) {
      d.close();
    }
  }, [look]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return undefined;
    const onNativeClose = () => {
      if (look) onClose();
    };
    d.addEventListener('close', onNativeClose);
    return () => d.removeEventListener('close', onNativeClose);
  }, [look, onClose]);

  useEffect(() => {
    setLock('look-dialog-open', !!look);
    return () => setLock('look-dialog-open', false);
  }, [look]);

  const close = () => {
    const d = dialogRef.current;
    if (d && d.open) d.close();
    onClose();
  };

  const onBackdrop = (e) => {
    if (e.target === dialogRef.current) close();
  };

  return (
    <dialog
      ref={dialogRef}
      className="look-dialog"
      data-look-dialog={look ? look.id : ''}
      aria-labelledby="look-dialog-title"
      onClick={onBackdrop}
    >
      {look && (
        <div className="look-dialog-card">
          <div className="look-dialog-head">
            <span className="mono-label">
              PATTERN SHEET — LOOK {look.no} / {look.collection.toUpperCase()} / {look.season}
            </span>
            <button
              type="button"
              className="dialog-close"
              onClick={close}
              data-dialog-close
              data-cursor-label="CLOSE"
              aria-label="Close pattern sheet"
            >
              <span />
              <span />
            </button>
          </div>

          <div className="look-dialog-grid">
            <figure className="look-dialog-figure">
              <img src={look.photo} alt={`${look.title} — ${look.fabric}`} width="900" height="1125" />
              <figcaption>
                <span className="chip" style={{ borderColor: look.accent, color: look.accent }}>
                  {look.fabric}
                </span>
                <span className="look-edition">{look.edition}</span>
              </figcaption>
            </figure>

            <div className="look-dialog-body">
              <h2 id="look-dialog-title" className="look-dialog-title">
                {look.title}
              </h2>
              <p className="look-dialog-story">{look.story}</p>

              <div className="look-spec-block">
                <h4 className="mono-label">PATTERN &amp; CLOTH SPEC</h4>
                <dl className="look-specs">
                  <div>
                    <dt>Silhouette</dt>
                    <dd>{look.pattern.silhouette}</dd>
                  </div>
                  <div>
                    <dt>Composition</dt>
                    <dd>{look.pattern.composition}</dd>
                  </div>
                  <div>
                    <dt>Weight</dt>
                    <dd>{look.pattern.weight}</dd>
                  </div>
                  <div>
                    <dt>Drape</dt>
                    <dd>{look.pattern.drape}</dd>
                  </div>
                  <div>
                    <dt>Stretch</dt>
                    <dd>{look.pattern.stretch}</dd>
                  </div>
                  <div>
                    <dt>Finish</dt>
                    <dd>{look.pattern.finish}</dd>
                  </div>
                </dl>
              </div>

              <div className="look-size-block">
                <h4 className="mono-label">SIZING SHEET — BODY MEASUREMENTS (CM)</h4>
                <div className="look-table-wrap">
                  <table className="look-table">
                    <thead>
                      <tr>
                        <th scope="col">Size</th>
                        {SIZE_PREFIX.map((k) => (
                          <th scope="col" key={k}>
                            {SIZE_LABELS[k]}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {look.sizes.map((row) => (
                        <tr key={row.size}>
                          <th scope="row">{row.size}</th>
                          {SIZE_PREFIX.map((k) => (
                            <td key={k}>{row[k]}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="look-care">
                  <b>Care:</b> {look.care} <b>Lead time:</b> {look.pattern.lead}.
                </p>
              </div>

              <div className="look-dialog-foot">
                <div className="look-price">
                  <span className="mono-label">COMMISSION FROM</span>
                  <b>${look.price.toLocaleString('en-US')}</b>
                </div>
                <div className="look-dialog-actions">
                  <button
                    type="button"
                    className="btn btn-copper"
                    onClick={() => onCommission(look)}
                    data-commission-look={look.id}
                    data-cursor-label="BOOK"
                  >
                    Commission this look
                  </button>
                  <button type="button" className="btn btn-ghost" onClick={close} data-cursor-label="BACK">
                    Back to runway
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
