import { useEffect, useRef } from 'react';
import { useFinePointer } from '../hooks/useFinePointer.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

/* Custom cursor: a magnetic dot + lagging ring that snaps toward links and
   buttons, plus a cursor-tail image trail when moving across the Selected
   Builds list ([data-trail] rows carry data-trail-img). Desktop fine pointers
   only; reduced motion keeps the native cursor. */
export default function Cursor() {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const enabled = fine && !reduce;
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const trailRef = useRef(null);

  useEffect(() => {
    if (!enabled) return undefined;
    const doc = document.documentElement;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const trail = trailRef.current;
    if (!dot || !ring || !trail) return undefined;

    doc.classList.add('cursor-custom');

    const state = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      dotX: window.innerWidth / 2,
      dotY: window.innerHeight / 2,
      ringX: window.innerWidth / 2,
      ringY: window.innerHeight / 2,
      shown: false,
      mode: 'default',
      label: '',
      lastSpawn: 0,
      lastX: window.innerWidth / 2,
      lastY: window.innerHeight / 2
    };
    let raf = 0;
    let chips = 0;

    const setMode = (mode, label = '') => {
      if (state.mode === mode && state.label === label) return;
      state.mode = mode;
      state.label = label;
      ring.dataset.mode = mode;
      dot.dataset.mode = mode;
      ring.dataset.label = label;
      if (label) ring.classList.add('has-label');
      else ring.classList.remove('has-label');
    };

    const spawnChip = (img, x, y) => {
      if (!img || chips >= 12) return;
      const now = performance.now();
      const dist = Math.hypot(x - state.lastX, y - state.lastY);
      if (now - state.lastSpawn < 38 || dist < 38) return;
      state.lastSpawn = now;
      state.lastX = x;
      state.lastY = y;
      const chip = document.createElement('span');
      chip.className = 'cursor-trail__chip';
      chip.style.backgroundImage = `url("${img}")`;
      chip.style.left = `${x}px`;
      chip.style.top = `${y}px`;
      chip.style.setProperty('--rot', `${(Math.random() * 24 - 12).toFixed(1)}deg`);
      chip.style.setProperty('--dx', `-${(34 + Math.random() * 56).toFixed(1)}px`);
      chip.style.setProperty('--dy', `-${(18 + Math.random() * 44).toFixed(1)}px`);
      trail.appendChild(chip);
      chips += 1;
      window.setTimeout(() => {
        if (chip.parentNode) chip.parentNode.removeChild(chip);
        chips = Math.max(0, chips - 1);
      }, 1160);
    };

    const onMove = (e) => {
      if (e.pointerType === 'touch') return;
      state.x = e.clientX;
      state.y = e.clientY;
      if (!state.shown) {
        state.shown = true;
        state.dotX = state.x;
        state.dotY = state.y;
        state.ringX = state.x;
        state.ringY = state.y;
        dot.dataset.visible = '1';
        ring.dataset.visible = '1';
      }

      const target = e.target instanceof Element ? e.target : null;
      if (!target) {
        setMode('default');
        return;
      }

      if (target.closest('input, textarea, select')) {
        setMode('text');
        return;
      }

      const trailEl = target.closest('[data-trail]');
      if (trailEl) {
        setMode('trail', 'View');
        spawnChip(trailEl.getAttribute('data-trail-img'), e.clientX, e.clientY);
        return;
      }

      const dragEl = target.closest('[data-drag-surface]');
      if (dragEl) {
        setMode('drag', 'Drag');
        return;
      }

      const interactive = target.closest(
        'a, button, [role="button"], summary, label, [data-cursor="hover"]'
      );
      if (interactive) {
        setMode('hover');
        return;
      }
      setMode('default');
    };

    /* Scrolling can move a new element under a still pointer — refresh the mode */
    const onScroll = () => {
      if (!state.shown) return;
      const el = document.elementFromPoint(state.x, state.y);
      if (!(el instanceof Element)) return;
      if (el.closest('input, textarea, select')) setMode('text');
      else if (el.closest('[data-trail]')) setMode('trail', 'View');
      else if (el.closest('[data-drag-surface]')) setMode('drag', 'Drag');
      else if (el.closest('a, button, [role="button"], summary, label, [data-cursor="hover"]'))
        setMode('hover');
      else setMode('default');
    };

    const onDown = () => {
      ring.classList.add('is-down');
    };
    const onUp = () => {
      ring.classList.remove('is-down');
    };
    const onLeave = () => {
      state.shown = false;
      dot.dataset.visible = '0';
      ring.dataset.visible = '0';
    };
    const onEnter = () => {
      if (state.shown) {
        dot.dataset.visible = '1';
        ring.dataset.visible = '1';
      }
    };

    const frame = () => {
      state.dotX += (state.x - state.dotX) * 0.55;
      state.dotY += (state.y - state.dotY) * 0.55;

      /* Magnetic pull: when over an interactive target, the ring leans toward
         the centre of the thing being pointed at. */
      let tx = state.x;
      let ty = state.y;
      const target = document.elementFromPoint(state.x, state.y);
      const magnetEl =
        target && state.mode === 'hover'
          ? target.closest('a, button, [role="button"], [data-cursor="hover"]')
          : null;
      if (magnetEl) {
        const r = magnetEl.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = cx - state.x;
        const dy = cy - state.y;
        const dist = Math.hypot(dx, dy) || 1;
        const pull = Math.min(1, 64 / dist) * 0.34;
        tx += dx * pull;
        ty += dy * pull;
      }
      state.ringX += (tx - state.ringX) * 0.17;
      state.ringY += (ty - state.ringY) * 0.17;

      dot.style.transform = `translate3d(${state.dotX.toFixed(2)}px, ${state.dotY.toFixed(2)}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${state.ringX.toFixed(2)}px, ${state.ringY.toFixed(2)}px, 0) translate(-50%, -50%)`;
      raf = window.requestAnimationFrame(frame);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    raf = window.requestAnimationFrame(frame);

    return () => {
      doc.classList.remove('cursor-custom');
      window.cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      trail.innerHTML = '';
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="cursor" aria-hidden="true" data-cursor-root>
      <span className="cursor-dot" ref={dotRef} data-visible="0" data-mode="default" />
      <span className="cursor-ring" ref={ringRef} data-visible="0" data-mode="default" data-label="" />
      <div className="cursor-trail" ref={trailRef} />
    </div>
  );
}
