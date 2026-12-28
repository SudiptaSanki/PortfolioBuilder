import { useCallback, useEffect, useRef, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { detectWebGL, SpinStage } from '../lib/stage.js';
import CoverCanvas from './CoverCanvas.jsx';
import Timeline from './Timeline.jsx';

// CSS 3D fallback stack for browsers with WebGL switched off. Twelve cases slide
// on the same focus axis as the WebGL stage; Wave fans them, Shelf turns them.
function FallbackStack({ albums, focus, layout, onSelect, onInspect }) {
  return (
    <div className={`fallback fallback--${layout}`} data-fallback>
      <div className="fallback__stage">
        {albums.map((a, i) => {
          const d = i - focus;
          const active = d === 0;
          const ph = i * 0.95;
          const transform = layout === 'wave'
            ? `translateX(${d * 66}px) translateY(${Math.sin(i * 0.8 + 0.5) * 12 + Math.sin(ph) * 9}px) translateZ(${Math.sin(ph) * 54 - Math.min(Math.abs(d), 6) * 24 + (active ? 90 : 0)}px) rotateY(${(active ? (i % 2 ? 4 : -4) : -d * 3.4 + Math.sin(ph) * 4)}deg) rotateZ(${Math.sin(i * 0.8) * 1.4}deg) scale(${active ? 1.12 : 1 - Math.min(Math.abs(d), 5) * 0.02})`
            : `translateX(${d * 48}px) translateZ(${active ? 120 : 0}px) scale(${active ? 1.06 : 1})`;
          return (
            <button
              key={a.id}
              type="button"
              className={`fb-case${active ? ' is-active' : ''}`}
              style={{ transform, zIndex: active ? 30 : 20 - Math.abs(d), opacity: Math.abs(d) > 6 ? 0 : 1 }}
              onClick={() => (active ? onInspect(i) : onSelect(i))}
              aria-label={`${a.title} by ${a.artist}, ${a.year}${active ? '. Open liner sheet.' : '. Focus this pressing.'}`}
              data-fb-case={i}
              tabIndex={active || Math.abs(d) <= 2 ? 0 : -1}
            >
              <span className="fb-case__face">
                <CoverCanvas album={a} px={220} label={`${a.title} cover art`} />
                <span className="fb-case__gloss" aria-hidden="true" />
              </span>
              <span className="fb-case__spine" style={{ background: a.spine.bg, color: a.spine.fg }} aria-hidden="true">
                <span className="fb-case__spine-cat">{a.catalog}</span>
                <span className="fb-case__spine-title">{a.title}</span>
                <span className="fb-case__spine-artist">{a.artist}</span>
              </span>
              {active && <span className="fb-case__disc" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Hero({
  albums,
  focus,
  layout,
  theme,
  reduced,
  onFocus,
  onSelect,
  onInspect,
  onReady,
  onStage,
}) {
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const cbRef = useRef({ onSelect, onInspect });
  cbRef.current = { onSelect, onInspect };
  const initState = useRef({ focus, layout, theme, reduced });
  initState.current = { focus, layout, theme, reduced };
  const [mode, setMode] = useState(() => (detectWebGL() ? 'loading' : 'fallback'));

  useEffect(() => {
    if (mode !== 'loading') return undefined;
    let cancelled = false;
    const opts = initState.current;
    const stage = new SpinStage(canvasRef.current, {
      albums,
      focus: opts.focus,
      layout: opts.layout,
      theme: opts.theme,
      reduced: opts.reduced,
      onSelect: (i) => cbRef.current.onSelect(i),
      onInspect: (i) => cbRef.current.onInspect(i),
    });
    stage
      .init()
      .then(() => {
        if (cancelled) {
          stage.dispose();
          return;
        }
        stageRef.current = stage;
        window.__spinStage = stage;
        if (typeof onStage === 'function') onStage(stage);
        setMode('webgl');
        if (typeof onReady === 'function') onReady();
      })
      .catch((err) => {
        // eslint-disable-next-line no-console
        console.warn('SPIN ARCHIVE: WebGL stage unavailable, using the CSS 3D fallback.', err);
        try {
          stage.dispose();
        } catch (e) {}
        if (!cancelled) {
          setMode('fallback');
          window.__spinStage = null;
          if (typeof onStage === 'function') onStage(null);
          if (typeof onReady === 'function') onReady();
        }
      });
    return () => {
      cancelled = true;
      if (stageRef.current === stage) stageRef.current = null;
      if (window.__spinStage === stage) window.__spinStage = null;
      try {
        stage.dispose();
      } catch (e) {}
    };
    // mount once: later state changes flow through the effects below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (stageRef.current) stageRef.current.setFocus(focus);
  }, [focus]);
  // No WebGL at all: the CSS 3D fallback is ready as soon as it mounts.
  useEffect(() => {
    if (mode === 'fallback') {
      if (typeof onStage === 'function') onStage(null);
      if (typeof onReady === 'function') onReady();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);
  useEffect(() => {
    if (stageRef.current) stageRef.current.setLayout(layout);
  }, [layout]);
  useEffect(() => {
    if (stageRef.current) stageRef.current.setTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (mode !== 'fallback') return undefined;
    const onKey = (e) => {
      if (e.defaultPrevented) return;
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (document.querySelector('dialog[open]')) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        onFocus((focus + 1) % albums.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onFocus((focus - 1 + albums.length) % albums.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, focus, albums.length, onFocus]);

  const step = useCallback(
    (dir) => {
      onFocus((focus + dir + albums.length) % albums.length);
    },
    [focus, albums.length, onFocus]
  );

  const album = albums[focus];
  const stageAttr = mode === 'fallback' ? 'fallback' : mode === 'loading' ? 'loading' : reduced ? 'static' : 'webgl';

  return (
    <section
      id="top"
      className={`hero hero--${mode === 'fallback' ? 'fallback' : 'gl'} hero--${layout}${reduced ? ' is-reduced' : ''}`}
      data-stage={stageAttr}
      data-layout={layout}
      data-focus={focus}
      aria-label="SPIN ARCHIVE 3D catalogue"
    >
      {mode !== 'fallback' && (
        <>
          <canvas
            ref={canvasRef}
            className="hero__canvas"
            role="img"
            aria-label={`3D jewel-case stage. Focused pressing: ${album.title} by ${album.artist}, ${album.catalog}, ${album.year}.`}
            data-ready="0"
          />
          <div className="hero__vignette" aria-hidden="true" />
        </>
      )}
      {mode === 'fallback' && (
        <FallbackStack albums={albums} focus={focus} layout={layout} onSelect={onSelect} onInspect={onInspect} />
      )}

      <div className="hero__bottom">
        <div className="hero__info" aria-live="polite">
          <p className="hero__meta">
            <span className="mono">{album.catalog}</span>
            <span className="mono">{album.year}</span>
            <span className="mono">{album.trackCount} tracks</span>
            <span className="mono">{album.runtime}</span>
          </p>
          <h1 className="hero__title">
            <span className="hero__swap" key={album.id}>{album.title}</span>
          </h1>
          <p className="hero__byline">
            <span className="hero__artist hero__swap" key={`${album.id}-a`}>{album.artist}</span>
            <span className="hero__genre hero__swap" key={`${album.id}-g`}>{album.genre}</span>
          </p>
          <p className="hero__liner">
            <span className="hero__swap" key={`${album.id}-l`}>{album.liner}</span>
          </p>
          <button type="button" className="hero__inspect link-btn" onClick={() => onInspect(focus)} data-inspect>
            <BookOpen size={15} strokeWidth={1.5} aria-hidden="true" />
            Liner notes
          </button>
        </div>

        <div className="hero__controls">
          <button type="button" className="icon-btn arrow-btn" onClick={() => step(-1)} aria-label="Previous pressing" data-prev>
            <ChevronLeft size={20} strokeWidth={1.5} />
          </button>
          <span className="hero__pos mono" aria-hidden="true">
            {String(focus + 1).padStart(2, '0')} / 12
          </span>
          <button type="button" className="icon-btn arrow-btn" onClick={() => step(1)} aria-label="Next pressing" data-next>
            <ChevronRight size={20} strokeWidth={1.5} />
          </button>
        </div>

        <Timeline albums={albums} focus={focus} onFocus={onFocus} reduced={reduced} />
      </div>
    </section>
  );
}
