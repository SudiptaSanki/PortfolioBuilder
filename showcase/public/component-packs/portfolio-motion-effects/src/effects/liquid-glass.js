/* ============================================================
   Liquid glass — Motion / 10
   A frosted lens over a moving colour field: backdrop blur,
   chromatic rim, pointer-reactive specular and a real refraction
   ripple on tap. CSS only, one rAF for the tilt.
   ============================================================ */

export const meta = {
  slug: 'liquid-glass',
  name: 'Liquid glass',
  blurb: 'A frosted lens over a drifting colour field. The rim splits into chroma, the specular follows your hand, and a tap sends a ripple through the glass.',
  hint: 'move, then tap',
  kind: 'Glass',
  render: 'css backdrop',
  tags: ['glass', 'pointer'],
  root: 'fx-lg',
  tall: false,
};

export const html = `
  <div class="fx-lg" data-fx="liquid-glass" tabindex="0" role="button" aria-label="Liquid glass lens: move the pointer, tap to ripple">
    <div class="fx-lg__field" aria-hidden="true">
      <span class="blob b1"></span>
      <span class="blob b2"></span>
      <span class="blob b3"></span>
      <span class="fx-lg__grain"></span>
    </div>

    <div class="fx-lg__card" data-card>
      <span class="fx-lg__rim" aria-hidden="true"></span>
      <span class="fx-lg__spec" aria-hidden="true"></span>
      <span class="fx-lg__ripples" aria-hidden="true"></span>
      <div class="fx-lg__inner">
        <div class="fx-lg__top">
          <span class="fx-lg__dot"></span>
          <span>live lens — 10</span>
          <span class="fx-lg__pill">f 1.4</span>
        </div>
        <h4>Liquid<br />glass</h4>
        <p>Frosted, refracted, and edged with chroma. Blur pulls the field through; the rim keeps it honest.</p>
        <div class="fx-lg__foot">
          <span class="fx-lg__chips"><i>blur 18</i><i>saturate 1.6</i></span>
          <span class="fx-lg__tap">tap to ripple</span>
        </div>
      </div>
    </div>

    <div class="fx-lg__tag" aria-hidden="true">specular / pointer</div>
  </div>
`;

