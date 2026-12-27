import { define } from '../_kit.js';

/* 06 — Bubblegum aero progress bar
   A glass tube with bubblegum gel inside: bubbles rise through the fill, the
   gloss runs the full length of the tube, and the readout steps through three
   real states — idle, running, complete. Start, pause and reset all work. */

export const meta = {
  slug: 'aero-progress-bar',
  name: 'Bubblegum aero progress bar',
  group: 'Aqua & Chrome Controls',
  blurb: 'A glass tube with bubblegum gel inside. Bubbles rise through the fill, the gloss runs the tube, and the readout steps idle, running and complete. Start, pause and reset work.',
  hint: 'start · pause · reset'
};

const html = `
<div class="fx-pg" data-root>
  <span class="fx-pg__room" aria-hidden="true"></span>

  <div class="fx-pg__card">
    <header class="fx-pg__head">
      <span class="fx-pg__kicker">AERO INSTALLER · PKG 24</span>
      <span class="fx-pg__pct" data-pct>00 %</span>
    </header>

    <div class="fx-pg__tube" role="progressbar" aria-label="Package install" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" data-tube>
      <span class="fx-pg__track" aria-hidden="true">
        <span class="fx-pg__fill" data-fill>
          <span class="fx-pg__bubbles" data-bubbles></span>
          <span class="fx-pg__gloss"></span>
        </span>
      </span>
    </div>

    <div class="fx-pg__meta">
      <span class="fx-pg__status" data-status>READY · 24 FILES</span>
      <span class="fx-pg__rate" data-rate>0.0 MB/s</span>
    </div>

    <div class="fx-pg__keys">
      <button class="fx-pg__key fx-pg__key--go" type="button" data-go>Start</button>
      <button class="fx-pg__key" type="button" data-reset>Reset</button>
    </div>

    <p class="fx-pg__hint">START · PAUSE · RESET · BUBBLES RISE WITH THE FILL</p>
  </div>
</div>
`;

