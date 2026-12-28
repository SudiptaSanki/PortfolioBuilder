import { useEffect, useRef } from 'react';

/* Section 01 tracking web — the solo 00:02 composition.
   A dashed white triangle pinned to the centred host cutout:
     TA  top node just above the hair (red box + green dot)
     SA  shoulder node on the left of the silhouette
     NK  a bend over the collar so SA -> TA runs along the shoulder line
     R   red square box out to the right of the chest (white dot + green dot)
   Threads: TA->R, SA->R, SA->NK->TA — plus the crimson bracket guides. */

const FACE = [0.43, 0.335];
const SHOULDER = [0.12, 0.615];
const NECK = [0.47, 0.415];

export default function SoloWeb({ stageRef, portraitRef }) {
  const svgRef = useRef(null);
  const R = useRef({});

  useEffect(() => {
    const stage = stageRef.current;
    const p0 = portraitRef.current;
    const svg = svgRef.current;
    if (!stage || !p0 || !svg) return undefined;
    const r = R.current;

    const setLine = (k, a, b) => {
      const el = r[k];
      if (!el) return;
      el.setAttribute('x1', a[0].toFixed(1));
      el.setAttribute('y1', a[1].toFixed(1));
      el.setAttribute('x2', b[0].toFixed(1));
      el.setAttribute('y2', b[1].toFixed(1));
    };
    const setPoly = (k, pts) => {
      const el = r[k];
      if (!el) return;
      el.setAttribute('points', pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' '));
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
    const setDot = (k, p) => {
      const el = r[k];
      if (!el) return;
      el.setAttribute('cx', p[0].toFixed(1));
      el.setAttribute('cy', p[1].toFixed(1));
    };
    const setV = (k, x, y1, y2) => {
      const el = r[k];
      if (!el) return;
      el.setAttribute('x1', x.toFixed(1));
      el.setAttribute('x2', x.toFixed(1));
      el.setAttribute('y1', y1.toFixed(1));
      el.setAttribute('y2', y2.toFixed(1));
    };
    const setH = (k, y, x1, x2) => {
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
      const sr = stage.getBoundingClientRect();
      const p = p0.getBoundingClientRect();
      const W = sr.width;
      const H = sr.height;
      if (W < 10 || p.width < 4) return;
      svg.setAttribute('viewBox', `0 0 ${W.toFixed(0)} ${H.toFixed(0)}`);

      const lx = (v) => p.left - sr.left + p.width * v;
      const ly = (v) => p.top - sr.top + p.height * v;

      const narrow = W < 720;
      const TA = [lx(0.535), p.top - sr.top - (narrow ? 10 : 16)];
      const SA = [lx(SHOULDER[0]), ly(SHOULDER[1])];
      const NK = [lx(NECK[0]), ly(NECK[1])];
      const FC = [lx(FACE[0]), ly(FACE[1])];
      const Rr = narrow
        ? [Math.min(W - 16, p.right - sr.left + 8), ly(0.585)]
        : [p.right - sr.left + W * 0.07, ly(0.585)];

      const bw = narrow ? 15 : 22;
      const bh = narrow ? 20 : 32;

      // crimson guides: drop line from the top node, box rail + drop at the right node,
      // and a short baseline tick under the shoulder
      setV('vT', TA[0], 0, H);
      setV('vR', Rr[0], Rr[1], H);
      setH('hR', Rr[1], Rr[0], Math.min(W, Rr[0] + W * 0.1));
      setH('hTick', SA[1] + bh * 1.5, Math.max(0, p.left - sr.left - W * 0.035), Math.max(0, p.left - sr.left));

      // threads
      setLine('lTR', TA, Rr);
      setLine('lSR', SA, Rr);
      setPoly('lST', [SA, NK, TA]);

      // arrows
      setArrow('aTR', TA, Rr, 0.56);
      setArrow('aSR', SA, Rr, 0.6);
      setArrow('aSN', SA, NK, 0.62);
      setArrow('aNT', NK, TA, 0.55);

      // boxes + nodes
      setBox('bT', TA[0], TA[1], bw * 0.66, bh * 0.72);
      setBox('bR', Rr[0], Rr[1], bw * 1.24, bh * 1.04);
      setDot('dT', TA);
      setDot('dTg', [TA[0] + 5, TA[1] - 3]);
      setDot('dR', Rr);
      setDot('dRg', [Rr[0] + 5, Rr[1] - 3]);
      setDot('dFC', FC);
      setDot('dFCw', FC);
      setDot('dSA', SA);
      setDot('dSAg', [SA[0] + 5, SA[1] - 4]);

      const tx = (pnt) => `x: ${Math.round(pnt[0])}  y: ${Math.round(pnt[1])}`;
      setLabel('tT', TA[0] + bw * 0.5, TA[1] - bh * 0.52, tx(TA), 'start');
      if (narrow) {
        setLabel('tR', Rr[0] - bw * 0.62, Rr[1] - bh * 0.62, tx(Rr), 'end');
      } else {
        setLabel('tR', Rr[0] + bw * 0.62, Rr[1] - bh * 0.62, tx(Rr), 'start');
      }
      if (narrow) {
        setLabel('tS', Math.max(4, SA[0] - 12), SA[1] - 12, tx(SA), 'start');
      } else {
        setLabel('tS', SA[0] - 14, SA[1] - 12, tx(SA), 'end');
      }
    };

    update();
    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => update());
      ro.observe(stage);
      ro.observe(p0);
    }
    window.addEventListener('resize', update);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(update).catch(() => {});
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [stageRef, portraitRef]);

  const b = (k) => (el) => {
    R.current[k] = el;
  };

  return (
    <svg className="web web--solo" ref={svgRef} aria-hidden="true" focusable="false" preserveAspectRatio="none">
      <g className="web__red">
        <line ref={b('vT')} className="web__redline web__redline--v" />
        <line ref={b('vR')} className="web__redline web__redline--v" />
        <line ref={b('hR')} className="web__redline web__redline--h" />
        <line ref={b('hTick')} className="web__redline web__redline--h" />
        <rect ref={b('bT')} className="web__box" />
        <rect ref={b('bR')} className="web__box" />
      </g>
      <g className="web__threads">
        <polyline ref={b('lST')} className="web__line web__line--soft" />
        <line ref={b('lTR')} className="web__line" />
        <line ref={b('lSR')} className="web__line" />
      </g>
      <g className="web__arrows">
        <path ref={b('aTR')} className="web__arrow" d="M-4.5,-3.2 L1.8,0 L-4.5,3.2" />
        <path ref={b('aSR')} className="web__arrow" d="M-4.5,-3.2 L1.8,0 L-4.5,3.2" />
        <path ref={b('aSN')} className="web__arrow" d="M-4.5,-3.2 L1.8,0 L-4.5,3.2" />
        <path ref={b('aNT')} className="web__arrow" d="M-4.5,-3.2 L1.8,0 L-4.5,3.2" />
      </g>
      <g className="web__dots">
        <circle ref={b('dT')} className="web__dot web__dot--green" />
        <circle ref={b('dTg')} className="web__dot web__dot--white" />
        <circle ref={b('dR')} className="web__dot web__dot--green" />
        <circle ref={b('dRg')} className="web__dot web__dot--white" />
        <circle ref={b('dFC')} className="web__dot web__dot--green" />
        <circle ref={b('dFCw')} className="web__dot web__dot--white" />
        <circle ref={b('dSA')} className="web__dot web__dot--white" />
        <circle ref={b('dSAg')} className="web__dot web__dot--green" />
      </g>
      <g className="web__labels">
        <text ref={b('tT')} className="web__label" />
        <text ref={b('tR')} className="web__label" />
        <text ref={b('tS')} className="web__label" />
      </g>
    </svg>
  );
}