export const css = `
.fx-lg{position:absolute;inset:0;overflow:hidden;background:#0c0c0e;outline:none;border-radius:inherit;--mx:50%;--my:40%;--rx:0deg;--ry:0deg;--lift:0px;cursor:pointer}
.fx-lg:focus-visible{box-shadow:inset 0 0 0 2px #d9ff52}
.fx-lg__field{position:absolute;inset:-10%;filter:saturate(1.1)}
.fx-lg__field .blob{position:absolute;border-radius:50%;filter:blur(28px);opacity:.9;will-change:transform}
.fx-lg__field .b1{width:58%;aspect-ratio:1;left:2%;top:-8%;background:radial-gradient(circle at 40% 40%,#3d55ff,#1a1f8f 62%,transparent 72%);animation:lg-drift1 14s ease-in-out infinite alternate}
.fx-lg__field .b2{width:52%;aspect-ratio:1;right:-4%;top:6%;background:radial-gradient(circle at 50% 50%,#1fc9d8,#0b6a86 60%,transparent 72%);animation:lg-drift2 17s ease-in-out infinite alternate}
.fx-lg__field .b3{width:46%;aspect-ratio:1;left:34%;bottom:-14%;background:radial-gradient(circle at 50% 50%,#d9ff52,#7f9c12 58%,transparent 70%);opacity:.72;animation:lg-drift3 12s ease-in-out infinite alternate}
.fx-lg__field::after{content:"";position:absolute;inset:0;background:radial-gradient(60% 50% at 78% 18%,rgba(255,110,80,.5),transparent 60%)}
.fx-lg__grain{position:absolute;inset:0;opacity:.35;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3CfeComponentTransfer%3E%3CfeFuncA type='linear' slope='.06'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E");mix-blend-mode:overlay}
@keyframes lg-drift1{to{transform:translate(14%,12%) scale(1.12)}}
@keyframes lg-drift2{to{transform:translate(-10%,18%) scale(1.06)}}
@keyframes lg-drift3{to{transform:translate(8%,-14%) scale(1.14)}}

.fx-lg__card{position:absolute;left:50%;top:50%;width:min(80%,430px);min-height:58%;transform:translate(-50%,-50%) translateY(calc(var(--lift) * -1)) rotateX(var(--rx)) rotateY(var(--ry));transform-style:preserve-3d;border-radius:22px;background:linear-gradient(150deg,rgba(255,255,255,.1),rgba(255,255,255,.03) 36%,rgba(6,8,12,.62));backdrop-filter:blur(20px) saturate(1.5);-webkit-backdrop-filter:blur(20px) saturate(1.5);box-shadow:0 30px 60px -20px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.32),inset 0 -1px 0 rgba(255,255,255,.08);transition:box-shadow .4s ease}
.fx-lg.is-hover .fx-lg__card{box-shadow:0 42px 80px -22px rgba(0,0,0,.7),inset 0 1px 0 rgba(255,255,255,.55),inset 0 -1px 0 rgba(255,255,255,.1)}

.fx-lg__rim{position:absolute;inset:0;border-radius:inherit;padding:1px;background:conic-gradient(from 210deg,rgba(255,120,180,.85),rgba(120,220,255,.55) 18%,rgba(255,255,255,.1) 34%,rgba(217,255,82,.6) 52%,rgba(255,255,255,.08) 68%,rgba(140,160,255,.7) 84%,rgba(255,120,180,.85));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude;pointer-events:none;opacity:.9}
.fx-lg__spec{position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(21% 25% at var(--mx) var(--my),rgba(255,255,255,.34),rgba(255,255,255,.05) 42%,transparent 68%);mix-blend-mode:screen;opacity:.42;transition:opacity .4s ease}
.fx-lg__spec::after{content:"";position:absolute;left:6%;right:6%;top:2px;height:34%;border-radius:50%;background:radial-gradient(60% 100% at 50% 0,rgba(255,255,255,.4),transparent 70%);filter:blur(2px);opacity:.8}

.fx-lg__ripples{position:absolute;inset:0;border-radius:inherit;overflow:hidden;pointer-events:none}
.fx-lg__ripples i{position:absolute;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;border:1px solid rgba(255,255,255,.55);background:radial-gradient(circle,rgba(255,255,255,.22),transparent 65%);animation:lg-rip 1.1s cubic-bezier(.2,.7,.2,1) forwards}
@keyframes lg-rip{0%{transform:scale(.3);opacity:.9}100%{transform:scale(16);opacity:0}}

.fx-lg__inner{position:relative;z-index:2;height:100%;padding:22px 24px;display:flex;flex-direction:column;color:#f7f8f5;text-shadow:0 1px 8px rgba(6,10,20,.35)}
.fx-lg__top{display:flex;align-items:center;gap:8px;font:9px/1 "Commit Mono",monospace;letter-spacing:.13em;text-transform:uppercase;color:rgba(247,248,245,.82)}
.fx-lg__dot{width:5px;height:5px;border-radius:50%;background:#d9ff52;box-shadow:0 0 8px rgba(217,255,82,.8)}
.fx-lg__pill{margin-left:auto;padding:3px 6px;border:1px solid rgba(255,255,255,.28);border-radius:999px;font-size:8px;letter-spacing:.06em;color:rgba(247,248,245,.75)}
.fx-lg__inner h4{margin:auto 0 8px;font:600 clamp(34px,5vw,50px)/.92 Switzer,system-ui,sans-serif;letter-spacing:-.045em;text-transform:uppercase}
.fx-lg__inner p{margin:0;max-width:30ch;font:11.5px/1.55 Switzer,system-ui,sans-serif;color:rgba(247,248,245,.76)}
.fx-lg__foot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:16px;padding-top:12px;border-top:1px solid rgba(255,255,255,.18)}
.fx-lg__chips{display:flex;gap:5px}
.fx-lg__chips i{font:8px/1 "Commit Mono",monospace;letter-spacing:.06em;font-style:normal;padding:4px 6px;border-radius:4px;background:rgba(255,255,255,.12);color:rgba(247,248,245,.8)}
.fx-lg__tap{font:8px/1 "Commit Mono",monospace;letter-spacing:.12em;text-transform:uppercase;color:#d9ff52}
.fx-lg__tag{position:absolute;left:16px;bottom:12px;font:9px/1 "Commit Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:rgba(247,248,245,.5)}
@media (max-width:560px){
  .fx-lg__card{width:86%;min-height:66%}
  .fx-lg__inner{padding:18px}
  .fx-lg__inner h4{font-size:36px}
  .fx-lg__inner p{font-size:10.5px}
  .fx-lg__chips{display:none}
}
`;

