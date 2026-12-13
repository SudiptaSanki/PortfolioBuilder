import { define } from '../_kit.js';

/* 06 — Wind drift flake cursor
   A frost ring trails the pointer and sheds snow in the direction of travel.
   The gust button blows the whole field sideways and the readout reports speed. */

export const meta = {
  slug: 'wind-drift-flake-cursor',
  name: 'Wind drift flake cursor',
  group: 'Snow, Frost & Winter Atmosphere',
  blurb: 'A frost ring follows the pointer and sheds flakes in the direction you move. Speed is measured, not assumed, and one gust button drives the whole field sideways.',
  hint: 'move · press gust'
};

const html = `
<div class="wf-wfc__field" data-field>
  <span class="wf-wfc__wind" aria-hidden="true"></span>
  <span class="wf-wfc__ambient" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
  <span class="wf-wfc__ring" data-ring aria-hidden="true"></span>
  <span class="wf-wfc__trail" data-trail aria-hidden="true"></span>
  <span class="wf-wfc__origin" data-origin aria-hidden="true">MOVE HERE</span>
</div>
<div class="wf-wfc__hud">
  <span>WIND / DRIFT 06</span>
  <span class="wf-wfc__read" data-read>SPEED 0.0 · 00 FLAKES</span>
</div>
<p class="wf-wfc__title" aria-hidden="true">Wind <em>drift.</em></p>
<div class="wf-wfc__foot">
  <button type="button" class="wf-wfc__btn" data-gust>Gust</button>
  <span class="wf-wfc__note">FLAKES SHED ON TRAVEL · DRIFT 12KM/H</span>
</div>
`;

