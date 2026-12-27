import { define } from '../_kit.js';

/* 16 — Gravity-well button
   Per-letter physics: on press, gravity spikes and the letters fall toward
   the centre of the button while a spring pulls them back home, so the label
   collapses and rebounds instead of scaling. Hold past 480 ms to charge. */

export const meta = {
  slug: 'gravity-well-button',
  name: 'Gravity-well button',
  group: 'CSS-3D & Micro-Craft',
  blurb: 'Every letter runs its own spring and gravity integrator: pressing spikes the well, the label collapses toward the centre and rebounds. Holding past 480 ms charges the button.',
  hint: 'press to drop the label · hold to charge'
};

const LABEL = 'LAUNCH';

const lettersHtml = LABEL.split('')
  .map((chr) => `<span class="fx-gw__letter" data-letter>${chr}</span>`)
  .join('');

const html = `
<div class="fx-gw" data-root>
  <button class="fx-gw__button" type="button" data-button aria-label="Launch">
    <span class="fx-gw__well" aria-hidden="true"></span>
    <span class="fx-gw__ring" data-ring aria-hidden="true"></span>
    <span class="fx-gw__label" data-label>${lettersHtml}</span>
    <span class="fx-gw__charge" aria-hidden="true"></span>
  </button>

  <div class="fx-gw__hud" aria-hidden="true">
    <span class="fx-gw__tag"><i></i>WELL · 9.2 g</span>
    <span class="fx-gw__read" data-read>IDLE</span>
  </div>

  <div class="fx-gw__meta">
    <p class="fx-gw__name">Gravity <em>well</em></p>
    <p class="fx-gw__note">Nine letters, nine springs. The label falls into the well and climbs back out with the same integrator.</p>
  </div>

  <p class="fx-gw__hint">PRESS TO DROP THE LABEL · HOLD TO CHARGE · RELEASE TO FIRE · ENTER DROPS</p>
</div>
`;

const css = `
.fx-gw{position:relative;width:100%;height:100%;overflow:hidden;background:#09090B;color:#F4F4F5;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;isolation:isolate;
  display:grid;place-items:center}
.fx-gw,.fx-gw *,.fx-gw *::before,.fx-gw *::after{box-sizing:border-box}
.fx-gw__button{position:relative;appearance:none;display:block;padding:0;border:0;background:transparent;
  cursor:pointer;width:min(76%,262px);height:74px;border-radius:6px;isolation:isolate}
.fx-gw__button::before{content:"";position:absolute;inset:0;border-radius:6px;
  border:1px solid rgba(244,244,245,.16);
  background:radial-gradient(120% 160% at 50% -30%,rgba(34,211,238,.16),transparent 62%),
    linear-gradient(180deg,#14141A,#0B0B0F);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 18px 38px rgba(0,0,0,.55);
  transition:border-color .25s,box-shadow .25s}
.fx-gw__button:hover::before{border-color:rgba(34,211,238,.5);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 18px 38px rgba(0,0,0,.55),0 0 0 4px rgba(34,211,238,.08)}
.fx-gw__button:focus-visible{outline:2px solid #A855F7;outline-offset:3px}
.fx-gw__button.is-charged::before{border-color:#A855F7;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 18px 38px rgba(0,0,0,.55),0 0 0 4px rgba(168,85,247,.18)}
.fx-gw__well{position:absolute;left:50%;top:50%;width:0;height:0;border-radius:50%;
  transform:translate(-50%,-50%);pointer-events:none;
  background:radial-gradient(circle,rgba(9,9,11,.95),rgba(9,9,11,.6) 52%,rgba(34,211,238,.14) 74%,transparent 88%);
  opacity:0;transition:opacity .3s}
.fx-gw__button.is-drop .fx-gw__well{opacity:1}
.fx-gw__ring{position:absolute;left:50%;top:50%;width:26px;height:26px;margin:-13px 0 0 -13px;
  border-radius:50%;border:1px solid rgba(34,211,238,.6);opacity:0;pointer-events:none}
.fx-gw__ring.is-live{animation:fx-gw-ring .72s cubic-bezier(.2,.8,.2,1) both}
@keyframes fx-gw-ring{
  0%{opacity:.9;transform:scale(.4)}
  100%{opacity:0;transform:scale(4.6)}
}
.fx-gw__label{position:relative;display:flex;align-items:center;justify-content:center;
  height:100%;gap:0;font-size:17px;font-weight:600;letter-spacing:.14em;color:#F4F4F5;
  pointer-events:none;z-index:2}
.fx-gw__letter{display:inline-block;will-change:transform;
  text-shadow:0 1px 0 rgba(9,9,11,.8),0 0 20px rgba(34,211,238,.16)}
.fx-gw__button.is-charged .fx-gw__letter{color:#EDE9FE;text-shadow:0 0 22px rgba(168,85,247,.6)}
.fx-gw__charge{position:absolute;left:0;bottom:0;height:2px;width:0;border-radius:2px;
  background:linear-gradient(90deg,#22D3EE,#A855F7);opacity:0;
  transition:opacity .2s;pointer-events:none}
.fx-gw__button.is-charging .fx-gw__charge{opacity:1}
.fx-gw__hud{position:absolute;left:16px;right:16px;top:13px;display:flex;align-items:baseline;
  justify-content:space-between;gap:10px;pointer-events:none;z-index:4;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.15em;text-transform:uppercase}
.fx-gw__tag{display:inline-flex;align-items:center;gap:6px;color:#A1A1AA}
.fx-gw__tag i{width:5px;height:5px;border-radius:50%;background:#A855F7;box-shadow:0 0 7px #A855F7}
.fx-gw__read{color:#22D3EE;font-variant-numeric:tabular-nums}
.fx-gw__meta{position:absolute;left:16px;right:16px;bottom:30px;z-index:4;pointer-events:none}
.fx-gw__name{margin:0;font-size:16px;letter-spacing:-.03em;font-weight:500}
.fx-gw__name em{font-style:normal;color:#A855F7}
.fx-gw__note{margin:4px 0 0;font-size:10px;line-height:1.45;color:#A1A1AA;max-width:44ch}
.fx-gw__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#52525B;pointer-events:none;z-index:4}
@container (max-width:430px){
  .fx-gw__note{display:none}
  .fx-gw__hint{display:none}
  .fx-gw__button{width:min(84%,232px);height:66px}
}
`;

