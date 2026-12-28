'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { EPISODES } from '../lib/data';
import { useModalDialog } from './useModalDialog';
import { PreviewTone, PREVIEW_SECONDS, formatClock } from '../lib/audio';

function barsFor(seed, count = 48) {
  let s = (seed * 9301 + 49297) % 233280;
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  return Array.from({ length: count }, (_, i) => {
    const env = Math.pow(Math.sin((i / (count - 1)) * Math.PI), 0.55);
    return 0.14 + env * (0.26 + rnd() * 0.62);
  });
}

export default function EpisodeDialog({ episodeId, onClose, onNominate }) {
  const open = !!episodeId;
  const ep = useMemo(() => EPISODES.find((e) => e.id === episodeId) || null, [episodeId]);
  const ref = useModalDialog(open, onClose);

  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const toneRef = useRef(null);
  const tickRef = useRef(-1);
  const bars = useMemo(() => (ep ? barsFor(parseInt(ep.no, 10) || 1) : []), [ep]);

  useEffect(() => {
    if (!open) {
      if (toneRef.current) {
        toneRef.current.dispose();
        toneRef.current = null;
      }
      tickRef.current = -1;
      setPlaying(false);
      setElapsed(0);
    }
  }, [open]);

  const onTick = useCallback((t) => {
    const q = Math.round(t * 12);
    if (q !== tickRef.current) {
      tickRef.current = q;
      setElapsed(t);
    }
  }, []);

  const onEnded = useCallback(() => {
    setPlaying(false);
    tickRef.current = -1;
  }, []);

  const toggle = useCallback(async () => {
    if (playing) {
      if (toneRef.current) toneRef.current.stop();
      setPlaying(false);
      return;
    }
    if (!toneRef.current) {
      toneRef.current = new PreviewTone({ onTick, onEnded });
    }
    setElapsed(0);
    const started = await toneRef.current.play(PREVIEW_SECONDS);
    if (started) setPlaying(true);
  }, [playing, onTick, onEnded]);

  useEffect(
    () => () => {
      if (toneRef.current) toneRef.current.dispose();
    },
    []
  );

  const progress = Math.min(1, elapsed / PREVIEW_SECONDS);
  const activeBars = Math.round(progress * bars.length);

  return (
    <dialog ref={ref} className="sheet ep-dialog" data-testid="episode-dialog" aria-labelledby="ep-dialog-title">
      {ep ? (
        <div className="sheet__scroll">
          <div className="sheet__top">
            <p className="sheet__eyebrow">
              Episode {ep.no} / {String(EPISODES.length).padStart(2, '0')}
            </p>
            <button
              type="button"
              className="dialog-close"
              data-testid="episode-close"
              onClick={onClose}
              aria-label="Close episode notes"
            >
              Close <span className="dialog-close__x" aria-hidden="true">×</span>
            </button>
          </div>

          <div className={`player${playing ? ' is-playing' : ''}`} data-testid="player">
            <button
              type="button"
              className="player__btn"
              data-testid="preview-toggle"
              onClick={toggle}
              aria-pressed={playing}
              aria-label={playing ? 'Pause preview tone' : 'Play preview tone'}
            >
              {playing ? (
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                  <rect x="6" y="5" width="4" height="14" fill="currentColor" />
                  <rect x="14" y="5" width="4" height="14" fill="currentColor" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                  <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
                </svg>
              )}
            </button>
            <div className="player__meta">
              <span className="player__label" data-testid="preview-label">
                {playing ? 'Preview tone / playing' : 'Preview tone'}
              </span>
              <span className="player__time" data-testid="preview-time">
                {formatClock(elapsed)} <i>/</i> {formatClock(PREVIEW_SECONDS)}
              </span>
            </div>
            <div className="player__wave" aria-hidden="true">
              {bars.map((h, i) => (
                <span
                  key={i}
                  className={`player__bar${i < activeBars ? ' is-on' : ''}`}
                  style={{ height: `${Math.round(h * 100)}%` }}
                />
              ))}
            </div>
            <p className="player__hint">
              A 20-second ambient tone generated in your browser with Web Audio. The full episode lives in your podcast
              app.
            </p>
          </div>

          <h2 className="sheet__title" id="ep-dialog-title">
            {ep.title}
          </h2>
          <p className="sheet__meta">
            <span>{ep.date}</span>
            <span>{ep.minutes} minutes</span>
            <span>{ep.tag}</span>
          </p>
          <p className="ep-guest">
            with <strong>{ep.guest}</strong>
            <span>{ep.role}</span>
          </p>

          <p className="sheet__lead">{ep.note}</p>

          <h3 className="sheet__h">Chapters</h3>
          <ol className="ep-chapters">
            {ep.chapters.map(([time, label]) => (
              <li key={time}>
                <span>{time}</span>
                <p>{label}</p>
              </li>
            ))}
          </ol>

          <h3 className="sheet__h">Transcript excerpt</h3>
          <div className="ep-tx">
            {ep.transcript.map(([who, line], i) => (
              <p key={i} className={who === 'Mara' ? 'ep-tx__line ep-tx__line--host' : 'ep-tx__line'}>
                <span className="ep-tx__who">{who}</span>
                <span className="ep-tx__text">{line}</span>
              </p>
            ))}
          </div>
          <p className="ep-foot">Excerpt edited for length. The full transcript ships with the episode.</p>

          <div className="sheet__actions">
            <button
              type="button"
              className="btn btn--lav"
              data-testid="episode-nominate"
              onClick={() => onNominate(ep.id)}
            >
              Nominate a guest
            </button>
            <button type="button" className="btn btn--text" data-testid="episode-back" onClick={onClose}>
              Back to the index
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
