import { define } from '../_kit.js';

/* 25 — Eyes that follow you
   Two drawn eyes with pupils that track the pointer, a lid that
   blinks on its own and squints when you come close. */

export const meta = {
  slug: 'eyes-that-follow-you',
  name: 'Eyes that follow you',
  group: '10 Website Effects',
  blurb: 'A pair of drawn eyes whose pupils track the pointer across the frame, with a slow blink and a squint when you hover one of them.',
  hint: 'move across the frame, then hover an eye'
};

const html = `
<div class="gx-ey__stage" data-stage data-dx="0" data-dy="0" data-blinks="0">
  <div class="gx-ey__bar">
    <span class="gx-ey__brand">WATCHER</span>
    <span class="gx-ey__read" data-read>TRACK 0 / 0</span>
  </div>

  <div class="gx-ey__frame" data-frame>
    <svg class="gx-ey__svg" viewBox="0 0 240 130" role="img" aria-label="Two eyes tracking the pointer">
      <g class="gx-ey__eye" data-eye="left">
        <ellipse cx="68" cy="66" rx="44" ry="35" fill="#EDF3F9" />
        <ellipse cx="68" cy="66" rx="43" ry="34" fill="none" stroke="rgba(11,14,18,.55)" stroke-width="1.4" />
        <g data-iris="left">
          <circle cx="68" cy="66" r="19" fill="#2FBFB4" />
          <circle cx="68" cy="66" r="18" fill="none" stroke="rgba(7,9,14,.45)" stroke-width="1.2" />
          <circle cx="68" cy="66" r="8" fill="#0A1014" />
          <circle cx="62" cy="59" r="3" fill="#F7FCFE" opacity="0.9" />
        </g>
        <ellipse class="gx-ey__lid" data-lid="left" cx="68" cy="66" rx="45" ry="36" fill="#07090E" />
      </g>

      <g class="gx-ey__eye" data-eye="right">
        <ellipse cx="172" cy="66" rx="44" ry="35" fill="#EDF3F9" />
        <ellipse cx="172" cy="66" rx="43" ry="34" fill="none" stroke="rgba(11,14,18,.55)" stroke-width="1.4" />
        <g data-iris="right">
          <circle cx="172" cy="66" r="19" fill="#2FBFB4" />
          <circle cx="172" cy="66" r="18" fill="none" stroke="rgba(7,9,14,.45)" stroke-width="1.2" />
          <circle cx="172" cy="66" r="8" fill="#0A1014" />
          <circle cx="166" cy="59" r="3" fill="#F7FCFE" opacity="0.9" />
        </g>
        <ellipse class="gx-ey__lid" data-lid="right" cx="172" cy="66" rx="45" ry="36" fill="#07090E" />
      </g>
    </svg>
    <p class="gx-ey__hint" aria-hidden="true">the pupils follow</p>
  </div>
</div>
`;

const css = `
.gx-ey{position:relative;width:100%;height:100%;overflow:hidden;background:#07090E;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-ey *,.gx-ey *::before,.gx-ey *::after{box-sizing:border-box}
.gx-ey__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-ey__bar{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;
  border-bottom:1px solid rgba(226,238,250,.1)}
.gx-ey__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#8593A3}
.gx-ey__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#35E0D0}
.gx-ey__frame{position:relative;flex:1;min-height:0;display:grid;place-items:center;padding:6px 14px 0}
.gx-ey__svg{width:100%;height:auto;max-height:100%;overflow:visible}
.gx-ey__eye{cursor:pointer}
.gx-ey__lid{transform-box:fill-box;transform-origin:50% 0%;transform:scaleY(0);
  transition:transform .09s linear}
.gx-ey__eye.is-squint .gx-ey__lid{transform:scaleY(0.42);transition:transform .26s ease-out}
.gx-ey__stage.is-blink .gx-ey__lid{transform:scaleY(1);transition:transform .08s linear}
.gx-ey__hint{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.18em;
  text-transform:uppercase;color:rgba(233,239,246,.28);padding-bottom:8px}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#07090E] text-[#E9EFF6]" data-stage data-dx="0" data-dy="0" data-blinks="0">
  <div class="flex items-center justify-between border-b border-[rgba(226,238,250,0.1)] px-3.5 py-2.5">
    <span class="font-mono text-[8.5px] tracking-[0.2em] text-[#8593A3]">WATCHER</span>
    <span class="font-mono text-[8px] tracking-[0.1em] text-[#35E0D0]" data-read>TRACK 0 / 0</span>
  </div>
  <div class="relative grid min-h-0 flex-1 place-items-center px-3.5 pt-1.5" data-frame>
    <svg class="w-full overflow-visible" viewBox="0 0 240 130" role="img" aria-label="Two eyes tracking the pointer">
      <g data-eye="left">
        <ellipse cx="68" cy="66" rx="44" ry="35" fill="#EDF3F9" />
        <g data-iris="left"><circle cx="68" cy="66" r="19" fill="#2FBFB4" /><circle cx="68" cy="66" r="8" fill="#0A1014" /><circle cx="62" cy="59" r="3" fill="#F7FCFE" opacity="0.9" /></g>
        <ellipse class="gx-ey__lid" data-lid="left" cx="68" cy="66" rx="45" ry="36" fill="#07090E" />
      </g>
      <g data-eye="right">
        <ellipse cx="172" cy="66" rx="44" ry="35" fill="#EDF3F9" />
        <g data-iris="right"><circle cx="172" cy="66" r="19" fill="#2FBFB4" /><circle cx="172" cy="66" r="8" fill="#0A1014" /><circle cx="166" cy="59" r="3" fill="#F7FCFE" opacity="0.9" /></g>
        <ellipse class="gx-ey__lid" data-lid="right" cx="172" cy="66" rx="45" ry="36" fill="#07090E" />
      </g>
    </svg>
    <p class="m-0 pb-2 font-mono text-[7px] uppercase tracking-[0.18em] text-[rgba(233,239,246,0.28)]" aria-hidden="true">the pupils follow</p>
  </div>
</div>
`;

