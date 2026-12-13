import { define } from '../_kit.js';

/* 26 — Vinyl turntable dial
   A platter you can spin by hand, a tonearm that follows the groove, and a
   speed switch between 33 and 45. Inertia carries the record after a flick
   and the tachometer reports the live angle. */

export const meta = {
  slug: 'vinyl-turntable-dial',
  name: 'Vinyl turntable dial',
  group: 'Media, Audio & Playback UI',
  blurb: 'A platter you can spin by hand, a tonearm that settles over the groove, and a speed switch between 33 and 45. Inertia carries the record after a flick and the tachometer reports the live angle.',
  hint: 'drag the record'
};

const html = `
<div class="gx-vtd__stage" data-stage>
  <div class="gx-vtd__meta"><span>TURNTABLE / 26</span><span data-read>33 RPM · IDLE · 0&#176;</span></div>
  <div class="gx-vtd__deck">
    <div class="gx-vtd__platter" data-platter>
      <div class="gx-vtd__record" data-record>
        <div class="gx-vtd__grooves" aria-hidden="true"></div>
        <div class="gx-vtd__label">
          <span class="gx-vtd__cat">FV-026</span>
          <span class="gx-vtd__side">SIDE A</span>
          <span class="gx-vtd__name">Long<br />exposure</span>
        </div>
        <div class="gx-vtd__hole" aria-hidden="true"></div>
      </div>
      <div class="gx-vtd__dot" aria-hidden="true"></div>
    </div>
    <div class="gx-vtd__arm" data-arm aria-hidden="true"><span class="gx-vtd__pivot"></span><span class="gx-vtd__needle"></span></div>
  </div>
  <div class="gx-vtd__controls">
    <button class="gx-vtd__btn gx-vtd__btn--play" type="button" data-play aria-pressed="false">PLAY</button>
    <button class="gx-vtd__btn" type="button" data-rpm>33 RPM</button>
    <button class="gx-vtd__btn" type="button" data-nudge>NUDGE</button>
    <span class="gx-vtd__status" data-status>STOPPED</span>
  </div>
</div>
`;

