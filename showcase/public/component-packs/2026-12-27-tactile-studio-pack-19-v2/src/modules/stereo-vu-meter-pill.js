import { define } from '../_kit.js';

/* 21 — Stereo VU meter pill
   A dual-channel level meter in a rounded pill: two rows of sixteen segments
   driven by a live signal engine with three sources — Tone, Beat and Noise —
   plus a slow peak-hold. Press the meter to pause or resume, cycle the source
   with the pill button; levels read out in real decibels, and the loop stops
   off-screen or under reduced motion. */

export const meta = {
  slug: 'stereo-vu-meter-pill',
  name: 'Stereo VU meter pill',
  group: 'Kinetic Feedback & Micro-Physics',
  use: 'Audio level meter (no sound output)',
  pairing: 'A dual-channel VU meter pill for podcast editors, audio players and recording apps — purely visual, with three synthetic signal sources and peak hold.',
  blurb: 'A dual-channel level meter in a pill: two rows of sixteen segments driven by a live signal engine with three sources — Tone, Beat and Noise — and a slow peak hold. Press the meter to pause or resume, cycle the source with the button; levels read out in real decibels.',
  hint: 'press the meter to pause · cycle Tone / Beat / Noise',
  keyboard: 'Enter / Space on the meter toggles pause and resume; the source button cycles Tone → Beat → Noise; the loop pauses off-screen and under reduced motion renders a static frame.',
  recipe: 'Feed your own data by replacing target() in setup() with an AnalyserNode read — the meter only needs l / r values between 0 and 1. Root exposes data-l, data-r and data-run.'
};

const ROWS = (function () {
  var s = '';
  var r;
  var i;
  for (r = 0; r < 2; r += 1) {
    s += '<div class="fx-tsvu__row" data-row="' + r + '">';
    for (i = 0; i < 16; i += 1) s += '<i class="fx-tsvu__seg"></i>';
    s += '</div>';
  }
  return s;
})();

const html = `
<div class="fx-tsvu__inner" data-root>
  <div class="fx-tsvu__pill">
    <div class="fx-tsvu__meter" data-toggle role="button" tabindex="0" aria-pressed="true" aria-label="Pause or resume the meter">
      <div class="fx-tsvu__bars">${ROWS}</div>
      <div class="fx-tsvu__scale" aria-hidden="true"><span>-24</span><span>-12</span><span>-6</span><span>0 dB</span></div>
    </div>
    <div class="fx-tsvu__side">
      <p class="fx-tsvu__read" data-read aria-live="polite">L -9.6 dB · R -10.4 dB</p>
      <button class="fx-tsvu__src" type="button" data-source>Tone</button>
    </div>
  </div>
  <p class="fx-tsvu__hint">Dual channel · 16 segments · peak hold</p>
</div>
`;

