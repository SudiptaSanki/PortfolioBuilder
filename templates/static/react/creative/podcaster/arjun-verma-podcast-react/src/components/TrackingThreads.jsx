import { useEffect, useRef } from 'react';

/* Hairline tracking threads — three anchors pinned to the cutout silhouette
   (temple, shoulder, forearm) joined by dashed 1px threads to the crimson
   tracking frame. Every coordinate is measured from the live DOM rect, so the
   threads stay glued to the contour on any viewport and follow the portrait's
   pointer drift. Position labels update imperatively; React never re-renders. */

const A_REL = [0.258, 0.205];
const B_REL = [0.10, 0.64];
const C_REL = [0.915, 0.70];

export default function TrackingThreads({ heroRef, frameRef, portraitRef, enabled }) {
  const svgRef = useRef(null);
  const refs = useRef({});

  useEffect(() => {
    const hero = heroRef.current;
    const frame = frameRef.current;
    const portrait = portraitRef.current;
    if (!hero || !frame || !portrait) return undefined;
    const r = refs.current;
    const setPoints = (key, pts) => {
      const str = pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
      if (r[key] && r[key].__v !== str) {
        r[key].__v = str;
        r[key].setAttribute('points', str);
      }
    };
    const setPos = (key, x, y) => {
      const el = r[key];
      if (!el) return;
      const key2 = `${x.toFixed(1)}|${y.toFixed(1)}`;
      if (el.__v !== key2) {
        el.__v = key2;
        el.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      }
    };
    const setText = (key, x, y, str) => {
      const el = r[key];
      if (!el) return;
      const k = `${x.toFixed(0)}|${y.toFixed(0)}|${str}`;
      if (el.__v !== k) {
        el.__v = k;
        el.setAttribute('x', x.toFixed(1));
        el.setAttribute('y', y.toFixed(1));
        el.textContent = str;
      }
    };

    let lastSig = '';
    const update = () => {
      const h = hero.getBoundingClientRect();
      const f = frame.getBoundingClientRect();
      const p = portrait.getBoundingClientRect();
      if (p.width < 4 || p.height < 4) return;
      const sig = [h.width, h.height, p.left, p.top, p.width, p.height].map((n) => n.toFixed(1)).join(',');
      const moved = sig !== lastSig;
      lastSig = sig;
      void moved;

      const A = [p.left - h.left + p.width * A_REL[0], p.top - h.top + p.height * A_REL[1]];
      const B = [p.left - h.left + p.width * B_REL[0], p.top - h.top + p.height * B_REL[1]];
      const C = [p.left - h.left + p.width * C_REL[0], p.top - h.top + p.height * C_REL[1]];
      const fTop = f.top - h.top;
      const fBot = f.bottom - h.top;
      const fRight = f.right - h.left;
      const narrow = h.width < 700;

      // 1 — temple up to the top frame hairline
      setPoints('l1', [A, [A[0], fTop]]);
      // 2 — shoulder, elbow jog left, straight down to the bottom hairline
      const jog = narrow ? 16 : 26;
      setPoints('l2', [B, [B[0] - jog, B[1]], [B[0] - jog, fBot]]);
      // 3 — forearm out to the right frame hairline
      setPoints('l3', [C, [fRight, C[1]]]);
      // 4 — diagonal A→B hugging the arm
      setPoints('l4', [A, B]);
      // 5 — B→C across the chest, whisper faint
      setPoints('l5', [B, C]);

      setPos('dA', A[0] - 2.5, A[1] - 2.5);
      setPos('dB', B[0] - 2, B[1] - 2);
      setPos('dC', C[0] - 2, C[1] - 2);
      setPos('d1', A[0] - 2, fTop - 2);
      setPos('d2', B[0] - jog - 2, fBot - 4);
      setPos('d3', fRight - 4, C[1] - 2);

      const vx = (pt) => Math.round(h.left + pt[0]);
      const vy = (pt) => Math.round(h.top + pt[1]);
      setText('tA', Math.max(A[0] - 10, 70), A[1] + 3, `x ${vx(A)}  y ${vy(A)}`);
      setText('tB', Math.max(B[0] - jog - 8, 70), Math.min(fBot - 14, B[1] + 38), `x ${vx(B)}  y ${vy(B)}`);
      setText('tC', Math.min(C[0] + 10, fRight - 96), C[1] - 9, `x ${vx(C)}  y ${vy(C)}`);
    };

    update();
    let raf = 0;
    if (enabled) {
      const loop = () => {
        update();
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }
    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => update());
      ro.observe(hero);
      ro.observe(portrait);
    }
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [enabled, heroRef, frameRef, portraitRef]);

  const bind = (k) => (el) => {
    refs.current[k] = el;
  };

  return (
    <svg className="threads" aria-hidden="true" focusable="false">
      <g className="threads__lines">
        <polyline ref={bind('l5')} className="threads__line threads__line--ghost" />
        <polyline ref={bind('l4')} className="threads__line threads__line--soft" />
        <polyline ref={bind('l1')} className="threads__line" />
        <polyline ref={bind('l2')} className="threads__line" />
        <polyline ref={bind('l3')} className="threads__line" />
      </g>
      <g className="threads__dots">
        <rect ref={bind('d1')} className="threads__dot threads__dot--green" width="4" height="4" />
        <rect ref={bind('d2')} className="threads__dot threads__dot--green" width="4" height="4" />
        <rect ref={bind('d3')} className="threads__dot" width="4" height="4" />
        <rect ref={bind('dA')} className="threads__dot threads__dot--green" width="5" height="5" />
        <rect ref={bind('dB')} className="threads__dot" width="4" height="4" />
        <rect ref={bind('dC')} className="threads__dot threads__dot--green" width="4" height="4" />
      </g>
      <g className="threads__labels">
        <text ref={bind('tA')} className="threads__label threads__label--end" textAnchor="end">
          x 000 y 000
        </text>
        <text ref={bind('tB')} className="threads__label threads__label--end" textAnchor="end">
          x 000 y 000
        </text>
        <text ref={bind('tC')} className="threads__label threads__label--c" textAnchor="start">
          x 000 y 000
        </text>
      </g>
    </svg>
  );
}