const css = `
.gx-vtd{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#F2EFE9;
  background:radial-gradient(120% 120% at 50% 0%,#161514,#0D0D0D 60%,#090909);container-type:inline-size;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-vtd *,.gx-vtd *::before,.gx-vtd *::after{box-sizing:border-box}
.gx-vtd__stage{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px 20px 14px}
.gx-vtd__meta{position:absolute;top:13px;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.15em;color:#5D5E58}
.gx-vtd__meta [data-read]{color:#C8F065;font-variant-numeric:tabular-nums}
.gx-vtd__deck{position:relative;width:min(74cqi,252px);aspect-ratio:1;display:grid;place-items:center}
.gx-vtd__platter{position:relative;width:82%;aspect-ratio:1;border-radius:50%;cursor:grab;touch-action:none;
  background:radial-gradient(120% 120% at 35% 30%,#242321,#0C0C0C 70%);box-shadow:0 18px 40px rgba(0,0,0,.6),
  inset 0 0 0 1px rgba(242,239,233,.1)}
.gx-vtd__platter:active{cursor:grabbing}
.gx-vtd__record{position:absolute;inset:3%;border-radius:50%;overflow:hidden;will-change:transform;
  background:radial-gradient(circle at 40% 35%,#191919,#0A0A0A 62%,#050505 100%);
  box-shadow:inset 0 0 24px rgba(0,0,0,.9)}
.gx-vtd__grooves{position:absolute;inset:6%;border-radius:50%;
  background:repeating-radial-gradient(circle at 50% 50%,rgba(242,239,233,.09) 0 1px,transparent 1px 4px,transparent 4px 5px);
  opacity:.7}
.gx-vtd__grooves:after{content:"";position:absolute;inset:0;border-radius:50%;
  background:conic-gradient(from 210deg,rgba(242,239,233,.08),transparent 22%,transparent 60%,rgba(242,239,233,.05),transparent)}
.gx-vtd__label{position:absolute;left:50%;top:50%;width:40%;aspect-ratio:1;transform:translate(-50%,-50%);
  border-radius:50%;background:#FF5C39;color:#1A0A06;display:flex;flex-direction:column;align-items:center;
  justify-content:space-between;gap:0;padding:15% 5% 13%;text-align:center;
  box-shadow:inset 0 0 0 1px rgba(26,10,6,.2)}
.gx-vtd__cat{font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.16em;opacity:.7}
.gx-vtd__side{font-family:'Commit Mono',ui-monospace,monospace;font-size:5.5px;letter-spacing:.24em;opacity:.55}
.gx-vtd__line{display:block;width:26%;height:1px;background:rgba(26,10,6,.4);margin:2px 0}
.gx-vtd__name{font-size:clamp(7px,2.1cqi,9.5px);font-weight:500;line-height:1;letter-spacing:-.02em;font-style:italic}
.gx-vtd__hole{position:absolute;left:50%;top:50%;width:4.5%;aspect-ratio:1;transform:translate(-50%,-50%);
  border-radius:50%;background:#0A0A0A;box-shadow:inset 0 0 0 1px rgba(242,239,233,.2)}
.gx-vtd__dot{position:absolute;left:50%;top:6%;width:5px;height:5px;margin-left:-2.5px;border-radius:50%;background:#C8F065;
  box-shadow:0 0 10px #C8F065}
.gx-vtd__arm{position:absolute;right:2%;top:6%;width:34%;height:52%;transform-origin:88% 8%;transform:rotate(-24deg);
  transition:transform .8s cubic-bezier(.16,1,.3,1);pointer-events:none}
.gx-vtd__pivot{position:absolute;right:10%;top:0;width:16px;height:16px;border-radius:50%;background:#2A2927;
  box-shadow:inset 0 0 0 1px rgba(242,239,233,.22)}
.gx-vtd__needle{position:absolute;right:18%;top:8%;width:2px;height:86%;background:linear-gradient(180deg,#B7B6B0,#575853);
  transform:rotate(12deg);transform-origin:top center}
.gx-vtd__needle:after{content:"";position:absolute;left:-3px;bottom:-6px;width:8px;height:12px;background:#FF5C39;
  clip-path:polygon(50% 0,100% 100%,0 100%)}
.gx-vtd.is-playing .gx-vtd__arm{transform:rotate(-4deg)}
.gx-vtd__controls{position:absolute;left:20px;right:20px;bottom:12px;display:flex;align-items:center;gap:4px;
  font-family:'Commit Mono',ui-monospace,monospace}
.gx-vtd__btn{appearance:none;border:1px solid rgba(242,239,233,.18);background:transparent;color:#8A8B84;
  font-family:inherit;font-size:8px;letter-spacing:.14em;padding:5px 7px;min-height:26px;cursor:pointer;transition:.2s}
.gx-vtd__btn:hover{color:#F2EFE9;border-color:rgba(242,239,233,.4)}
.gx-vtd__btn:focus-visible{outline:none;box-shadow:0 0 0 1px #FF5C39}
.gx-vtd__btn--play{border-color:rgba(255,92,57,.4);color:#FF5C39}
.gx-vtd__btn--play:hover{background:#FF5C39;color:#1A0A06;border-color:#FF5C39}
.gx-vtd__btn.is-on{background:#FF5C39;color:#1A0A06;border-color:#FF5C39}
.gx-vtd__status{margin-left:auto;font-size:7.5px;letter-spacing:.16em;color:#5D5E58}
@media (max-width:520px){.gx-vtd__deck{width:min(64cqi,208px)}.gx-vtd__meta{left:14px;right:14px}
  .gx-vtd__controls{left:14px;right:14px}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col items-center justify-center overflow-hidden bg-[#0D0D0D] px-5 py-4 text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <div class="absolute inset-x-5 top-3 flex justify-between font-mono text-[8.5px] tracking-[0.15em] text-[#5D5E58]">
    <span>TURNTABLE / 26</span><span class="tabular-nums text-[#C8F065]" data-read>33 RPM · IDLE · 0&#176;</span>
  </div>
  <div class="relative grid aspect-square w-[min(74cqi,252px)] place-items-center">
    <div class="relative aspect-square w-[82%] cursor-grab rounded-full bg-[#0C0C0C] [box-shadow:0_18px_40px_rgba(0,0,0,0.6),inset_0_0_0_1px_rgba(242,239,233,0.1)] [touch-action:none]" data-platter>
      <div class="absolute inset-[3%] overflow-hidden rounded-full bg-[#0A0A0A] [box-shadow:inset_0_0_24px_rgba(0,0,0,0.9)]" data-record>
        <div class="absolute inset-[6%] rounded-full opacity-70 [background:repeating-radial-gradient(circle_at_50%_50%,rgba(242,239,233,0.09)_0_1px,transparent_1px_4px,transparent_4px_5px)]" aria-hidden="true"></div>
        <div class="absolute left-1/2 top-1/2 flex aspect-square w-[40%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-between gap-0 rounded-full bg-[#FF5C39] px-[5%] pb-[13%] pt-[15%] text-center text-[#1A0A06]">
          <span class="font-mono text-[6px] tracking-[0.16em] opacity-70">FV-026</span>
          <span class="font-mono text-[5.5px] tracking-[0.24em] opacity-55">SIDE A</span>
          <span class="text-[clamp(7px,2.1cqi,9.5px)] font-medium italic leading-none tracking-[-0.02em]">Long<br />exposure</span>
        </div>
        <div class="absolute left-1/2 top-1/2 aspect-square w-[5%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0A0A0A] [box-shadow:inset_0_0_0_1px_rgba(242,239,233,0.2)]" aria-hidden="true"></div>
      </div>
      <div class="absolute left-1/2 top-[6%] -ml-[2.5px] h-[5px] w-[5px] rounded-full bg-[#C8F065] [box-shadow:0_0_10px_#C8F065]" aria-hidden="true"></div>
    </div>
    <div class="pointer-events-none absolute right-[2%] top-[6%] h-[52%] w-[34%] origin-[88%_8%] rotate-[-24deg] transition-transform duration-700" data-arm aria-hidden="true">
      <span class="absolute right-[10%] top-0 h-4 w-4 rounded-full bg-[#2A2927] [box-shadow:inset_0_0_0_1px_rgba(242,239,233,0.22)]"></span>
      <span class="absolute right-[18%] top-[8%] h-[86%] w-0.5 origin-top rotate-[12deg] bg-[#7C7D78]"></span>
    </div>
  </div>
  <div class="absolute inset-x-5 bottom-3 flex items-center gap-1 font-mono">
    <button class="border border-[rgba(255,92,57,0.4)] bg-transparent px-1.5 py-1 font-mono text-[8px] tracking-[0.14em] text-[#FF5C39] transition hover:bg-[#FF5C39] hover:text-[#1A0A06]" type="button" data-play aria-pressed="false">PLAY</button>
    <button class="border border-[rgba(242,239,233,0.18)] bg-transparent px-1.5 py-1 font-mono text-[8px] tracking-[0.14em] text-[#8A8B84] transition hover:border-[rgba(242,239,233,0.4)] hover:text-[#F2EFE9]" type="button" data-rpm>33 RPM</button>
    <button class="border border-[rgba(242,239,233,0.18)] bg-transparent px-1.5 py-1 font-mono text-[8px] tracking-[0.14em] text-[#8A8B84] transition hover:border-[rgba(242,239,233,0.4)] hover:text-[#F2EFE9]" type="button" data-nudge>NUDGE</button>
    <span class="ml-auto text-[7.5px] tracking-[0.16em] text-[#5D5E58]" data-status>STOPPED</span>
  </div>
</div>
`;

