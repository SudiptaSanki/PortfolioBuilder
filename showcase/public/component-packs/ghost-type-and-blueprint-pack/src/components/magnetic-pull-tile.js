import { define } from '../_kit.js';

/* 16 — Magnetic pull tile
   A field of 24 plates on springs. Plates inside the pointer's radius lean
   toward it, stretch at the corners, and overshoot once on release. */

export const meta = {
  slug: 'magnetic-pull-tile',
  name: 'Magnetic pull tile',
  group: 'Surface Warp & Paper Physics',
  blurb: 'Twenty-four plates on springs. Every tile inside the pointer\u2019s radius leans toward it, stretches a little, and overshoots once when released.',
  hint: 'move across the field'
};

const tiles = Array.from({ length: 24 }, (_, i) =>
  `\n    <span class="gx-mg__tile" data-tile><i aria-hidden="true"></i><b>${String(i + 1).padStart(2, '0')}</b></span>`).join('');

const html = `
<div class="gx-mg__stage" data-stage>
  <div class="gx-mg__top"><span>FIELD / 16</span><span>24 TILES · SPRING 0.14</span></div>
  <div class="gx-mg__grid" data-grid>${tiles}
  </div>
  <div class="gx-mg__foot"><span>MAGNETIC RADIUS 150PX</span><span data-read>14.0 PX</span></div>
</div>
`;