const css = `
.fx-pg{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(72% 62% at 50% 26%,#FFF3FA,#F5CBE4 44%,#C9A8E6 100%);color:#3A0E32;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-pg,.fx-pg *,.fx-pg *::before,.fx-pg *::after{box-sizing:border-box}
.fx-pg__room{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(40% 30% at 22% 14%,rgba(255,255,255,.95),transparent 70%),
    radial-gradient(48% 38% at 82% 82%,rgba(255,255,255,.5),transparent 72%)}
.fx-pg__card{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  width:min(90%,420px);padding:clamp(16px,4cqw,24px);border-radius:16px;
  background:linear-gradient(168deg,#FFFEFF,#FBE9F4 46%,#EED9F2 100%);
  border:1px solid rgba(255,255,255,.95);
  box-shadow:0 1px 0 #fff inset,0 20px 40px rgba(74,20,70,.24),0 0 0 1px rgba(74,20,70,.1)}
.fx-pg__head{display:flex;align-items:baseline;gap:10px;margin-bottom:12px}
.fx-pg__kicker{font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.05em;
  color:#9A5A85;text-transform:uppercase}
.fx-pg__pct{margin-left:auto;font-family:'Silkscreen',ui-monospace,monospace;font-size:13px;letter-spacing:.02em;
  color:#A81C68;font-variant-numeric:tabular-nums;text-shadow:0 1px 0 rgba(255,255,255,.9)}
.fx-pg__tube{position:relative;padding:5px;border-radius:999px;
  background:linear-gradient(180deg,#C9AFC4,#EEDCEA 40%,#FFF8FD 52%,#D9BFD6 78%,#B397B0 100%);
  box-shadow:0 2px 4px rgba(80,20,70,.26) inset,0 1px 0 rgba(255,255,255,.9)}
.fx-pg__track{position:relative;display:block;height:clamp(26px,6.4cqw,34px);border-radius:999px;overflow:hidden;
  background-image:repeating-linear-gradient(90deg,rgba(255,255,255,.13) 0 1px,transparent 1px 10%),linear-gradient(180deg,#6B4A64,#40223C 60%,#5A3A54);
  background:linear-gradient(180deg,#6B4A64,#40223C 60%,#5A3A54);
  box-shadow:0 4px 9px rgba(40,0,30,.6) inset,0 1px 0 rgba(255,255,255,.2)}
.fx-pg__fill{position:absolute;left:0;top:0;bottom:0;width:0%;min-width:7px;overflow:hidden;border-radius:999px;
  background:linear-gradient(180deg,#FFD3EA 0%,#FF7EB6 22%,#F03B8C 56%,#B91661 86%,#96114F 100%);
  box-shadow:0 1px 0 rgba(255,255,255,.85) inset,0 -6px 12px rgba(120,10,68,.5) inset;
  transition:width .16s linear}
.fx-pg__gloss{position:absolute;left:0;right:0;top:3px;height:38%;border-radius:999px;
  background:linear-gradient(180deg,rgba(255,255,255,.95),rgba(255,255,255,.16));pointer-events:none}
.fx-pg__bubbles{position:absolute;inset:0;pointer-events:none}
.fx-pg__bubbles i{position:absolute;bottom:-14px;border-radius:50%;
  background:radial-gradient(circle at 34% 30%,rgba(255,255,255,.95),rgba(255,255,255,.25) 58%,rgba(255,255,255,0));
  border:1px solid rgba(255,255,255,.55);animation:fx-pg-rise 2.6s linear infinite}
@keyframes fx-pg-rise{
  0%{transform:translateY(0) scale(.7);opacity:0}
  18%{opacity:.95}
  100%{transform:translateY(-46px) scale(1.15);opacity:0}
}
.fx-pg__meta{display:flex;align-items:baseline;gap:10px;margin-top:10px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.04em;color:#8C4C77}
.fx-pg__rate{margin-left:auto;color:#A81C68}
.fx-pg__keys{display:flex;gap:8px;margin-top:14px}
.fx-pg__key{appearance:none;cursor:pointer;flex:1;padding:9px 10px 8px;border-radius:999px;
  border:1px solid #C79BB8;background:linear-gradient(180deg,#FFFFFF,#F3DCEA 52%,#DCC0D6 56%,#F7EAF4);
  color:#7C2A5E;font-family:'Silkscreen',ui-monospace,monospace;font-size:7px;letter-spacing:.06em;
  text-transform:uppercase;box-shadow:0 1px 0 #fff inset,0 2px 5px rgba(74,20,70,.18);
  transition:filter .18s,box-shadow .18s,color .18s}
.fx-pg__key:hover{filter:brightness(1.04);color:#4A0E3A}
.fx-pg__key:focus-visible{outline:2px solid #7C2A5E;outline-offset:3px}
.fx-pg__key--go{color:#fff;border-color:#A81C68;
  background:linear-gradient(180deg,#FFC9E4 0%,#FF7EB6 30%,#E62C86 62%,#A41659 100%);
  text-shadow:0 1px 1px rgba(92,0,50,.5);
  box-shadow:0 1px 0 rgba(255,255,255,.8) inset,0 4px 12px rgba(168,28,104,.4)}
.fx-pg__key--go.is-running{background:linear-gradient(180deg,#FFE6B8,#F5B93C 38%,#D98A0F 100%);border-color:#D98A0F;color:#4A2A00}
.fx-pg.is-done .fx-pg__fill{background:linear-gradient(180deg,#DCFFE9 0%,#8BE04E 24%,#4CBE2A 60%,#2C7F13 100%)}
.fx-pg.is-done .fx-pg__pct{color:#2C7F13}
.fx-pg.is-done .fx-pg__status{color:#2C7F13}
.fx-pg__hint{position:absolute;left:0;right:0;bottom:-20px;margin:0;text-align:center;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;letter-spacing:.05em;color:#8C4C77}
@container (max-width:430px){
  .fx-pg__card{width:min(92%,340px)}
  .fx-pg__hint{display:none}
  .fx-pg__pct{font-size:11px}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[radial-gradient(72%_62%_at_50%_26%,#FFF3FA,#F5CBE4_44%,#C9A8E6_100%)] text-[#3A0E32] [container-type:inline-size] [isolation:isolate]" data-root>
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(40%_30%_at_22%_14%,rgba(255,255,255,0.95),transparent_70%),radial-gradient(48%_38%_at_82%_82%,rgba(255,255,255,0.5),transparent_72%)]" aria-hidden="true"></span>

  <div class="absolute left-1/2 top-1/2 w-[min(90%,420px)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/95 bg-[linear-gradient(168deg,#FFFEFF,#FBE9F4_46%,#EED9F2_100%)] p-[clamp(16px,4cqw,24px)] shadow-[0_1px_0_#fff_inset,0_20px_40px_rgba(74,20,70,0.24),0_0_0_1px_rgba(74,20,70,0.1)]">
    <header class="mb-3 flex items-baseline gap-2.5">
      <span class="font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.05em] text-[#9A5A85]">AERO INSTALLER · PKG 24</span>
      <span class="ml-auto font-[Silkscreen,ui-monospace,monospace] text-[13px] tracking-[0.02em] text-[#A81C68] tabular-nums [text-shadow:0_1px_0_rgba(255,255,255,0.9)]" data-pct>00 %</span>
    </header>

    <div class="fx-pg__tube relative rounded-full p-[5px]" role="progressbar" aria-label="Package install" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" data-tube>
      <span class="fx-pg__track relative block h-[clamp(26px,6.4cqw,34px)] overflow-hidden rounded-full" aria-hidden="true">
        <span class="fx-pg__fill absolute inset-y-0 left-0 w-0 overflow-hidden rounded-full" data-fill>
          <span class="fx-pg__bubbles absolute inset-0" data-bubbles></span>
          <span class="fx-pg__gloss pointer-events-none absolute inset-x-0 top-[3px] h-[38%] rounded-full"></span>
        </span>
      </span>
    </div>

    <div class="mt-2.5 flex items-baseline gap-2.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] tracking-[0.04em] text-[#8C4C77]">
      <span data-status>READY · 24 FILES</span>
      <span class="ml-auto text-[#A81C68]" data-rate>0.0 MB/s</span>
    </div>

    <div class="mt-3.5 flex gap-2">
      <button class="fx-pg__key fx-pg__key--go flex-1 cursor-pointer rounded-full px-2.5 pb-2 pt-[9px] font-[Silkscreen,ui-monospace,monospace] text-[7px] uppercase tracking-[0.06em]" type="button" data-go>Start</button>
      <button class="fx-pg__key flex-1 cursor-pointer rounded-full px-2.5 pb-2 pt-[9px] font-[Silkscreen,ui-monospace,monospace] text-[7px] uppercase tracking-[0.06em]" type="button" data-reset>Reset</button>
    </div>

    <p class="absolute inset-x-0 -bottom-5 m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[6px] tracking-[0.05em] text-[#8C4C77]">START · PAUSE · RESET · BUBBLES RISE WITH THE FILL</p>
  </div>
</div>
`;