const css = `
.wf-wfc{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#EFF4F5;
  background:radial-gradient(120% 110% at 30% 0%,#15242E 0%,#0B1319 46%,#070A0D 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;cursor:none}
.wf-wfc *,.wf-wfc *::before,.wf-wfc *::after{box-sizing:border-box}
.wf-wfc__field{position:absolute;inset:0;overflow:hidden;touch-action:none}
.wf-wfc__wind{position:absolute;inset:-20%;pointer-events:none;opacity:.22;
  background:repeating-linear-gradient(102deg,rgba(201,220,228,.4) 0 1px,transparent 1px 26px);
  mask-image:radial-gradient(70% 60% at 50% 50%,#000,transparent 78%)}
.wf-wfc__ring{position:absolute;left:0;top:0;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;
  border:1px solid rgba(201,232,240,.7);pointer-events:none;
  box-shadow:0 0 22px rgba(143,199,216,.22) inset,0 0 12px rgba(143,199,216,.18);
  transition:opacity .3s}
.wf-wfc__ring::after{content:'';position:absolute;inset:-9px;border-radius:50%;
  border:1px dashed rgba(201,232,240,.22)}
.wf-wfc__ambient{position:absolute;inset:0;pointer-events:none}
.wf-wfc__ambient i{position:absolute;top:-8px;width:3px;height:3px;border-radius:50%;background:#EAF6FA;opacity:.5;
  box-shadow:0 0 6px rgba(220,240,250,.6);animation:wf-wfc-ambient 9s linear infinite}
.wf-wfc__ambient i:nth-child(1){left:12%;animation-duration:11s;animation-delay:-2s}
.wf-wfc__ambient i:nth-child(2){left:26%;animation-duration:9s;animation-delay:-6s;width:2px;height:2px}
.wf-wfc__ambient i:nth-child(3){left:41%;animation-duration:13s;animation-delay:-4s}
.wf-wfc__ambient i:nth-child(4){left:57%;animation-duration:10s;animation-delay:-8s;width:2px;height:2px}
.wf-wfc__ambient i:nth-child(5){left:68%;animation-duration:12s;animation-delay:-1s}
.wf-wfc__ambient i:nth-child(6){left:82%;animation-duration:9.5s;animation-delay:-5s;width:4px;height:4px}
.wf-wfc__ambient i:nth-child(7){left:92%;animation-duration:14s;animation-delay:-7s}
.wf-wfc__ambient i:nth-child(8){left:34%;animation-duration:12.5s;animation-delay:-9s}
.wf-wfc__ambient i:nth-child(9){left:49%;animation-duration:10.5s;animation-delay:-3s;width:2px;height:2px}
.wf-wfc__ambient i:nth-child(10){left:63%;animation-duration:11.5s;animation-delay:-6.5s}
.wf-wfc__ambient i:nth-child(11){left:76%;animation-duration:13.5s;animation-delay:-10s;width:2px;height:2px}
.wf-wfc__ambient i:nth-child(12){left:5%;animation-duration:9.8s;animation-delay:-4.5s}
@keyframes wf-wfc-ambient{
  0%{transform:translate3d(-24px,0,0);opacity:0}
  12%{opacity:.55}
  88%{opacity:.4}
  100%{transform:translate3d(80px,300px,0);opacity:0}}
.wf-wfc__trail{position:absolute;inset:0;pointer-events:none}
.wf-wfc__flake{position:absolute;border-radius:50%;background:#F2FAFD;pointer-events:none;
  box-shadow:0 0 6px rgba(226,246,252,.5);animation:wf-wfc-drift 1.5s cubic-bezier(.3,.1,.6,1) forwards}
@keyframes wf-wfc-drift{
  0%{transform:translate3d(0,0,0) scale(1);opacity:.95}
  60%{transform:translate3d(var(--dx,26px),var(--dy,-12px),0) scale(.9);opacity:.7}
  100%{transform:translate3d(calc(var(--dx,26px) * 2.4),calc(var(--dy,-12px) * 1.6 + 26px),0) scale(.4);opacity:0}
}
.wf-wfc__origin{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.24em;color:#5E737D;
  pointer-events:none;transition:opacity .4s}
.wf-wfc.is-live .wf-wfc__origin{opacity:0}
.wf-wfc__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#6D8189;
  pointer-events:none}
.wf-wfc__read{color:#CFE3E9}
.wf-wfc__title{position:absolute;left:22px;bottom:52px;margin:0;pointer-events:none;
  font-size:clamp(24px,4vw,32px);font-weight:500;letter-spacing:-.045em;line-height:.95}
.wf-wfc__title em{font-style:normal;font-weight:300;color:#9DCDD9}
.wf-wfc__foot{position:absolute;left:20px;right:20px;bottom:15px;display:flex;align-items:center;
  justify-content:space-between;gap:12px}
.wf-wfc__btn{appearance:none;cursor:pointer;min-height:30px;padding:6px 12px;border:1px solid rgba(201,232,240,.34);
  background:rgba(8,15,19,.6);color:#DCEFF4;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.16em;text-transform:uppercase;transition:background .25s,color .25s}
.wf-wfc__btn:hover{background:#DFF1F6;color:#081217}
.wf-wfc__btn:focus-visible{outline:1px solid #BFE4EC;outline-offset:2px}
.wf-wfc__note{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.14em;color:#5E737D}
.wf-wfc.is-gust .wf-wfc__wind{opacity:.5;transition:opacity .3s}
.wf-wfc.is-gust .wf-wfc__ring{border-color:#DFF1F6;box-shadow:0 0 26px rgba(180,230,242,.4)}
@media (max-width:480px){.wf-wfc__note{display:none}.wf-wfc__title{bottom:48px;font-size:23px}}
`;

const twHtml = `
<div class="wf-wfc relative h-full min-h-[300px] w-full cursor-none overflow-hidden bg-[#080D11] font-sans text-[#EFF4F5]">
  <div class="absolute inset-0 touch-none overflow-hidden" data-field>
    <span class="wf-wfc__wind pointer-events-none absolute inset-[-20%] opacity-20" aria-hidden="true"></span>
    <span class="wf-wfc__ambient pointer-events-none absolute inset-0" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
    <span class="wf-wfc__ring pointer-events-none absolute left-0 top-0 -ml-[13px] -mt-[13px] h-[26px] w-[26px] rounded-full border border-[rgba(201,232,240,0.7)]" data-ring aria-hidden="true"></span>
    <span class="pointer-events-none absolute inset-0" data-trail aria-hidden="true"></span>
    <span class="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-mono text-[7.5px] tracking-[0.24em] text-[#5E737D] transition-opacity" data-origin aria-hidden="true">MOVE HERE</span>
  </div>
  <div class="pointer-events-none absolute inset-x-5 top-[15px] flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#6D8189]">
    <span>WIND / DRIFT 06</span><span class="text-[#CFE3E9]" data-read>SPEED 0.0 · 00 FLAKES</span>
  </div>
  <p class="pointer-events-none absolute bottom-[52px] left-[22px] m-0 text-[clamp(24px,4vw,32px)] font-medium leading-[0.95] tracking-[-0.045em]" aria-hidden="true">Wind <em class="font-light not-italic text-[#9DCDD9]">drift.</em></p>
  <div class="absolute inset-x-5 bottom-[15px] flex items-center justify-between gap-3">
    <button type="button" class="min-h-[30px] cursor-pointer border border-[rgba(201,232,240,0.34)] bg-[rgba(8,15,19,0.6)] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-[#DCEFF4]" data-gust>Gust</button>
    <span class="hidden font-mono text-[7px] tracking-[0.14em] text-[#5E737D] sm:inline">FLAKES SHED ON TRAVEL · DRIFT 12KM/H</span>
  </div>
</div>
`;

