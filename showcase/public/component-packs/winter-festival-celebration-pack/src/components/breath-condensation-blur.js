import { define } from '../_kit.js';

/* 05 — Breath condensation blur
   Hold on the cold window and your breath fogs it: the scene blurs under a
   growing patch of condensation and a line appears in the vapour. Release and it clears. */

export const meta = {
  slug: 'breath-condensation-blur',
  name: 'Breath condensation blur',
  group: 'Snow, Frost & Winter Atmosphere',
  blurb: 'Hold the cold glass and a patch of condensation blooms under your press, blurring the street and revealing a line written in the vapour. Let go and it clears.',
  hint: 'press and hold'
};

const html = `
<div class="wf-bcb__scene" aria-hidden="true">
  <span class="wf-bcb__sky"></span>
  <span class="wf-bcb__hill wf-bcb__hill--far"></span>
  <span class="wf-bcb__hill wf-bcb__hill--near"></span>
  <span class="wf-bcb__stars"></span>
  <span class="wf-bcb__lamp"></span>
  <span class="wf-bcb__frame"></span>
</div>
<div class="wf-bcb__fog" data-fog aria-hidden="true"></div>
<p class="wf-bcb__msg" data-msg aria-hidden="true">cold hands,<br />warm hearts.</p>
<button type="button" class="wf-bcb__pane" data-pane aria-label="Press and hold to fog the glass"></button>
<div class="wf-bcb__hud">
  <span>BREATH / GLASS 05</span>
  <span class="wf-bcb__read" data-read>BREATH 000%</span>
</div>
<p class="wf-bcb__hint" data-hint>PRESS AND HOLD THE GLASS</p>
`;

const css = `
.wf-bcb{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#F0F3F2;
  background:#070C11;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;touch-action:none;
  -webkit-user-select:none;user-select:none}
.wf-bcb *,.wf-bcb *::before,.wf-bcb *::after{box-sizing:border-box}
.wf-bcb__scene{position:absolute;inset:0;overflow:hidden}
.wf-bcb__sky{position:absolute;inset:0;background:
  radial-gradient(120% 80% at 70% 8%,#1B3346 0%,#10202C 42%,#0A141B 72%,#070C11 100%)}
.wf-bcb__hill{position:absolute;left:-6%;right:-6%;bottom:0;background:#0C1A21}
.wf-bcb__hill--far{bottom:18%;height:34%;background:#132733;opacity:.95;box-shadow:inset 0 1px 0 rgba(160,196,208,.22);
  clip-path:polygon(0% 100%,0% 58%,10% 44%,20% 60%,32% 38%,44% 56%,56% 34%,68% 54%,80% 40%,90% 58%,100% 46%,100% 100%)}
.wf-bcb__hill--near{bottom:0;height:32%;
  clip-path:polygon(0% 100%,0% 62%,8% 50%,16% 66%,26% 46%,38% 64%,50% 48%,62% 66%,72% 50%,84% 66%,92% 54%,100% 64%,100% 100%)}
.wf-bcb__stars{position:absolute;inset:0;background-image:radial-gradient(1px 1px at 18% 22%,rgba(226,240,246,.6),transparent),radial-gradient(1.3px 1.3px at 42% 12%,rgba(226,240,246,.5),transparent),radial-gradient(1px 1px at 63% 26%,rgba(226,240,246,.45),transparent),radial-gradient(1px 1px at 84% 16%,rgba(226,240,246,.4),transparent)}
.wf-bcb__lamp{position:absolute;left:14%;bottom:14%;width:52px;height:52px;border-radius:50%;
  background:radial-gradient(circle at 50% 46%,#FFE0A6,#F0B45C 46%,rgba(200,120,40,.25) 72%,transparent 78%);
  filter:blur(6px);opacity:.85}
.wf-bcb__frame{position:absolute;inset:10px;border:1px solid rgba(220,236,240,.14);pointer-events:none}
.wf-bcb__frame::before,.wf-bcb__frame::after{content:'';position:absolute;background:rgba(220,236,240,.1)}
.wf-bcb__frame::before{left:50%;top:0;bottom:0;width:1px}
.wf-bcb__frame::after{top:46%;left:0;right:0;height:1px}
.wf-bcb__fog{position:absolute;inset:0;opacity:0;pointer-events:none;
  background:
    radial-gradient(58% 64% at 52% 55%,rgba(240,248,250,.98) 0%,rgba(226,240,244,.9) 42%,rgba(214,232,238,.34) 72%,rgba(214,232,238,0) 88%),
    radial-gradient(120% 100% at 50% 50%,rgba(226,240,244,.24),rgba(226,240,244,0) 70%);
  -webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px)}
.wf-bcb__msg{position:absolute;left:0;right:0;top:47%;margin:0;transform:translateY(-50%);text-align:center;
  font-size:clamp(22px,3.4vw,30px);font-weight:300;font-style:italic;letter-spacing:-.01em;line-height:1.14;
  color:rgba(38,62,70,.82);opacity:0;pointer-events:none;transition:opacity .2s;
  text-shadow:0 1px 0 rgba(255,255,255,.5)}
.wf-bcb__pane{position:absolute;inset:0;border:0;background:transparent;cursor:pointer;padding:0;touch-action:none}
.wf-bcb__pane:focus-visible{outline:1px solid #A9D9E4;outline-offset:-6px}
.wf-bcb__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#6B8592;
  pointer-events:none;mix-blend-mode:screen}
.wf-bcb__read{color:#D8E9EE}
.wf-bcb__hint{position:absolute;left:0;right:0;bottom:14px;margin:0;text-align:center;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.2em;color:#7E97A2;
  pointer-events:none;transition:opacity .4s}
.wf-bcb.is-fogged .wf-bcb__hint{opacity:0}
@media (max-width:480px){.wf-bcb__frame{inset:8px}.wf-bcb__lamp{width:40px;height:40px;left:10%}}
`;

