import { define } from '../_kit.js';

/* 23 — Duster chalk clear
   A chalkboard note field with a Clear button that wipes the writing behind
   a soft horizontal chalk-dust sweep. On clear, a rAF-driven front travels
   left to right: the text is clipped behind the front, the field empties as
   the front passes the midpoint and ~160 dust motes are thrown off the
   eraser with a soft bright band. Rewrite refills the sample; typing works. */

export const meta = {
  slug: 'duster-chalk-clear',
  name: 'Duster chalk clear',
  group: 'Inputs, Toggles & Micro-Flows',
  blurb: 'A chalkboard note field whose Clear button wipes the writing behind a soft horizontal chalk-dust sweep. A rAF-driven front travels left to right — the text clips behind it, the field empties as the front crosses the midpoint and a trail of chalk motes and a bright band follow the eraser. Rewrite refills the sample line, typing stays live, and the readout tracks characters and sweeps.',
  hint: 'press Clear field to sweep the chalk away · type your own note · Rewrite restores the sample'
};

const SAMPLE = 'Check the kiln at 812 °C — shelf 2, lid cracked.';

const html = `
<div class="fx-dcc__inner" data-root>
  <div class="fx-dcc__card">
    <div class="fx-dcc__head">
      <div>
        <p class="fx-dcc__kicker">STUDIO BOARD · LOWER SHELF</p>
        <h3 class="fx-dcc__title">Chalk note</h3>
      </div>
      <span class="fx-dcc__read" data-read>CHARS 44 · SWEEPS 0</span>
    </div>

    <div class="fx-dcc__field" data-field>
      <textarea class="fx-dcc__input" data-input rows="3" spellcheck="false" aria-label="Chalk note text" placeholder="Write a note…">${SAMPLE}</textarea>
      <canvas class="fx-dcc__canvas" data-canvas aria-hidden="true"></canvas>
    </div>

    <div class="fx-dcc__foot">
      <button class="fx-dcc__btn fx-dcc__btn--clear" type="button" data-clear>Clear field</button>
      <button class="fx-dcc__btn" type="button" data-rewrite>Rewrite</button>
      <span class="fx-dcc__hint">SWEEP 560 MS · DUST THROWS OFF THE ERASER</span>
    </div>
  </div>
</div>
`;

