/* ============================================================
   Follow text — Motion / 10
   Magnetic display type: each letter is a spring, pushed by the
   cursor and rotated by the force, with a small ribbon of type
   trailing the hand. Click for an impulse.
   ============================================================ */

export const meta = {
  slug: 'follow-text',
  name: 'Follow text',
  blurb: 'Magnetic display type with real spring lag. Letters lean away from the cursor, a ribbon of type trails behind it, and a click throws them off balance.',
  hint: 'move, then click',
  kind: 'Kinetic type',
  render: 'dom springs',
  tags: ['pointer', 'type'],
  root: 'fx-ft',
  tall: false,
};

export const html = `
  <div class="fx-ft" data-fx="follow-text" tabindex="0" role="application" aria-label="Magnetic type: move the pointer across the word, click to push it">
    <div class="fx-ft__meta" aria-hidden="true"><span>magnetic type — 08</span><span>spring 140 / 18</span></div>
    <div class="fx-ft__word" aria-label="Motion"></div>
    <div class="fx-ft__ribbon" aria-hidden="true"><span>MOTION · MOTION · MOTION · MOTION ·</span></div>
    <div class="fx-ft__cross" aria-hidden="true"></div>
  </div>
`;

export const css = `
.fx-ft{position:absolute;inset:0;overflow:hidden;background:radial-gradient(90% 80% at 50% 40%,#16181c 0%,#0b0c0e 70%);cursor:crosshair;outline:none;border-radius:inherit}
.fx-ft:focus-visible{box-shadow:inset 0 0 0 2px #d9ff52}
.fx-ft__meta{position:absolute;left:14px;right:14px;top:12px;display:flex;justify-content:space-between;font:9px/1 "Commit Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:rgba(242,242,242,.4);pointer-events:none;z-index:3}
.fx-ft__meta span:last-child{color:rgba(217,255,82,.65)}
.fx-ft__word{position:absolute;left:50%;top:50%;display:flex;align-items:baseline;transform:translate(-50%,-52%);font:700 clamp(46px,9.4vw,112px)/.8 Switzer,system-ui,sans-serif;letter-spacing:-.06em;color:#f2f2f2;user-select:none;z-index:2;will-change:transform}
.fx-ft__word span{display:inline-block;will-change:transform;transform-origin:50% 70%}
.fx-ft__word span:nth-child(3n){color:#f2f2f2}
.fx-ft__ribbon{position:absolute;left:0;top:0;z-index:1;pointer-events:none;white-space:nowrap;font:500 9px/1 "Commit Mono",monospace;letter-spacing:.32em;text-transform:uppercase;color:#d9ff52;opacity:0;transform-origin:0 50%;padding:3px 8px;border-top:1px solid rgba(217,255,82,.4);border-bottom:1px solid rgba(217,255,82,.4);will-change:transform,opacity}
.fx-ft__cross{position:absolute;left:50%;top:50%;width:1px;height:1px;pointer-events:none;opacity:.35}
.fx-ft__cross::before,.fx-ft__cross::after{content:"";position:absolute;background:rgba(242,242,242,.3)}
.fx-ft__cross::before{left:-900px;top:0;width:1800px;height:1px;transform:scaleX(.02)}
.fx-ft__cross::after{left:0;top:-600px;width:1px;height:1200px;transform:scaleY(.02)}
.fx-ft__baseline{position:absolute;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(242,242,242,.16),transparent);z-index:1;pointer-events:none}
@media (max-width:560px){.fx-ft__word{font-size:clamp(46px,13.5vw,70px)}}
`;

