/* ============================================================
   Photo trail — Motion / 10
   Every gesture drops a crisp print behind the cursor: six
   procedural editorial frames, tilted by velocity, decaying into
   the desk. DOM + inline SVG, no image requests.
   ============================================================ */

export const meta = {
  slug: 'photo-trail',
  name: 'Photo trail',
  blurb: 'Move across the stage and a trail of editorial prints develops behind your hand — velocity tilts each frame, then lets it fade.',
  hint: 'move to develop',
  kind: 'Pointer',
  render: 'dom + svg',
  tags: ['pointer', 'motion'],
  root: 'fx-pt',
  tall: false,
};

export const html = `
  <div class="fx-pt" data-fx="photo-trail" tabindex="0" role="application" aria-label="Photo trail: move the pointer to develop prints">
    <div class="fx-pt__desk" aria-hidden="true">
      <span class="fx-pt__grid"></span>
      <span class="fx-pt__corner tl"></span>
      <span class="fx-pt__corner tr"></span>
      <span class="fx-pt__corner bl"></span>
      <span class="fx-pt__corner br"></span>
      <span class="fx-pt__slug">contact sheet — live</span>
      <span class="fx-pt__count" data-count>000</span>
    </div>
    <div class="fx-pt__stack" aria-hidden="true"></div>
    <div class="fx-pt__idle" aria-hidden="true">
      <div class="fx-pt__sample">
        <svg viewBox="0 0 120 90"><defs><linearGradient id="ptS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2438e0"/><stop offset="1" stop-color="#0d1466"/></linearGradient></defs><rect width="120" height="90" fill="url(#ptS)"/><circle cx="84" cy="30" r="15" fill="#d9ff52"/><path d="M0 62 L30 48 L58 64 L88 44 L120 58 V90 H0Z" fill="#101317" opacity=".82"/><path d="M0 74 H120" stroke="#f4efe6" stroke-width=".6" opacity=".5"/></svg>
        <span>fig. 00</span>
      </div>
      <p>drag to develop</p>
    </div>
  </div>
`;

export const css = `
.fx-pt{position:absolute;inset:0;overflow:hidden;background:#0e1013;cursor:crosshair;outline:none;touch-action:pan-y;border-radius:inherit}
.fx-pt:focus-visible{box-shadow:inset 0 0 0 2px #d9ff52}
.fx-pt__desk{position:absolute;inset:0;pointer-events:none;background:radial-gradient(90% 80% at 50% 40%,#16181d 0%,#0d0f12 70%)}
.fx-pt__grid{position:absolute;inset:0;background-image:linear-gradient(rgba(244,239,230,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(244,239,230,.045) 1px,transparent 1px);background-size:26px 26px}
.fx-pt__corner{position:absolute;width:14px;height:14px;border:1px solid rgba(244,239,230,.22)}
.fx-pt__corner.tl{left:11px;top:11px;border-right:0;border-bottom:0}
.fx-pt__corner.tr{right:11px;top:11px;border-left:0;border-bottom:0}
.fx-pt__corner.bl{left:11px;bottom:11px;border-right:0;border-top:0}
.fx-pt__corner.br{right:11px;bottom:11px;border-left:0;border-top:0}
.fx-pt__slug{position:absolute;left:32px;top:20px;font:9px/1 "Commit Mono",monospace;letter-spacing:.15em;text-transform:uppercase;color:rgba(244,239,230,.4)}
.fx-pt__count{position:absolute;right:32px;top:18px;font:500 11px/1 "Commit Mono",monospace;letter-spacing:.1em;color:rgba(217,255,82,.8)}
.fx-pt__stack{position:absolute;inset:0;pointer-events:none;overflow:hidden;border-radius:inherit}

.fx-pt__idle{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:12px;pointer-events:none;transition:opacity .5s ease}
.fx-pt__idle.hide{opacity:0}
.fx-pt__sample{position:relative;transform:rotate(-5deg);padding:5px 5px 16px;background:#f4efe6;box-shadow:0 14px 30px rgba(0,0,0,.45)}
.fx-pt__sample svg{display:block;width:124px;height:93px}
.fx-pt__sample span{position:absolute;left:6px;bottom:4px;font:8px/1 "Commit Mono",monospace;letter-spacing:.12em;text-transform:uppercase;color:#1a1a1a}
.fx-pt__idle p{margin:0;font:9px/1 "Commit Mono",monospace;letter-spacing:.16em;text-transform:uppercase;color:rgba(244,239,230,.45)}

.fx-pt__frame{position:absolute;left:0;top:0;background:#f4efe6;padding:4px 4px 14px;box-shadow:0 16px 28px rgba(0,0,0,.42),0 2px 4px rgba(0,0,0,.3);will-change:transform,opacity;transform-origin:50% 60%}
.fx-pt__frame svg{display:block;width:100%;height:100%}
.fx-pt__frame .cap{position:absolute;left:5px;right:5px;bottom:3px;display:flex;justify-content:space-between;font:7px/1 "Commit Mono",monospace;letter-spacing:.1em;text-transform:uppercase;color:#242424}
.fx-pt__frame .art{overflow:hidden;background:#111}
.fx-pt__frame.is-p{padding:4px 4px 14px}
`;


