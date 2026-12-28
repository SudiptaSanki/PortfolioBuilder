import { define } from '../_kit.js';

/* 23 — Cosign wax seal
   An ink signature strip on a memo card. Draw with a pointer (or press
   Use sample to watch a cursive line sign itself), then press the wax
   seal button to stamp an embossed bronze medallion onto the corner
   with a squashing press. Clear wipes the ink and lifts the seal. */

export const meta = {
  slug: 'cosign-wax-seal',
  name: 'Cosign wax seal',
  group: 'Surface & Signature Controls',
  blurb: 'An interactive ink signature strip on a memo card. Draw with a pointer and the ink line follows smoothly; Use sample signs a cursive line by itself, and the wax seal button stamps an embossed bronze medallion onto the corner with a squashing press and a ring pulse. Clear wipes the ink and lifts the seal.',
  hint: 'draw your signature on the strip · Use sample signs for you · Press seal stamps the wax medallion'
};

const html = `
<div class="fx-cws__inner" data-root>
  <div class="fx-cws__hud">
    <span class="fx-cws__tag"><i aria-hidden="true"></i>COSIGN · WAX SEAL</span>
    <span class="fx-cws__read" data-read>INK 0 PTS · UNSEALED</span>
  </div>

  <div class="fx-cws__center">
    <div class="fx-cws__doc">
      <p class="fx-cws__kicker">MEMO OF UNDERSTANDING · 24 DEC</p>
      <p class="fx-cws__copy">Both parties agree to keep the glass warm, the copy short and the tide table honest.</p>

      <div class="fx-cws__sign" data-sign>
        <canvas class="fx-cws__canvas" data-canvas aria-label="Signature strip — draw with the pointer"></canvas>
        <span class="fx-cws__baseline" aria-hidden="true"></span>
        <span class="fx-cws__placeholder" data-placeholder>Sign here</span>

        <button class="fx-cws__seal" type="button" data-seal aria-pressed="false" aria-label="Press wax seal on the signature">
          <span class="fx-cws__wax" aria-hidden="true">
            <svg viewBox="0 0 48 48" width="36" height="36" fill="none">
              <circle cx="24" cy="24" r="19" stroke="currentColor" stroke-width="2" />
              <path d="M24 10l3.4 8.2 8.8.7-6.7 5.7 2 8.6L24 28.4 16.5 33.2l2-8.6-6.7-5.7 8.8-.7z" fill="currentColor" />
            </svg>
          </span>
          <span class="fx-cws__ring" aria-hidden="true"></span>
        </button>
      </div>

      <p class="fx-cws__sealed" data-sealed>Sealed · Cosign 24 · 24 Dec 2026</p>
    </div>

    <div class="fx-cws__row">
      <button class="fx-cws__btn" type="button" data-sample>Use sample</button>
      <button class="fx-cws__btn" type="button" data-clear>Clear</button>
    </div>
  </div>

  <p class="fx-cws__hint">CANVAS POINTER INK · SAMPLE PATH 148 POINTS · SEAL PRESS 0.5 S</p>
</div>
`;

