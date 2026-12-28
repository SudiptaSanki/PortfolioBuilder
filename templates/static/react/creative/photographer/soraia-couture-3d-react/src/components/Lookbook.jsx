import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { LOOKS } from '../data/looks';
import LookDialog from './LookDialog';

const TRAIL_COUNT = 8;

export default function Lookbook({ reduced, fine, onOpenFitting }) {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);
  const trailRefs = useRef([]);
  const trailMeta = useRef({ last: 0, idx: 0 });
  const [mode, setMode] = useState('pinned');
  const [activeId, setActiveId] = useState(null);

  const activeLook = useMemo(() => LOOKS.find((l) => l.id === activeId) || null, [activeId]);

  // Decide whether the runway is pinned (vertical scroll drives horizontal travel)
  // or a native horizontal snap-scroller for touch, short landscape and reduced motion.
  useEffect(() => {
    const decide = () => {
      const pin = !reduced && window.innerWidth >= 1024 && window.innerHeight >= 560;
      setMode(pin ? 'pinned' : 'scroll');
    };
    decide();
    window.addEventListener('resize', decide);
    return () => window.removeEventListener('resize', decide);
  }, [reduced]);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return undefined;
    let raf = 0;

    if (mode === 'pinned') {
      const size = () => {
        const dist = Math.max(0, track.scrollWidth - viewport.clientWidth);
        section.style.height = `${window.innerHeight + dist}px`;
        update();
      };
      const update = () => {
        const dist = Math.max(0, track.scrollWidth - viewport.clientWidth);
        const rect = section.getBoundingClientRect();
        const total = Math.max(1, section.offsetHeight - window.innerHeight);
        const p = Math.min(1, Math.max(0, -rect.top / total));
        track.style.transform = `translate3d(${-p * dist}px, 0, 0)`;
        track.dataset.progress = p.toFixed(3);
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${Math.max(0.035, p)})`;
      };
      const onScroll = () => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(update);
      };
      size();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', size);
      const t = setTimeout(size, 180);
      return () => {
        clearTimeout(t);
        cancelAnimationFrame(raf);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', size);
        section.style.height = '';
        track.style.transform = '';
      };
    }

    section.style.height = '';
    track.style.transform = '';
    const onScrollH = () => {
      const max = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
      const p = Math.min(1, Math.max(0, viewport.scrollLeft / max));
      track.dataset.progress = p.toFixed(3);
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${Math.max(0.035, p)})`;
    };
    viewport.addEventListener('scroll', onScrollH, { passive: true });
    onScrollH();
    return () => {
      viewport.removeEventListener('scroll', onScrollH);
      section.style.height = '';
      track.style.transform = '';
    };
  }, [mode]);

  useEffect(() => {
    const items = trailRefs.current;
    return () => {
      items.forEach((el) => {
        if (el && el._t) clearTimeout(el._t);
      });
    };
  }, []);

  const handleTrailMove = (e) => {
    if (!fine || reduced) return;
    const viewport = viewportRef.current;
    if (!viewport) return;
    const vr = viewport.getBoundingClientRect();
    if (e.clientY < vr.top - 20 || e.clientY > vr.bottom + 20 || e.clientX < vr.left || e.clientX > vr.right) return;
    const now = performance.now();
    const meta = trailMeta.current;
    if (now - meta.last < 46) return;
    meta.last = now;

    const cards = viewport.querySelectorAll('.look-card');
    let pick = LOOKS[0];
    let scored = false;
    let best = Infinity;
    cards.forEach((c, i) => {
      const r = c.getBoundingClientRect();
      const inX = e.clientX >= r.left && e.clientX <= r.right;
      if (inX) {
        pick = LOOKS[i] || pick;
        scored = true;
      } else if (!scored) {
        const d = Math.abs(e.clientX - (r.left + r.width / 2));
        if (d < best) {
          best = d;
          pick = LOOKS[i] || pick;
        }
      }
    });

    const idx = meta.idx % TRAIL_COUNT;
    meta.idx += 1;
    const el = trailRefs.current[idx];
    if (!el) return;
    el.style.backgroundImage = `url("${pick.thumb}")`;
    el.dataset.look = pick.id;
    el.style.transform = `translate3d(${Math.round(e.clientX - 39)}px, ${Math.round(e.clientY - 52)}px, 0) rotate(${((meta.idx % 5) - 2) * 2.4}deg)`;
    el.classList.remove('is-on');
    void el.offsetWidth;
    el.classList.add('is-on');
    el.style.opacity = '1';
    if (el._t) clearTimeout(el._t);
    el._t = setTimeout(() => {
      el.classList.remove('is-on');
      el.style.opacity = '0';
    }, 640);
  };

  const closeLook = useCallback(() => setActiveId(null), []);
  const commissionLook = useCallback(
    (look) => {
      setActiveId(null);
      onOpenFitting({
        interest: 'Runway Piece',
        regarding: `Look ${look.no} — ${look.title}`,
        brief: `I would like to commission Look ${look.no} — ${look.title} in ${look.fabric}.`
      });
    },
    [onOpenFitting]
  );

  return (
    <section
      id="lookbook"
      ref={sectionRef}
      className="lookbook"
      data-lookbook
      data-mode={mode}
      onPointerMove={handleTrailMove}
    >
      <div className="lookbook-pin">
        <header className="lookbook-head">
          <div className="lookbook-title-wrap">
            <span className="mono-label">02 — LOOKBOOK / SS26 RUNWAY</span>
            <h2 className="lookbook-title">
              <em>Substrate Studies</em> — six looks, six ways to move.
            </h2>
          </div>
          <div className="lookbook-meter">
            <span className="mono-label">HORIZONTAL RUNWAY · 06 LOOKS</span>
            <div className="runway-progress" aria-hidden="true">
              <span ref={progressRef} />
            </div>
            <span className="runway-hint">{mode === 'pinned' ? 'Scroll down to walk →' : 'Swipe the runway →'}</span>
          </div>
        </header>

        <div className="runway-viewport" ref={viewportRef} data-runway-viewport>
          <div className="runway-track" ref={trackRef} data-runway-track>
            {LOOKS.map((look, i) => (
              <article
                className={`look-card${i === 0 ? ' is-first' : ''}`}
                key={look.id}
                data-look={look.id}
                data-thumb={look.thumb}
                style={{ '--look-accent': look.accent }}
              >
                <div className="look-photo">
                  <img
                    src={look.photo}
                    alt={`${look.title} — ${look.fabric}, look ${look.no} of the SS26 collection`}
                    width="900"
                    height="1125"
                    decoding="async"
                    draggable="false"
                  />
                  <span className="look-index">
                    {look.no} <i>/</i> {look.collection}
                  </span>
                  <span className="look-fabric">{look.fabric}</span>
                </div>
                <div className="look-meta">
                  <div className="look-meta-row">
                    <span>
                      {look.season} · {look.fabricKey.toUpperCase()}
                    </span>
                    <span className="look-cta">Pattern sheet ↗</span>
                  </div>
                  <h3 className="look-title">{look.title}</h3>
                  <p className="look-blurb">{look.blurb}</p>
                </div>
                <button
                  type="button"
                  className="look-hit"
                  onClick={() => setActiveId(look.id)}
                  data-open-look={look.id}
                  aria-label={`Open pattern, fabric and sizing sheet for ${look.title}`}
                  data-cursor-label="OPEN"
                />
              </article>
            ))}

            <div className="runway-end" data-runway-end>
              <span className="mono-label">ARCHIVE CONTINUES</span>
              <h3>
                Private viewings, <em>by appointment.</em>
              </h3>
              <p>See the full SS26 rail in person at the Lisbon atelier, or book a video fitting from anywhere.</p>
              <button
                type="button"
                className="btn btn-copper"
                onClick={() =>
                  onOpenFitting({
                    interest: 'Private Fitting',
                    brief: 'I would like a private lookbook viewing at the atelier.'
                  })
                }
                data-magnetic
                data-cursor-label="BOOK"
              >
                Book a private viewing
              </button>
            </div>
          </div>
        </div>

        <div className="lookbook-foot" aria-hidden="true">
          <span>
            <i>✦</i> Drag the fabric on the hero · every look ships with a pattern, fabric &amp; sizing sheet
          </span>
          <span className="lookbook-count">01 — 06</span>
        </div>
      </div>

      {/* Cursor-tail garment lookbook trail (desktop fine-pointer only) */}
      <div className="look-trail" aria-hidden="true">
        {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
          <span
            key={i}
            className="look-trail-item"
            ref={(el) => {
              trailRefs.current[i] = el;
            }}
          />
        ))}
      </div>

      <LookDialog look={activeLook} onClose={closeLook} onCommission={commissionLook} />
    </section>
  );
}