const twCss = `
.wf-wfc__wind{background:repeating-linear-gradient(102deg,rgba(201,220,228,0.4) 0 1px,transparent 1px 26px);mask-image:radial-gradient(70% 60% at 50% 50%,#000,transparent 78%)}
.wf-wfc__ambient i{position:absolute;top:-8px;width:3px;height:3px;border-radius:50%;background:#EAF6FA;opacity:.5;box-shadow:0 0 6px rgba(220,240,250,0.6);animation:wf-wfc-ambient 9s linear infinite}
.wf-wfc__ambient i:nth-child(1){left:12%;animation-duration:11s;animation-delay:-2s}
.wf-wfc__ambient i:nth-child(2){left:26%;animation-duration:9s;animation-delay:-6s;width:2px;height:2px}
.wf-wfc__ambient i:nth-child(3){left:41%;animation-duration:13s;animation-delay:-4s}
.wf-wfc__ambient i:nth-child(4){left:57%;animation-duration:10s;animation-delay:-8s;width:2px;height:2px}
.wf-wfc__ambient i:nth-child(5){left:68%;animation-duration:12s;animation-delay:-1s}
.wf-wfc__ambient i:nth-child(6){left:82%;animation-duration:9.5s;animation-delay:-5s;width:4px;height:4px}
.wf-wfc__ambient i:nth-child(7){left:92%;animation-duration:14s;animation-delay:-7s}
.wf-wfc__ambient i:nth-child(8){left:34%;animation-duration:12.5s;animation-delay:-9s}
.wf-wfc__ambient i:nth-child(9){left:49%;animation-duration:10.5s;animation-delay:-3s;width:2px;height:2px}
.wf-wfc__ambient i:nth-child(10){left:63%;animation-duration:11.5s;animation-delay:-6.5s}
.wf-wfc__ambient i:nth-child(11){left:76%;animation-duration:13.5s;animation-delay:-10s;width:2px;height:2px}
.wf-wfc__ambient i:nth-child(12){left:5%;animation-duration:9.8s;animation-delay:-4.5s}
@keyframes wf-wfc-ambient{0%{transform:translate3d(-24px,0,0);opacity:0}12%{opacity:.55}88%{opacity:.4}100%{transform:translate3d(80px,300px,0);opacity:0}}
.wf-wfc__ring{box-shadow:0 0 22px rgba(143,199,216,0.22) inset,0 0 12px rgba(143,199,216,0.18);transition:opacity .3s,border-color .3s,box-shadow .3s}
.wf-wfc__ring::after{content:'';position:absolute;inset:-9px;border-radius:50%;border:1px dashed rgba(201,232,240,0.22)}
.wf-wfc__flake{position:absolute;border-radius:50%;background:#F2FAFD;pointer-events:none;box-shadow:0 0 6px rgba(226,246,252,0.5);animation:wf-wfc-drift 1.5s cubic-bezier(.3,.1,.6,1) forwards}
.wf-wfc.is-live [data-origin]{opacity:0}
.wf-wfc.is-gust .wf-wfc__wind{opacity:.5;transition:opacity .3s}
.wf-wfc.is-gust .wf-wfc__ring{border-color:#DFF1F6;box-shadow:0 0 26px rgba(180,230,242,0.4)}
.wf-wfc__btn{transition:background .25s,color .25s}
.wf-wfc__btn:hover{background:#DFF1F6;color:#081217}
.wf-wfc__btn:focus-visible{outline:1px solid #BFE4EC;outline-offset:2px}
@keyframes wf-wfc-drift{
  0%{transform:translate3d(0,0,0) scale(1);opacity:.95}
  60%{transform:translate3d(var(--dx,26px),var(--dy,-12px),0) scale(.9);opacity:.7}
  100%{transform:translate3d(calc(var(--dx,26px) * 2.4),calc(var(--dy,-12px) * 1.6 + 26px),0) scale(.4);opacity:0}
}
`;

