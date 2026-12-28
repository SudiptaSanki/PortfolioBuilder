import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import useFocusTrap from '../hooks/useFocusTrap.js';
import KnitSwatch from './KnitSwatch.jsx';

// Garment sheet — a native modal <dialog>. The colourway chips swap the stitch
// swatch live and are carried into the inquiry form when "Reserve this piece" is
// pressed. Esc, the close button and a backdrop press all close it.
export default function GarmentDialog({ garment, onClose, onReserve }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(null);
  const [ci, setCi] = useState(0);
  useFocusTrap(ref);

  useEffect(() => {
    if (garment) {
      setShown(garment);
      setCi(0);
    }
  }, [garment]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (garment && !d.open) {
      try {
        d.showModal();
      } catch (err) {
        d.setAttribute('open', '');
      }
    }
    if (!garment && d.open) d.close();
  }, [garment]);

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby="sheet-title"
      onClose={() => {
        if (garment) onClose();
      }}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onPointerDown={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      {shown && (() => {
        const c = shown.colours[Math.min(ci, shown.colours.length - 1)];
        return (
          <div className="sheet__inner">
            <div className="sheet__bar">
              <p className="sheet__kind">{shown.kind}</p>
              <button type="button" className="icon-btn" aria-label="Close garment sheet" onClick={onClose}>
                <X size={20} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="sheet__body">
              <div className="sheet__swatch">
                <KnitSwatch stitch={shown.stitch} base={c.base} hi={c.hi} lo={c.lo} />
              </div>

              <div className="sheet__text">
                <div className="sheet__heading">
                  <h2 id="sheet-title" className="sheet__title">
                    {shown.name}
                  </h2>
                  <p className="sheet__price">{shown.priceText}</p>
                </div>
                <p className="sheet__blurb">{shown.blurb}</p>
                <p className="sheet__desc">{shown.description}</p>

                <fieldset className="colourways">
                  <legend>Colourway</legend>
                  <div className="colourways__row">
                    {shown.colours.map((cc, i) => (
                      <button
                        key={cc.name}
                        type="button"
                        className={`colourway${i === ci ? ' is-on' : ''}`}
                        aria-pressed={i === ci}
                        onClick={() => setCi(i)}
                      >
                        <i style={{ background: cc.chip }} aria-hidden="true" />
                        <span>{cc.name}</span>
                      </button>
                    ))}
                  </div>
                </fieldset>

                <dl className="sheet__facts">
                  <div>
                    <dt>Fibre</dt>
                    <dd>{shown.fiber}</dd>
                  </div>
                  <div>
                    <dt>Yarn</dt>
                    <dd>{shown.yarn}</dd>
                  </div>
                  <div>
                    <dt>Weight</dt>
                    <dd>{shown.weight}</dd>
                  </div>
                  <div>
                    <dt>Gauge</dt>
                    <dd>{shown.gauge}</dd>
                  </div>
                  <div>
                    <dt>Sizes</dt>
                    <dd>{shown.sizes.join(', ')}</dd>
                  </div>
                  <div>
                    <dt>Fit</dt>
                    <dd>{shown.sizeNote}</dd>
                  </div>
                  <div>
                    <dt>Care</dt>
                    <dd>{shown.care}</dd>
                  </div>
                  <div>
                    <dt>Made</dt>
                    <dd>{shown.made}</dd>
                  </div>
                </dl>

                <p className="sheet__note">{shown.makerNote}</p>

                <div className="sheet__actions">
                  <button
                    type="button"
                    className="btn btn--accent"
                    onClick={() => onReserve(shown.id, c.name)}
                  >
                    Reserve this piece
                  </button>
                  <button type="button" className="btn btn--ghost" onClick={onClose}>
                    Back to the line
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </dialog>
  );
}
