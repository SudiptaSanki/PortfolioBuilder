import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, Square, X } from 'lucide-react';
import { ALBUMS, BRAND } from '../data/albums.js';
import { audioSupported, startPreviewTone } from '../lib/audio.js';
import CasePreview from './CasePreview.jsx';

// Native <dialog> liner & tracklist sheet. Opens from the 3D stage (click the
// focused case), the hero "Liner notes" link, or any Archive Index row.
export default function AlbumDialog({ albumIndex, onClose, onNavigate }) {
  const dialogRef = useRef(null);
  const toneStopRef = useRef(null);
  const receiptRef = useRef(0);
  const [lidOpen, setLidOpen] = useState(false);
  const [toneOn, setToneOn] = useState(false);
  const [audioOk] = useState(() => audioSupported());
  const album = albumIndex >= 0 ? ALBUMS[albumIndex] : null;

  const stopTone = useCallback(() => {
    if (toneStopRef.current) {
      const stop = toneStopRef.current;
      toneStopRef.current = null;
      stop();
    }
    setToneOn(false);
  }, []);

  // Open / close the native modal dialog when albumIndex changes.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (albumIndex >= 0) {
      if (!d.open) {
        try {
          d.showModal();
        } catch (e) {
          d.setAttribute('open', '');
        }
      }
      d.scrollTop = 0;
    } else if (d.open) {
      d.close();
    }
  }, [albumIndex]);

  // Reset the lid and stop any tone when a different pressing is shown.
  useEffect(() => {
    setLidOpen(false);
    stopTone();
    if (dialogRef.current && albumIndex >= 0) dialogRef.current.scrollTop = 0;
  }, [albumIndex, stopTone]);

  // Stop sound when the sheet unmounts.
  useEffect(() => () => {
    if (toneStopRef.current) {
      const stop = toneStopRef.current;
      toneStopRef.current = null;
      stop();
    }
  }, []);

  const handleNativeClose = useCallback(() => {
    stopTone();
    onClose();
  }, [onClose, stopTone]);

  const handleBackdrop = (e) => {
    if (e.target === dialogRef.current) onClose();
  };

  const toggleTone = async () => {
    if (toneStopRef.current) {
      stopTone();
      return;
    }
    if (!album) return;
    receiptRef.current += 1;
    const ticket = receiptRef.current;
    const stop = await startPreviewTone(album, () => {
      if (receiptRef.current === ticket) {
        toneStopRef.current = null;
        setToneOn(false);
      }
    });
    if (!stop) return;
    if (receiptRef.current !== ticket) {
      stop();
      return;
    }
    toneStopRef.current = stop;
    setToneOn(true);
  };

  return (
    <dialog ref={dialogRef} className="sheet" aria-labelledby="sheet-title" data-sheet onClose={handleNativeClose} onClick={handleBackdrop}>
      {album && (
        <article className="sheet__inner">
          <header className="sheet__top">
            <span className="sheet__cat mono">{album.catalog}</span>
            <span className="sheet__year mono">{album.year}</span>
            <span className="sheet__fmt mono">{album.format}</span>
            <button type="button" className="icon-btn sheet__close" onClick={onClose} aria-label="Close liner sheet" data-sheet-close>
              <X size={20} strokeWidth={1.5} />
            </button>
          </header>

          <div className="sheet__grid">
            <div className="sheet__visual">
              <CasePreview album={album} open={lidOpen} onToggle={() => setLidOpen((v) => !v)} />
              <div className="sheet__preview-bar">
                <button type="button" className="btn btn--ghost" aria-pressed={lidOpen} onClick={() => setLidOpen((v) => !v)} data-lid-toggle>
                  {lidOpen ? 'Close the case' : 'Open the case'}
                </button>
                <button
                  type="button"
                  className={`btn btn--ghost tone-btn${toneOn ? ' is-on' : ''}`}
                  aria-pressed={toneOn}
                  onClick={toggleTone}
                  disabled={!audioOk}
                  data-tone
                  data-tone-state={toneOn ? 'on' : 'off'}
                >
                  {toneOn ? <Square size={13} strokeWidth={1.6} aria-hidden="true" /> : <Play size={14} strokeWidth={1.6} aria-hidden="true" />}
                  {toneOn ? 'Stop preview tone' : 'Play preview tone'}
                </button>
              </div>
            </div>

            <div className="sheet__body">
              <p className="sheet__artist">{album.artist}</p>
              <h2 id="sheet-title" className="sheet__title">{album.title}</h2>
              <p className="sheet__liner">{album.liner}</p>
              <p className="sheet__meta">
                <span>{album.genre}</span>
                <span>{album.trackCount} tracks</span>
                <span>{album.runtime}</span>
              </p>

              <h3 className="sheet__h">Tracklist</h3>
              <ol className="tracklist" data-tracklist>
                {album.tracks.map((t) => (
                  <li key={t.n} className="track">
                    <span className="track__n mono">{String(t.n).padStart(2, '0')}</span>
                    <span className="track__title">{t.title}</span>
                    <span className="track__dots" aria-hidden="true" />
                    <span className="track__dur mono">{t.dur}</span>
                  </li>
                ))}
              </ol>

              <h3 className="sheet__h">Studio notes</h3>
              <p className="sheet__studio">{album.studio}</p>

              <h3 className="sheet__h">Pressing</h3>
              <p className="sheet__pressing">{album.pressing}</p>
            </div>
          </div>

          <footer className="sheet__foot">
            <button type="button" className="btn btn--ghost" onClick={() => onNavigate((albumIndex - 1 + ALBUMS.length) % ALBUMS.length)} data-sheet-prev>
              <ChevronLeft size={16} strokeWidth={1.5} aria-hidden="true" />
              Previous pressing
            </button>
            <span className="sheet__count mono">{albumIndex + 1} of {ALBUMS.length}</span>
            <button type="button" className="btn btn--ghost" onClick={() => onNavigate((albumIndex + 1) % ALBUMS.length)} data-sheet-next>
              Next pressing
              <ChevronRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </footer>
          <p className="sheet__footnote">SPIN ARCHIVE, {BRAND.city}. Catalogue numbers and artist names in this template are fictional.</p>
        </article>
      )}
    </dialog>
  );
}
