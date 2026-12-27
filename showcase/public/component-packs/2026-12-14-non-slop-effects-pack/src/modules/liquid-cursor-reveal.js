import { define } from '../_kit.js';

/* 01 — Liquid cursor reveal
   A cooled, recessed portrait sits under a second copy of the same frame at
   full colour. The colour frame is an SVG image cut out by five blurred discs
   that trail the pointer, so the reveal stretches and merges like a liquid.
   Arrow keys nudge it; left alone it drifts on its own. */

export const meta = {
  slug: 'liquid-cursor-reveal',
  name: 'Liquid cursor reveal',
  group: 'Non-Slop Website Effects',
  blurb: 'A cooled photograph with a full-colour copy cut out by five gooey SVG discs that trail the pointer, stretching and merging like liquid.',
  hint: 'move the pointer to spread the reveal'
};

const IMG = 'https://images.unsplash.com/photo-1715558643347-9a6ff81f6c5f?auto=format&amp;fit=crop&amp;w=900&h=1125&q=76';

const html = `
<div class="fx-lq" data-root>
  <div class="fx-lq__plate" data-plate tabindex="0" role="img" aria-label="Studio portrait revealed by a liquid cursor. Move the pointer or use the arrow keys to spread the colour reveal.">
    <div class="fx-lq__base">
      <img loading="lazy" decoding="async" src="${IMG}" alt="A woman turned toward a low studio light" />
      <span class="fx-lq__recess" aria-hidden="true"></span>
    </div>

    <svg class="fx-lq__mask" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <filter id="fx-lq-goo" x="-30%" y="-30%" width="160%" height="160%" color-interpolation-filters="sRGB">
          <feGaussianBlur stdDeviation="12" result="blur" />
          <feColorMatrix in="blur" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 30 -14" />
        </filter>
        <linearGradient id="fx-lq-tint" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0A0E1A" stop-opacity="0" />
          <stop offset="0.62" stop-color="#0A0E1A" stop-opacity="0" />
          <stop offset="1" stop-color="#0A0E1A" stop-opacity="0.5" />
        </linearGradient>
        <mask id="fx-lq-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
          <rect x="0" y="0" width="100%" height="100%" fill="black" />
          <g filter="url(#fx-lq-goo)">
            <circle class="fx-lq__disc" cx="50%" cy="50%" r="72" fill="white" />
            <circle class="fx-lq__disc" cx="50%" cy="50%" r="44" fill="white" />
            <circle class="fx-lq__disc" cx="50%" cy="50%" r="30" fill="white" />
            <circle class="fx-lq__disc" cx="50%" cy="50%" r="20" fill="white" />
            <circle class="fx-lq__disc" cx="50%" cy="50%" r="12" fill="white" />
          </g>
        </mask>
      </defs>
      <g mask="url(#fx-lq-mask)">
        <image x="0" y="0" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" href="${IMG}" />
        <rect x="0" y="0" width="100%" height="100%" fill="url(#fx-lq-tint)" />
      </g>
    </svg>

    <div class="fx-lq__ring" data-ring aria-hidden="true"></div>
    <div class="fx-lq__vig" aria-hidden="true"></div>
    <div class="fx-lq__frame" aria-hidden="true"></div>
  </div>

  <div class="fx-lq__hud">
    <span class="fx-lq__tag">SVG MASK · 5 DISC</span>
    <span class="fx-lq__read" data-read>DISC 72PX</span>
  </div>
  <p class="fx-lq__hint">MOVE TO SPREAD · ARROWS NUDGE · RELEASE TO DRIFT</p>
</div>
`;