const twHtml = `
<div class="wf-bcb relative h-full min-h-[300px] w-full touch-none select-none overflow-hidden bg-[#070C11] font-sans text-[#F0F3F2]">
  <div class="absolute inset-0 overflow-hidden" aria-hidden="true">
    <span class="wf-bcb__sky absolute inset-0"></span>
    <span class="wf-bcb__stars absolute inset-0"></span>
    <span class="wf-bcb__hill wf-bcb__hill--far absolute inset-x-[-6%] bottom-[18%] h-[34%] opacity-90"></span>
    <span class="wf-bcb__hill wf-bcb__hill--near absolute inset-x-[-6%] bottom-0 h-[32%]"></span>
    <span class="wf-bcb__lamp absolute bottom-[14%] left-[14%] h-[52px] w-[52px] rounded-full opacity-85"></span>
    <span class="wf-bcb__frame absolute inset-[10px] border border-[rgba(220,236,240,0.14)]"></span>
  </div>
  <div class="wf-bcb__fog pointer-events-none absolute inset-0 opacity-0" data-fog aria-hidden="true"></div>
  <p class="pointer-events-none absolute inset-x-0 top-[47%] m-0 -translate-y-1/2 text-center text-[clamp(22px,3.4vw,30px)] font-light italic leading-[1.14] tracking-[-0.01em] text-[rgba(38,62,70,0.82)] opacity-0" data-msg aria-hidden="true">cold hands,<br />warm hearts.</p>
  <button type="button" class="absolute inset-0 cursor-pointer touch-none border-0 bg-transparent p-0" data-pane aria-label="Press and hold to fog the glass"></button>
  <div class="pointer-events-none absolute inset-x-5 top-[15px] flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#6B8592] mix-blend-screen">
    <span>BREATH / GLASS 05</span><span class="text-[#D8E9EE]" data-read>BREATH 000%</span>
  </div>
  <p class="pointer-events-none absolute inset-x-0 bottom-3.5 m-0 text-center font-mono text-[7.5px] tracking-[0.2em] text-[#7E97A2]" data-hint>PRESS AND HOLD THE GLASS</p>
</div>
`;