const css = `
.fx-cws{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-cws,.fx-cws *,.fx-cws *::before,.fx-cws *::after{box-sizing:border-box}
.fx-cws__inner{position:absolute;inset:0;overflow:hidden;display:grid;place-items:center;background:radial-gradient(80% 70% at 50% 34%,#151A24 0%,#080B10 58%,#050608 100%)}
.fx-cws__hud{position:absolute;left:14px;right:14px;top:13px;z-index:6;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-cws__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(245,158,11,.36);background:rgba(8,9,12,.68);color:#F59E0B;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap}
.fx-cws__tag i{width:5px;height:5px;border-radius:50%;background:#F59E0B;box-shadow:0 0 9px #F59E0B}
.fx-cws__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#B8B0A2;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-cws__center{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;gap:14px;width:100%;padding:48px 16px 32px}
.fx-cws__doc{position:relative;width:min(92%,392px);padding:18px 20px 16px;border-radius:20px;border:1px solid rgba(244,244,241,.16);background:linear-gradient(168deg,#F2EFE6 0%,#E4E0D4 100%);color:#14171D;box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 22px 44px rgba(0,0,0,.5)}
.fx-cws__kicker{margin:0 0 6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.16em;color:#B45309}
.fx-cws__copy{margin:0 0 12px;font-size:11.5px;line-height:1.5;color:#3B4150;max-width:40ch;text-wrap:pretty}
.fx-cws__sign{position:relative;height:112px;border-radius:12px;border:1px solid rgba(20,23,29,.14);background:linear-gradient(180deg,rgba(255,255,255,.42),rgba(255,255,255,.14));overflow:visible}
.fx-cws__canvas{position:absolute;inset:0;width:100%;height:100%;display:block;border-radius:12px;cursor:crosshair;touch-action:none}
.fx-cws__baseline{position:absolute;left:14px;right:78px;bottom:22px;height:1px;background:repeating-linear-gradient(90deg,rgba(20,23,29,.34) 0 6px,transparent 6px 12px);pointer-events:none}
.fx-cws__placeholder{position:absolute;left:16px;bottom:28px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:rgba(20,23,29,.36);pointer-events:none;transition:opacity .25s}
.fx-cws__sign.has-ink .fx-cws__placeholder{opacity:0}
.fx-cws__seal{appearance:none;position:absolute;right:6px;bottom:2px;width:72px;height:72px;padding:0;border:0;border-radius:50%;background:transparent;cursor:pointer;outline:none;z-index:4;touch-action:manipulation}
.fx-cws__wax{position:absolute;inset:0;display:grid;place-items:center;border-radius:50%;border:1.6px dashed rgba(20,23,29,.36);color:rgba(20,23,29,.32);background:rgba(255,255,255,.22);transition:transform .3s cubic-bezier(.2,1.5,.4,1),border-color .25s,color .25s,background .25s}
.fx-cws__seal[aria-pressed="true"] .fx-cws__wax{border:1px solid rgba(255,236,190,.5);color:#3A1F04;background:radial-gradient(circle at 34% 28%,#FFE3A6 0%,#F5B942 22%,#D2871E 46%,#99550D 70%,#5C3207 100%);box-shadow:inset 0 2px 3px rgba(255,255,255,.6),inset 0 -6px 10px rgba(0,0,0,.45),0 10px 18px rgba(0,0,0,.4),0 0 0 4px rgba(245,158,11,.16);transform:rotate(-9deg) scale(1)}
.fx-cws__seal[aria-pressed="true"] .fx-cws__wax::before{content:"";position:absolute;inset:7px;border-radius:50%;border:1.5px dotted rgba(58,31,4,.5);pointer-events:none}
.fx-cws__seal.is-stamping .fx-cws__wax{animation:fx-cws-press .5s cubic-bezier(.3,1.5,.5,1)}
@keyframes fx-cws-press{
  0%{transform:rotate(-22deg) scale(1.6);opacity:.4}
  55%{transform:rotate(-6deg) scale(.9);opacity:1}
  78%{transform:rotate(-10deg) scale(1.05)}
  100%{transform:rotate(-9deg) scale(1)}
}
.fx-cws__ring{position:absolute;inset:-2px;border-radius:50%;border:2px solid rgba(245,158,11,.7);opacity:0;pointer-events:none}
.fx-cws__seal.is-stamping .fx-cws__ring{animation:fx-cws-ring .58s cubic-bezier(.2,.8,.3,1)}
@keyframes fx-cws-ring{
  0%{opacity:.9;transform:scale(.9)}
  100%{opacity:0;transform:scale(1.55)}
}
.fx-cws__seal:active .fx-cws__wax{transform:rotate(-9deg) scale(.94)}
.fx-cws__seal:focus-visible .fx-cws__wax{outline:2px solid #22D3EE;outline-offset:3px}
@media (hover:hover){
  .fx-cws__seal:hover .fx-cws__wax{transform:rotate(-6deg) scale(1.06);border-color:rgba(180,83,9,.72);color:rgba(120,53,15,.6)}
  .fx-cws__seal[aria-pressed="true"]:hover .fx-cws__wax{transform:rotate(-6deg) scale(1.07);filter:brightness(1.06)}
  .fx-cws__seal:active:hover .fx-cws__wax{transform:rotate(-9deg) scale(.94)}
}
.fx-cws__sealed{margin:6px 0 0;min-height:1.2em;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.14em;text-transform:uppercase;color:#B45309;opacity:0;transition:opacity .3s}
.fx-cws__doc.is-sealed .fx-cws__sealed{opacity:1}
.fx-cws__row{display:flex;align-items:center;gap:8px}
.fx-cws__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 18px;border-radius:999px;border:1px solid rgba(244,244,241,.22);background:rgba(12,16,22,.84);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;cursor:pointer;outline:none;touch-action:manipulation;transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s}
.fx-cws__btn:active{transform:scale(.95)}
.fx-cws__btn[data-sample]{border-color:rgba(34,211,238,.5);background:rgba(12,36,46,.8);color:#A5F3FC}
.fx-cws__btn:focus-visible{outline:2px solid #22D3EE;outline-offset:3px}
@media (hover:hover){
  .fx-cws__btn:hover{transform:translateY(-2px);border-color:rgba(34,211,238,.6);background:rgba(18,32,42,.94);color:#F4F4F1}
  .fx-cws__btn[data-sample]:hover{background:#22D3EE;border-color:transparent;color:#06171C}
}
.fx-cws__hint{position:absolute;left:0;right:0;bottom:13px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.4px;letter-spacing:.12em;color:rgba(184,176,162,.6);pointer-events:none}
@container (max-width:440px){
  .fx-cws__hint,.fx-cws__read{display:none}
  .fx-cws__copy{font-size:11px}
  .fx-cws__sign{height:104px}
}
@media (prefers-reduced-motion:reduce){
  .fx-cws__btn,.fx-cws__wax,.fx-cws__placeholder,.fx-cws__sealed{transition:none !important}
  .fx-cws__seal.is-stamping .fx-cws__wax,.fx-cws__seal.is-stamping .fx-cws__ring{animation:none !important}
}
`;