const css = `
.fx-tsvu{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0F1318;color:#E6EDF3;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tsvu,.fx-tsvu *,.fx-tsvu *::before,.fx-tsvu *::after{box-sizing:border-box}
.fx-tsvu__inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;background:radial-gradient(86% 82% at 50% 40%,#1E252C 0%,#13171C 60%,#0B0E12 100%)}
.fx-tsvu__pill{display:flex;align-items:center;gap:14px;width:min(100%,470px);padding:12px 14px;border-radius:22px;border:1px solid rgba(230,237,243,.16);background:linear-gradient(170deg,#242C35 0%,#151B22 60%,#0E1217 100%);box-shadow:0 22px 38px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.14)}
.fx-tsvu__meter{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px;padding:8px 9px 5px;border-radius:12px;background:rgba(6,9,12,.55);box-shadow:inset 0 1px 4px rgba(0,0,0,.6);cursor:pointer;outline:none;transition:box-shadow .24s,background .24s}
.fx-tsvu__meter:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px}
@media (hover:hover){.fx-tsvu__meter:hover{background:rgba(10,14,18,.72);box-shadow:inset 0 1px 4px rgba(0,0,0,.6),0 0 0 1px rgba(45,212,191,.36)}}
.fx-tsvu__bars{display:flex;flex-direction:column;gap:5px}
.fx-tsvu__row{display:flex;gap:3px;height:13px}
.fx-tsvu__seg{flex:1;border-radius:2px;background:rgba(230,237,243,.1);transition:background .06s linear}
.fx-tsvu__seg.is-lit{background:#2DD4BF;box-shadow:0 0 6px rgba(45,212,191,.55)}
.fx-tsvu__seg:nth-child(n+11).is-lit{background:#F4A261;box-shadow:0 0 6px rgba(244,162,97,.6)}
.fx-tsvu__seg:nth-child(n+14).is-lit{background:#FB7185;box-shadow:0 0 7px rgba(251,113,133,.7)}
.fx-tsvu__seg.is-peak{background:#FFFFFF;box-shadow:0 0 8px rgba(255,255,255,.8)}
.fx-tsvu__scale{display:flex;justify-content:space-between;font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.04em;color:rgba(196,207,216,.6);font-variant-numeric:tabular-nums}
.fx-tsvu__side{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:6px}
.fx-tsvu__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.04em;color:#2DD4BF;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-tsvu[data-run="off"] .fx-tsvu__read{color:rgba(196,207,216,.66)}
.fx-tsvu__src{appearance:none;min-height:44px;min-width:78px;padding:0 16px;border-radius:999px;border:1px solid rgba(244,162,97,.5);background:rgba(244,162,97,.13);color:#FBD3A8;font-family:inherit;font-size:11.5px;font-weight:600;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .28s cubic-bezier(.2,1.45,.4,1)}
.fx-tsvu__src:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px}
.fx-tsvu__src:active{transform:scale(.95)}
@media (hover:hover){.fx-tsvu__src:hover{background:#F4A261;border-color:#F4A261;color:#26170B}}
.fx-tsvu__hint{margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.02em;color:rgba(196,207,216,.56)}
@container (max-width:390px){
  .fx-tsvu__inner{padding:10px;gap:8px}
  .fx-tsvu__pill{gap:9px;padding:9px 10px;border-radius:18px}
  .fx-tsvu__row{height:11px;gap:2px}
  .fx-tsvu__read{font-size:6.8px;letter-spacing:0}
  .fx-tsvu__src{min-height:44px;min-width:66px;padding:0 12px;font-size:10.5px}
  .fx-tsvu__hint{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-tsvu__seg,.fx-tsvu__src,.fx-tsvu__meter{transition:none !important}
}
`;

const twHtml = `
<div class="fx-tsvu__inner absolute inset-0 flex flex-col items-center justify-center gap-3 p-4" data-root>
  <div class="fx-tsvu__pill flex w-full max-w-[470px] items-center gap-3.5 rounded-[22px] px-3.5 py-3">
    <div class="fx-tsvu__meter flex min-w-0 flex-1 cursor-pointer flex-col gap-[5px] rounded-xl px-[9px] pb-[5px] pt-2" data-toggle role="button" tabindex="0" aria-pressed="true" aria-label="Pause or resume the meter">
      <div class="fx-tsvu__bars flex flex-col gap-[5px]">${ROWS}</div>
      <div class="fx-tsvu__scale flex justify-between font-[Commit_Mono,ui-monospace,monospace] text-[6px] tracking-[0.04em]" aria-hidden="true"><span>-24</span><span>-12</span><span>-6</span><span>0 dB</span></div>
    </div>
    <div class="fx-tsvu__side flex flex-none flex-col items-end gap-1.5">
      <p class="fx-tsvu__read m-0 whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.04em]" data-read aria-live="polite">L -9.6 dB · R -10.4 dB</p>
      <button class="fx-tsvu__src min-h-11 min-w-[78px] cursor-pointer touch-manipulation rounded-full px-4 text-[11.5px] font-semibold" type="button" data-source>Tone</button>
    </div>
  </div>
  <p class="fx-tsvu__hint m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.1em]">Dual channel · 16 segments · peak hold</p>
</div>
`;

const twCss = css;