const css = `
.fx-lq{position:relative;width:100%;height:100%;overflow:hidden;background:#0A0E1A;color:#F1F5F9;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-lq *,.fx-lq *::before,.fx-lq *::after{box-sizing:border-box}
.fx-lq__plate{position:absolute;inset:0;overflow:hidden;outline:none;cursor:crosshair;touch-action:pan-y}
.fx-lq__plate:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-lq__base{position:absolute;inset:0}
.fx-lq__base img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 32%;
  filter:grayscale(.92) brightness(.6) contrast(1.06)}
.fx-lq__recess{position:absolute;inset:0;
  background:linear-gradient(180deg,rgba(10,14,26,.5) 0%,rgba(9,13,25,.24) 44%,rgba(4,7,15,.94) 100%),
    radial-gradient(74% 64% at 50% 34%,rgba(139,92,246,.34),rgba(72,52,168,.12) 56%,transparent 78%);
  mix-blend-mode:screen}
.fx-lq__mask{position:absolute;inset:0;display:block;width:100%;height:100%;pointer-events:none}
.fx-lq__mask image{filter:saturate(1.18) brightness(1.1) contrast(1.02)}
.fx-lq__ring{position:absolute;left:0;top:0;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;
  border:1px solid rgba(241,245,249,.82);box-shadow:0 0 20px rgba(139,92,246,.6);pointer-events:none;
  will-change:transform;mix-blend-mode:screen}
.fx-lq__vig{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(120% 100% at 50% 50%,transparent 50%,rgba(5,7,14,.7) 100%)}
.fx-lq__frame{position:absolute;inset:9px;border:1px solid rgba(241,245,249,.13);pointer-events:none}
.fx-lq__frame::before,.fx-lq__frame::after{content:"";position:absolute;left:-1px;width:36px;height:1px;background:#8B5CF6}
.fx-lq__frame::before{top:-1px}
.fx-lq__frame::after{bottom:-1px}
.fx-lq__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;
  align-items:baseline;gap:10px;pointer-events:none;z-index:4}
.fx-lq__tag,.fx-lq__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.16em;text-transform:uppercase}
.fx-lq__tag{color:#C4B5FD}
.fx-lq__read{color:#8B5CF6;font-variant-numeric:tabular-nums}
.fx-lq__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#5D6885;pointer-events:none;z-index:4}
@media (prefers-reduced-motion:reduce){.fx-lq__ring{box-shadow:none}}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0A0E1A] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="fx-lq__plate absolute inset-0 cursor-crosshair overflow-hidden outline-none [touch-action:pan-y]" data-plate tabindex="0" role="img" aria-label="Studio portrait revealed by a liquid cursor. Move the pointer or use the arrow keys to spread the colour reveal.">
    <div class="fx-lq__base absolute inset-0">
      <img loading="lazy" decoding="async" src="${IMG}" alt="A woman turned toward a low studio light" />
      <span class="fx-lq__recess" aria-hidden="true"></span>
    </div>

    <svg class="fx-lq__mask absolute inset-0 block h-full w-full" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <filter id="fx-lq-goo-tw" x="-30%" y="-30%" width="160%" height="160%" color-interpolation-filters="sRGB">
          <feGaussianBlur stdDeviation="12" result="blur" />
          <feColorMatrix in="blur" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 30 -14" />
        </filter>
        <linearGradient id="fx-lq-tint-tw" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0A0E1A" stop-opacity="0" />
          <stop offset="0.62" stop-color="#0A0E1A" stop-opacity="0" />
          <stop offset="1" stop-color="#0A0E1A" stop-opacity="0.5" />
        </linearGradient>
        <mask id="fx-lq-mask-tw" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
          <rect x="0" y="0" width="100%" height="100%" fill="black" />
          <g filter="url(#fx-lq-goo-tw)">
            <circle class="fx-lq__disc" cx="50%" cy="50%" r="72" fill="white" />
            <circle class="fx-lq__disc" cx="50%" cy="50%" r="44" fill="white" />
            <circle class="fx-lq__disc" cx="50%" cy="50%" r="30" fill="white" />
            <circle class="fx-lq__disc" cx="50%" cy="50%" r="20" fill="white" />
            <circle class="fx-lq__disc" cx="50%" cy="50%" r="12" fill="white" />
          </g>
        </mask>
      </defs>
      <g mask="url(#fx-lq-mask-tw)">
        <image x="0" y="0" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" href="${IMG}" />
        <rect x="0" y="0" width="100%" height="100%" fill="url(#fx-lq-tint-tw)" />
      </g>
    </svg>

    <div class="fx-lq__ring" data-ring aria-hidden="true"></div>
    <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_50%,transparent_50%,rgba(5,7,14,0.7)_100%)]" aria-hidden="true"></div>
    <div class="pointer-events-none absolute inset-[9px] border border-[rgba(241,245,249,0.13)]" aria-hidden="true"></div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[4] flex items-baseline justify-between gap-2.5">
    <span class="fx-lq__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#C4B5FD]">SVG MASK · 5 DISC</span>
    <span class="fx-lq__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#8B5CF6]" data-read>DISC 72PX</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[4] m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#5D6885]">MOVE TO SPREAD · ARROWS NUDGE · RELEASE TO DRIFT</p>
</div>
`;

