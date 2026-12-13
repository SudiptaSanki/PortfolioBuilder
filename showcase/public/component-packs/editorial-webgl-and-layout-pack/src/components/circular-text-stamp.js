import { define } from '../_kit.js';

/* 05 — Circular text stamp
   A letterpress seal: the text is set around a ring character by
   character, spun by an inertia model. Kick it, flip the direction or
   stop it, and the tachometer reports the live angular speed. */

export const meta = {
  slug: 'circular-text-stamp',
  name: 'Circular text stamp',
  group: 'Editorial Typography & Masks',
  blurb: 'A seal set around a ring letter by letter, spun with inertia. Kick it, reverse it or stop it, and the tachometer reads the live angular speed in RPM.',
  hint: 'click to spin'
};

const html = `
<div class="gx-cts__stage" data-stage>
  <div class="gx-cts__meta"><span>SEAL / 05</span><span data-read>0.0 RPM</span></div>
  <div class="gx-cts__dial">
    <svg class="gx-cts__ticks" viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="92" fill="none" stroke="rgba(242,239,233,.16)" stroke-width="1" stroke-dasharray="1 6" />
      <circle cx="100" cy="100" r="62" fill="none" stroke="rgba(255,92,57,.35)" stroke-width="1" />
      <circle cx="100" cy="100" r="47" fill="none" stroke="rgba(242,239,233,.1)" stroke-width="1" />
    </svg>
    <div class="gx-cts__ring" data-ring></div>
    <div class="gx-cts__core">
      <span class="gx-cts__star" aria-hidden="true">&#10022;</span>
      <span class="gx-cts__core-label">VOL. 09</span>
    </div>
  </div>
  <div class="gx-cts__controls">
    <button class="gx-cts__btn" type="button" data-kick>KICK</button>
    <button class="gx-cts__btn" type="button" data-flip aria-pressed="false">REVERSE</button>
    <button class="gx-cts__btn" type="button" data-stop>STOP</button>
  </div>
  <p class="gx-cts__foot">EST. 2026 · CHARCOAL &amp; VERMILION</p>
</div>
`;

const css = `
.gx-cts{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#F2EFE9;
  background:radial-gradient(110% 110% at 50% 30%,#161514,#0E0E0E 60%,#090909);container-type:inline-size;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-cts *,.gx-cts *::before,.gx-cts *::after{box-sizing:border-box}
.gx-cts__stage{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.gx-cts__meta{position:absolute;top:14px;left:22px;right:22px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.15em;color:#5D5E58}
.gx-cts__meta [data-read]{color:#C8F065;font-variant-numeric:tabular-nums}
.gx-cts__dial{position:relative;width:min(66cqi,236px);aspect-ratio:1;display:grid;place-items:center;cursor:grab}
.gx-cts__dial:active{cursor:grabbing}
.gx-cts__ticks{position:absolute;inset:0;width:100%;height:100%}
.gx-cts__ring{position:absolute;inset:0;will-change:transform}
.gx-cts__ch{position:absolute;left:50%;top:50%;font-family:'Commit Mono',ui-monospace,monospace;font-size:clamp(7px,2.1cqi,10px);
  letter-spacing:.02em;color:#F2EFE9;transform-origin:50% 50%;will-change:transform}
.gx-cts__ch--accent{color:#FF5C39}
.gx-cts__core{position:relative;display:grid;place-items:center;gap:2px;width:46%;aspect-ratio:1;border-radius:50%;
  background:#FF5C39;color:#1A0A06;box-shadow:0 18px 50px rgba(255,92,57,.22),inset 0 0 0 1px rgba(26,10,6,.25)}
.gx-cts__star{font-size:clamp(20px,6cqi,30px);line-height:1}
.gx-cts__core-label{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.16em}
.gx-cts__controls{position:absolute;left:22px;bottom:14px;display:flex;gap:4px}
.gx-cts__btn{appearance:none;border:1px solid rgba(242,239,233,.16);background:transparent;color:#8A8B84;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.14em;padding:5px 7px;min-height:26px;
  cursor:pointer;transition:.22s}
.gx-cts__btn:hover{color:#F2EFE9;border-color:rgba(242,239,233,.4)}
.gx-cts__btn:focus-visible{outline:none;box-shadow:0 0 0 1px #FF5C39}
.gx-cts__foot{position:absolute;right:22px;bottom:16px;margin:0;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:8px;letter-spacing:.18em;color:#4A4B46;text-align:right}
@media (max-width:520px){.gx-cts__meta{left:16px;right:16px}.gx-cts__controls{left:16px}.gx-cts__foot{right:16px}
  .gx-cts__dial{width:min(58cqi,210px)}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full items-center justify-center overflow-hidden bg-[#0E0E0E] text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <div class="absolute inset-x-5 top-3.5 flex justify-between font-mono text-[9px] tracking-[0.15em] text-[#5D5E58]">
    <span>SEAL / 05</span><span class="tabular-nums text-[#C8F065]" data-read>0.0 RPM</span>
  </div>
  <div class="relative grid aspect-square w-[min(66cqi,236px)] cursor-grab place-items-center active:cursor-grabbing">
    <svg class="absolute inset-0 h-full w-full" viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="92" fill="none" stroke="rgba(242,239,233,0.16)" stroke-width="1" stroke-dasharray="1 6" />
      <circle cx="100" cy="100" r="62" fill="none" stroke="rgba(255,92,57,0.35)" stroke-width="1" />
      <circle cx="100" cy="100" r="47" fill="none" stroke="rgba(242,239,233,0.1)" stroke-width="1" />
    </svg>
    <div class="absolute inset-0" data-ring></div>
    <div class="relative grid aspect-square w-[46%] place-items-center gap-0.5 rounded-full bg-[#FF5C39] text-[#1A0A06] [box-shadow:0_18px_50px_rgba(255,92,57,0.22),inset_0_0_0_1px_rgba(26,10,6,0.25)]">
      <span class="text-[clamp(20px,6cqi,30px)] leading-none" aria-hidden="true">&#10022;</span>
      <span class="font-mono text-[7.5px] tracking-[0.16em]">VOL. 09</span>
    </div>
  </div>
  <div class="absolute bottom-3.5 left-5 flex gap-1">
    <button class="border border-[rgba(242,239,233,0.16)] bg-transparent px-1.5 py-1 font-mono text-[8.5px] tracking-[0.14em] text-[#8A8B84] transition hover:border-[rgba(242,239,233,0.4)] hover:text-[#F2EFE9]" type="button" data-kick>KICK</button>
    <button class="border border-[rgba(242,239,233,0.16)] bg-transparent px-1.5 py-1 font-mono text-[8.5px] tracking-[0.14em] text-[#8A8B84] transition hover:border-[rgba(242,239,233,0.4)] hover:text-[#F2EFE9]" type="button" data-flip aria-pressed="false">REVERSE</button>
    <button class="border border-[rgba(242,239,233,0.16)] bg-transparent px-1.5 py-1 font-mono text-[8.5px] tracking-[0.14em] text-[#8A8B84] transition hover:border-[rgba(242,239,233,0.4)] hover:text-[#F2EFE9]" type="button" data-stop>STOP</button>
  </div>
  <p class="absolute bottom-4 right-5 m-0 text-right font-mono text-[8px] tracking-[0.18em] text-[#4A4B46]">EST. 2026 · CHARCOAL &amp; VERMILION</p>
</div>
`;