const twCss = `
.fx-pg__tube{background:linear-gradient(180deg,#C9AFC4,#EEDCEA_40%,#FFF8FD_52%,#D9BFD6_78%,#B397B0_100%);box-shadow:0_2px_4px_rgba(80,20,70,0.26)_inset,0_1px_0_rgba(255,255,255,0.9)}
.fx-pg__track{background:linear-gradient(180deg,#6B4A64,#40223C_60%,#5A3A54);box-shadow:0_4px_9px_rgba(40,0,30,0.6)_inset,0_1px_0_rgba(255,255,255,0.2)}
.fx-pg__fill{background:linear-gradient(180deg,#FFD3EA_0%,#FF7EB6_22%,#F03B8C_56%,#B91661_86%,#96114F_100%);box-shadow:0_1px_0_rgba(255,255,255,0.85)_inset,0_-6px_12px_rgba(120,10,68,0.5)_inset;transition:width_0.16s_linear}
.fx-pg__gloss{background:linear-gradient(180deg,rgba(255,255,255,0.95),rgba(255,255,255,0.16))}
.fx-pg__bubbles i{position:absolute;bottom:-14px;border-radius:50%;background:radial-gradient(circle_at_34%_30%,rgba(255,255,255,0.95),rgba(255,255,255,0.25)_58%,rgba(255,255,255,0));border:1px_solid_rgba(255,255,255,0.55);animation:fx-pg-rise_2.6s_linear_infinite}
@keyframes fx-pg-rise{0%{transform:translateY(0)_scale(0.7);opacity:0}18%{opacity:0.95}100%{transform:translateY(-46px)_scale(1.15);opacity:0}}
.fx-pg__key{appearance:none;border:1px_solid_#C79BB8;background:linear-gradient(180deg,#FFFFFF,#F3DCEA_52%,#DCC0D6_56%,#F7EAF4);color:#7C2A5E;box-shadow:0_1px_0_#fff_inset,0_2px_5px_rgba(74,20,70,0.18);transition:filter_0.18s,box-shadow_0.18s,color_0.18s}
.fx-pg__key:hover{filter:brightness(1.04);color:#4A0E3A}
.fx-pg__key:focus-visible{outline:2px_solid_#7C2A5E;outline-offset:3px}
.fx-pg__key--go{color:#fff;border-color:#A81C68;background:linear-gradient(180deg,#FFC9E4_0%,#FF7EB6_30%,#E62C86_62%,#A41659_100%);text-shadow:0_1px_1px_rgba(92,0,50,0.5);box-shadow:0_1px_0_rgba(255,255,255,0.8)_inset,0_4px_12px_rgba(168,28,104,0.4)}
.fx-pg__key--go.is-running{background:linear-gradient(180deg,#FFE6B8,#F5B93C_38%,#D98A0F_100%);border-color:#D98A0F;color:#4A2A00}
.fx-pg.is-done .fx-pg__fill{background:linear-gradient(180deg,#DCFFE9_0%,#8BE04E_24%,#4CBE2A_60%,#2C7F13_100%)}
.fx-pg.is-done .fx-pg__pct{color:#2C7F13}
.fx-pg.is-done .fx-pg__status{color:#2C7F13}
@container (max-width:430px){
  .fx-pg__pct{font-size:11px}
}
`;

