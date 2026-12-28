import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { EPISODES, PREVIEW_BARS, PREVIEW_SECONDS } from '../data/content.js';
import { useModalDialog } from '../hooks/useModalDialog.js';
import { PreviewTone, formatClock } from '../lib/audio.js';

function barsFor(seed, count = PREVIEW_BARS) {
  let s = (seed * 9301 + 49297) % 233280;
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  return Array.from({ length: count }, (_, i) => {
    const env = Math.pow(Math.sin((i / (count - 1)) * Math.PI), 0.55);
    return 0.14 + env * (0.28 + rnd() * 0.62);
  });
}

export default function EpisodeSheet({ episodeNo, onClose }) {
  const open = episodeNo != null;
  const ep = useMemo(() => EPISODES.find((e) => e.no === episodeNo) || null, [episodeNo]);
  const ref = useModalDialog(open, onClose);

  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const toneRef = useRef(null);
  const tickRef = useRef(-1);
  const bars = useMemo(() => (ep ? barsFor(ep.no) : []), [ep]);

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
    <dialog ref={ref} className="sheet sheet--episode" aria-labelledby="ep-sheet-title" data-dialog="episode">
      {ep && (
        <div className="sheet__inner">
          <header className="sheet__bar">
            <span className="sheet__crumb">
              Episode {ep.no} <i aria-hidden="true">/</i> Season {ep.season}
            </span>
            <button type="button" className="sheet__close" onClick={onClose} aria-label="Close episode sheet">
              <span>Close</span>
              <kbd>Esc</kbd>
            </button>
          </header>

          <div className="sheet__scroll">
            <div className={`player${playing ? ' is-playing' : ''}`}>
              <button
                type="button"
                className="player__btn"
                onClick={toggle}
                aria-pressed={playing}
                aria-label={playing ? 'Pause preview tone' : 'Play preview tone'}
                data-player-toggle
              >
                {playing ? (
                  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                    <rect x="6" y="5" width="4" height="14" fill="currentColor" />
                    <rect x="14" y="5" width="4" height="14" fill="currentColor" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                    <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
                  </svg>
                )}
              </button>
              <div className="player__meta">
                <span className="player__label">{playing ? 'Preview tone · playing' : 'Preview tone'}</span>
                <span className="player__time" data-player-time>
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
                A 20-second preview tone generated in your browser with Web Audio. The full episode
                lives in your podcast app.
              </p>
            </div>

            <p className="ep-kicker">
              <span>{ep.date}</span>
              <span>{ep.duration} min</span>
              <span>Season {ep.season}</span>
            </p>
            <h2 className="ep-title" id="ep-sheet-title">
              {ep.title}
            </h2>
            <p className="ep-guest">
              with <strong>{ep.guest}</strong>
              <span>{ep.role}</span>
            </p>
            <p className="ep-note">{ep.note}</p>

            <h3 className="ep-sub">Chapters</h3>
            <ol className="ep-chapters">
              {ep.chapters.map(([time, label]) => (
                <li key={time}>
                  <span className="ep-chapters__time">{time}</span>
                  <span className="ep-chapters__label">{label}</span>
                </li>
              ))}
            </ol>

            <h3 className="ep-sub">Transcript excerpt</h3>
            <div className="ep-tx">
              {ep.transcript.map(([who, line], i) => (
                <p key={i} className={who === 'Theo' ? 'ep-tx__line ep-tx__line--host' : 'ep-tx__line'}>
                  <span className="ep-tx__who">{who}</span>
                  <span className="ep-tx__text">{line}</span>
                </p>
              ))}
            </div>
            <p className="ep-foot">Excerpt edited for length. Full transcripts come with each episode.</p>
          </div>
        </div>
      )}
    </dialog>
  );
}