export function create(root, options = {}) {
  const stack = root.querySelector('.fx-pt__stack');
  const idle = root.querySelector('.fx-pt__idle');
  const countEl = root.querySelector('[data-count]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MAX = 16;

  const VARIANTS = [
    { w: 132, h: 98, label: 'sun plane' },
    { w: 98, h: 128, label: 'type crop' },
    { w: 126, h: 94, label: 'halftone' },
    { w: 104, h: 132, label: 'arcs' },
    { w: 136, h: 100, label: 'fold' },
    { w: 112, h: 112, label: 'grid' },
  ];
  
  function art(n) {
    const v = VARIANTS[n % VARIANTS.length];
    const id = `pt${n}${Math.round(Math.random() * 9999)}`;
    if (n % VARIANTS.length === 0) {
      return `<svg viewBox="0 0 132 98" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3fe2"/><stop offset=".62" stop-color="#16209a"/><stop offset="1" stop-color="#080d46"/></linearGradient></defs><rect width="132" height="98" fill="url(#${id})"/><circle cx="94" cy="34" r="19" fill="#d9ff52"/><path d="M0 66 L26 54 L48 66 L74 48 L104 64 L132 56 V98 H0Z" fill="#0b0e18"/><path d="M0 80 H132" stroke="#f4efe6" stroke-width=".7" opacity=".55"/></svg>`;
    }
    if (n % VARIANTS.length === 1) {
      return `<svg viewBox="0 0 98 128" preserveAspectRatio="xMidYMid slice"><rect width="98" height="128" fill="#101112"/><text x="-6" y="104" font-family="Switzer, system-ui, sans-serif" font-size="132" font-weight="700" fill="#f4efe6">A</text><rect x="10" y="10" width="8" height="40" fill="#d9ff52"/><text x="10" y="16" font-family="Commit Mono, monospace" font-size="7" fill="#f4efe6" letter-spacing="1">SPECIMEN</text><text x="10" y="24" font-family="Commit Mono, monospace" font-size="5" fill="#8b8b8b">01 / AIR</text></svg>`;
    }
    if (n % VARIANTS.length === 2) {
      let dots = '';
      for (let y = 6; y < 92; y += 7) {
        for (let x = 6; x < 126; x += 7) {
          const r = Math.max(0.7, 2.9 - Math.hypot(x - 88, y - 34) / 26);
          dots += `<circle cx="${x}" cy="${y}" r="${r.toFixed(1)}" fill="#111" opacity="${(0.35 + r / 5).toFixed(2)}"/>`;
        }
      }
      return `<svg viewBox="0 0 132 92" preserveAspectRatio="xMidYMid slice"><rect width="132" height="92" fill="#f4efe6"/><circle cx="88" cy="34" r="30" fill="#e0502e"/><g>${dots}</g><rect y="78" width="132" height="14" fill="#111"/><text x="6" y="88" font-family="Commit Mono, monospace" font-size="6.5" fill="#f4efe6" letter-spacing="1">HALFTONE 40 LPI</text></svg>`;
    }
    if (n % VARIANTS.length === 3) {
      return `<svg viewBox="0 0 104 132" preserveAspectRatio="xMidYMid slice"><rect width="104" height="132" fill="#0d1b19"/><g fill="none" stroke="#d9ff52" stroke-width="1"><circle cx="52" cy="58" r="12"/><circle cx="52" cy="58" r="24" opacity=".7"/><circle cx="52" cy="58" r="36" opacity=".45"/><circle cx="52" cy="58" r="48" opacity=".28"/></g><rect x="0" y="112" width="104" height="20" fill="#d9ff52"/><text x="7" y="125" font-family="Commit Mono, monospace" font-size="7" fill="#0d1b19" letter-spacing="1">RIPPLE / 04</text></svg>`;
    }
    if (n % VARIANTS.length === 4) {
      return `<svg viewBox="0 0 136 100" preserveAspectRatio="xMidYMid slice"><rect width="136" height="100" fill="#f4efe6"/><g><path d="M0 100 L48 0 H70 L22 100Z" fill="#1b2fd0"/><path d="M40 100 L88 0 H100 L52 100Z" fill="#e0502e" opacity=".9"/><path d="M84 100 L120 30 V100Z" fill="#111"/></g><text x="8" y="14" font-family="Commit Mono, monospace" font-size="6.5" fill="#111" letter-spacing="1">FOLD STUDY</text><text x="8" y="22" font-family="Commit Mono, monospace" font-size="5" fill="#555">PLATE 05</text></svg>`;
    }
    return `<svg viewBox="0 0 112 112" preserveAspectRatio="xMidYMid slice"><rect width="112" height="112" fill="#111417"/><g stroke="#3a4046" stroke-width=".6"><path d="M14 0V112M42 0V112M70 0V112M98 0V112M0 14H112M0 42H112M0 70H112M0 98H112"/></g><rect x="42" y="42" width="28" height="28" fill="none" stroke="#d9ff52" stroke-width="1.4"/><circle cx="56" cy="56" r="3.2" fill="#d9ff52"/><text x="8" y="104" font-family="Commit Mono, monospace" font-size="6" fill="#8d949a" letter-spacing="1">PLAN / 06</text></svg>`;
  }
  
  let frames = [];
  let n = 0;
  let last = { x: 0, y: 0, t: 0, has: false };
  let visible = true;
  let paused = false;
  let inside = false;

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  function spawn(x, y, vx, vy) {
    if (!visible || paused) return;
    const v = VARIANTS[n % VARIANTS.length];
    const el = document.createElement('div');
    el.className = 'fx-pt__frame';
    el.style.width = `${v.w}px`;
    el.style.height = `${v.h}px`;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.innerHTML = `<div class="art" style="height:${v.h - 18}px">${art(n)}</div><div class="cap"><span>FIG. ${String(n + 1).padStart(2, '0')}</span><span>${v.label}</span></div>`;
    stack.appendChild(el);

    const speed = Math.hypot(vx, vy);
    const dir = Math.atan2(vy, vx);
    const tilt = clamp(vx * 0.09, -13, 13) + clamp(vy * -0.04, -7, 7);
    const start = reduced ? 1 : 1.07;
    if (!reduced) {
      el.animate(
        [
          { opacity: 0, transform: `translate(-50%,-50%) rotate(${tilt}deg) scale(${start})` },
          { opacity: 1, offset: 0.14, transform: `translate(-50%,-50%) rotate(${tilt * 0.8}deg) scale(1)` },
          { opacity: 0.94, offset: 0.55, transform: `translate(calc(-50% + ${Math.cos(dir) * 8}px), calc(-50% + ${Math.sin(dir) * 8 - 5}px)) rotate(${tilt * 0.55}deg) scale(.94)` },
          { opacity: 0, transform: `translate(calc(-50% + ${Math.cos(dir) * 16}px), calc(-50% + ${Math.sin(dir) * 16 - 26}px)) rotate(${tilt * 0.3}deg) scale(.82)` },
        ],
        { duration: 2700 + Math.random() * 600, easing: 'cubic-bezier(.18,.72,.24,1)' }
      ).onfinish = () => {
        el.remove();
        frames = frames.filter((f) => f !== el);
      };
    }
    frames.push(el);
    while (frames.length > MAX) {
      const old = frames.shift();
      old?.remove();
    }
    n += 1;
    root.dataset.frames = String(n);
    if (countEl) countEl.textContent = String(n).padStart(3, '0');
    idle.classList.add('hide');
  }

  function point(e) {
    const r = root.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function move(e) {
    const p = point(e);
    const now = performance.now();
    inside = true;
    idle.classList.add('hide');
    if (!last.has) {
      last = { x: p.x, y: p.y, t: now, has: true };
      return;
    }
    const dx = p.x - last.x;
    const dy = p.y - last.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 34 || now - last.t < 70) return;
    const vx = (dx / Math.max(1, now - last.t)) * 16;
    const vy = (dy / Math.max(1, now - last.t)) * 16;
    const perp = Math.atan2(dy, dx) + Math.PI / 2;
    const side = (n % 2 ? 1 : -1) * (10 + Math.random() * 16);
    const x = clamp(p.x + Math.cos(perp) * side, 70, root.clientWidth - 70);
    const y = clamp(p.y + Math.sin(perp) * side, 60, root.clientHeight - 60);
    spawn(x, y, vx, vy);
    last = { x: p.x, y: p.y, t: now, has: true };
  }

  function down(e) {
    const p = point(e);
    idle.classList.add('hide');
    for (let i = 0; i < 3; i += 1) {
      setTimeout(() => spawn(
        clamp(p.x + (Math.random() - 0.5) * 54, 70, root.clientWidth - 70),
        clamp(p.y + (Math.random() - 0.5) * 54, 60, root.clientHeight - 60),
        (Math.random() - 0.5) * 60,
        (Math.random() - 0.5) * 60
      ), i * 45);
    }
    last = { x: p.x, y: p.y, t: performance.now(), has: true };
  }

  function leave() {
    last.has = false;
    inside = false;
  }

  root.addEventListener('pointermove', move);
  root.addEventListener('pointerdown', down);
  root.addEventListener('pointerleave', leave);

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  }, { threshold: 0.02 });
  io.observe(root);

  return {
    reset() {
      frames.forEach((f) => f.remove());
      frames = [];
      n = 0;
      last.has = false;
      idle.classList.remove('hide');
      if (countEl) countEl.textContent = '000';
    },
    pause() { paused = true; },
    resume() { paused = false; },
    destroy() {
      io.disconnect();
      frames.forEach((f) => f.remove());
      root.removeEventListener('pointermove', move);
      root.removeEventListener('pointerdown', down);
      root.removeEventListener('pointerleave', leave);
      root.innerHTML = '';
    },
  };
}

export function mount(container, options = {}) {
  if (!document.querySelector('style[data-fx-style="photo-trail"]')) {
    const style = document.createElement('style');
    style.dataset.fxStyle = 'photo-trail';
    style.textContent = css;
    document.head.appendChild(style);
  }
  container.innerHTML = html;
  return create(container.querySelector('.fx-pt'), options);
}
