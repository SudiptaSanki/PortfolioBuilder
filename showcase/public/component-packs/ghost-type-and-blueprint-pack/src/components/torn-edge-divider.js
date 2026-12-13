import { define } from '../_kit.js';

/* 14 — Torn edge divider
   A paper section break with a hand-torn top edge of 24 segments. The tear
   lifts near the pointer and roughens while you press, then settles flat. */

export const meta = {
  slug: 'torn-edge-divider',
  name: 'Torn edge divider',
  group: 'Surface Warp & Paper Physics',
  blurb: 'A paper section break with a hand-torn edge of 24 segments. The tear lifts near the pointer and roughens while you press, then settles back flat.',
  hint: 'hover · press to roughen'
};

const html = `
<div class="gx-te__stage" data-stage tabindex="0" role="group" aria-label="Torn edge divider: a paper edge that lifts near the pointer">
  <div class="gx-te__top"><span>PAPER / 14</span><span>24 SEGMENTS · 1 EDGE</span></div>
  <div class="gx-te__paper" data-paper>
    <svg class="gx-te__tear" viewBox="0 0 400 64" preserveAspectRatio="none" aria-hidden="true">
      <path data-tear d="M0 64 L0 30 L400 30 L400 64 Z" />
    </svg>
    <div class="gx-te__content">
      <span class="gx-te__kicker">SECTION BREAK / 14</span>
      <h3>Tear along the line</h3>
      <p>Deckle edge, not a cut. The paper gives where the fibre is weakest, so no two breaks repeat.</p>
      <span class="gx-te__meta">HOVER TO LIFT · PRESS TO ROUGHEN</span>
    </div>
    <span class="gx-te__mark" aria-hidden="true"><i></i><i></i></span>
  </div>
  <div class="gx-te__foot"><span>FIBRE · 120 GSM</span><span data-read>TEAR 0.0</span></div>
</div>
`;

const css = `
.gx-te{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#EDEBE6;
  background:radial-gradient(120% 130% at 50% 0%,#15181A 0%,#0E0F10 58%,#080909 100%);
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-te *,.gx-te *::before,.gx-te *::after{box-sizing:border-box}
.gx-te__stage{position:absolute;inset:0;outline:none}
.gx-te__stage:focus-visible{box-shadow:inset 0 0 0 1px #7FD8E8}
.gx-te__top,.gx-te__foot{position:absolute;left:22px;right:22px;display:flex;justify-content:space-between;z-index:4;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#777873;pointer-events:none}
.gx-te__top{top:16px}
.gx-te__foot{bottom:16px}
.gx-te__foot [data-read]{color:#7FD8E8}
.gx-te__paper{position:absolute;left:0;right:0;bottom:0;height:70%;background:#EDEBE6;color:#121313;
  box-shadow:0 -18px 44px rgba(0,0,0,.4);display:flex;flex-direction:column;justify-content:center}
.gx-te__tear{position:absolute;left:0;right:0;top:-63px;width:100%;height:64px;display:block}
.gx-te__tear path{fill:#EDEBE6}
.gx-te__content{position:relative;padding:0 22px;max-width:82%}
.gx-te__kicker{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.18em;color:#7A7C74}
.gx-te__content h3{margin:8px 0 8px;font-size:clamp(23px,7cqi,34px);font-weight:500;letter-spacing:-.04em;line-height:1.02}
.gx-te__content p{margin:0 0 12px;font-size:11.5px;line-height:1.55;color:#4B4D47;max-width:40ch}
.gx-te__meta{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#8A8C82}
.gx-te__mark{position:absolute;right:20px;bottom:18px;display:flex;gap:5px}
.gx-te__mark i{display:block;width:16px;height:1px;background:rgba(18,19,19,.35)}
.gx-te__mark i:last-child{width:5px;background:#C24E32}
@media (max-width:520px){.gx-te__content{max-width:92%;padding:30px 18px 0}}
`;

