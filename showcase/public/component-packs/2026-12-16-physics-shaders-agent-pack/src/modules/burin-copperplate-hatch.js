import { define } from '../_kit.js';

/* 02 — Burin copperplate hatch
   A copperplate engraving, computed rather than drawn: one luminance field
   (head, neck, shoulders under a raking key light) is cut into three passes
   of swell lines at 0°, 45° and 90°, each pass only biting where the plate
   is dark enough. The pointer burnishes — lifting the ink where it passes. */

export const meta = {
  slug: 'burin-copperplate-hatch',
  name: 'Burin copperplate hatch',
  group: 'Canvas & Shader Surfaces',
  blurb: 'An engraved plate computed per pixel: three burin passes cut into a luminance field, each biting only where the plate is dark. The pointer burnishes the surface; the angle buttons re-cut the plate.',
  hint: 'move to burnish · 1 2 3 change the burin angle'
};

const html = `
<div class="fx-bu" data-root>
  <canvas class="fx-bu__plate" data-plate aria-hidden="true"></canvas>
  <span class="fx-bu__burnish" data-burnish aria-hidden="true"></span>
  <span class="fx-bu__grain" aria-hidden="true"></span>
  <span class="fx-bu__rule" aria-hidden="true"></span>
  <span class="fx-bu__wipe" data-wipe aria-hidden="true"></span>

  <div class="fx-bu__hud" aria-hidden="true">
    <span class="fx-bu__tag"><i></i>BURIN · THREE PASSES</span>
    <span class="fx-bu__read" data-read>ANGLE 0° · 96 LPPI</span>
  </div>

  <p class="fx-bu__credit" aria-hidden="true">LUMIÈRE ATELIER · <b>TRAIT</b> · PLATE III</p>

  <div class="fx-bu__bar">
    <button class="fx-bu__angle" type="button" data-angle="0" aria-pressed="true">0°</button>
    <button class="fx-bu__angle" type="button" data-angle="45" aria-pressed="false">45°</button>
    <button class="fx-bu__angle" type="button" data-angle="90" aria-pressed="false">90°</button>
    <button class="fx-bu__proof" type="button" data-proof>Pull proof</button>
  </div>

  <div class="fx-bu__focus" data-stage tabindex="0" role="application" aria-label="An engraved portrait plate. Move the pointer or arrow keys to burnish it; keys 1, 2 and 3 re-cut the burin angle; P pulls a fresh proof."></div>
  <p class="fx-bu__hint">MOVE TO BURNISH · ARROWS NUDGE · 1 2 3 RE-CUT · P PULL A PROOF</p>
</div>
`;