const twHtml = `
<div class="relative grid h-full w-full place-items-center overflow-hidden bg-[#09090B] text-[#F4F4F5] [container-type:inline-size] [isolation:isolate]" data-root>
  <button class="fx-gw__button relative block h-[74px] w-[min(76%,262px)] cursor-pointer appearance-none rounded-md border-0 bg-transparent p-0 [isolation:isolate]" type="button" data-button aria-label="Launch">
    <span class="fx-gw__well pointer-events-none absolute left-1/2 top-1/2 h-0 w-0 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 transition-opacity" aria-hidden="true"></span>
    <span class="fx-gw__ring pointer-events-none absolute left-1/2 top-1/2 -ml-[13px] -mt-[13px] h-[26px] w-[26px] rounded-full border border-[#22D3EE99] opacity-0" data-ring aria-hidden="true"></span>
    <span class="relative z-[2] flex h-full items-center justify-center text-[17px] font-semibold tracking-[0.14em] text-[#F4F4F5]" data-label>${lettersHtml}</span>
    <span class="fx-gw__charge pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 rounded-sm opacity-0" aria-hidden="true"></span>
  </button>

  <div class="pointer-events-none absolute inset-x-4 top-3 z-[4] flex items-baseline justify-between gap-2.5 text-[8px] uppercase tracking-[0.15em]">
    <span class="inline-flex items-center gap-1.5 text-[#A1A1AA]"><i class="h-[5px] w-[5px] rounded-full bg-[#A855F7] shadow-[0_0_7px_#A855F7]"></i>WELL · 9.2 g</span>
    <span class="text-[#22D3EE] [font-variant-numeric:tabular-nums]" data-read>IDLE</span>
  </div>

  <div class="pointer-events-none absolute inset-x-4 bottom-[30px] z-[4]">
    <p class="m-0 text-base font-medium tracking-[-0.03em]">Gravity <em class="not-italic text-[#A855F7]">well</em></p>
    <p class="mb-0 mt-1 max-w-[44ch] text-[10px] leading-snug text-[#A1A1AA]">Nine letters, nine springs. The label falls into the well and climbs back out with the same integrator.</p>
  </div>

  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[4] m-0 text-center text-[7px] tracking-[0.18em] text-[#52525B]">PRESS TO DROP THE LABEL · HOLD TO CHARGE · RELEASE TO FIRE · ENTER DROPS</p>
</div>
`;