const twHtml = `
<div class="fx-cws__inner absolute inset-0 grid place-items-center overflow-hidden" data-root>
  <div class="fx-cws__hud pointer-events-none absolute inset-x-3.5 top-3 z-[6] flex items-center justify-between gap-2">
    <span class="fx-cws__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>COSIGN · WAX SEAL</span>
    <span class="fx-cws__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>INK 0 PTS · UNSEALED</span>
  </div>

  <div class="fx-cws__center relative z-[3] flex w-full flex-col items-center gap-3.5">
    <div class="fx-cws__doc relative w-[min(92%,392px)] rounded-[20px] px-5 pb-4 pt-[18px]">
      <p class="fx-cws__kicker m-0 mb-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.16em]">MEMO OF UNDERSTANDING · 24 DEC</p>
      <p class="fx-cws__copy m-0 mb-3 max-w-[40ch]">Both parties agree to keep the glass warm, the copy short and the tide table honest.</p>

      <div class="fx-cws__sign relative h-28 rounded-xl" data-sign>
        <canvas class="fx-cws__canvas absolute inset-0 block h-full w-full touch-none rounded-xl" data-canvas aria-label="Signature strip — draw with the pointer"></canvas>
        <span class="fx-cws__baseline pointer-events-none absolute bottom-[22px] left-3.5 right-[78px] h-px" aria-hidden="true"></span>
        <span class="fx-cws__placeholder pointer-events-none absolute bottom-7 left-4 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]" data-placeholder>Sign here</span>

        <button class="fx-cws__seal absolute bottom-0.5 right-1.5 z-[4] size-[72px] cursor-pointer touch-manipulation rounded-full p-0" type="button" data-seal aria-pressed="false" aria-label="Press wax seal on the signature">
          <span class="fx-cws__wax absolute inset-0 grid place-items-center rounded-full" aria-hidden="true">
            <svg viewBox="0 0 48 48" width="36" height="36" fill="none">
              <circle cx="24" cy="24" r="19" stroke="currentColor" stroke-width="2" />
              <path d="M24 10l3.4 8.2 8.8.7-6.7 5.7 2 8.6L24 28.4 16.5 33.2l2-8.6-6.7-5.7 8.8-.7z" fill="currentColor" />
            </svg>
          </span>
          <span class="fx-cws__ring pointer-events-none absolute -inset-0.5 rounded-full" aria-hidden="true"></span>
        </button>
      </div>

      <p class="fx-cws__sealed m-0 mt-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] uppercase tracking-[0.14em]" data-sealed>Sealed · Cosign 24 · 24 Dec 2026</p>
    </div>

    <div class="fx-cws__row flex items-center gap-2">
      <button class="fx-cws__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-sample>Use sample</button>
      <button class="fx-cws__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-clear>Clear</button>
    </div>
  </div>

  <p class="fx-cws__hint pointer-events-none absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.4px] tracking-[0.12em]">CANVAS POINTER INK · SAMPLE PATH 148 POINTS · SEAL PRESS 0.5 S</p>
</div>
`;

const twCss = css;