const twHtml = `
<div class="relative h-full min-h-[320px] w-full overflow-hidden bg-[#0E0E0E] text-[#EDEBE6]" data-stage tabindex="0" role="group" aria-label="Torn edge divider: a paper edge that lifts near the pointer">
  <div class="pointer-events-none absolute inset-x-[22px] top-4 z-[4] flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>PAPER / 14</span><span>24 SEGMENTS · 1 EDGE</span>
  </div>
  <div class="absolute inset-x-0 bottom-0 h-[70%] bg-[#EDEBE6] text-[#121313] shadow-[0_-18px_44px_rgba(0,0,0,0.4)]" data-paper>
    <svg class="absolute -top-[63px] left-0 block h-16 w-full" viewBox="0 0 400 64" preserveAspectRatio="none" aria-hidden="true"><path class="fill-[#EDEBE6]" data-tear d="M0 64 L0 30 L400 30 L400 64 Z" /></svg>
    <div class="relative max-w-[92%] px-5 pt-8 sm:max-w-[82%] sm:px-[22px]">
      <span class="font-mono text-[8px] tracking-[0.18em] text-[#7A7C74]">SECTION BREAK / 14</span>
      <h3 class="mb-2 mt-2 text-[clamp(23px,7cqi,34px)] font-medium leading-[1.02] tracking-[-0.04em]">Tear along the line</h3>
      <p class="mb-3 max-w-[40ch] text-[11.5px] leading-[1.55] text-[#4B4D47]">Deckle edge, not a cut. The paper gives where the fibre is weakest, so no two breaks repeat.</p>
      <span class="font-mono text-[8px] tracking-[0.14em] text-[#8A8C82]">HOVER TO LIFT · PRESS TO ROUGHEN</span>
    </div>
  </div>
  <div class="pointer-events-none absolute inset-x-[22px] bottom-4 z-[4] flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>FIBRE · 120 GSM</span><span class="text-[#7FD8E8]" data-read>TEAR 0.0</span>
  </div>
</div>
`;

const twCss = `
.gx-te{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const paper = root.querySelector('[data-paper]');
  const path = root.querySelector('[data-tear]');
  const read = root.querySelector('[data-read]');
  if (!stage || !paper || !path) return () => {};
  const ac = new AbortController();
  const SEGMENTS = 24;
  let pointer = { x: 0.5, on: false };
  let pressed = false;
  let amplitude = 0;
  let raf = 0;

  const noise = (i) => {
    const value = Math.sin(i * 127.1 + 311.7) * 43758.5453;
    return value - Math.floor(value);
  };

  const build = () => {
    const points = [];
    for (let i = 0; i <= SEGMENTS; i += 1) {
      const x = (i / SEGMENTS) * 400;
      const u = i / SEGMENTS;
      const distance = pointer.on ? Math.abs(u - pointer.x) : 1;
      const lift = Math.max(0, 1 - distance / 0.42);
      const base = 22 + noise(i) * 12 + Math.sin(i * 1.7) * 3;
      const y = Math.max(3, base - lift * (6 + amplitude * 20) - amplitude * noise(i + 9) * 10);
      points.push([x.toFixed(1), y.toFixed(1)]);
    }
    let d = 'M0 64 L0 ' + points[0][1];
    points.forEach((point) => { d += ' L' + point[0] + ' ' + point[1]; });
    d += ' L400 64 Z';
    path.setAttribute('d', d);
  };

  const move = (event) => {
    const rect = stage.getBoundingClientRect();
    pointer.x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    pointer.on = true;
  };
  const leave = () => { pointer.on = false; };
  const down = () => { pressed = true; };
  const up = () => { pressed = false; };
  const key = (event) => {
    if (event.key === 'ArrowLeft') pointer.x = Math.max(0, pointer.x - 0.08);
    if (event.key === 'ArrowRight') pointer.x = Math.min(1, pointer.x + 0.08);
    pointer.on = true;
  };

  stage.addEventListener('pointermove', move, { signal: ac.signal });
  stage.addEventListener('pointerleave', leave, { signal: ac.signal });
  stage.addEventListener('pointerdown', down, { signal: ac.signal });
  window.addEventListener('pointerup', up, { signal: ac.signal });
  stage.addEventListener('keydown', key, { signal: ac.signal });

  const frame = () => {
    const goal = (pointer.on ? 1 : 0) + (pressed ? 0.8 : 0);
    amplitude += (goal - amplitude) * 0.10;
    build();
    if (read) read.textContent = 'TEAR ' + amplitude.toFixed(1);
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return () => {
    ac.abort();
    cancelAnimationFrame(raf);
    path.setAttribute('d', 'M0 64 L0 30 L400 30 L400 64 Z');
  };
}

export const component = define({
  meta,
  html,
  css,
  twHtml,
  twCss,
  setup,
  rootClass: 'gx-te',
  componentName: 'TornEdgeDivider'
});

export const mount = component.mount;
export const code = component.code;
export default component;