const css = `
.gx-mg{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#EDEBE6;
  background:radial-gradient(130% 120% at 50% 0%,#16181A 0%,#0E0F10 58%,#080909 100%);
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-mg *,.gx-mg *::before,.gx-mg *::after{box-sizing:border-box}
.gx-mg__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:40px 18px 36px}
.gx-mg__top,.gx-mg__foot{position:absolute;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#777873;pointer-events:none}
.gx-mg__top{top:16px}
.gx-mg__foot{bottom:16px}
.gx-mg__foot [data-read]{color:#7FD8E8}
.gx-mg__grid{display:grid;grid-template-columns:repeat(6,1fr);grid-template-rows:repeat(4,1fr);gap:6px;flex:1;min-height:0}
.gx-mg__tile{position:relative;border:1px solid rgba(237,235,230,.13);border-radius:2px;overflow:hidden;
  background:linear-gradient(145deg,rgba(237,235,230,.06),rgba(237,235,230,.012));will-change:transform}
.gx-mg__tile i{position:absolute;inset:0;background:radial-gradient(120% 120% at 30% 0%,rgba(127,216,232,.16),transparent 62%);
  opacity:0;transition:opacity .3s}
.gx-mg__tile b{position:absolute;left:5px;bottom:4px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;
  font-weight:400;letter-spacing:.1em;color:#6E6F6A}
.gx-mg__tile:nth-child(7n){border-color:rgba(127,216,232,.22)}
.gx-mg__tile:nth-child(7n) i{opacity:1}
.gx-mg__tile.is-hot{border-color:rgba(127,216,232,.6);background:linear-gradient(145deg,rgba(127,216,232,.14),rgba(237,235,230,.02))}
.gx-mg__tile.is-hot b{color:#BFEAE2}
@media (max-width:520px){.gx-mg__stage{padding:40px 12px 36px}.gx-mg__grid{gap:4px}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col justify-center overflow-hidden bg-[#0E0E0E] px-3 pt-10 pb-9 text-[#EDEBE6] sm:px-[18px]" data-stage>
  <div class="pointer-events-none absolute inset-x-5 top-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>FIELD / 16</span><span>24 TILES · SPRING 0.14</span>
  </div>
  <div class="grid flex-1 grid-cols-6 grid-rows-4 gap-1 sm:gap-1.5" data-grid>
    <span class="relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[linear-gradient(145deg,rgba(237,235,230,0.06),rgba(237,235,230,0.012))]" data-tile><b class="absolute bottom-1 left-1.5 font-mono text-[7px] font-normal tracking-[0.1em] text-[#6E6F6A]">01</b></span>
    <span class="relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[linear-gradient(145deg,rgba(237,235,230,0.06),rgba(237,235,230,0.012))]" data-tile><b class="absolute bottom-1 left-1.5 font-mono text-[7px] font-normal tracking-[0.1em] text-[#6E6F6A]">02</b></span>
    <span class="relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[linear-gradient(145deg,rgba(237,235,230,0.06),rgba(237,235,230,0.012))]" data-tile><b class="absolute bottom-1 left-1.5 font-mono text-[7px] font-normal tracking-[0.1em] text-[#6E6F6A]">03</b></span>
    <span class="relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[linear-gradient(145deg,rgba(237,235,230,0.06),rgba(237,235,230,0.012))]" data-tile><b class="absolute bottom-1 left-1.5 font-mono text-[7px] font-normal tracking-[0.1em] text-[#6E6F6A]">04</b></span>
    <span class="relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[linear-gradient(145deg,rgba(237,235,230,0.06),rgba(237,235,230,0.012))]" data-tile><b class="absolute bottom-1 left-1.5 font-mono text-[7px] font-normal tracking-[0.1em] text-[#6E6F6A]">05</b></span>
    <span class="relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[linear-gradient(145deg,rgba(237,235,230,0.06),rgba(237,235,230,0.012))]" data-tile><b class="absolute bottom-1 left-1.5 font-mono text-[7px] font-normal tracking-[0.1em] text-[#6E6F6A]">06</b></span>
    <span class="relative overflow-hidden rounded-[2px] border border-[rgba(127,216,232,0.22)] bg-[linear-gradient(145deg,rgba(237,235,230,0.06),rgba(237,235,230,0.012))]" data-tile><b class="absolute bottom-1 left-1.5 font-mono text-[7px] font-normal tracking-[0.1em] text-[#6E6F6A]">07</b></span>
    <span class="relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[linear-gradient(145deg,rgba(237,235,230,0.06),rgba(237,235,230,0.012))]" data-tile><b class="absolute bottom-1 left-1.5 font-mono text-[7px] font-normal tracking-[0.1em] text-[#6E6F6A]">08</b></span>
    <span class="relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[linear-gradient(145deg,rgba(237,235,230,0.06),rgba(237,235,230,0.012))]" data-tile><b class="absolute bottom-1 left-1.5 font-mono text-[7px] font-normal tracking-[0.1em] text-[#6E6F6A]">09</b></span>
    <span class="relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[linear-gradient(145deg,rgba(237,235,230,0.06),rgba(237,235,230,0.012))]" data-tile><b class="absolute bottom-1 left-1.5 font-mono text-[7px] font-normal tracking-[0.1em] text-[#6E6F6A]">10</b></span>
    <span class="relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[linear-gradient(145deg,rgba(237,235,230,0.06),rgba(237,235,230,0.012))]" data-tile><b class="absolute bottom-1 left-1.5 font-mono text-[7px] font-normal tracking-[0.1em] text-[#6E6F6A]">11</b></span>
    <span class="relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[linear-gradient(145deg,rgba(237,235,230,0.06),rgba(237,235,230,0.012))]" data-tile><b class="absolute bottom-1 left-1.5 font-mono text-[7px] font-normal tracking-[0.1em] text-[#6E6F6A]">12</b></span>
    <span class="relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[linear-gradient(145deg,rgba(237,235,230,0.06),rgba(237,235,230,0.012))]" data-tile><b class="absolute bottom-1 left-1.5 font-mono text-[7px] font-normal tracking-[0.1em] text-[#6E6F6A]">13</b></span>
    <span class="relative overflow-hidden rounded-[2px] border border-[rgba(127,216,232,0.22)] bg-[linear-gradient(145deg,rgba(237,235,230,0.06),rgba(237,235,230,0.012))]" data-tile><b class="absolute bottom-1 left-1.5 font-mono text-[7px] font-normal tracking-[0.1em] text-[#6E6F6A]">14</b></span>
    <span class="relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[linear-gradient(145deg,rgba(237,235,230,0.06),rgba(237,235,230,0.012))]" data-tile><b class="absolute bottom-1 left-1.5 font-mono text-[7px] font-normal tracking-[0.1em] text-[#6E6F6A]">15</b></span>
    <span class="relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[linear-gradient(145deg,rgba(237,235,230,0.06),rgba(237,235,230,0.012))]" data-tile><b class="absolute bottom-1 left-1.5 font-mono text-[7px] font-normal tracking-[0.1em] text-[#6E6F6A]">16</b></span>
    <span class="relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[linear-gradient(145deg,rgba(237,235,230,0.06),rgba(237,235,230,0.012))]" data-tile><b class="absolute bottom-1 left-1.5 font-mono text-[7px] font-normal tracking-[0.1em] text-[#6E6F6A]">17</b></span>
    <span class="relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[linear-gradient(145deg,rgba(237,235,230,0.06),rgba(237,235,230,0.012))]" data-tile><b class="absolute bottom-1 left-1.5 font-mono text-[7px] font-normal tracking-[0.1em] text-[#6E6F6A]">18</b></span>
    <span class="relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[linear-gradient(145deg,rgba(237,235,230,0.06),rgba(237,235,230,0.012))]" data-tile><b class="absolute bottom-1 left-1.5 font-mono text-[7px] font-normal tracking-[0.1em] text-[#6E6F6A]">19</b></span>
    <span class="relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[linear-gradient(145deg,rgba(237,235,230,0.06),rgba(237,235,230,0.012))]" data-tile><b class="absolute bottom-1 left-1.5 font-mono text-[7px] font-normal tracking-[0.1em] text-[#6E6F6A]">20</b></span>
    <span class="relative overflow-hidden rounded-[2px] border border-[rgba(127,216,232,0.22)] bg-[linear-gradient(145deg,rgba(237,235,230,0.06),rgba(237,235,230,0.012))]" data-tile><b class="absolute bottom-1 left-1.5 font-mono text-[7px] font-normal tracking-[0.1em] text-[#6E6F6A]">21</b></span>
    <span class="relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[linear-gradient(145deg,rgba(237,235,230,0.06),rgba(237,235,230,0.012))]" data-tile><b class="absolute bottom-1 left-1.5 font-mono text-[7px] font-normal tracking-[0.1em] text-[#6E6F6A]">22</b></span>
    <span class="relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[linear-gradient(145deg,rgba(237,235,230,0.06),rgba(237,235,230,0.012))]" data-tile><b class="absolute bottom-1 left-1.5 font-mono text-[7px] font-normal tracking-[0.1em] text-[#6E6F6A]">23</b></span>
    <span class="relative overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] bg-[linear-gradient(145deg,rgba(237,235,230,0.06),rgba(237,235,230,0.012))]" data-tile><b class="absolute bottom-1 left-1.5 font-mono text-[7px] font-normal tracking-[0.1em] text-[#6E6F6A]">24</b></span>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>MAGNETIC RADIUS 150PX</span><span class="text-[#7FD8E8]" data-read>14.0 PX</span>
  </div>
</div>
`;