const twCss = `
.fx-gw__button::before{content:"";position:absolute;inset:0;border-radius:6px;border:1px_solid_rgba(244,244,245,0.16);background:radial-gradient(120%_160%_at_50%_-30%,rgba(34,211,238,0.16),transparent_62%),linear-gradient(180deg,#14141A,#0B0B0F);box-shadow:inset_0_1px_0_rgba(255,255,255,0.08),0_18px_38px_rgba(0,0,0,0.55);transition:border-color_0.25s,box-shadow_0.25s}
.fx-gw__button:hover::before{border-color:rgba(34,211,238,0.5);box-shadow:inset_0_1px_0_rgba(255,255,255,0.1),0_18px_38px_rgba(0,0,0,0.55),0_0_0_4px_rgba(34,211,238,0.08)}
.fx-gw__button:focus-visible{outline:2px solid #A855F7;outline-offset:3px}
.fx-gw__button.is-charged::before{border-color:#A855F7;box-shadow:inset_0_1px_0_rgba(255,255,255,0.1),0_18px_38px_rgba(0,0,0,0.55),0_0_0_4px_rgba(168,85,247,0.18)}
.fx-gw__well{background:radial-gradient(circle,rgba(9,9,11,0.95),rgba(9,9,11,0.6)_52%,rgba(34,211,238,0.14)_74%,transparent_88%)}
.fx-gw__button.is-drop .fx-gw__well{opacity:1}
.fx-gw__ring.is-live{animation:fx-gw-ring_0.72s_cubic-bezier(0.2,0.8,0.2,1)_both}
@keyframes fx-gw-ring{0%{opacity:0.9;transform:scale(0.4)}100%{opacity:0;transform:scale(4.6)}}
.fx-gw__letter{display:inline-block;will-change:transform;text-shadow:0_1px_0_rgba(9,9,11,0.8),0_0_20px_rgba(34,211,238,0.16)}
.fx-gw__button.is-charged .fx-gw__letter{color:#EDE9FE;text-shadow:0_0_22px_rgba(168,85,247,0.6)}
.fx-gw__charge{background:linear-gradient(90deg,#22D3EE,#A855F7);transition:opacity_0.2s}
.fx-gw__button.is-charging .fx-gw__charge{opacity:1}
`;

function setup(root) {
  const button = root.querySelector('[data-button]');
  const letters = Array.prototype.slice.call(root.querySelectorAll('[data-letter]'));
  const ring = root.querySelector('[data-ring]');
  const charge = root.querySelector('.fx-gw__charge');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const state = letters.map(() => ({ x: 0, y: 0, vx: 0, vy: 0 }));
  let gravity = 0;
  let holdTimer = 0;
  let chargeStart = 0;
  let charging = false;
  let raf = 0;

  function centreOf(index) {
    const total = letters.length - 1;
    return (index - total / 2) * -1;
  }

  function drop() {
    button.classList.add('is-drop');
    window.setTimeout(() => button.classList.remove('is-drop'), 620);
    gravity = 5.6;
    state.forEach((s, index) => {
      s.vy += 3.1 + Math.random() * 2.2;
      s.vx += centreOf(index) * 0.42 + (Math.random() - 0.5) * 1.2;
    });
    read.textContent = 'FALLING';
    window.setTimeout(() => { if (!charging) read.textContent = 'IDLE'; }, 900);
  }

  function fire() {
    ring.classList.remove('is-live');
    void ring.offsetWidth;
    ring.classList.add('is-live');
    read.textContent = 'FIRED';
    window.setTimeout(() => { read.textContent = 'IDLE'; }, 1100);
  }

  button.addEventListener('pointerdown', (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    chargeStart = Date.now();
    charging = true;
    button.classList.add('is-charging');
    charge.style.width = '0%';
    holdTimer = window.setTimeout(() => {
      button.classList.add('is-charged');
      read.textContent = 'CHARGED';
    }, 480);
    drop();
  }, { signal });

  button.addEventListener('pointerup', () => {
    const held = Date.now() - chargeStart;
    charging = false;
    window.clearTimeout(holdTimer);
    button.classList.remove('is-charging');
    if (button.classList.contains('is-charged')) {
      button.classList.remove('is-charged');
      fire();
    } else if (held > 160) {
      read.textContent = 'RELEASED';
      window.setTimeout(() => { read.textContent = 'IDLE'; }, 700);
    }
  }, { signal });

  button.addEventListener('pointerleave', () => {
    charging = false;
    window.clearTimeout(holdTimer);
    button.classList.remove('is-charging', 'is-charged');
  }, { signal });

  button.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      drop();
      window.setTimeout(fire, 480);
    } else if (event.key === ' ') {
      event.preventDefault();
      drop();
    }
  }, { signal });

  function tick() {
    gravity *= 0.9;
    state.forEach((s, index) => {
      const home = centreOf(index);
      s.vy += gravity;
      s.vx += (0 - s.x) * 0.11 + home * 0.012;
      s.vy += (0 - s.y) * 0.16;
      s.vx *= 0.9;
      s.vy *= 0.9;
      s.x += s.vx;
      s.y += s.vy;
      const letter = letters[index];
      letter.style.transform = 'translate3d(' + s.x.toFixed(2) + 'px,' + s.y.toFixed(2) + 'px,0) rotate(' + (s.x * 0.6).toFixed(2) + 'deg)';
    });
    if (charging) {
      const held = Date.now() - chargeStart;
      charge.style.width = Math.min(100, (held / 480) * 100).toFixed(1) + '%';
    }
    raf = window.requestAnimationFrame(tick);
  }

  if (reduce) {
    letters.forEach((letter) => { letter.style.transform = 'none'; });
    return () => { window.clearTimeout(holdTimer); ac.abort(); };
  }

  raf = window.requestAnimationFrame(tick);
  return () => {
    window.clearTimeout(holdTimer);
    window.cancelAnimationFrame(raf);
    ac.abort();
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-gw',
  componentName: 'GravityWellButton'
});

export const mount = component.mount;
export const code = component.code;
export default component;