const twCss = `
.wf-bcb__sky{background:radial-gradient(120% 80% at 70% 8%,#1B3346 0%,#10202C 42%,#0A141B 72%,#070C11 100%)}
.wf-bcb__hill{background:#0C1A21}
.wf-bcb__hill--far{background:#132733;box-shadow:inset 0 1px 0 rgba(160,196,208,0.22);clip-path:polygon(0% 100%,0% 58%,10% 44%,20% 60%,32% 38%,44% 56%,56% 34%,68% 54%,80% 40%,90% 58%,100% 46%,100% 100%)}
.wf-bcb__hill--near{clip-path:polygon(0% 100%,0% 62%,8% 50%,16% 66%,26% 46%,38% 64%,50% 48%,62% 66%,72% 50%,84% 66%,92% 54%,100% 64%,100% 100%)}
.wf-bcb__stars{background-image:radial-gradient(1px 1px at 18% 22%,rgba(226,240,246,0.6),transparent),radial-gradient(1.3px 1.3px at 42% 12%,rgba(226,240,246,0.5),transparent),radial-gradient(1px 1px at 63% 26%,rgba(226,240,246,0.45),transparent),radial-gradient(1px 1px at 84% 16%,rgba(226,240,246,0.4),transparent)}
.wf-bcb__lamp{background:radial-gradient(circle at 50% 46%,#FFE0A6,#F0B45C 46%,rgba(200,120,40,0.25) 72%,transparent 78%);filter:blur(6px)}
.wf-bcb__frame::before,.wf-bcb__frame::after{content:'';position:absolute;background:rgba(220,236,240,0.1)}
.wf-bcb__frame::before{left:50%;top:0;bottom:0;width:1px}
.wf-bcb__frame::after{top:46%;left:0;right:0;height:1px}
.wf-bcb__fog{background:radial-gradient(58% 64% at 52% 55%,rgba(240,248,250,0.98) 0%,rgba(226,240,244,0.9) 42%,rgba(214,232,238,0.34) 72%,rgba(214,232,238,0) 88%),radial-gradient(120% 100% at 50% 50%,rgba(226,240,244,0.24),rgba(226,240,244,0) 70%);-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px)}
.wf-bcb__pane:focus-visible{outline:1px solid #A9D9E4;outline-offset:-6px}
.wf-bcb__msg{transition:opacity .2s;text-shadow:0 1px 0 rgba(255,255,255,0.5)}
.wf-bcb__hint{transition:opacity .4s}
.wf-bcb.is-fogged .wf-bcb__hint{opacity:0}
`;

function setup(root) {
  const pane = root.querySelector('[data-pane]');
  const fog = root.querySelector('[data-fog]');
  const msg = root.querySelector('[data-msg]');
  const read = root.querySelector('[data-read]');
  if (!pane || !fog) return () => {};
  const ac = new AbortController();
  let level = 0;
  let target = 0;
  let raf = 0;
  let holding = false;
  let start = 0;
  let releasingFrom = 0;

  const apply = () => {
    fog.style.opacity = (level * 0.94).toFixed(3);
    fog.style.backdropFilter = 'blur(' + (1 + level * 13).toFixed(1) + 'px)';
    fog.style.webkitBackdropFilter = 'blur(' + (1 + level * 13).toFixed(1) + 'px)';
    if (msg) msg.style.opacity = Math.max(0, (level - 0.4) / 0.6).toFixed(3);
    const percent = Math.round(level * 100);
    root.dataset.level = String(percent);
    root.classList.toggle('is-fogged', level > 0.08);
    if (read) read.textContent = 'BREATH ' + String(percent).padStart(3, '0') + '%';
  };

  const loop = () => {
    if (holding) {
      level = Math.min(1, (performance.now() - start) / 900);
      apply();
      if (level < 1) raf = requestAnimationFrame(loop);
      else raf = 0;
      return;
    }
    if (releasingFrom <= 0) { raf = 0; return; }
    level = Math.max(0, level - 0.045);
    apply();
    if (level <= 0.001) {
      level = 0;
      releasingFrom = 0;
      apply();
      raf = 0;
      return;
    }
    raf = requestAnimationFrame(loop);
  };

  const begin = () => {
    if (holding) return;
    holding = true;
    releasingFrom = level;
    start = performance.now() - level * 900;
    root.classList.add('is-fogged');
    if (!raf) raf = requestAnimationFrame(loop);
  };

  const end = () => {
    if (!holding) return;
    holding = false;
    releasingFrom = level;
    if (!raf) raf = requestAnimationFrame(loop);
  };

  pane.addEventListener('pointerdown', (event) => {
    try { pane.setPointerCapture(event.pointerId); } catch (error) { /* synthetic */ }
    begin();
  }, { signal: ac.signal });
  pane.addEventListener('pointerup', end, { signal: ac.signal });
  pane.addEventListener('pointercancel', end, { signal: ac.signal });
  pane.addEventListener('pointerleave', end, { signal: ac.signal });
  pane.addEventListener('keydown', (event) => {
    if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); begin(); }
  }, { signal: ac.signal });
  pane.addEventListener('keyup', (event) => {
    if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); end(); }
  }, { signal: ac.signal });

  apply();

  return () => {
    cancelAnimationFrame(raf);
    ac.abort();
    holding = false;
    level = 0;
    releasingFrom = 0;
    root.classList.remove('is-fogged');
    fog.style.opacity = '0';
    if (msg) msg.style.opacity = '0';
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-bcb',
  componentName: 'BreathCondensationBlur'
});

export const mount = component.mount;
export const code = component.code;
export default component;