const twCss = `
.gx-mg{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-mg [data-tile].is-hot{border-color:rgba(127,216,232,.6);background:linear-gradient(145deg,rgba(127,216,232,.14),rgba(237,235,230,.02))}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const tiles = Array.from(root.querySelectorAll('[data-tile]'));
  const read = root.querySelector('[data-read]');
  if (!stage || !tiles.length) return () => {};
  const ac = new AbortController();
  const state = tiles.map(() => ({ x: 0, y: 0, vx: 0, vy: 0 }));
  const centers = tiles.map(() => ({ x: 0, y: 0 }));
  let pointer = { x: 0, y: 0, on: false };
  let raf = 0;
  let observer = null;
  const RADIUS = 150;

  const measure = () => {
    const stageRect = stage.getBoundingClientRect();
    tiles.forEach((tile, index) => {
      const rect = tile.getBoundingClientRect();
      centers[index].x = rect.left - stageRect.left + rect.width / 2;
      centers[index].y = rect.top - stageRect.top + rect.height / 2;
    });
  };

  const move = (event) => {
    const rect = stage.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    pointer.on = true;
  };
  const leave = () => { pointer.on = false; };

  stage.addEventListener('pointermove', move, { signal: ac.signal });
  stage.addEventListener('pointerleave', leave, { signal: ac.signal });
  stage.addEventListener('pointerdown', move, { signal: ac.signal });

  measure();
  if ('ResizeObserver' in window) {
    observer = new ResizeObserver(measure);
    observer.observe(stage);
  } else {
    window.addEventListener('resize', measure, { signal: ac.signal });
  }

  const frame = () => {
    let peak = 0;
    tiles.forEach((tile, index) => {
      const cx = centers[index].x;
      const cy = centers[index].y;
      let goalX = 0;
      let goalY = 0;
      if (pointer.on) {
        const dx = pointer.x - cx;
        const dy = pointer.y - cy;
        const distance = Math.sqrt(dx * dx + dy * dy) || 1;
        if (distance < RADIUS) {
          const pull = Math.pow(1 - distance / RADIUS, 1.6) * 16;
          goalX = (dx / distance) * pull;
          goalY = (dy / distance) * pull;
        }
      }
      const s = state[index];
      s.vx = (s.vx + (goalX - s.x) * 0.14) * 0.78;
      s.vy = (s.vy + (goalY - s.y) * 0.14) * 0.78;
      s.x += s.vx;
      s.y += s.vy;
      const magnitude = Math.sqrt(s.x * s.x + s.y * s.y);
      peak = Math.max(peak, magnitude);
      tile.style.transform = 'translate3d(' + s.x.toFixed(2) + 'px,' + s.y.toFixed(2) + 'px,0) rotate(' + (s.x * 0.16).toFixed(2) + 'deg) scale(' + (1 + Math.min(magnitude, 14) * 0.006).toFixed(3) + ')';
      tile.classList.toggle('is-hot', magnitude > 3);
    });
    if (read) read.textContent = peak.toFixed(1) + ' PX';
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return () => {
    ac.abort();
    cancelAnimationFrame(raf);
    if (observer) observer.disconnect();
    tiles.forEach((tile) => { tile.style.transform = ''; tile.classList.remove('is-hot'); });
  };
}

export const component = define({
  meta,
  html,
  css,
  twHtml,
  twCss,
  setup,
  rootClass: 'gx-mg',
  componentName: 'MagneticPullTile'
});

export const mount = component.mount;
export const code = component.code;
export default component;