const css = `
.fx-bu{position:relative;width:100%;height:100%;overflow:hidden;background:#08080A;color:#F4F4F5;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;isolation:isolate}
.fx-bu,.fx-bu *,.fx-bu *::before,.fx-bu *::after{box-sizing:border-box}
.fx-bu__plate{position:absolute;inset:0;display:block;width:100%;height:100%}
.fx-bu__burnish{position:absolute;left:0;top:0;width:190px;height:190px;margin:-95px 0 0 -95px;
  border-radius:50%;pointer-events:none;z-index:2;mix-blend-mode:screen;opacity:.5;
  background:radial-gradient(closest-side,rgba(240,252,255,.55),rgba(34,211,238,.22) 44%,rgba(168,85,247,.1) 68%,transparent 100%);
  filter:blur(7px);transition:opacity .3s,transform .1s linear;will-change:transform}
.fx-bu__burnish.is-on{opacity:.9}
.fx-bu__grain{position:absolute;inset:0;pointer-events:none;z-index:3;mix-blend-mode:overlay;opacity:.5;
  background-image:radial-gradient(rgba(255,255,255,.5) .5px,transparent .5px),
    radial-gradient(rgba(0,0,0,.55) .5px,transparent .5px);
  background-size:3px 3px,4px 4px;background-position:0 0,1px 2px}
.fx-bu__rule{position:absolute;inset:13px;border:1px solid rgba(244,244,245,.1);pointer-events:none;z-index:4}
.fx-bu__wipe{position:absolute;inset:0;z-index:5;pointer-events:none;background:#08080A;
  transform-origin:50% 100%;transform:scaleY(0)}
.fx-bu__wipe.is-pulling{animation:fx-bu-pull .95s cubic-bezier(.65,0,.35,1) both}
@keyframes fx-bu-pull{
  0%{transform:scaleY(1)}
  100%{transform:scaleY(0)}
}
.fx-bu__hud{position:absolute;left:18px;right:18px;top:16px;display:flex;align-items:baseline;
  justify-content:space-between;gap:10px;pointer-events:none;z-index:6}
.fx-bu__tag,.fx-bu__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.16em;text-transform:uppercase}
.fx-bu__tag{display:inline-flex;align-items:center;gap:6px;color:#A1A1AA}
.fx-bu__tag i{width:5px;height:5px;border-radius:50%;background:#A855F7;box-shadow:0 0 7px #A855F7}
.fx-bu__read{color:#22D3EE;font-variant-numeric:tabular-nums}
.fx-bu__credit{position:absolute;left:22px;bottom:48px;margin:0;z-index:6;pointer-events:none;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7.5px;letter-spacing:.24em;
  text-transform:uppercase;color:rgba(244,244,245,.46)}
.fx-bu__credit b{color:#F4F4F5;font-weight:500}
.fx-bu__bar{position:absolute;right:18px;bottom:14px;z-index:7;display:flex;align-items:center;gap:6px}
.fx-bu__angle{appearance:none;border:1px solid rgba(244,244,245,.16);background:rgba(17,17,20,.7);
  color:#A1A1AA;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:9px;
  letter-spacing:.08em;padding:5px 8px;border-radius:2px;cursor:pointer;
  transition:color .2s,border-color .2s,background .2s,transform .16s}
.fx-bu__angle:hover{color:#F4F4F5;border-color:rgba(244,244,245,.34)}
.fx-bu__angle:active{transform:scale(.94)}
.fx-bu__angle[aria-pressed="true"]{color:#04181C;background:#22D3EE;border-color:#22D3EE;font-weight:600}
.fx-bu__proof{appearance:none;border:1px solid rgba(168,85,247,.6);background:rgba(168,85,247,.14);
  color:#EDE9FE;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:9px;
  letter-spacing:.12em;text-transform:uppercase;padding:5px 10px;border-radius:2px;cursor:pointer;
  transition:background .2s,border-color .2s,transform .16s}
.fx-bu__proof:hover{background:rgba(168,85,247,.28);border-color:#A855F7}
.fx-bu__proof:active{transform:scale(.96)}
.fx-bu__focus{position:absolute;inset:0;z-index:1;outline:none;cursor:crosshair}
.fx-bu__focus:focus-visible{outline:2px solid #A855F7;outline-offset:-6px}
.fx-bu__hint{position:absolute;left:18px;right:18px;bottom:28px;margin:0;text-align:left;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#52525B;pointer-events:none;z-index:6}
@container (max-width:430px){
  .fx-bu__credit{display:none}
  .fx-bu__hint{bottom:52px}
  .fx-bu__bar{left:16px;right:16px;justify-content:space-between}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#08080A] text-[#F4F4F5] [container-type:inline-size] [isolation:isolate]" data-root>
  <canvas class="fx-bu__plate absolute inset-0 block h-full w-full" data-plate aria-hidden="true"></canvas>
  <span class="fx-bu__burnish pointer-events-none absolute left-0 top-0 z-[2] -ml-[95px] -mt-[95px] h-[190px] w-[190px] rounded-full blur-[7px] [mix-blend-mode:screen] opacity-50" data-burnish aria-hidden="true"></span>
  <span class="fx-bu__grain pointer-events-none absolute inset-0 z-[3] opacity-50 [mix-blend-mode:overlay]" aria-hidden="true"></span>
  <span class="pointer-events-none absolute inset-[13px] z-[4] border border-[#F4F4F51A]" aria-hidden="true"></span>
  <span class="fx-bu__wipe pointer-events-none absolute inset-0 z-[5] bg-[#08080A]" data-wipe aria-hidden="true"></span>

  <div class="fx-bu__hud pointer-events-none absolute inset-x-[18px] top-4 z-[6] flex items-baseline justify-between gap-2.5" aria-hidden="true">
    <span class="fx-bu__tag inline-flex items-center gap-1.5 text-[8px] uppercase tracking-[0.16em] text-[#A1A1AA]"><i class="h-[5px] w-[5px] rounded-full bg-[#A855F7] shadow-[0_0_7px_#A855F7]"></i>BURIN · THREE PASSES</span>
    <span class="fx-bu__read text-[8px] uppercase tracking-[0.16em] text-[#22D3EE] [font-variant-numeric:tabular-nums]" data-read>ANGLE 0° · 96 LPPI</span>
  </div>

  <p class="fx-bu__credit pointer-events-none absolute bottom-12 left-[22px] z-[6] m-0 text-[7.5px] uppercase tracking-[0.24em] text-[#F4F4F575]" aria-hidden="true">LUMIÈRE ATELIER · <b class="font-medium text-[#F4F4F5]">TRAIT</b> · PLATE III</p>

  <div class="fx-bu__bar absolute bottom-3.5 right-[18px] z-[7] flex items-center gap-1.5">
    <button class="fx-bu__angle cursor-pointer appearance-none rounded-sm border border-[#F4F4F529] bg-[#111114B3] px-2 py-1 text-[9px] tracking-[0.08em] text-[#A1A1AA] transition hover:border-[#F4F4F557] hover:text-[#F4F4F5] active:scale-[0.94]" type="button" data-angle="0" aria-pressed="true">0°</button>
    <button class="fx-bu__angle cursor-pointer appearance-none rounded-sm border border-[#F4F4F529] bg-[#111114B3] px-2 py-1 text-[9px] tracking-[0.08em] text-[#A1A1AA] transition hover:border-[#F4F4F557] hover:text-[#F4F4F5] active:scale-[0.94]" type="button" data-angle="45" aria-pressed="false">45°</button>
    <button class="fx-bu__angle cursor-pointer appearance-none rounded-sm border border-[#F4F4F529] bg-[#111114B3] px-2 py-1 text-[9px] tracking-[0.08em] text-[#A1A1AA] transition hover:border-[#F4F4F557] hover:text-[#F4F4F5] active:scale-[0.94]" type="button" data-angle="90" aria-pressed="false">90°</button>
    <button class="fx-bu__proof cursor-pointer appearance-none rounded-sm border border-[#A855F799] bg-[#A855F724] px-2.5 py-1 text-[9px] uppercase tracking-[0.12em] text-[#EDE9FE] transition hover:border-[#A855F7] hover:bg-[#A855F747] active:scale-[0.96]" type="button" data-proof>Pull proof</button>
  </div>

  <div class="fx-bu__focus absolute inset-0 z-[1] cursor-crosshair outline-none" data-stage tabindex="0" role="application" aria-label="An engraved portrait plate. Move the pointer or arrow keys to burnish it; keys 1, 2 and 3 re-cut the burin angle; P pulls a fresh proof."></div>
  <p class="fx-bu__hint pointer-events-none absolute inset-x-[18px] bottom-7 z-[6] m-0 text-[7px] tracking-[0.18em] text-[#52525B]">MOVE TO BURNISH · ARROWS NUDGE · 1 2 3 RE-CUT · P PULL A PROOF</p>
</div>
`;