export function create(root, options = {}) {
  const card = root.querySelector('[data-card]');
  const ripples = root.querySelector('[data-ripples]') || root.querySelector('.fx-lg__ripples');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let tx = 0, ty = 0, rx = 0, ry = 0, lift = 0;
  let target = { rx: 0, ry: 0, lift: 0 };
  let raf = 0, visible = true, paused = false;
  let last = performance.now();
  let rips = 0;

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000) || 0.016;
    last = now;
    const ease = reduced ? 1 : 1 - Math.pow(0.001, dt);
    rx += (target.rx - rx) * ease;
    ry += (target.ry - ry) * ease;
    lift += (target.lift - lift) * ease;
    root.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    root.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    root.style.setProperty('--lift', `${lift.toFixed(1)}px`);
    root.dataset.tilt = `${rx.toFixed(1)},${ry.toFixed(1)}`;
    const settled = Math.abs(target.rx - rx) < 0.02 && Math.abs(target.ry - ry) < 0.02 && Math.abs(target.lift - lift) < 0.05;
    raf = visible && !paused && !settled ? requestAnimationFrame(frame) : 0;
    if (!raf) raf = 0;
  }

  function kick() {
    last = performance.now();
    if (!raf && visible && !paused) raf = requestAnimationFrame(frame);
  }

  function move(e) {
    const r = root.getBoundingClientRect();
    const x = clamp((e.clientX - r.left) / r.width, 0, 1);
    const y = clamp((e.clientY - r.top) / r.height, 0, 1);
    tx = x; ty = y;
    card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
    card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
    target.rx = (0.5 - y) * 12;
    target.ry = (x - 0.5) * 14;
    target.lift = 6;
    root.classList.add('is-hover');
    root.dataset.mx = x.toFixed(3);
    root.dataset.my = y.toFixed(3);
    kick();
  }

  function leave() {
    root.classList.remove('is-hover');
    target = { rx: 0, ry: 0, lift: 0 };
    kick();
  }

  function ripple(x, y) {
    const el = document.createElement('i');
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.animationDuration = reduced ? '0.01s' : `${0.9 + Math.random() * 0.35}s`;
    ripples.appendChild(el);
    setTimeout(() => el.remove(), 1400);
  }

  function down(e) {
    const r = card.getBoundingClientRect();
    ripple(e.clientX - r.left, e.clientY - r.top);
    rips += 1;
    root.dataset.ripples = String(rips);
    target.lift = 10;
    kick();
  }

  root.addEventListener('pointermove', move);
  root.addEventListener('pointerleave', leave);
  root.addEventListener('pointerdown', down);

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) kick(); else if (raf) { cancelAnimationFrame(raf); raf = 0; }
  }, { threshold: 0.02 });
  io.observe(root);

  return {
    reset() {
      target = { rx: 0, ry: 0, lift: 0 };
      root.classList.remove('is-hover');
      card.style.setProperty('--mx', '50%');
      card.style.setProperty('--my', '40%');
      ripples.innerHTML = '';
      kick();
    },
    pause() { paused = true; if (raf) { cancelAnimationFrame(raf); raf = 0; } },
    resume() { paused = false; kick(); },
    destroy() {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      root.removeEventListener('pointermove', move);
      root.removeEventListener('pointerleave', leave);
      root.removeEventListener('pointerdown', down);
      root.innerHTML = '';
    },
  };
}

export function mount(container, options = {}) {
  if (!document.querySelector('style[data-fx-style="liquid-glass"]')) {
    const style = document.createElement('style');
    style.dataset.fxStyle = 'liquid-glass';
    style.textContent = css;
    document.head.appendChild(style);
  }
  container.innerHTML = html;
  return create(container.querySelector('.fx-lg'), options);
}