const twCss = `
.fx-lq__plate:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-lq__base img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 32%;filter:grayscale(0.92) brightness(0.6) contrast(1.06)}
.fx-lq__recess{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,14,26,0.5)_0%,rgba(9,13,25,0.24)_44%,rgba(4,7,15,0.94)_100%),radial-gradient(74%_64%_at_50%_34%,rgba(139,92,246,0.34),rgba(72,52,168,0.12)_56%,transparent_78%);mix-blend-mode:screen}
.fx-lq__mask{pointer-events:none}
.fx-lq__ring{position:absolute;left:0;top:0;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;border:1px solid rgba(241,245,249,0.82);box-shadow:0 0 20px rgba(139,92,246,0.6);pointer-events:none;will-change:transform;mix-blend-mode:screen}
@media (prefers-reduced-motion:reduce){.fx-lq__ring{box-shadow:none}}
`;

function setup(root) {
  const plate = root.querySelector('[data-plate]');
  const ring = root.querySelector('[data-ring]');
  const read = root.querySelector('[data-read]');
  const discs = Array.from(root.querySelectorAll('.fx-lq__disc'));
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = plate.clientWidth || 660;
  let height = plate.clientHeight || 430;
  let tx = width * 0.5;
  let ty = height * 0.45;
  let phase = 0;
  let idle = true;
  let raf = 0;
  const trail = discs.map(() => ({ x: tx, y: ty }));

  function measure() {
    width = plate.clientWidth || width;
    height = plate.clientHeight || height;
    paint();
  }

  function scaleRadii() {
    const base = Math.max(40, Math.min(92, width * 0.108));
    const steps = [1, 0.6, 0.42, 0.28, 0.16];
    discs.forEach((disc, index) => {
      disc.setAttribute('r', (base * steps[index]).toFixed(1));
    });
    return base;
  }

  function paint() {
    discs.forEach((disc, index) => {
      disc.setAttribute('cx', trail[index].x.toFixed(1));
      disc.setAttribute('cy', trail[index].y.toFixed(1));
    });
    ring.style.transform = 'translate3d(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px,0)';
    read.textContent = 'REVEAL Ø ' + Math.round(scaleRadii() * 2) + 'PX';
  }

  function tick() {
    phase += 0.016;
    trail.forEach((point, index) => {
      const follow = index === 0 ? 0.34 : 0.26 - index * 0.028;
      let goX = tx;
      let goY = ty;
      if (idle && !reduce) {
        const wobble = phase * (0.7 + index * 0.16) + index * 1.1;
        goX = width * 0.5 + Math.cos(wobble) * width * (0.14 - index * 0.012);
        goY = height * 0.45 + Math.sin(wobble * 1.24) * height * (0.13 - index * 0.014);
      }
      point.x += (goX - point.x) * follow;
      point.y += (goY - point.y) * follow;
    });
    paint();
    raf = window.requestAnimationFrame(tick);
  }

  function aim(clientX, clientY) {
    const rect = plate.getBoundingClientRect();
    tx = Math.max(4, Math.min(rect.width - 4, clientX - rect.left));
    ty = Math.max(4, Math.min(rect.height - 4, clientY - rect.top));
    idle = false;
  }

  plate.addEventListener('pointermove', (event) => aim(event.clientX, event.clientY), { signal });
  plate.addEventListener('pointerdown', (event) => aim(event.clientX, event.clientY), { signal });
  plate.addEventListener('pointerleave', () => { idle = true; }, { signal });

  plate.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 34 : 12;
    let used = true;
    if (event.key === 'ArrowLeft') tx -= step;
    else if (event.key === 'ArrowRight') tx += step;
    else if (event.key === 'ArrowUp') ty -= step;
    else if (event.key === 'ArrowDown') ty += step;
    else if (event.key === ' ' || event.key === 'Enter') { tx = width / 2; ty = height / 2; }
    else used = false;
    if (!used) return;
    event.preventDefault();
    idle = false;
    tx = Math.max(4, Math.min(width - 4, tx));
    ty = Math.max(4, Math.min(height - 4, ty));
    paint();
  }, { signal });

  if (window.ResizeObserver) {
    const observer = new window.ResizeObserver(measure);
    observer.observe(plate);
    ac.signal.addEventListener('abort', () => observer.disconnect());
  } else {
    window.addEventListener('resize', measure, { signal });
  }

  paint();
  raf = window.requestAnimationFrame(tick);
  ac.signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-lq',
  componentName: 'LiquidCursorReveal'
});

export const mount = component.mount;
export const code = component.code;
export default component;