const twCss = `
div[data-gx="eyes-that-follow-you"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-ey__lid{transform-box:fill-box;transform-origin:50% 0%;transform:scaleY(0);transition:transform .09s linear}
.gx-ey__eye.is-squint .gx-ey__lid{transform:scaleY(0.42);transition:transform .26s ease-out}
.gx-ey__stage.is-blink .gx-ey__lid{transform:scaleY(1);transition:transform .08s linear}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const frame = root.querySelector('[data-frame]');
  const read = root.querySelector('[data-read]');
  const svg = root.querySelector('svg');
  const ac = new AbortController();
  const signal = ac.signal;

  const CENTERS = { left: [68, 66], right: [172, 66] };
  const irises = { left: root.querySelector('[data-iris="left"]'), right: root.querySelector('[data-iris="right"]') };
  let dots = { left: [0, 0], right: [0, 0] };
  let blinks = 0;
  let blinkTimer = 0;
  let blinkOff = 0;

  function frameRect() {
    return frame.getBoundingClientRect();
  }

  function move(event) {
    const rect = frameRect();
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    const [cx, cy] = [120, 66];
    const dx = (nx - 0.5) * 240 - (cx - 120);
    const dy = (ny - 0.5) * 130;

    ['left', 'right'].forEach((side) => {
      const center = CENTERS[side];
      const ox = (nx * 240 - center[0]);
      const oy = (ny * 130 - center[1]);
      const len = Math.sqrt(ox * ox + oy * oy) || 1;
      const reach = Math.min(9, len * 0.4);
      const ux = (ox / len) * reach;
      const uy = (oy / len) * reach;
      dots[side] = [ux, uy];
      irises[side].setAttribute('transform', 'translate(' + ux.toFixed(2) + ' ' + uy.toFixed(2) + ')');
    });

    const trackX = Math.round(dx * 0.6);
    const trackY = Math.round(dy);
    read.textContent = 'TRACK ' + trackX + ' / ' + trackY;
    stage.dataset.dx = String(trackX);
    stage.dataset.dy = String(trackY);
  }

  frame.addEventListener('pointermove', move, { signal });

  root.querySelectorAll('[data-eye]').forEach((eye) => {
    eye.addEventListener('pointerenter', () => eye.classList.add('is-squint'), { signal });
    eye.addEventListener('pointerleave', () => eye.classList.remove('is-squint'), { signal });
  });

  function blink() {
    stage.classList.add('is-blink');
    blinkOff = window.setTimeout(() => stage.classList.remove('is-blink'), 110);
    blinks += 1;
    stage.dataset.blinks = String(blinks);
  }

  blinkTimer = window.setInterval(blink, 3400);

  return () => {
    ac.abort();
    window.clearInterval(blinkTimer);
    window.clearTimeout(blinkOff);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-ey',
  componentName: 'EyesThatFollowYou'
});

export const mount = component.mount;
export const code = component.code;
export default component;
