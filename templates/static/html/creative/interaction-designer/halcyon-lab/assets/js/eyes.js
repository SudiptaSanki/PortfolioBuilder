/* Eyes That Follow You — pupils track the cursor, with a slow idle wander.
   Sclera, iris and glint are DOM so the blink stays crisp at any zoom. */

import { reduceMotion } from './site.js';
import { clamp } from './site.js';

export function initEyes(scope = document) {
  const eyes = Array.from(scope.querySelectorAll('.eye'));
  if (!eyes.length) return;

  const state = eyes.map(() => ({ x: 0, y: 0, tx: 0, ty: 0 }));
  let pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  let lastMove = performance.now();
  let idleTarget = { x: 0, y: 0 };
  let idleAt = 0;
  let raf = null;

  window.addEventListener(
    'pointermove',
    (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      lastMove = performance.now();
    },
    { passive: true }
  );

  const measure = () => {
    eyes.forEach((eye, i) => {
      const r = eye.getBoundingClientRect();
      if (!r.width) return;
      const iris = eye.querySelector('.iris');
      const ir = iris ? iris.getBoundingClientRect() : { width: 18, height: 18 };
      const maxX = Math.max(1, (r.width - ir.width) / 2 - 1.5);
      const maxY = Math.max(1, (r.height - ir.height) / 2 - 1);
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      let dx = pointer.x - cx;
      let dy = pointer.y - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, dist / 160);
      const angle = Math.atan2(dy, dx);
      state[i].tx = Math.cos(angle) * maxX * reach;
      state[i].ty = Math.sin(angle) * maxY * reach;
    });
  };

  const tick = (now) => {
    if (now - lastMove > 3800) {
      if (now - idleAt > 1600) {
        idleAt = now;
        idleTarget.x = (Math.random() - 0.5) * 0.7;
        idleTarget.y = (Math.random() - 0.5) * 0.5;
        eyes.forEach((eye, i) => {
          const r = eye.getBoundingClientRect();
          const iris = eye.querySelector('.iris');
          const ir = iris ? iris.getBoundingClientRect() : { width: 18, height: 18 };
          const maxX = Math.max(1, (r.width - ir.width) / 2 - 1.5);
          const maxY = Math.max(1, (r.height - ir.height) / 2 - 1);
          state[i].tx = idleTarget.x * maxX;
          state[i].ty = idleTarget.y * maxY;
        });
      }
    } else {
      measure();
    }
    eyes.forEach((eye, i) => {
      const iris = eye.querySelector('.iris');
      if (!iris) return;
      const s = state[i];
      s.x += (s.tx - s.x) * 0.16;
      s.y += (s.ty - s.y) * 0.16;
      iris.style.transform = `translate(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px)`;
    });
    raf = requestAnimationFrame(tick);
  };

  if (reduceMotion) {
    // One static look toward the middle of the page.
    measure();
    eyes.forEach((eye, i) => {
      const iris = eye.querySelector('.iris');
      if (iris) iris.style.transform = `translate(${state[i].tx * 0.6}px, ${state[i].ty * 0.6}px)`;
    });
    return;
  }
  raf = requestAnimationFrame(tick);
  window.addEventListener('resize', measure);
  window.addEventListener('scroll', measure, { passive: true });
}