const twCss = `
.fx-bu__wipe.is-pulling{animation:fx-bu-pull 0.95s cubic-bezier(0.65,0,0.35,1) both}
@keyframes fx-bu-pull{0%{transform:scaleY(1)}100%{transform:scaleY(0)}}
.fx-bu__burnish{background:radial-gradient(closest-side,rgba(240,252,255,0.55),rgba(34,211,238,0.22)_44%,rgba(168,85,247,0.1)_68%,transparent_100%)}
.fx-bu__burnish.is-on{opacity:0.9}
.fx-bu__grain{background-image:radial-gradient(rgba(255,255,255,0.5)_0.5px,transparent_0.5px),radial-gradient(rgba(0,0,0,0.55)_0.5px,transparent_0.5px);background-size:3px_3px,4px_4px;background-position:0_0,1px_2px}
.fx-bu__angle[aria-pressed="true"]{color:#04181C;background:#22D3EE;border-color:#22D3EE;font-weight:600}
.fx-bu__focus:focus-visible{outline:2px solid #A855F7;outline-offset:-6px}
`;

function setup(root) {
  const canvas = root.querySelector('[data-plate]');
  const stage = root.querySelector('[data-stage]');
  const burnish = root.querySelector('[data-burnish]');
  const wipe = root.querySelector('[data-wipe]');
  const read = root.querySelector('[data-read]');
  const proof = root.querySelector('[data-proof]');
  const angleButtons = Array.prototype.slice.call(root.querySelectorAll('[data-angle]'));
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = canvas.getContext('2d', { willReadFrequently: false });

  let angle = 0;
  let bx = 0.56;
  let by = 0.4;
  let tx = 0.56;
  let ty = 0.4;
  let raf = 0;

  function soft(u, v, cx, cy, rx, ry, tilt) {
    const c = Math.cos(tilt);
    const s = Math.sin(tilt);
    const dx = (u - cx) / rx;
    const dy = (v - cy) / ry;
    const x = dx * c - dy * s;
    const y = dx * s + dy * c;
    const d = x * x + y * y;
    if (d >= 1) return 0;
    return Math.pow(1 - d, 0.55);
  }

  function lum(u, v) {
    const hair = soft(u, v, 0.5, 0.26, 0.168, 0.15, -0.06);
    const head = soft(u, v, 0.5, 0.37, 0.135, 0.17, -0.08);
    const neck = soft(u, v, 0.5, 0.59, 0.062, 0.1, 0.02) * 0.98;
    const torso = soft(u, v, 0.5, 1.03, 0.46, 0.32, 0);
    const shape = Math.max(hair * 0.96, head, neck, torso);
    const bg = 0.76;
    if (shape < 0.03) return bg;
    const light = 0.6 - (u - 0.47) * 1.28 - (v - 0.4) * 0.78;
    const lit = Math.max(0.04, Math.min(1, 0.12 + light * 0.94));
    const val = bg * (1 - shape) + lit * shape;
    return Math.max(0.04, Math.min(1, val));
  }

  function cut() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.round((root.clientWidth || 660) * dpr);
    const h = Math.round((root.clientHeight || 432) * dpr);
    if (w < 8 || h < 8) return;
    canvas.width = w;
    canvas.height = h;
    const img = ctx.createImageData(w, h);
    const data = img.data;
    const rad = (angle * Math.PI) / 180;
    const a1 = rad;
    const a2 = rad + Math.PI / 3;
    const a3 = rad + Math.PI / 2;
    const freq = 104;
    for (let y = 0; y < h; y += 1) {
      const v = y / h;
      for (let x = 0; x < w; x += 1) {
        const u = x / w;
        const l = lum(u, v);
        const dark = 1 - l;
        let ink = 0;
        if (dark > 0.2) {
          const c1 = (u * Math.cos(a1) + v * Math.sin(a1)) * 0.82 + 0.002 * Math.sin(v * 90);
          const s1 = Math.abs(Math.sin(Math.PI * c1 * freq));
          const l1 = Math.pow(1 - s1, 7) * Math.min(1, (dark - 0.19) / 0.16);
          ink = l1 > ink ? l1 : ink;
        }
        if (dark > 0.44) {
          const c2 = (u * Math.cos(a2) + v * Math.sin(a2)) * 0.82 + 0.003 * Math.sin(u * 70);
          const s2 = Math.abs(Math.sin(Math.PI * c2 * freq * 1.03 + 1.7));
          const l2 = Math.pow(1 - s2, 7) * Math.min(1, (dark - 0.42) / 0.16);
          ink = l2 > ink ? l2 : ink;
        }
        if (dark > 0.66) {
          const c3 = (u * Math.cos(a3) + v * Math.sin(a3)) * 0.82;
          const s3 = Math.abs(Math.sin(Math.PI * c3 * freq * 1.11 + 3.1));
          const l3 = Math.pow(1 - s3, 6) * Math.min(1, (dark - 0.63) / 0.18);
          ink = l3 > ink ? l3 : ink;
        }
        const edge = Math.min(1, Math.max(0, 1 - Math.abs(l - 0.5) * 0.4));
        const i4 = (y * w + x) * 4;
        const glow = ink * ink;
        data[i4] = 9 + l * 22 + ink * 46 + glow * 118 + edge * 4;
        data[i4 + 1] = 9 + l * 24 + ink * 96 + glow * 166 + edge * 3;
        data[i4 + 2] = 12 + l * 28 + ink * 134 + glow * 176;
        data[i4 + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    const gradient = ctx.createLinearGradient(0, 0, 0, h);
    gradient.addColorStop(0, 'rgba(9,9,11,.35)');
    gradient.addColorStop(0.4, 'rgba(9,9,11,0)');
    gradient.addColorStop(1, 'rgba(9,9,11,.72)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);
    read.textContent = 'ANGLE ' + angle + '° · ' + (angle === 45 ? 74 : 96) + ' LPPI';
  }

  function paint() {
    const rect = root.getBoundingClientRect();
    const x = bx * rect.width;
    const y = by * rect.height;
    burnish.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
  }

  function pull() {
    wipe.classList.remove('is-pulling');
    void wipe.offsetWidth;
    wipe.classList.add('is-pulling');
  }

  function setAngle(value) {
    angle = value;
    angleButtons.forEach((button) => {
      button.setAttribute('aria-pressed', Number(button.dataset.angle) === value ? 'true' : 'false');
    });
    cut();
    if (!reduce) pull();
  }

  angleButtons.forEach((button) => {
    button.addEventListener('click', () => setAngle(Number(button.dataset.angle)), { signal });
  });
  proof.addEventListener('click', pull, { signal });

  root.addEventListener('pointermove', (event) => {
    const rect = root.getBoundingClientRect();
    tx = Math.max(0, Math.min(1, (event.clientX - rect.left) / Math.max(1, rect.width)));
    ty = Math.max(0, Math.min(1, (event.clientY - rect.top) / Math.max(1, rect.height)));
    burnish.classList.add('is-on');
  }, { signal });
  root.addEventListener('pointerleave', () => burnish.classList.remove('is-on'), { signal });

  stage.addEventListener('keydown', (event) => {
    const stepSize = event.shiftKey ? 0.08 : 0.025;
    let used = true;
    if (event.key === 'ArrowLeft') tx -= stepSize;
    else if (event.key === 'ArrowRight') tx += stepSize;
    else if (event.key === 'ArrowUp') ty -= stepSize;
    else if (event.key === 'ArrowDown') ty += stepSize;
    else if (event.key === '1') setAngle(0);
    else if (event.key === '2') setAngle(45);
    else if (event.key === '3') setAngle(90);
    else if (event.key === 'p' || event.key === 'P') pull();
    else used = false;
    if (!used) return;
    event.preventDefault();
    tx = Math.max(0, Math.min(1, tx));
    ty = Math.max(0, Math.min(1, ty));
    bx = tx;
    by = ty;
    burnish.classList.add('is-on');
    paint();
  }, { signal });

  function tick() {
    bx += (tx - bx) * 0.2;
    by += (ty - by) * 0.2;
    paint();
    raf = window.requestAnimationFrame(tick);
  }

  if (window.ResizeObserver) {
    const ro = new window.ResizeObserver(cut);
    ro.observe(root);
    signal.addEventListener('abort', () => ro.disconnect());
  } else {
    window.addEventListener('resize', cut, { signal });
  }

  cut();
  paint();
  if (!reduce) pull();
  raf = window.requestAnimationFrame(tick);
  signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-bu',
  componentName: 'BurinCopperplate'
});

export const mount = component.mount;
export const code = component.code;
export default component;
