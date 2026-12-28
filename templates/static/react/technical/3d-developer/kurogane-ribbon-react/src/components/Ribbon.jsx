import { useCallback, useEffect, useRef } from 'react';
import { FEATURED, photo } from '../data/projects.js';

const N = FEATURED.length;

/* --------------------------------------------------------------------------
   Curved 3D S-ribbon.
   - Cards are positioned along a gentle S-curve in real CSS 3D space
     (perspective on .stage, translate3d + rotateY per card on .ribbon).
   - Drag (pointer), wheel / trackpad and ← → all flow the ribbon infinitely
     with momentum + friction.
   - The cursor tilts the whole ribbon plane and bulges the cards it passes
     over in Z; hovering a card lights its reflection on the floor grid.
   -------------------------------------------------------------------------- */
export default function Ribbon({ startIndex = 0, locked = false, reduced = false, onIndex, open, apiRef }) {
  const stageRef = useRef(null);
  const planeRef = useRef(null);
  const cardRefs = useRef([]);
  const reflRefs = useRef([]);

  const s = useRef(null);
  if (s.current === null) {
    s.current = {
      pos: startIndex,
      vel: 0,
      dragging: false,
      moved: false,
      startX: 0,
      startY: 0,
      startPos: startIndex,
      lastX: 0,
      lastT: 0,
      px: 0.5,
      py: 0.5,
      spx: 0.5,
      spy: 0.5,
      pointerActive: false,
      tween: null,
      suppressClickUntil: 0,
      lastIdx: -1
    };
  }

  const lockedRef = useRef(locked);
  const reducedRef = useRef(reduced);
  const onIndexRef = useRef(onIndex);
  const openRef = useRef(open);
  lockedRef.current = locked;
  reducedRef.current = reduced;
  onIndexRef.current = onIndex;
  openRef.current = open;

  const metrics = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const mobile = vw < 700;
    const short = vh < 520 && vw >= 700;
    return {
      vw,
      vh,
      mobile,
      short,
      spacing: mobile ? Math.min(256, vw * 0.66) : short ? 318 : Math.min(408, vw * 0.295),
      yAmp: mobile ? 18 : short ? 24 : 54,
      zStep: mobile ? 118 : short ? 150 : 232,
      zSq: mobile ? 26 : short ? 22 : 46,
      ry: mobile ? 11 : 13,
      maxVis: mobile ? 2.02 : 2.55
    };
  }, []);

  const layout = useCallback(() => {
    const st = s.current;
    const m = metrics();
    const heading = (st.spx * 2 - 1) * 4.2;
    const pitch = (st.spy * 2 - 1) * -3.2;
    const tiltOn = !reducedRef.current && st.pointerActive;
    if (planeRef.current) {
      planeRef.current.style.setProperty('--tilt-x', tiltOn ? pitch.toFixed(2) + 'deg' : '0deg');
      planeRef.current.style.setProperty('--tilt-y', tiltOn ? heading.toFixed(2) + 'deg' : '0deg');
      planeRef.current.dataset.tiltX = tiltOn ? pitch.toFixed(2) : '0';
      planeRef.current.dataset.tiltY = tiltOn ? heading.toFixed(2) : '0';
    }
    const pointerX = st.spx * m.vw;
    for (let i = 0; i < N; i += 1) {
      let d = i - st.pos;
      d = (((d + N / 2) % N) + N) % N - N / 2;
      const ad = Math.abs(d);
      const el = cardRefs.current[i];
      const refl = reflRefs.current[i];
      if (!el) continue;
      if (ad > m.maxVis) {
        el.style.visibility = 'hidden';
        el.style.pointerEvents = 'none';
        el.style.setProperty('--dim', '0');
        if (refl) refl.style.opacity = '0';
        continue;
      }
      const x = d * m.spacing;
      const y = Math.sin(d * 1.05) * m.yAmp;
      const z = -(ad * m.zStep + ad * ad * m.zSq);
      const ry = -d * m.ry;
      let bulge = 0;
      if (tiltOn) {
        const cardScreenX = m.vw / 2 + d * m.spacing * 0.9;
        const dist = (pointerX - cardScreenX) / (m.mobile ? 130 : 250);
        bulge = Math.exp(-dist * dist) * (m.mobile ? 11 : 42);
      }
      el.style.visibility = 'visible';
      el.style.opacity = String(Math.max(0, Math.min(1, 1 - Math.max(0, ad - 1.7) * 0.6)));
      el.style.pointerEvents = ad < 2.08 ? 'auto' : 'none';
      el.style.zIndex = String(Math.round(100 - ad * 10));
      el.style.setProperty('--dim', String(Math.min(0.34, Math.max(0, (ad - 0.35) * 0.15))));
      el.style.transform =
        `translate3d(${x.toFixed(2)}px, ${(y - bulge * 0.26).toFixed(2)}px, ${(z + bulge).toFixed(2)}px) ` +
        `rotateY(${ry.toFixed(2)}deg)`;
      el.dataset.d = d.toFixed(2);
      el.dataset.x = x.toFixed(1);
      el.dataset.y = y.toFixed(1);
      el.dataset.z = (z + bulge).toFixed(1);
      el.dataset.bulge = bulge.toFixed(1);
      if (refl) {
        refl.style.transform = `translateX(${x.toFixed(1)}px)`;
        refl.style.opacity = ad > 2.3 ? '0' : String((0.33 * Math.max(0, 1 - ad / 2.45)).toFixed(3));
        refl.dataset.d = d.toFixed(2);
      }
    }
    const idx = ((Math.round(st.pos) % N) + N) % N;
    if (idx !== st.lastIdx) {
      st.lastIdx = idx;
      if (onIndexRef.current) onIndexRef.current(idx);
    }
  }, [metrics]);

  /* Main animation loop: pointer smoothing, inertia, tween, layout. */
  useEffect(() => {
    let raf = 0;
    let prev = performance.now();
    const tick = (now) => {
      const st = s.current;
      const dt = Math.min(0.05, Math.max(0.001, (now - prev) / 1000));
      prev = now;
      const k = 1 - Math.exp(-dt * 7.5);
      st.spx += (st.px - st.spx) * k;
      st.spy += (st.py - st.spy) * k;

      if (st.tween) {
        const p = Math.min(1, (now - st.tween.t0) / st.tween.dur);
        const e = 1 - Math.pow(1 - p, 3);
        st.pos = st.tween.from + (st.tween.to - st.tween.from) * e;
        if (p >= 1) {
          st.pos = st.tween.to;
          st.tween = null;
        }
        st.vel = 0;
      } else if (reducedRef.current) {
        st.vel = 0;
      } else if (!st.dragging && Math.abs(st.vel) > 0.0015) {
        st.pos += st.vel * dt;
        st.vel *= Math.exp(-dt * 3.1);
      } else if (!st.dragging) {
        st.vel = 0;
      }
      layout();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [layout]);

  /* Wheel, drag release, pointer tracking, keyboard inside the ribbon. */
  useEffect(() => {
    const st = s.current;

    const onWheel = (e) => {
      if (lockedRef.current) return;
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (!delta) return;
      e.preventDefault();
      const unit = e.deltaMode === 1 ? 34 : 1;
      const raw = delta * unit;
      const amount = Math.max(-2.4, Math.min(2.4, raw * 0.0026));
      st.tween = null;
      if (reducedRef.current) {
        st.pos += amount;
        st.vel = 0;
      } else {
        st.pos += amount * 0.5;
        st.vel = Math.max(-10, Math.min(10, st.vel + amount * 8.5));
      }
    };

    const onPointerMove = (e) => {
      st.px = e.clientX / window.innerWidth;
      st.py = e.clientY / window.innerHeight;
      if (e.pointerType === 'mouse' || e.pointerType === 'pen') st.pointerActive = true;
      if (!st.dragging) return;
      const dx = e.clientX - st.startX;
      const dy = e.clientY - st.startY;
      if (!st.moved && Math.abs(dx) + Math.abs(dy) > 6) {
        st.moved = true;
        stageRef.current && stageRef.current.classList.add('is-grabbing');
      }
      if (!st.moved) return;
      const m = metrics();
      const now = performance.now();
      const before = st.pos;
      st.pos = st.startPos - dx / (m.spacing * 0.94);
      const dt = Math.max(6, now - st.lastT) / 1000;
      const inst = (st.pos - before) / dt;
      st.vel = st.vel * 0.55 + inst * 0.45;
      st.lastX = e.clientX;
      st.lastT = now;
    };

    const endDrag = (e) => {
      if (!st.dragging) return;
      st.dragging = false;
      stageRef.current && stageRef.current.classList.remove('is-grabbing');
      if (st.moved) {
        st.suppressClickUntil = performance.now() + 180;
        if (reducedRef.current) st.vel = 0;
        else st.vel = Math.max(-11, Math.min(11, st.vel));
      }
      if (e && e.pointerType === 'touch') st.pointerActive = false;
    };

    const onLeave = () => {
      if (!st.dragging) st.pointerActive = false;
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', endDrag);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', endDrag);
    };
  }, [metrics]);

  /* Imperative API used by App for reset / arrows / syncing. */
  useEffect(() => {
    const st = s.current;
    const api = {
      go(dir) {
        st.vel = 0;
        const base = Math.round(st.pos);
        const to = base + dir;
        if (reducedRef.current) {
          st.tween = null;
          st.pos = to;
        } else {
          st.tween = { from: st.pos, to, t0: performance.now(), dur: 520 };
        }
      },
      reset() {
        st.vel = 0;
        const to = Math.round(st.pos / N) * N;
        if (reducedRef.current || Math.abs(to - st.pos) < 0.001) {
          st.tween = null;
          st.pos = to;
        } else {
          st.tween = { from: st.pos, to, t0: performance.now(), dur: Math.min(950, 480 + Math.abs(to - st.pos) * 140) };
        }
      },
      snapTo(idx) {
        st.tween = null;
        st.vel = 0;
        const cur = st.pos;
        const base = Math.floor((cur - idx) / N) * N + idx;
        const options = [base, base + N, base - N];
        let best = options[0];
        for (const o of options) if (Math.abs(o - cur) < Math.abs(best - cur)) best = o;
        st.pos = best;
        layout();
      },
      current() {
        return ((Math.round(st.pos) % N) + N) % N;
      },
      getPos() {
        return st.pos;
      }
    };
    if (apiRef) apiRef.current = api;
    layout();
    return () => {
      if (apiRef && apiRef.current === api) apiRef.current = null;
    };
  }, [apiRef, layout]);

  const onPointerDown = (e) => {
    if (lockedRef.current) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const st = s.current;
    st.dragging = true;
    st.moved = false;
    st.startX = e.clientX;
    st.startY = e.clientY;
    st.startPos = st.pos;
    st.lastX = e.clientX;
    st.lastT = performance.now();
    st.vel = 0;
    st.tween = null;
  };

  const handleOpen = (i, e) => {
    const st = s.current;
    if (performance.now() < st.suppressClickUntil) return;
    const card = e.currentTarget.closest('.rcard');
    openRef.current && openRef.current(i, card ? card.getBoundingClientRect() : null);
  };

  const setHot = (i, hot) => {
    const refl = reflRefs.current[i];
    if (!refl) return;
    refl.classList.toggle('is-hot', hot);
  };

  return (
    <>
      <div className="floor" aria-hidden="true" data-testid="floor">
        <div className="floor__refl">
          {FEATURED.map((p, i) => (
            <span
              key={p.slug}
              className="refl"
              data-refl-index={i}
              data-testid={`refl-${i}`}
              ref={(el) => {
                reflRefs.current[i] = el;
              }}
              style={{ backgroundImage: `url(${photo(p.gallery[0].id, 500)})` }}
            />
          ))}
        </div>
        <div className="floor__plane" />
        <div className="floor__horizon" />
        <div className="floor__fade" />
      </div>

      <div
        className="stage"
        ref={stageRef}
        onPointerDown={onPointerDown}
        data-testid="ribbon-stage"
      >
        <div className="ribbon" ref={planeRef} data-testid="ribbon">
          {FEATURED.map((p, i) => (
            <article
              key={p.slug}
              className="rcard"
              data-testid={`card-${i}`}
              data-card-index={i}
              data-slug={p.slug}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              onMouseEnter={() => setHot(i, true)}
              onMouseLeave={() => setHot(i, false)}
            >
              <img
                className="rcard__img"
                src={photo(p.gallery[0].id, 1100)}
                alt={p.gallery[0].alt}
                draggable={false}
                loading="eager"
                decoding="async"
              />
              <span className="rcard__veil" aria-hidden="true" />
              <span className="rcard__dim" aria-hidden="true" />
              <div className="rcard__meta">
                <div className="rcard__text">
                  <span className="rcard__kicker">
                    {p.discipline} — {p.year}
                  </span>
                  <h2 className="rcard__title">{p.title}</h2>
                </div>
                <span className="rcard__arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                    <path
                      d="M7 17 17 7M8.5 7H17v8.5"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
              <button
                type="button"
                className="rcard__hit"
                aria-label={`Open ${p.title} — ${p.discipline}, ${p.year}`}
                data-testid={`card-hit-${i}`}
                onClick={(e) => handleOpen(i, e)}
              />
            </article>
          ))}
        </div>
        <p className="ribbon-hint" aria-hidden="true">
          DRAG <i>·</i> SCROLL <i>·</i> ← →
        </p>
      </div>
    </>
  );
}
