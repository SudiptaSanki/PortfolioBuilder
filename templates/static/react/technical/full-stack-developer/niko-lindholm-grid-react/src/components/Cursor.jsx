import { useEffect, useRef } from 'react';

/* Magnetic pill-snapping cursor with a velocity tick trail. Mounted only on
   fine pointers and never under prefers-reduced-motion.
   Modes (driven by [data-cursor] on the hovered element):
     default  dot + lagging ring
     pill     vermilion outline pill snaps to the element's box
     view     ring swells into a filled vermilion disc reading "VIEW CASE"
     text     hidden, native text caret returns
   A full-viewport canvas draws perpendicular ticks at recent pointer samples,
   their length scaling with pointer velocity (the "velocity trail ticks"). */
export default function Cursor() {
  const rootRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pillRef = useRef(null);
  const labelRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const pill = pillRef.current;
    const label = labelRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const html = document.documentElement;
    html.classList.add('has-cursor');

    let w = window.innerWidth;
    let h = window.innerHeight;
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const pos = { x: w / 2, y: h / 2, rx: w / 2, ry: h / 2, px: w / 2, py: h / 2 };
    const pillCur = { x: 0, y: 0, w: 0, h: 0, live: false };
    const trail = [];
    let targetEl = null;
    let mode = 'default';
    let shown = false;
    let down = false;
    let raf = 0;

    const applyMode = (el) => {
      const next = el ? el.getAttribute('data-cursor') || 'view' : 'default';
      if (next !== mode) {
        mode = next;
        root.dataset.mode = next;
        label.textContent = el ? el.getAttribute('data-cursor-label') || (next === 'view' ? 'VIEW' : '') : '';
        pillCur.live = false;
      }
      html.dataset.cursorMode = mode;
    };

    const onMove = (e) => {
      if (e.pointerType === 'touch') return;
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!shown) {
        shown = true;
        root.dataset.on = '1';
        pos.rx = pos.x;
        pos.ry = pos.y;
        pos.px = pos.x;
        pos.py = pos.y;
      }
      const el = e.target && e.target.closest ? e.target.closest('[data-cursor]') : null;
      if (el !== targetEl) {
        targetEl = el;
        applyMode(el);
      }
      /* keep the snapping rect live while scrolling inside a pill target */
    };

    const onOver = (e) => {
      const el = e.target && e.target.closest ? e.target.closest('[data-cursor]') : null;
      if (el !== targetEl) {
        targetEl = el;
        applyMode(el);
      }
    };

    const onDown = () => {
      down = true;
      root.dataset.down = '1';
    };
    const onUp = () => {
      down = false;
      root.dataset.down = '';
    };
    const onLeave = () => {
      root.style.opacity = '0';
    };
    const onEnter = () => {
      root.style.opacity = '1';
    };

    const tick = (now) => {
      raf = window.requestAnimationFrame(tick);
      if (!shown) return;
      if (document.body.classList.contains('modal-open')) return;

      if (targetEl && !targetEl.isConnected) {
        targetEl = null;
        applyMode(null);
      }

      /* ring lags behind the true pointer */
      pos.rx += (pos.x - pos.rx) * 0.2;
      pos.ry += (pos.y - pos.ry) * 0.2;

      const vx = pos.x - pos.px;
      const vy = pos.y - pos.py;
      const speed = Math.hypot(vx, vy);
      pos.px = pos.x;
      pos.py = pos.y;

      /* sample trail ticks */
      if (speed > 0.3 || (now % 3 < 1.2 && trail.length && now - trail[trail.length - 1].t > 34)) {
        trail.push({ x: pos.x, y: pos.y, vx, vy, speed, t: now });
        if (trail.length > 30) trail.shift();
      }

      /* trail canvas */
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < trail.length; i += 1) {
        const p = trail[i];
        const age = (now - p.t) / 520;
        if (age >= 1) continue;
        const a = (1 - age) * 0.85;
        const len = Math.min(30, 2.5 + p.speed * 1.15) * (1 - age * 0.55);
        const ang = Math.atan2(p.vy, p.vx) + Math.PI / 2;
        const dx = Math.cos(ang) * len;
        const dy = Math.sin(ang) * len;
        ctx.strokeStyle = `rgba(255,59,31,${a.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(p.x - dx, p.y - dy);
        ctx.lineTo(p.x + dx, p.y + dy);
        ctx.stroke();
      }

      /* dot and ring follow the pointer, ring lags behind */
      dot.style.transform = `translate3d(${pos.x.toFixed(2)}px, ${pos.y.toFixed(2)}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${pos.rx.toFixed(2)}px, ${pos.ry.toFixed(2)}px, 0) translate(-50%, -50%)`;

      /* pill snapping */
      if (mode === 'pill' && targetEl) {
        const r = targetEl.getBoundingClientRect();
        const tx = r.left - 5;
        const ty = r.top - 5;
        const tw = r.width + 10;
        const th = r.height + 10;
        if (!pillCur.live) {
          pillCur.x = tx;
          pillCur.y = ty;
          pillCur.w = tw;
          pillCur.h = th;
          pillCur.live = true;
        } else {
          pillCur.x += (tx - pillCur.x) * 0.3;
          pillCur.y += (ty - pillCur.y) * 0.3;
          pillCur.w += (tw - pillCur.w) * 0.3;
          pillCur.h += (th - pillCur.h) * 0.3;
        }
        pill.style.transform = `translate3d(${pillCur.x.toFixed(2)}px, ${pillCur.y.toFixed(2)}px, 0)`;
        pill.style.width = `${Math.max(0, pillCur.w).toFixed(1)}px`;
        pill.style.height = `${Math.max(0, pillCur.h).toFixed(1)}px`;
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    window.addEventListener('resize', resize);
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      window.removeEventListener('resize', resize);
      html.classList.remove('has-cursor');
      delete html.dataset.cursorMode;
    };
  }, []);

  return (
    <div ref={rootRef} className="cursor" data-cursor-root data-mode="default" aria-hidden="true">
      <canvas ref={canvasRef} className="cursor__trail" />
      <span ref={pillRef} className="cursor__pill" />
      <span ref={dotRef} className="cursor__dot" />
      <span ref={ringRef} className="cursor__ring">
        <em ref={labelRef} className="cursor__label" />
      </span>
    </div>
  );
}
