'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { PACKS, PACK_FORMATS, SCENE_MAP, packLicense } from '../data/content.js';
import PackCover from './PackCover.jsx';

export default function ReleaseArchive({ onAudition }) {
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (selected && !dlg.open) {
      triggerRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      if (typeof dlg.showModal === 'function') {
        try {
          dlg.showModal();
        } catch (e) {
          dlg.setAttribute('open', '');
        }
      } else {
        dlg.setAttribute('open', '');
      }
      if (closeRef.current) closeRef.current.focus({ preventScroll: true });
    } else if (!selected && dlg.open) {
      if (typeof dlg.close === 'function') dlg.close();
      else dlg.removeAttribute('open');
    }
  }, [selected]);

  // Fires for Escape and for programmatic close(); restores focus to the card that opened it.
  const handleNativeClose = () => {
    setSelected(null);
    if (triggerRef.current) {
      try {
        triggerRef.current.focus({ preventScroll: true });
      } catch (e) {
        /* noop */
      }
    }
  };

  const close = () => setSelected(null);

  const onDialogClick = (e) => {
    if (e.target === dialogRef.current) setSelected(null);
  };

  const audition = () => {
    if (!selected) return;
    const sceneId = selected.sceneId;
    setSelected(null);
    if (onAudition) onAudition(sceneId);
  };

  return (
    <section id="archive" className="section dw-archive reveal" aria-labelledby="archive-title">
      <header className="section-head">
        <div>
          <p className="kicker">Release archive</p>
          <h2 id="archive-title">Six EPs from the lab.</h2>
        </div>
        <p className="section-lead">
          Every release ships as 24-bit WAV with drums, bass, pad and lead stems. Open a sleeve for the
          tracklist, tempo, key and the exact license terms before you buy.
        </p>
      </header>

      <div className="pack-grid">
        {PACKS.map((pack) => (
          <button
            key={pack.id}
            type="button"
            className="pack-card"
            data-testid={`pack-${pack.id}`}
            data-pack={pack.id}
            style={{ '--pk-a': pack.accent[0], '--pk-b': pack.accent[1] }}
            onClick={() => setSelected(pack)}
            aria-haspopup="dialog"
          >
            <PackCover pack={pack} />
            <div className="pack-body">
              <div className="pack-top">
                <span className="pack-cat">{pack.catalog}</span>
                <span className="pack-year">{pack.year}</span>
              </div>
              <h3 className="pack-title">{pack.title}</h3>
              <div className="pack-foot">
                <span className="pack-spec">
                  {pack.bpm} BPM · {pack.key} · {pack.tracks.length} tracks
                </span>
                <span className="pack-open">
                  Sleeve <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="pack-dialog"
        data-testid="pack-dialog"
        aria-labelledby="pack-dialog-title"
        onClose={handleNativeClose}
        onClick={onDialogClick}
      >
        {selected && (
          <div className="dialog-scroll">
            <header className="dialog-head">
              <div>
                <p className="dialog-cat">
                  {selected.catalog} · {selected.year} · {SCENE_MAP[selected.sceneId]?.name || 'Scene'}
                </p>
                <h2 id="pack-dialog-title">{selected.title}</h2>
              </div>
              <button
                type="button"
                className="icon-btn"
                data-testid="dialog-close"
                ref={closeRef}
                onClick={close}
                aria-label="Close release sheet"
              >
                <X size={20} strokeWidth={2} aria-hidden="true" />
              </button>
            </header>

            <div className="dialog-body">
              <div className="dialog-left">
                <PackCover pack={selected} className="pack-cover--dialog" />
                <dl className="dialog-dl">
                  <div>
                    <dt>Tempo</dt>
                    <dd>
                      {selected.bpm} BPM · {selected.key}
                    </dd>
                  </div>
                  {PACK_FORMATS.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="dialog-right">
                <p className="dialog-note">{selected.note}</p>

                <h3 className="dialog-h">Tracklist</h3>
                <ol className="tracklist">
                  {selected.tracks.map(([title, dur], i) => (
                    <li key={title}>
                      <span className="track-no">{String(i + 1).padStart(2, '0')}</span>
                      <span className="track-title">{title}</span>
                      <span className="track-dur">{dur}</span>
                    </li>
                  ))}
                </ol>

                <div className="dialog-license">
                  <h3 className="dialog-h">License · {selected.price} studio pack</h3>
                  <p>{packLicense(selected)}</p>
                </div>

                <div className="dialog-actions">
                  <button
                    type="button"
                    className="btn-primary"
                    data-testid="audition-pack"
                    onClick={audition}
                  >
                    <Play size={17} strokeWidth={2.2} aria-hidden="true" />
                    Audition in the deck
                  </button>
                  <button type="button" className="btn-ghost" onClick={close}>
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
