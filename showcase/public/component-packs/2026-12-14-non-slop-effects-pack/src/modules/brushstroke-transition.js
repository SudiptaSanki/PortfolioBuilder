import { define } from '../_kit.js';

/* 10 — Brushstroke transition
   Five loaded brush strokes wipe a photograph in over a held title plate.
   Each stroke paints along its own path, so the reveal arrives with bristles
   rather than a straight edge. Pointer X scrubs it; it ping-pongs alone. */

export const meta = {
  slug: 'brushstroke-transition',
  name: 'Brushstroke transition',
  group: 'Non-Slop Website Effects',
  blurb: 'Six loaded brush strokes paint a photograph in over a title plate, each stroke running its own path so the reveal arrives with bristles.',
  hint: 'move across to paint it in'
};

const IMG = 'https://images.unsplash.com/photo-1772987273687-4866382c146f?auto=format&amp;fit=crop&amp;w=900&amp;h=620&q=78';

const html = `
<div class="fx-bs" data-root>
  <div class="fx-bs__stage" data-stage tabindex="0" role="img" aria-label="A photograph painted in by five brush strokes over a title plate. Move across the frame or use the arrow keys.">
    <div class="fx-bs__plate">
      <span class="fx-bs__kicker">STROKE TEST · 05</span>
      <h3 class="fx-bs__title">Wet<br />on wet</h3>
      <span class="fx-bs__note">POINTER SCRUBS THE DRAG</span>
    </div>

    <svg class="fx-bs__svg" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <mask id="fx-bs-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
          <rect x="0" y="0" width="100%" height="100%" fill="black" />
          <g data-strokes>
            <path class="fx-bs__stroke" d="M0 0" fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
            <path class="fx-bs__stroke" d="M0 0" fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
            <path class="fx-bs__stroke" d="M0 0" fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
            <path class="fx-bs__stroke" d="M0 0" fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
            <path class="fx-bs__stroke" d="M0 0" fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
            <path class="fx-bs__stroke" d="M0 0" fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
          </g>
        </mask>
      </defs>
      <g mask="url(#fx-bs-mask)">
        <image x="0" y="0" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" href="${IMG}" />
      </g>
    </svg>

    <div class="fx-bs__tint" aria-hidden="true"></div>
    <div class="fx-bs__edge" data-edge aria-hidden="true"></div>
  </div>

  <div class="fx-bs__hud">
    <span class="fx-bs__tag">MASK · 6 STROKE</span>
    <span class="fx-bs__read" data-read>WET 000</span>
  </div>
  <p class="fx-bs__hint">MOVE TO PAINT · ARROWS · AUTO PING-PONG</p>
</div>
`;

const css = `
.fx-bs{position:relative;width:100%;height:100%;overflow:hidden;background:#080B16;color:#F1F5F9;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-bs *,.fx-bs *::before,.fx-bs *::after{box-sizing:border-box}
.fx-bs__stage{position:absolute;inset:0;outline:none;cursor:ew-resize;touch-action:pan-y}
.fx-bs__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-bs__plate{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;
  padding:18px 20px 46px;
  background:radial-gradient(80% 70% at 22% 18%,rgba(139,92,246,.3),transparent 62%),
    linear-gradient(160deg,#0C1020 0%,#080B16 62%,#0A0E1A 100%)}
.fx-bs__kicker{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.2em;
  color:#06B6D4;margin-bottom:6px}
.fx-bs__title{margin:0;font-size:clamp(26px,7cqw,46px);font-weight:600;line-height:.88;letter-spacing:-.035em;
  color:#F1F5F9}
.fx-bs__note{display:block;margin-top:8px;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;
  font-size:7px;letter-spacing:.18em;color:#5D6885}
.fx-bs__svg{position:absolute;inset:0;display:block;width:100%;height:100%;pointer-events:none}
.fx-bs__tint{position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(180deg,rgba(8,11,22,.15) 40%,rgba(6,9,18,.86) 100%)}
.fx-bs__edge{position:absolute;top:0;bottom:0;width:1px;background:rgba(196,181,253,.45);
  box-shadow:0 0 12px rgba(139,92,246,.7);pointer-events:none;opacity:.7;will-change:transform}
.fx-bs__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;
  align-items:baseline;gap:10px;pointer-events:none;z-index:6}
.fx-bs__tag,.fx-bs__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.16em;text-transform:uppercase}
.fx-bs__tag{color:#C4B5FD}
.fx-bs__read{color:#06B6D4;font-variant-numeric:tabular-nums}
.fx-bs__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#5D6885;pointer-events:none;z-index:6}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#080B16] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="fx-bs__stage absolute inset-0 cursor-ew-resize outline-none [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="A photograph painted in by five brush strokes over a title plate. Move across the frame or use the arrow keys.">
    <div class="fx-bs__plate absolute inset-0 flex flex-col justify-end px-5 pb-11 pt-[18px]">
      <span class="fx-bs__kicker">STROKE TEST · 05</span>
      <h3 class="fx-bs__title">Wet<br />on wet</h3>
      <span class="fx-bs__note">POINTER SCRUBS THE DRAG</span>
    </div>

    <svg class="fx-bs__svg absolute inset-0 block h-full w-full" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <mask id="fx-bs-mask-tw" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
          <rect x="0" y="0" width="100%" height="100%" fill="black" />
          <g data-strokes>
            <path class="fx-bs__stroke" d="M0 0" fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
            <path class="fx-bs__stroke" d="M0 0" fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
            <path class="fx-bs__stroke" d="M0 0" fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
            <path class="fx-bs__stroke" d="M0 0" fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
            <path class="fx-bs__stroke" d="M0 0" fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
            <path class="fx-bs__stroke" d="M0 0" fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
          </g>
        </mask>
      </defs>
      <g mask="url(#fx-bs-mask-tw)">
        <image x="0" y="0" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" href="${IMG}" />
      </g>
    </svg>

    <div class="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,11,22,0.15)_40%,rgba(6,9,18,0.86)_100%)]" aria-hidden="true"></div>
    <div class="fx-bs__edge" data-edge aria-hidden="true"></div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[6] flex items-baseline justify-between gap-2.5">
    <span class="fx-bs__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#C4B5FD]">MASK · 6 STROKE</span>
    <span class="fx-bs__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#06B6D4]" data-read>WET 000</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[6] m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#5D6885]">MOVE TO PAINT · ARROWS · AUTO PING-PONG</p>
</div>
`;

