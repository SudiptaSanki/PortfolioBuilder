import { useEffect, useRef } from 'react';

/* Hero tracking web — the dashed white triangle network from the 00:06 frame.
   Every anchor is measured from the live DOM rects of the two cutouts, so the
   threads stay glued to cheeks, shoulders and the frame while the portraits
   drift with the pointer. All updates are imperative; React never re-renders
   on pointer movement.

   Geometry (hero-local pixels, SVG viewBox = live hero size):
     T  top junction above the gap between the two faces  (red box + green dot)
     HF host cheek dot
     GF guest cheek dot
     M  mid box just under the serif reply word            (red box + green dot)
     R  right box beside it                                (red box + green dot)
     HS host shoulder dot (lower left)
   Threads: T->HF, T->GF, HF->M, M->R, R->GF, HS->M — with small arrowheads.
   Red guides: a vertical hairline dropping from T to the band baseline, one
   from M to the baseline, and a horizontal rail through the mid boxes. */

const HOST_FACE = [0.435, 0.335];
const HOST_SHOULDER = [0.115, 0.6];
const GUEST_FACE = [0.595, 0.43];

export default function HeroWeb({ heroRef, bandRef, hostRef, guestRef, driftRef, enabled }) {
  const svgRef = useRef(null);
  const R = useRef({});

  useEffect(() => {
    const hero = heroRef.current;
    const band = bandRef.current;
    const host = hostRef.current;
    const guest = guestRef.current;
    const svg = svgRef.current;
    if (!hero || !band || !host || !guest || !svg) return undefined;
    const r = R.current;

    const setLine = (k, a, b) => {
      const el = r[k];
      if (!el) return;
      el.setAttribute('x1', a[0].toFixed(1));
      el.setAttribute('y1', a[1].toFixed(1));
      el.setAttribute('x2', b[0].toFixed(1));
      el.setAttribute('y2', b[1].toFixed(1));
    };
    const setArrow = (k, a, b, t) => {
      const el = r[k];
      if (!el) return;
      const x = a[0] + (b[0] - a[0]) * t;
      const y = a[1] + (b[1] - a[1]) * t;
      const deg = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
      el.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg.toFixed(1)})`);
    };
    const setBox = (k, cx, cy, w, h) => {
      const el = r[k];
      if (!el) return;
      el.setAttribute('x', (cx - w / 2).toFixed(1));
      el.setAttribute('y', (cy - h / 2).toFixed(1));
      el.setAttribute('width', w);
      el.setAttribute('height', h);
    };
    const setDot = (k, p, rad) => {
      const el = r[k];
      if (!el) return;
      el.setAttribute('cx', p[0].toFixed(1));
      el.setAttribute('cy', p[1].toFixed(1));
      if (rad) el.setAttribute('r', rad);
    };
    const setVLine = (k, x, y1, y2) => {
      const el = r[k];
      if (!el) return;
      el.setAttribute('x1', x.toFixed(1));
      el.setAttribute('x2', x.toFixed(1));
      el.setAttribute('y1', y1.toFixed(1));
      el.setAttribute('y2', y2.toFixed(1));
    };
    const setHLine = (k, y, x1, x2) => {
      const el = r[k];
      if (!el) return;
      el.setAttribute('y1', y.toFixed(1));
      el.setAttribute('y2', y.toFixed(1));
      el.setAttribute('x1', x1.toFixed(1));
      el.setAttribute('x2', x2.toFixed(1));
    };
    const setLabel = (k, x, y, text, anchor) => {
      const el = r[k];
      if (!el) return;
      const sig = `${x.toFixed(0)}|${y.toFixed(0)}|${text}|${anchor}`;
      if (el.__sig === sig) return;
      el.__sig = sig;
      el.setAttribute('x', x.toFixed(1));
      el.setAttribute('y', y.toFixed(1));
      el.setAttribute('text-anchor', anchor || 'start');
      el.textContent = text;
    };

    const update = () => {
      const hr = hero.getBoundingClientRect();
      const br = band.getBoundingClientRect();
      const h = host.getBoundingClientRect();
      const g = guest.getBoundingClientRect();
      const W = hr.width;
      const H = hr.height;
      if (W < 10 || h.width < 4 || g.width < 4) return;
      svg.setAttribute('viewBox', `0 0 ${W.toFixed(0)} ${H.toFixed(0)}`);

      const s = (driftRef && driftRef.current) || { x: 0, y: 0 };
      const dx = s.x * 5;
      const dy = s.y * 4;

      const bandTop = br.top - hr.top;
      const bandBot = br.bottom - hr.top;
      const bandH = br.height;

      const hf = [h.left - hr.left + h.width * HOST_FACE[0], h.top - hr.top + h.height * HOST_FACE[1]];
      const hs = [h.left - hr.left + h.width * HOST_SHOULDER[0], h.top - hr.top + h.height * HOST_SHOULDER[1]];
      const gf = [g.left - hr.left + g.width * GUEST_FACE[0], g.top - hr.top + g.height * GUEST_FACE[1]];

      const gapL = h.right - hr.left;
      const gapR = g.left - hr.left;
      let gapCx = (gapL + gapR) / 2;
      if (gapR - gapL < 8) gapCx = W / 2; // overlapped (very narrow screens): use frame centre
      const narrow = W < 720;
      const compact = W < 1000;

      const T = [gapCx - W * 0.108 + dx, bandTop + bandH * 0.115 + dy];
      const midY = bandTop + bandH * 0.47 + dy;
      const half = narrow ? W * 0.045 : Math.max(W * 0.03, 44);
      const M = [gapCx - half + dx, midY];
      const Rr = [gapCx + half + dx, midY];

      // CSS hook for the serif reply word so it centres between the faces
      hero.style.setProperty('--gap-cx', `${gapCx.toFixed(1)}px`);

      // red guides
      setVLine('vT', T[0], bandTop, bandBot);
      setVLine('vM', M[0], midY, bandBot);
      setHLine('hMid', midY, 0, Rr[0]);

      // dashed threads
      setLine('lTH', T, hf);
      setLine('lTG', T, gf);
      setLine('lHM', hf, M);
      setLine('lMR', M, Rr);
      setLine('lRG', Rr, gf);
      setLine('lSM', hs, M);

      // arrowheads along the threads
      setArrow('aTH', T, hf, 0.58);
      setArrow('aTG', T, gf, 0.4);
      setArrow('aHM', hf, M, 0.52);
      setArrow('aMR1', M, Rr, 0.32);
      setArrow('aMR2', M, Rr, 0.72);
      setArrow('aRG', Rr, gf, 0.5);
      setArrow('aSM', hs, M, 0.78);

      // boxes + dots
      const bw = narrow ? 16 : 22;
      const bh = narrow ? 24 : 32;
      setBox('bT', T[0], T[1], bw * 0.82, bh * 1.06);
      setBox('bM', M[0], M[1], bw * 1.02, bh * 0.86);
      setBox('bR', Rr[0], Rr[1], bw * 1.02, bh * 0.86);
      setDot('dT', T, narrow ? 1.8 : 2.2);
      setDot('dM', M, narrow ? 1.8 : 2.2);
      setDot('dR', Rr, narrow ? 1.8 : 2.2);
      setDot('dTg', [T[0] + 6, T[1] - 4], 1.3);
      setDot('dMg', [M[0] + 6, M[1] - 4], 1.3);
      setDot('dRg', [Rr[0] + 6, Rr[1] - 4], 1.3);
      setDot('dHF', hf, 2.4);
      setDot('dHFw', hf, 1.0);
      setDot('dGF', gf, 2.4);
      setDot('dGFw', gf, 1.0);
      setDot('dHS', hs, 2.1);

      const offY = Math.round(bandTop);
      const tx = (p) => `x: ${Math.round(p[0])}  y: ${Math.round(p[1] - offY)}`;
      setLabel('tT', T[0] + (narrow ? 8 : 12), T[1] - bh * 0.62, tx(T), 'start');
      setLabel('tM', M[0] - bw * 0.6, M[1] - bh * 0.56, tx(M), 'start');
      if (narrow) {
        // stack the right box label under its box so the two mid labels never collide
        setLabel('tR', Rr[0] + bw * 0.7, Rr[1] + bh * 0.86 + 8, tx(Rr), 'start');
      } else {
        setLabel('tR', Rr[0] + bw * 0.6, Rr[1] - bh * 0.56, tx(Rr), 'start');
      }
      const leftSpace = h.left - hr.left + h.width * 0.13;
      if (compact || leftSpace < 108) {
        setLabel('tHF', 0, 0, '', 'start');
      } else {
        setLabel('tHF', Math.max(10, h.left - hr.left + 2), hf[1] + 4, tx(hf), 'start');
      }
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
      ro.observe(band);
      ro.observe(host);
      ro.observe(guest);
    }
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [enabled, heroRef, bandRef, hostRef, guestRef, driftRef]);

  const b = (k) => (el) => {
    R.current[k] = el;
  };

  return (
    <svg className="web web--hero" ref={svgRef} aria-hidden="true" focusable="false" preserveAspectRatio="none">
      <g className="web__red">
        <line ref={b('vT')} className="web__redline web__redline--v" />
        <line ref={b('vM')} className="web__redline web__redline--v" />
        <line ref={b('hMid')} className="web__redline web__redline--h" />
        <rect ref={b('bT')} className="web__box" />
        <rect ref={b('bM')} className="web__box" />
        <rect ref={b('bR')} className="web__box" />
      </g>
      <g className="web__threads">
        <line ref={b('lTH')} className="web__line" />
        <line ref={b('lTG')} className="web__line" />
        <line ref={b('lHM')} className="web__line" />
        <line ref={b('lMR')} className="web__line" />
        <line ref={b('lRG')} className="web__line" />
        <line ref={b('lSM')} className="web__line web__line--soft" />
      </g>
      <g className="web__arrows">
        <path ref={b('aTH')} className="web__arrow" d="M-4.5,-3.2 L1.8,0 L-4.5,3.2" />
        <path ref={b('aTG')} className="web__arrow" d="M-4.5,-3.2 L1.8,0 L-4.5,3.2" />
        <path ref={b('aHM')} className="web__arrow" d="M-4.5,-3.2 L1.8,0 L-4.5,3.2" />
        <path ref={b('aMR1')} className="web__arrow" d="M-4.5,-3.2 L1.8,0 L-4.5,3.2" />
        <path ref={b('aMR2')} className="web__arrow" d="M-4.5,-3.2 L1.8,0 L-4.5,3.2" />
        <path ref={b('aRG')} className="web__arrow" d="M-4.5,-3.2 L1.8,0 L-4.5,3.2" />
        <path ref={b('aSM')} className="web__arrow" d="M-4.5,-3.2 L1.8,0 L-4.5,3.2" />
      </g>
      <g className="web__dots">
        <circle ref={b('dT')} className="web__dot web__dot--green" />
        <circle ref={b('dM')} className="web__dot web__dot--green" />
        <circle ref={b('dR')} className="web__dot web__dot--green" />
        <circle ref={b('dTg')} className="web__dot web__dot--white" />
        <circle ref={b('dMg')} className="web__dot web__dot--white" />
        <circle ref={b('dRg')} className="web__dot web__dot--white" />
        <circle ref={b('dHF')} className="web__dot web__dot--green" />
        <circle ref={b('dHFw')} className="web__dot web__dot--white" />
        <circle ref={b('dGF')} className="web__dot web__dot--green" />
        <circle ref={b('dGFw')} className="web__dot web__dot--white" />
        <circle ref={b('dHS')} className="web__dot web__dot--white" />
      </g>
      <g className="web__labels">
        <text ref={b('tT')} className="web__label" />
        <text ref={b('tM')} className="web__label" />
        <text ref={b('tR')} className="web__label" />
        <text ref={b('tHF')} className="web__label" />
      </g>
    </svg>
  );
}