const twCss = `
div[data-gx="vinyl-turntable-dial"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
div[data-gx="vinyl-turntable-dial"].is-playing [data-arm]{transform:rotate(-4deg)}
`;

function setup(root) {
  const platter = root.querySelector('[data-platter]');
  const record = root.querySelector('[data-record]');
  const read = root.querySelector('[data-read]');
  const playBtn = root.querySelector('[data-play]');
  const rpmBtn = root.querySelector('[data-rpm]');
  const nudge = root.querySelector('[data-nudge]');
  const status = root.querySelector('[data-status]');
  if (!platter || !record) return () => {};
  const ac = new AbortController();
  let angle = 0;
  let velocity = 0;
  let playing = false;
  let rpm = 33;
  let raf = 0;
  let last = performance.now();
  let dragging = false;
  let lastX = 0;

  const paint = () => {
    record.style.transform = 'rotate(' + angle.toFixed(2) + 'deg)';
    read.textContent = rpm + ' RPM · ' + (playing ? 'PLAYING' : Math.abs(velocity) > 4 ? 'COASTING' : 'IDLE') + ' · ' + Math.round(((angle % 360) + 360) % 360) + '\u00B0';
    status.textContent = playing ? 'ON AIR' : Math.abs(velocity) > 4 ? 'SPINNING DOWN' : 'STOPPED';
    playBtn.classList.toggle('is-on', playing);
    playBtn.textContent = playing ? 'PAUSE' : 'PLAY';
    playBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    root.classList.toggle('is-playing', playing);
  };

  const frame = (now) => {
    const dt = Math.min(60, now - last) / 1000;
    last = now;
    if (playing) {
      const target = rpm * 6.2;
      velocity += (target - velocity) * Math.min(1, dt * 1.6);
    } else if (!dragging) {
      velocity *= Math.pow(0.16, dt);
      if (Math.abs(velocity) < 0.6) velocity = 0;
    }
    angle = (angle + velocity * dt) % 360;
    paint();
    raf = requestAnimationFrame(frame);
  };

  platter.addEventListener('pointerdown', (event) => {
    dragging = true;
    lastX = event.clientX;
    platter.setPointerCapture(event.pointerId);
  }, { signal: ac.signal });
  platter.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const delta = event.clientX - lastX;
    lastX = event.clientX;
    angle = (angle + delta * 0.9) % 360;
    velocity = delta * 12;
    paint();
  }, { signal: ac.signal });
  const endDrag = () => { dragging = false; };
  platter.addEventListener('pointerup', endDrag, { signal: ac.signal });
  platter.addEventListener('pointercancel', endDrag, { signal: ac.signal });

  playBtn.addEventListener('click', () => { playing = !playing; paint(); }, { signal: ac.signal });
  rpmBtn.addEventListener('click', () => {
    rpm = rpm === 33 ? 45 : 33;
    rpmBtn.textContent = rpm + ' RPM';
    rpmBtn.classList.toggle('is-on', rpm === 45);
    paint();
  }, { signal: ac.signal });
  nudge.addEventListener('click', () => {
    velocity += 260;
    status.textContent = 'NUDGED';
  }, { signal: ac.signal });

  paint();
  raf = requestAnimationFrame(frame);

  return () => {
    ac.abort();
    cancelAnimationFrame(raf);
    root.classList.remove('is-playing');
    record.style.removeProperty('transform');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-vtd',
  componentName: 'VinylTurntableDial'
});

export const mount = component.mount;
export const code = component.code;
export default component;