function setup(root) {
  const meter = root.querySelector('[data-toggle]');
  const srcBtn = root.querySelector('[data-source]');
  const readEl = root.querySelector('[data-read]');
  const rowEls = Array.from(root.querySelectorAll('[data-row]'));
  const rows = rowEls.map(function (row) { return Array.from(row.children); });
  const MODES = ['Tone', 'Beat', 'Noise'];
  const mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const isReduce = function () { return !!(mq && mq.matches); };
  let mode = 0;
  let running = true;
  let t = 0.8;
  let curL = 0.5;
  let curR = 0.48;
  let peakL = 0.55;
  let peakR = 0.52;
  let noiseL = 0.5;
  let noiseR = 0.5;
  let raf = 0;
  let last = 0;
  let alive = true;
  let visible = true;
  let acc = 1;

  function target() {
    if (mode === 0) {
      return {
        l: Math.max(0.08, Math.min(1, 0.58 + 0.26 * Math.sin(t * 2.2) + 0.09 * Math.sin(t * 9.1))),
        r: Math.max(0.08, Math.min(1, 0.54 + 0.26 * Math.sin(t * 2.2 + 0.7) + 0.09 * Math.sin(t * 7.7 + 1.3)))
      };
    }
    if (mode === 1) {
      const p1 = (t % 0.5) / 0.5;
      const p2 = ((t + 0.02) % 0.5) / 0.5;
      return {
        l: Math.max(0.08, Math.min(1, 0.22 + Math.pow(1 - p1, 2.2) * 0.68)),
        r: Math.max(0.08, Math.min(1, 0.2 + Math.pow(1 - p2, 2.2) * 0.62))
      };
    }
    return {
      l: Math.max(0.08, Math.min(1, 0.3 + noiseL * 0.6)),
      r: Math.max(0.08, Math.min(1, 0.3 + noiseR * 0.6))
    };
  }
  function dB(level) { return (-24 + level * 24).toFixed(1); }
  function paintMeter() {
    [curL, curR].forEach(function (lv, r) {
      const segs = rows[r];
      const lit = Math.round(lv * 16);
      const pk = Math.max(0, Math.min(15, Math.round((r === 0 ? peakL : peakR) * 16) - 1));
      for (let i = 0; i < segs.length; i += 1) {
        segs[i].classList.toggle('is-lit', i < lit);
        segs[i].classList.toggle('is-peak', i === pk && pk >= lit - 1 && (r === 0 ? peakL : peakR) > 0.12);
      }
    });
    readEl.textContent = 'L ' + dB(curL) + ' dB · R ' + dB(curR) + ' dB';
    root.setAttribute('data-l', curL.toFixed(2));
    root.setAttribute('data-r', curR.toFixed(2));
  }
  function step(dt) {
    if (mode === 2) {
      noiseL += (Math.random() - noiseL) * Math.min(1, dt * 11);
      noiseR += (Math.random() - noiseR) * Math.min(1, dt * 11);
    }
    const tg = target();
    curL += (tg.l - curL) * Math.min(1, dt * 14);
    curR += (tg.r - curR) * Math.min(1, dt * 14);
    peakL = Math.max(curL, peakL - dt * 0.2);
    peakR = Math.max(curR, peakR - dt * 0.2);
  }
  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    t += dt;
    step(dt);
    acc += dt;
    if (acc >= 0.03) { acc = 0; paintMeter(); }
    if (running && visible && !isReduce()) raf = window.requestAnimationFrame(loop);
  }
  function start() {
    if (raf || !running || !visible || isReduce()) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }
  function stop() { if (raf) window.cancelAnimationFrame(raf); raf = 0; }
  function renderStatic() {
    for (let i = 0; i < 40; i += 1) step(0.05);
    paintMeter();
  }
  function paintState() {
    root.setAttribute('data-run', running ? 'on' : 'off');
    root.setAttribute('data-mode', MODES[mode].toLowerCase());
    meter.setAttribute('aria-pressed', running ? 'true' : 'false');
    meter.setAttribute('aria-label', running ? 'Pause the meter' : 'Resume the meter');
    srcBtn.textContent = MODES[mode];
    srcBtn.setAttribute('aria-label', 'Signal source: ' + MODES[mode] + '. Change source');
  }
  function toggle() {
    running = !running;
    paintState();
    if (isReduce()) { renderStatic(); return; }
    if (running) { start(); } else { stop(); }
  }
  function onKey(e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
  }
  function onSource() {
    mode = (mode + 1) % MODES.length;
    paintState();
    if (isReduce() || !running) renderStatic(); else start();
  }

  meter.addEventListener('click', toggle);
  meter.addEventListener('keydown', onKey);
  srcBtn.addEventListener('click', onSource);
  paintState();
  if (isReduce()) renderStatic(); else start();

  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible = entry.isIntersecting;
        if (visible) { if (running && !isReduce()) start(); } else stop();
      });
    }, { threshold: 0.01 });
    io.observe(root);
  }

  return function () {
    alive = false;
    stop();
    meter.removeEventListener('click', toggle);
    meter.removeEventListener('keydown', onKey);
    srcBtn.removeEventListener('click', onSource);
    if (io) io.disconnect();
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tsvu',
  componentName: 'StereoVuMeterPill'
});

export const mount = component.mount;
export const code = component.code;
export default component;
