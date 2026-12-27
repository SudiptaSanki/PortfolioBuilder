import { define } from '../_kit.js';

/* 06 — Hyperspace tunnel
   Photographic cards are scattered around a vanishing point and pulled
   toward the viewer on a loop. A speed dial drives the whole tunnel, and the
   streaks around the edge stretch as it opens up. */

export const meta = {
  slug: 'hyperspace-tunnel',
  name: 'Hyperspace tunnel',
  group: 'Non-Slop Website Effects',
  blurb: 'Photo cards scattered around a vanishing point and pulled past the viewer on a loop, with a speed dial that also stretches the warp streaks around the frame.',
  hint: 'drag the speed dial'
};

const PHOTOS = [
  { img: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&amp;fit=crop&amp;w=420&amp;h=300&q=74', alt: 'A city avenue between tall buildings' },
  { img: 'https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?auto=format&amp;fit=crop&amp;w=420&amp;h=300&q=74', alt: 'A glass tower seen from its base' },
  { img: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&amp;fit=crop&amp;w=420&amp;h=300&q=74', alt: 'Office towers under a grey sky' },
  { img: 'https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&amp;fit=crop&amp;w=420&amp;h=300&q=74', alt: 'A clock tower on a stone bridge' },
  { img: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&amp;fit=crop&amp;w=420&amp;h=300&q=74', alt: 'The Milky Way over a dark mountain' }
];

const CARDS = 18;
let seed = 7;
function random() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
const cards = Array.from({ length: CARDS }, (_, index) => {
  const photo = PHOTOS[index % PHOTOS.length];
  const angle = random() * Math.PI * 2;
  const radius = 0.16 + random() * 0.72;
  return {
    photo,
    angle: angle,
    radius: radius,
    depth: random(),
    tilt: -8 + random() * 16
  };
}).map((card) => `
      <div class="fx-hy__card" data-card>
        <img loading="lazy" decoding="async" src="${card.photo.img}" alt="${card.photo.alt}" />
        <span class="fx-hy__glow" aria-hidden="true"></span>
      </div>`).join('\n');

const html = `
<div class="fx-hy" data-root>
  <div class="fx-hy__stage" data-stage tabindex="0" role="img" aria-label="Photographic cards flying out of a tunnel. Drag the speed dial or use the arrow keys to change the warp speed.">
    <div class="fx-hy__core" aria-hidden="true"></div>
    <div class="fx-hy__streaks" data-streaks aria-hidden="true"></div>
    <div class="fx-hy__deck" data-deck>
${cards}
    </div>
    <div class="fx-hy__vignette" aria-hidden="true"></div>
  </div>

  <label class="fx-hy__dial-wrap">
    <span class="fx-hy__dial-label">WARP</span>
    <input class="fx-hy__dial" data-dial type="range" min="0" max="100" value="46" aria-label="Warp speed" />
  </label>

  <div class="fx-hy__hud">
    <span class="fx-hy__tag">Z-TUNNEL · 18 CARD</span>
    <span class="fx-hy__read" data-read>WARP 46</span>
  </div>
  <p class="fx-hy__hint">DRAG THE WARP DIAL · ARROW KEYS</p>
</div>
`;

const css = `
.fx-hy{position:relative;width:100%;height:100%;overflow:hidden;background:#05070E;color:#F1F5F9;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-hy *,.fx-hy *::before,.fx-hy *::after{box-sizing:border-box}
.fx-hy__stage{position:absolute;inset:0;outline:none;overflow:hidden;
  perspective:760px;perspective-origin:50% 50%;cursor:crosshair}
.fx-hy__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-hy__core{position:absolute;left:50%;top:50%;width:120px;height:120px;margin:-60px 0 0 -60px;
  border-radius:50%;background:radial-gradient(circle,rgba(139,92,246,.55),rgba(6,182,212,.2) 42%,transparent 70%);
  filter:blur(6px);pointer-events:none}
.fx-hy__streaks{position:absolute;inset:-20%;pointer-events:none;
  background:repeating-conic-gradient(from 0deg at 50% 50%,rgba(241,245,249,.3) 0deg 0.32deg,transparent 0.32deg 4.2deg);
  -webkit-mask-image:radial-gradient(circle at 50% 50%,transparent 26%,#000 62%,#000 78%,transparent 92%);
  mask-image:radial-gradient(circle at 50% 50%,transparent 26%,#000 62%,#000 78%,transparent 92%);
  opacity:.5;will-change:transform,opacity}
.fx-hy__deck{position:absolute;inset:0;transform-style:preserve-3d}
.fx-hy__card{position:absolute;left:50%;top:50%;width:132px;height:94px;margin:-47px 0 0 -66px;
  border-radius:3px;overflow:hidden;will-change:transform,opacity;
  box-shadow:0 10px 30px rgba(0,0,0,.65),0 0 0 1px rgba(241,245,249,.16)}
.fx-hy__card img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(.86) contrast(1.1)}
.fx-hy__glow{position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,182,212,.16),rgba(139,92,246,.22))}
.fx-hy__vignette{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(70% 68% at 50% 50%,transparent 30%,rgba(5,7,14,.92) 100%)}
.fx-hy__dial-wrap{position:absolute;left:16px;right:16px;bottom:28px;display:flex;align-items:center;gap:9px;
  z-index:6;pointer-events:auto}
.fx-hy__dial-label{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  letter-spacing:.18em;color:#C4B5FD;flex:none}
.fx-hy__dial{-webkit-appearance:none;appearance:none;flex:1;height:2px;border-radius:2px;
  background:linear-gradient(90deg,#8B5CF6,#06B6D4);outline:none;cursor:ew-resize}
.fx-hy__dial::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:11px;height:11px;
  border-radius:50%;background:#F1F5F9;border:1px solid #8B5CF6;box-shadow:0 0 12px rgba(139,92,246,.8)}
.fx-hy__dial::-moz-range-thumb{width:10px;height:10px;border-radius:50%;background:#F1F5F9;
  border:1px solid #8B5CF6;box-shadow:0 0 12px rgba(139,92,246,.8)}
.fx-hy__dial:focus-visible{outline:2px solid #06B6D4;outline-offset:4px}
.fx-hy__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;
  align-items:baseline;gap:10px;pointer-events:none;z-index:6}
.fx-hy__tag,.fx-hy__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.16em;text-transform:uppercase}
.fx-hy__tag{color:#C4B5FD}
.fx-hy__read{color:#06B6D4;font-variant-numeric:tabular-nums}
.fx-hy__hint{position:absolute;left:16px;right:16px;bottom:10px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#5D6885;pointer-events:none;z-index:6}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#05070E] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="fx-hy__stage absolute inset-0 cursor-crosshair overflow-hidden outline-none [perspective:760px] [perspective-origin:50%_50%]" data-stage tabindex="0" role="img" aria-label="Photographic cards flying out of a tunnel. Drag the speed dial or use the arrow keys to change the warp speed.">
    <div class="fx-hy__core" aria-hidden="true"></div>
    <div class="fx-hy__streaks" data-streaks aria-hidden="true"></div>
    <div class="absolute inset-0 [transform-style:preserve-3d]" data-deck>
${cards}
    </div>
    <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_68%_at_50%_50%,transparent_30%,rgba(5,7,14,0.92)_100%)]" aria-hidden="true"></div>
  </div>

  <label class="fx-hy__dial-wrap absolute inset-x-4 bottom-7 z-[6] flex items-center gap-2.5">
    <span class="fx-hy__dial-label font-mono text-[7px] tracking-[0.18em] text-[#C4B5FD]">WARP</span>
    <input class="fx-hy__dial h-0.5 flex-1 cursor-ew-resize appearance-none rounded-sm bg-[linear-gradient(90deg,#8B5CF6,#06B6D4)] outline-none" data-dial type="range" min="0" max="100" value="46" aria-label="Warp speed" />
  </label>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[6] flex items-baseline justify-between gap-2.5">
    <span class="fx-hy__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#C4B5FD]">Z-TUNNEL · 18 CARD</span>
    <span class="fx-hy__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#06B6D4]" data-read>WARP 46</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-2.5 z-[6] m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#5D6885]">DRAG THE WARP DIAL · ARROW KEYS</p>
</div>
`;

const twCss = `
.fx-hy__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-hy__core{position:absolute;left:50%;top:50%;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;background:radial-gradient(circle,rgba(139,92,246,0.55),rgba(6,182,212,0.2)_42%,transparent_70%);filter:blur(6px);pointer-events:none}
.fx-hy__streaks{position:absolute;inset:-20%;pointer-events:none;background:repeating-conic-gradient(from_0deg_at_50%_50%,rgba(241,245,249,0.3)_0deg_0.32deg,transparent_0.32deg_4.2deg);-webkit-mask-image:radial-gradient(circle_at_50%_50%,transparent_26%,#000_62%,#000_78%,transparent_92%);mask-image:radial-gradient(circle_at_50%_50%,transparent_26%,#000_62%,#000_78%,transparent_92%);opacity:0.5;will-change:transform,opacity}
.fx-hy__card{position:absolute;left:50%;top:50%;width:132px;height:94px;margin:-47px 0 0 -66px;border-radius:3px;overflow:hidden;will-change:transform,opacity;box-shadow:0_10px_30px_rgba(0,0,0,0.65),0_0_0_1px_rgba(241,245,249,0.16)}
.fx-hy__card img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(0.86) contrast(1.1)}
.fx-hy__glow{position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,182,212,0.16),rgba(139,92,246,0.22))}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const deck = root.querySelector('[data-deck]');
  const cards = Array.from(root.querySelectorAll('[data-card]'));
  const streaks = root.querySelector('[data-streaks]');
  const dial = root.querySelector('[data-dial]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = stage.clientWidth || 660;
  let height = stage.clientHeight || 432;
  let raf = 0;
  let warp = 46;
  let spin = 0;

  const state = cards.map((node, index) => ({
    node: node,
    angle: index * 2.3999 + 0.4,
    radius: 0.34 + (index % 4) * 0.2,
    z: index / cards.length,
    tilt: ((index * 53) % 19) - 9
  }));

  function measure() {
    width = stage.clientWidth || width;
    height = stage.clientHeight || height;
    paint();
  }

  function paint() {
    state.forEach((card) => {
      const z = card.z;
      const scale = 0.1 + z * 1.85;
      const spread = Math.min(width, height) * 0.92;
      const angle = card.angle + spin * 0.0035;
      const dx = Math.cos(angle) * card.radius * spread * z;
      const dy = Math.sin(angle) * card.radius * spread * z * 0.82;
      const opacity = z < 0.1 ? z / 0.1 : z > 0.86 ? Math.max(0, (1 - z) / 0.14) : 1;
      card.node.style.transform = 'translate3d(' + (dx - 66).toFixed(1) + 'px,' + (dy - 47).toFixed(1) + 'px,0) scale(' + scale.toFixed(3) + ') rotate(' + card.tilt.toFixed(1) + 'deg)';
      card.node.style.opacity = opacity.toFixed(2);
      card.node.style.filter = z < 0.35 ? 'blur(' + ((0.35 - z) * 4).toFixed(1) + 'px) brightness(0.7)' : 'none';
    });
    streaks.style.transform = 'rotate(' + (spin * 0.5).toFixed(1) + 'deg) scale(' + (1 + warp / 70).toFixed(2) + ')';
    streaks.style.opacity = (0.22 + (warp / 100) * 0.6).toFixed(2);
    read.textContent = 'WARP ' + Math.round(warp);
  }

  function step() {
    const speed = 0.0016 + (warp / 100) * 0.014;
    spin += 1;
    state.forEach((card) => {
      card.z += speed;
      if (card.z > 1) card.z -= 1;
    });
    paint();
    raf = window.requestAnimationFrame(step);
  }

  dial.addEventListener('input', () => {
    warp = Number(dial.value);
    paint();
  }, { signal });

  stage.addEventListener('keydown', (event) => {
    let used = true;
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') warp = Math.min(100, warp + 8);
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') warp = Math.max(0, warp - 8);
    else used = false;
    if (!used) return;
    event.preventDefault();
    dial.value = String(Math.round(warp));
    paint();
  }, { signal });

  if (window.ResizeObserver) {
    const observer = new window.ResizeObserver(measure);
    observer.observe(stage);
    ac.signal.addEventListener('abort', () => observer.disconnect());
  } else {
    window.addEventListener('resize', measure, { signal });
  }

  paint();
  if (!reduce) {
    raf = window.requestAnimationFrame(step);
    ac.signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  }
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-hy',
  componentName: 'HyperspaceTunnel'
});

export const mount = component.mount;
export const code = component.code;
export default component;