function setup(root) {
  const field = root.querySelector('[data-field]');
  const ring = root.querySelector('[data-ring]');
  const trail = root.querySelector('[data-trail]');
  const read = root.querySelector('[data-read]');
  const gust = root.querySelector('[data-gust]');
  if (!field || !trail) return () => {};
  const ac = new AbortController();
  let live = 0;
  let speed = 0;
  let lastX = 0;
  let lastY = 0;
  let lastT = 0;
  let raf = 0;
  let gustTimer = 0;
  let spawned = 0;

  const paint = () => {
    if (read) {
      read.textContent = 'SPEED ' + speed.toFixed(1) + ' · ' + String(live).padStart(2, '0') + ' FLAKES';
    }
  };

  const spawn = (x, y, dx, dy) => {
    const flake = document.createElement('span');
    flake.className = 'wf-wfc__flake';
    const size = 1.4 + Math.random() * 3.4;
    flake.style.width = size.toFixed(1) + 'px';
    flake.style.height = size.toFixed(1) + 'px';
    flake.style.left = x.toFixed(1) + 'px';
    flake.style.top = y.toFixed(1) + 'px';
    flake.style.setProperty('--dx', (dx * (4 + Math.random() * 9)).toFixed(1) + 'px');
    flake.style.setProperty('--dy', (dy * (3 + Math.random() * 7)).toFixed(1) + 'px');
    flake.style.animationDelay = (Math.random() * 0.08).toFixed(2) + 's';
    const done = () => {
      live = Math.max(0, live - 1);
      flake.remove();
      paint();
    };
    flake.addEventListener('animationend', done, { once: true });
    trail.appendChild(flake);
    live += 1;
    spawned += 1;
    if (live > 90) {
      const first = trail.firstElementChild;
      if (first) { first.remove(); live = Math.max(0, live - 1); }
    }
    paint();
  };

  const burst = (count) => {
    const rect = field.getBoundingClientRect();
    for (let i = 0; i < count; i += 1) {
      spawn(rect.width * 0.08 + Math.random() * rect.width * 0.2, rect.height * (0.15 + Math.random() * 0.7), 1, -0.2);
    }
  };

  field.addEventListener('pointermove', (event) => {
    const rect = field.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const now = performance.now();
    const dt = Math.max(8, now - lastT);
    const dx = x - lastX;
    const dy = y - lastY;
    speed = Math.min(99, (Math.hypot(dx, dy) / dt) * 10);
    if (ring) {
      ring.style.opacity = '1';
      ring.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
    }
    root.classList.add('is-live');
    if (lastT && speed > 0.4) {
      const count = Math.min(5, 1 + Math.floor(speed / 8));
      for (let i = 0; i < count; i += 1) {
        spawn(x + (Math.random() - 0.5) * 16, y + (Math.random() - 0.5) * 16, dx / Math.max(1, Math.abs(dx) + Math.abs(dy)) + 0.6, dy / Math.max(1, Math.abs(dx) + Math.abs(dy)));
      }
    }
    lastX = x;
    lastY = y;
    lastT = now;
    if (!raf) raf = requestAnimationFrame(decay);
  }, { signal: ac.signal });

  const decay = () => {
    speed = Math.max(0, speed * 0.9);
    paint();
    if (speed > 0.05) raf = requestAnimationFrame(decay);
    else { raf = 0; }
  };

  field.addEventListener('pointerleave', () => {
    if (ring) ring.style.opacity = '0.25';
    root.classList.remove('is-live');
  }, { signal: ac.signal });

  if (gust) {
    gust.addEventListener('click', () => {
      root.classList.add('is-gust');
      burst(26);
      window.clearTimeout(gustTimer);
      gustTimer = window.setTimeout(() => root.classList.remove('is-gust'), 900);
    }, { signal: ac.signal });
  }

  paint();

  return () => {
    cancelAnimationFrame(raf);
    window.clearTimeout(gustTimer);
    ac.abort();
    trail.innerHTML = '';
    live = 0;
    speed = 0;
    root.classList.remove('is-gust', 'is-live');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-wfc',
  componentName: 'WindDriftFlakeCursor'
});

export const mount = component.mount;
export const code = component.code;
export default component;