const twCss = `
.fx-bs__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-bs__plate{background:radial-gradient(80%_70%_at_22%_18%,rgba(139,92,246,0.3),transparent_62%),linear-gradient(160deg,#0C1020_0%,#080B16_62%,#0A0E1A_100%)}
.fx-bs__kicker{font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.2em;color:#06B6D4;margin-bottom:6px}
.fx-bs__title{margin:0;font-size:clamp(26px,7cqw,46px);font-weight:600;line-height:0.88;letter-spacing:-0.035em;color:#F1F5F9}
.fx-bs__note{display:block;margin-top:8px;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.18em;color:#5D6885}
.fx-bs__edge{position:absolute;top:0;bottom:0;width:1px;background:rgba(196,181,253,0.45);box-shadow:0_0_12px_rgba(139,92,246,0.7);pointer-events:none;opacity:0.7;will-change:transform}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const strokes = Array.from(root.querySelectorAll('.fx-bs__stroke'));
  const read = root.querySelector('[data-read]');
  const edge = root.querySelector('[data-edge]');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = stage.clientWidth || 660;
  let height = stage.clientHeight || 432;
  let progress = 0;
  let target = 0;
  let direction = 1;
  let idle = true;
  let hold = 40;
  let raf = 0;
  const lengths = strokes.map(() => 0);

  function build() {
    width = stage.clientWidth || width;
    height = stage.clientHeight || height;
    const rows = [0.18, 0.31, 0.45, 0.59, 0.73, 0.88];
    strokes.forEach((path, index) => {
      const y = rows[index] * height;
      const waver = (index % 2 === 0 ? 1 : -1) * height * 0.055;
      const d = 'M ' + (-0.12 * width).toFixed(1) + ' ' + (y + waver * 0.4).toFixed(1) +
        ' C ' + (0.16 * width).toFixed(1) + ' ' + (y - waver).toFixed(1) +
        ', ' + (0.42 * width).toFixed(1) + ' ' + (y + waver * 1.5).toFixed(1) +
        ', ' + (0.68 * width).toFixed(1) + ' ' + (y - waver * 0.4).toFixed(1) +
        ' S ' + (1.06 * width).toFixed(1) + ' ' + (y + waver * 0.9).toFixed(1) +
        ', ' + (1.16 * width).toFixed(1) + ' ' + (y - waver * 0.2).toFixed(1);
      path.setAttribute('d', d);
      path.setAttribute('stroke-width', (height * (index === 2 ? 0.19 : 0.155)).toFixed(1));
      const length = path.getTotalLength ? path.getTotalLength() : width * 1.4;
      lengths[index] = length;
      path.setAttribute('stroke-dasharray', length.toFixed(1));
      path.setAttribute('stroke-dashoffset', length.toFixed(1));
    });
    paint();
  }

  function paint() {
    strokes.forEach((path, index) => {
      const span = 1 / strokes.length;
      const local = Math.max(0, Math.min(1, (progress - index * span * 0.55) / (span * 2.1)));
      const eased = local * local * (3 - 2 * local);
      path.setAttribute('stroke-dashoffset', (lengths[index] * (1 - eased)).toFixed(1));
    });
    read.textContent = 'WET ' + String(Math.round(progress * 100)).padStart(3, '0');
    edge.style.transform = 'translate3d(' + (progress * width).toFixed(1) + 'px,0,0)';
  }

  function aim(clientX) {
    const rect = stage.getBoundingClientRect();
    target = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
    idle = false;
    hold = 30;
  }

  stage.addEventListener('pointermove', (event) => aim(event.clientX), { signal });
  stage.addEventListener('pointerdown', (event) => aim(event.clientX), { signal });
  stage.addEventListener('pointerleave', () => { idle = true; }, { signal });

  stage.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 0.16 : 0.06;
    let used = true;
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') target = Math.min(1, target + step);
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') target = Math.max(0, target - step);
    else if (event.key === 'Enter' || event.key === ' ') target = target > 0.5 ? 0 : 1;
    else used = false;
    if (!used) return;
    event.preventDefault();
    idle = false;
    hold = 40;
  }, { signal });

  function tick() {
    if (idle && !reduce) {
      if (hold > 0) hold -= 1;
      else {
        target += direction * 0.0075;
        if (target >= 1) { target = 1; direction = -1; hold = 46; }
        if (target <= 0) { target = 0; direction = 1; hold = 46; }
      }
    }
    progress += (target - progress) * 0.09;
    if (Math.abs(target - progress) < 0.0006) progress = target;
    paint();
    raf = window.requestAnimationFrame(tick);
  }

  if (window.ResizeObserver) {
    const observer = new window.ResizeObserver(build);
    observer.observe(stage);
    ac.signal.addEventListener('abort', () => observer.disconnect());
  } else {
    window.addEventListener('resize', build, { signal });
  }

  build();
  if (!reduce) {
    raf = window.requestAnimationFrame(tick);
    ac.signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  }
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-bs',
  componentName: 'BrushstrokeTransition'
});

export const mount = component.mount;
export const code = component.code;
export default component;