const twCss = `
div[data-gx="circular-text-stamp"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
div[data-gx="circular-text-stamp"] .gx-cts__ch{position:absolute;left:50%;top:50%;font-family:'Commit Mono',ui-monospace,monospace;transform-origin:50% 50%;color:#F2EFE9}
div[data-gx="circular-text-stamp"] .gx-cts__ch--accent{color:#FF5C39}
div[data-gx="circular-text-stamp"] [data-ring]{will-change:transform}
`;

function setup(root) {
  const dial = root.querySelector('.gx-cts__dial');
  const ring = root.querySelector('[data-ring]');
  const read = root.querySelector('[data-read]');
  const kickBtn = root.querySelector('[data-kick]');
  const flipBtn = root.querySelector('[data-flip]');
  const stopBtn = root.querySelector('[data-stop]');
  if (!dial || !ring) return () => {};

  const ac = new AbortController();
  const text = 'EDITORIAL · CANVAS · THIRTY PIECES · ';
  let angle = 0;
  let speed = 14;
  let direction = 1;
  let radius = 0;
  let raf = 0;
  let last = performance.now();
  let observer = null;

  const size = () => {
    radius = Math.round(dial.clientWidth / 2 - Math.max(6, dial.clientWidth * 0.045));
    Array.from(ring.children).forEach((element) => {
      element.style.transform = 'translate(-50%,-50%) rotate(' + element.dataset.angle + 'deg) translateY(-' + radius + 'px)';
    });
  };

  const build = () => {
    ring.textContent = '';
    const characters = Array.from(text);
    const step = 360 / characters.length;
    characters.forEach((character, i) => {
      const span = document.createElement('span');
      span.className = 'gx-cts__ch' + (character === '·' ? ' gx-cts__ch--accent' : '');
      span.textContent = character;
      span.dataset.angle = String(step * i);
      span.style.fontSize = '';
      ring.appendChild(span);
    });
    size();
  };

  const frame = (now) => {
    const dt = Math.min(48, now - last);
    last = now;
    angle = (angle + speed * direction * (dt / 1000)) % 360;
    ring.style.transform = 'rotate(' + angle.toFixed(2) + 'deg)';
    read.textContent = Math.abs(speed).toFixed(1) + ' RPM';
    raf = requestAnimationFrame(frame);
  };

  const kick = () => { speed = Math.min(180, Math.abs(speed) + 78); };
  const flip = () => {
    direction *= -1;
    flipBtn.setAttribute('aria-pressed', direction === -1 ? 'true' : 'false');
    flipBtn.style.color = direction === -1 ? '#FF5C39' : '';
  };
  const stop = () => { speed = 0; };

  kickBtn.addEventListener('click', kick, { signal: ac.signal });
  flipBtn.addEventListener('click', flip, { signal: ac.signal });
  stopBtn.addEventListener('click', stop, { signal: ac.signal });
  dial.addEventListener('click', kick, { signal: ac.signal });

  if ('ResizeObserver' in window) {
    observer = new ResizeObserver(size);
    observer.observe(dial);
  }

  build();
  raf = requestAnimationFrame(frame);

  return () => {
    ac.abort();
    cancelAnimationFrame(raf);
    if (observer) observer.disconnect();
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-cts',
  componentName: 'CircularTextStamp'
});

export const mount = component.mount;
export const code = component.code;
export default component;