function setup(root) {
  const fill = root.querySelector('[data-fill]');
  const tube = root.querySelector('[data-tube]');
  const pctEl = root.querySelector('[data-pct]');
  const statusEl = root.querySelector('[data-status]');
  const rateEl = root.querySelector('[data-rate]');
  const goBtn = root.querySelector('[data-go]');
  const resetBtn = root.querySelector('[data-reset]');
  const bubbles = root.querySelector('[data-bubbles]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const BUBBLE_COUNT = 7;
  const bubbleEls = [];
  for (let i = 0; i < BUBBLE_COUNT; i += 1) {
    const b = document.createElement('i');
    const size = 4 + (i % 3) * 3;
    b.style.width = size + 'px';
    b.style.height = size + 'px';
    b.style.left = (8 + i * 12) + '%';
    b.style.animationDelay = (-i * 0.37).toFixed(2) + 's';
    b.style.animationDuration = (2.1 + (i % 4) * 0.35).toFixed(2) + 's';
    bubbles.appendChild(b);
    bubbleEls.push(b);
  }

  let value = 0;
  let running = false;
  let done = false;
  let raf = 0;
  let last = 0;

  function paint() {
    const pct = Math.max(0, Math.min(100, value));
    fill.style.width = pct.toFixed(1) + '%';
    pctEl.textContent = (pct < 10 ? '0' : '') + Math.round(pct) + ' %';
    tube.setAttribute('aria-valuenow', String(Math.round(pct)));
    root.classList.toggle('is-done', done);
    if (done) {
      statusEl.textContent = 'COMPLETE · 24 FILES';
      rateEl.textContent = '0.0 MB/s';
      goBtn.textContent = 'Restart';
      goBtn.classList.remove('is-running');
    } else if (running) {
      statusEl.textContent = 'INSTALLING · ' + Math.max(0, 24 - Math.round((pct / 100) * 24)) + ' LEFT';
      rateEl.textContent = (1.6 + Math.sin(value * 0.3) * 0.5).toFixed(1) + ' MB/s';
      goBtn.textContent = 'Pause';
      goBtn.classList.add('is-running');
    } else {
      statusEl.textContent = pct > 0 ? 'PAUSED · ' + Math.round(pct) + ' %' : 'READY · 24 FILES';
      rateEl.textContent = '0.0 MB/s';
      goBtn.textContent = pct > 0 ? 'Resume' : 'Start';
      goBtn.classList.remove('is-running');
    }
  }

  function frame(now) {
    if (!last) last = now;
    const dt = Math.min(80, now - last);
    last = now;
    if (running && !done) {
      value = Math.min(100, value + dt * 0.026);
      if (value >= 100) {
        value = 100;
        done = true;
        running = false;
      }
      paint();
    }
    raf = window.requestAnimationFrame(frame);
  }

  goBtn.addEventListener('click', () => {
    if (done) {
      done = false;
      running = true;
      value = 0;
      paint();
      return;
    }
    running = !running;
    last = 0;
    paint();
  });

  resetBtn.addEventListener('click', () => {
    running = false;
    done = false;
    value = 0;
    last = 0;
    paint();
  });

  if (reduce) {
    bubbleEls.forEach((b) => { b.style.animation = 'none'; b.style.opacity = '0.5'; });
  }

  paint();
  raf = window.requestAnimationFrame(frame);
  return () => {
    window.cancelAnimationFrame(raf);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-pg',
  componentName: 'AeroProgressBar'
});

export const mount = component.mount;
export const code = component.code;
export default component;