export function create(root, options = {}) {
  const word = root.querySelector('.fx-ft__word');
  const ribbon = root.querySelector('.fx-ft__ribbon');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const WORD = 'MOTION';
  const letters = [];
  let W = 0, H = 0;
  let raf = 0, visible = true, paused = false;
  let pointer = { x: 0, y: 0, has: false };
  let last = performance.now();
  let ribbonX = 0, ribbonY = 0, ribbonAngle = 0, ribbonSpeed = 0;
  let wordShift = { x: 0, y: 0 };
  let arrow = { vx: 0, vy: 0 };

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* build letters */
  word.innerHTML = '';
  for (const ch of WORD) {
    const span = document.createElement('span');
    span.textContent = ch;
    word.appendChild(span);
    letters.push({ el: span, x: 0, y: 0, vx: 0, vy: 0, r: 0, vr: 0, cx: 0, cy: 0, k: 0, c: 0 });
  }

  function measure() {
    const r = root.getBoundingClientRect();
    W = r.width; H = r.height;
    letters.forEach((l, i) => {
      const b = l.el.getBoundingClientRect();
      l.bx = b.left - r.left + b.width / 2 - wordShift.x;
      l.by = b.top - r.top + b.height / 2 - wordShift.y;
      /* older letters lead, later ones lag: a wave down the word */
      l.k = 120 + i * 16;
      l.c = 15 + i * 1.2;
      l.el.style.transformOrigin = '50% 70%';
    });
  }

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000) || 0.016;
    last = now;
    const t = now / 1000;

    letters.forEach((l, i) => {
      let tx = 0, ty = 0, tr = 0;
      if (pointer.has) {
        const lx = l.bx + wordShift.x;
        const ly = l.by + wordShift.y;
        const dx = lx - pointer.x;
        const dy = ly - pointer.y;
        const d = Math.hypot(dx, dy);
        const R = Math.min(W, H) * 0.52;
        if (d < R) {
          const f = Math.pow(1 - d / R, 2);
          tx = (dx / (d || 1)) * f * 38;
          ty = (dy / (d || 1)) * f * 26;
          tr = clamp((dx / (d || 1)) * f * 16, -14, 14) + Math.sin(t * 1.2 + i) * f * 2;
        }
      }
      if (!reduced) {
        const ax = (tx - l.x) * l.k - l.vx * l.c;
        const ay = (ty - l.y) * l.k - l.vy * l.c;
        const ar = (tr - l.r) * 90 - l.vr * 12;
        l.vx += ax * dt; l.vy += ay * dt; l.vr += ar * dt;
        l.x += l.vx * dt; l.y += l.vy * dt; l.r += l.vr * dt;
      } else {
        l.x = tx; l.y = ty; l.r = tr;
      }
      l.el.style.transform = `translate3d(${l.x.toFixed(2)}px,${l.y.toFixed(2)}px,0) rotate(${l.r.toFixed(2)}deg) scale(${(1 + Math.hypot(l.x, l.y) / 1400).toFixed(3)})`;
    });

    /* the word itself leans a little toward the hand */
    let sx = 0, sy = 0;
    if (pointer.has) {
      sx = (pointer.x - W / 2) * 0.035;
      sy = (pointer.y - H / 2) * 0.03;
    }
    if (!reduced) {
      wordShift.x += (sx - wordShift.x) * 0.08;
      wordShift.y += (sy - wordShift.y) * 0.08;
    } else {
      wordShift.x = sx; wordShift.y = sy;
    }
    word.style.transform = `translate(calc(-50% + ${wordShift.x.toFixed(2)}px), calc(-52% + ${wordShift.y.toFixed(2)}px))`;

    /* trailing ribbon */
    if (pointer.has) {
      ribbonX += (pointer.x - ribbonX) * 0.22;
      ribbonY += (pointer.y - ribbonY) * 0.22;
    }
    const speed = arrow.vx * 0.6 + arrow.vy * 0.2;
    ribbonAngle += (clamp(arrow.vx * 0.12, -18, 18) - ribbonAngle) * 0.12;
    ribbonSpeed = Math.hypot(arrow.vx, arrow.vy);
    const op = reduced ? 0.5 : clamp(ribbonSpeed / 28, 0, 1) * (pointer.has ? 0.95 : 0);
    ribbon.style.transform = `translate3d(${ribbonX.toFixed(1)}px,${(ribbonY + 18).toFixed(1)}px,0) rotate(${ribbonAngle.toFixed(2)}deg)`;
    ribbon.style.opacity = op.toFixed(3);
    arrow.vx *= 0.9;
    arrow.vy *= 0.9;

    root.dataset.energy = letters.reduce((a, l) => a + Math.abs(l.x) + Math.abs(l.y), 0).toFixed(1);

    const settled = letters.every((l) => Math.hypot(l.x, l.y) < 0.05 && Math.abs(l.vx) + Math.abs(l.vy) < 0.05) && op < 0.01 && !pointer.has;
    if (settled) {
      raf = 0;
      return;
    }
    raf = visible && !paused ? requestAnimationFrame(frame) : 0;
  }

  function kick() {
    last = performance.now();
    if (!raf && visible && !paused) raf = requestAnimationFrame(frame);
  }

  function point(e) {
    const r = root.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function move(e) {
    const p = point(e);
    if (pointer.has) {
      arrow.vx = p.x - pointer.x;
      arrow.vy = p.y - pointer.y;
    } else {
      ribbonX = p.x;
      ribbonY = p.y;
    }
    pointer = { ...p, has: true };
    kick();
  }

  function down(e) {
    const p = point(e);
    pointer = { ...p, has: true };
    for (const l of letters) {
      const dx = (l.bx + wordShift.x) - p.x;
      const dy = (l.by + wordShift.y) - p.y;
      const d = Math.hypot(dx, dy) || 1;
      const f = 520 / (d + 60);
      l.vx += (dx / d) * f;
      l.vy += (dy / d) * f - 40;
      l.vr += (Math.random() - 0.5) * 8;
    }
    kick();
  }

  function leave() {
    pointer.has = false;
    kick();
  }

  root.addEventListener('pointermove', move);
  root.addEventListener('pointerdown', down);
  root.addEventListener('pointerleave', leave);

  const ro = new ResizeObserver(() => {
    measure();
    kick();
  });
  ro.observe(root);

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) kick(); else if (raf) { cancelAnimationFrame(raf); raf = 0; }
  }, { threshold: 0.02 });
  io.observe(root);

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measure(); kick(); });
  measure();
  kick();

  return {
    reset() {
      letters.forEach((l) => { l.x = 0; l.y = 0; l.vx = 0; l.vy = 0; l.r = 0; l.vr = 0; });
      wordShift.x = 0; wordShift.y = 0;
      ribbonX = W / 2; ribbonY = H / 2; ribbon.style.opacity = '0';
      pointer.has = false;
      kick();
    },
    pause() { paused = true; if (raf) { cancelAnimationFrame(raf); raf = 0; } },
    resume() { paused = false; kick(); },
    destroy() {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      root.removeEventListener('pointermove', move);
      root.removeEventListener('pointerdown', down);
      root.removeEventListener('pointerleave', leave);
      root.innerHTML = '';
    },
  };
}

export function mount(container, options = {}) {
  if (!document.querySelector('style[data-fx-style="follow-text"]')) {
    const style = document.createElement('style');
    style.dataset.fxStyle = 'follow-text';
    style.textContent = css;
    document.head.appendChild(style);
  }
  container.innerHTML = html;
  return create(container.querySelector('.fx-ft'), options);
}