function setup(root) {
  const doc = root.querySelector('.fx-cws__doc');
  const sign = root.querySelector('[data-sign]');
  const canvas = root.querySelector('[data-canvas]');
  const placeholder = root.querySelector('[data-placeholder]');
  const seal = root.querySelector('[data-seal]');
  const sampleBtn = root.querySelector('[data-sample]');
  const clearBtn = root.querySelector('[data-clear]');
  const readEl = root.querySelector('[data-read]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  let W = 1, H = 1, dpr = 1;
  let inkPts = 0, sealed = false, drawing = false;
  let sampleRaf = 0, sampleTimer = 0, alive = true;
  let lastX = 0, lastY = 0;

  function measure() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(40, r.width);
    H = Math.max(40, r.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }

  function clearCanvas() {
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.restore();
  }

  function paint() {
    sign.classList.toggle('has-ink', inkPts > 0);
    doc.classList.toggle('is-sealed', sealed);
    seal.setAttribute('aria-pressed', sealed ? 'true' : 'false');
    seal.setAttribute('aria-label', sealed ? 'Lift wax seal from the signature' : 'Press wax seal on the signature');
    readEl.textContent = 'INK ' + inkPts + ' PTS · ' + (sealed ? 'SEALED' : 'UNSEALED');
    void placeholder;
  }

  function dot(x, y, size) {
    ctx.fillStyle = 'rgba(16,24,36,.94)';
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }

  function strokeTo(x, y) {
    ctx.strokeStyle = 'rgba(16,24,36,.94)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    const mx = (lastX + x) / 2, my = (lastY + y) / 2;
    ctx.quadraticCurveTo(lastX, lastY, mx, my);
    ctx.stroke();
    lastX = x; lastY = y;
    inkPts += 1;
  }

  function localPoint(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function onDown(e) {
    if (e.button !== undefined && e.button !== 0) return;
    drawing = true;
    const p = localPoint(e);
    lastX = p.x; lastY = p.y;
    dot(p.x, p.y, 1.6);
    inkPts += 1;
    try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    paint();
  }
  function onMove(e) {
    if (!drawing) return;
    const p = localPoint(e);
    strokeTo(p.x, p.y);
    if (inkPts % 6 === 0) paint();
  }
  function onUp(e) {
    if (!drawing) return;
    drawing = false;
    try { canvas.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    paint();
  }

  /* Sample cursive path: a looping line across the strip */
  function samplePoint(t) {
    const x = 18 + t * (W - 110);
    const env = Math.sin(Math.PI * Math.min(1, t * 1.05));
    const y = H * 0.56 + Math.sin(t * Math.PI * 6.2) * H * 0.2 * env + Math.sin(t * Math.PI * 2.2 + 0.6) * H * 0.1 * env - t * H * 0.06;
    return { x: x, y: y };
  }

  function drawSample(animated) {
    window.cancelAnimationFrame(sampleRaf);
    clearCanvas();
    inkPts = 0;
    const total = 148;
    let idx = 1;
    const first = samplePoint(0);
    lastX = first.x; lastY = first.y;
    dot(first.x, first.y, 1.5);
    inkPts = 1;
    const t0 = performance.now();
    const DURATION = 900;

    function step(now) {
      sampleRaf = 0;
      if (!alive) return;
      if (!animated) {
        for (let i = 1; i <= total; i += 1) {
          const p = samplePoint(i / total);
          strokeTo(p.x, p.y);
        }
        paint();
        return;
      }
      /* time-based so slow frames still finish on schedule */
      const elapsed = Math.max(0, (now || performance.now()) - t0);
      const want = Math.min(total, Math.max(1, Math.round((elapsed / DURATION) * total)));
      while (idx < want) {
        idx += 1;
        const p = samplePoint(idx / total);
        strokeTo(p.x, p.y);
      }
      paint();
      if (idx < total) sampleRaf = window.requestAnimationFrame(step);
    }
    if (animated) sampleRaf = window.requestAnimationFrame(step);
    else step(0);
  }

  function doSample() {
    const t0 = performance.now();
    drawSample(!reduce);
    void t0;
  }

  function doClear() {
    window.cancelAnimationFrame(sampleRaf);
    clearCanvas();
    inkPts = 0;
    sealed = false;
    paint();
  }

  function doSeal() {
    sealed = !sealed;
    seal.classList.remove('is-stamping');
    void seal.offsetWidth;
    if (sealed) seal.classList.add('is-stamping');
    paint();
  }

  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);
  sampleBtn.addEventListener('click', doSample);
  clearBtn.addEventListener('click', doClear);
  seal.addEventListener('click', doSeal);

  let ro = null;
  if (window.ResizeObserver) {
    ro = new window.ResizeObserver(function () {
      measure();
      if (inkPts > 0) { /* redraw sample proportionally only for untouched drawings */ clearCanvas(); inkPts = 0; paint(); }
    });
    ro.observe(canvas);
  } else window.addEventListener('resize', measure);

  measure();
  paint();

  return function () {
    alive = false;
    window.cancelAnimationFrame(sampleRaf);
    window.clearTimeout(sampleTimer);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
    canvas.removeEventListener('pointerdown', onDown);
    canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('pointerup', onUp);
    canvas.removeEventListener('pointercancel', onUp);
    sampleBtn.removeEventListener('click', doSample);
    clearBtn.removeEventListener('click', doClear);
    seal.removeEventListener('click', doSeal);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-cws',
  componentName: 'CosignWaxSeal'
});

export const mount = component.mount;
export const code = component.code;
export default component;