const css = `
.fx-dcc{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-dcc,.fx-dcc *,.fx-dcc *::before,.fx-dcc *::after{box-sizing:border-box}
.fx-dcc__inner{position:absolute;inset:0;overflow:hidden;display:flex;align-items:center;justify-content:center;padding:16px;background:radial-gradient(90% 85% at 50% 34%,#15122A 0%,#08090C 58%,#05060A 100%)}
.fx-dcc__card{display:flex;flex-direction:column;gap:12px;width:min(100%,440px);padding:18px 18px 14px;border-radius:24px;border:1px solid rgba(244,244,241,.14);background:linear-gradient(170deg,rgba(24,21,42,.94),rgba(10,10,16,.97));box-shadow:inset 0 1px 0 rgba(255,255,255,.09),0 24px 50px rgba(0,0,0,.48)}
.fx-dcc__head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
.fx-dcc__kicker{margin:0 0 4px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.4px;letter-spacing:.16em;color:#A78BFA}
.fx-dcc__title{margin:0;font-size:21px;font-weight:600;letter-spacing:-.04em;line-height:1.05;color:#F4F4F1}
.fx-dcc__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.2px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap;padding-top:3px}
.fx-dcc__field{position:relative;border-radius:16px;overflow:hidden;border:1px solid rgba(244,244,241,.14);background-color:#14171C;background-image:radial-gradient(120% 90% at 12% 8%,rgba(255,255,255,.07),transparent 52%),repeating-linear-gradient(0deg,rgba(255,255,255,.022) 0 1px,transparent 1px 26px),linear-gradient(170deg,#1B2027,#12161B);box-shadow:inset 0 2px 10px rgba(0,0,0,.55)}
.fx-dcc__input{display:block;width:100%;height:112px;padding:14px 15px;border:0;background:transparent;color:#ECEADF;font-family:inherit;font-size:15.5px;font-weight:500;line-height:1.55;letter-spacing:-.005em;resize:none;outline:none;caret-color:#A3E635;text-shadow:0 0 1px rgba(255,255,255,.35),0 1px 0 rgba(0,0,0,.4)}
.fx-dcc__input::placeholder{color:rgba(236,234,223,.34)}
.fx-dcc__input:focus-visible{box-shadow:inset 0 0 0 2px rgba(163,230,53,.55);border-radius:14px}
.fx-dcc__field.is-wiping .fx-dcc__input{clip-path:inset(0 0 0 calc(var(--sweep, 0) * 100%))}
.fx-dcc__canvas{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
.fx-dcc__foot{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.fx-dcc__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(244,244,241,.05);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-dcc__btn:active{transform:scale(.95)}
.fx-dcc__btn--clear{border-color:rgba(163,230,53,.38);background:rgba(163,230,53,.1);color:#ECFCCB}
.fx-dcc__btn:focus-visible{outline:2px solid #A3E635;outline-offset:3px}
@media (hover:hover){
  .fx-dcc__btn:hover{transform:translateY(-2px);border-color:rgba(167,139,250,.55);background:rgba(167,139,250,.14);color:#F4F4F1}
  .fx-dcc__btn--clear:hover{border-color:transparent;background:#A3E635;color:#14200A;box-shadow:0 10px 22px rgba(163,230,53,.24)}
}
.fx-dcc__hint{margin-left:auto;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.6);text-align:right}
@container (max-width:410px){
  .fx-dcc__inner{padding:8px}
  .fx-dcc__card{padding:14px 12px 11px;border-radius:20px}
  .fx-dcc__title{font-size:18px}
  .fx-dcc__input{height:104px;font-size:14px;padding:12px}
  .fx-dcc__read,.fx-dcc__hint{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-dcc__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-dcc__inner absolute inset-0 flex items-center justify-center overflow-hidden p-4" data-root>
  <div class="fx-dcc__card flex w-[min(100%,440px)] flex-col gap-3 rounded-3xl px-[18px] pb-3.5 pt-[18px]">
    <div class="fx-dcc__head flex items-start justify-between gap-2.5">
      <div>
        <p class="fx-dcc__kicker m-0 mb-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.4px] tracking-[0.16em]">STUDIO BOARD · LOWER SHELF</p>
        <h3 class="fx-dcc__title m-0 text-[21px] font-semibold" data-name>Chalk note</h3>
      </div>
      <span class="fx-dcc__read whitespace-nowrap pt-0.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.2px] tracking-[0.08em]" data-read>CHARS 44 · SWEEPS 0</span>
    </div>

    <div class="fx-dcc__field relative overflow-hidden rounded-2xl" data-field>
      <textarea class="fx-dcc__input block h-28 w-full resize-none px-[15px] py-3.5 font-medium" data-input rows="3" spellcheck="false" aria-label="Chalk note text" placeholder="Write a note…">${SAMPLE}</textarea>
      <canvas class="fx-dcc__canvas pointer-events-none absolute inset-0 block h-full w-full" data-canvas aria-hidden="true"></canvas>
    </div>

    <div class="fx-dcc__foot flex flex-wrap items-center gap-2">
      <button class="fx-dcc__btn fx-dcc__btn--clear inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-clear>Clear field</button>
      <button class="fx-dcc__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-rewrite>Rewrite</button>
      <span class="fx-dcc__hint ml-auto text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">SWEEP 560 MS · DUST THROWS OFF THE ERASER</span>
    </div>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const field = root.querySelector('[data-field]');
  const input = root.querySelector('[data-input]');
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const clearBtn = root.querySelector('[data-clear]');
  const rewriteBtn = root.querySelector('[data-rewrite]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');
  const SAMPLE = 'Check the kiln at 812 °C — shelf 2, lid cracked.';

  let W = 1, H = 1, dpr = 1;
  let sweeps = 0;
  let sweeping = false;
  let sweepStart = 0;
  let raf = 0, alive = true;
  let motes = [];

  const DURATION = 560;

  function measure() {
    const cr = field.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(40, cr.width);
    H = Math.max(40, cr.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function paintRead() {
    readEl.textContent = 'CHARS ' + input.value.length + ' · SWEEPS ' + sweeps;
  }

  function frame(now) {
    raf = 0;
    if (!alive) return;
    const p = Math.max(0, Math.min(1, (now - sweepStart) / DURATION));
    field.style.setProperty('--sweep', p.toFixed(3));

    const frontX = p * W;
    const mid = 1 - Math.abs(p - 0.5) * 2;
    const band = Math.max(0, mid);

    /* emit dust near the eraser front */
    const emit = Math.round(7 * (0.4 + band));
    for (let i = 0; i < emit; i += 1) {
      motes.push({
        x: frontX + (Math.random() - 0.5) * 26,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 230 - 40,
        vy: (Math.random() - 0.55) * 120,
        life: 0.5 + Math.random() * 0.5,
        max: 1,
        r: 0.8 + Math.random() * 2.4
      });
    }

    ctx.clearRect(0, 0, W, H);

    /* bright eraser band */
    if (band > 0.01) {
      const g = ctx.createLinearGradient(frontX - 34, 0, frontX + 34, 0);
      g.addColorStop(0, 'rgba(244,244,241,0)');
      g.addColorStop(0.5, 'rgba(244,244,241,' + (0.32 * band).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(244,244,241,0)');
      ctx.fillStyle = g;
      ctx.fillRect(frontX - 34, 0, 68, H);
    }

    /* chalk dust motes */
    ctx.globalCompositeOperation = 'lighter';
    for (let i = motes.length - 1; i >= 0; i -= 1) {
      const m = motes[i];
      m.x += m.vx * 0.016;
      m.y += m.vy * 0.016;
      m.vy += 60 * 0.016;
      m.life -= 0.026;
      if (m.life <= 0) { motes.splice(i, 1); continue; }
      const a = Math.max(0, m.life) * 0.62;
      ctx.fillStyle = 'rgba(244,244,241,' + a.toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r * (0.5 + m.life), 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(167,139,250,' + (a * 0.5).toFixed(3) + ')';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(m.x - m.vx * 0.022, m.y - m.vy * 0.022);
      ctx.stroke();
    }
    ctx.globalCompositeOperation = 'source-over';

    /* clear the field as the front passes the midpoint */
    if (p >= 0.5 && input.value) input.value = '';

    if (p >= 1) {
      sweeping = false;
      field.classList.remove('is-wiping');
      field.style.removeProperty('--sweep');
      ctx.clearRect(0, 0, W, H);
      motes = [];
      paintRead();
      return;
    }
    raf = window.requestAnimationFrame(frame);
  }

  function startSweep() {
    if (sweeping) return;
    sweeps += 1;
    if (reduce) {
      input.value = '';
      paintRead();
      return;
    }
    measure();
    sweeping = true;
    sweepStart = 0;
    field.classList.add('is-wiping');
    field.style.setProperty('--sweep', '0');
    motes = [];
    paintRead();
    raf = window.requestAnimationFrame(function (now) { sweepStart = now; raf = window.requestAnimationFrame(frame); });
  }

  function onClear() {
    if (!input.value) {
      /* still perform the sweep so the board is wiped clean */
    }
    startSweep();
  }
  function onRewrite() {
    if (sweeping) return;
    input.value = SAMPLE;
    paintRead();
  }
  function onInput() { paintRead(); }

  clearBtn.addEventListener('click', onClear);
  rewriteBtn.addEventListener('click', onRewrite);
  input.addEventListener('input', onInput);

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(field); }
  else window.addEventListener('resize', measure);

  measure();
  paintRead();

  return function () {
    alive = false;
    if (raf) window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
    clearBtn.removeEventListener('click', onClear);
    rewriteBtn.removeEventListener('click', onRewrite);
    input.removeEventListener('input', onInput);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-dcc',
  componentName: 'DusterChalkClear'
});

export const mount = component.mount;
export const code = component.code;
export default component;
