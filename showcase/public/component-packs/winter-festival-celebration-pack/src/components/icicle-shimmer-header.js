import { define } from '../_kit.js';

/* 03 — Icicle shimmer header
   A shop header with a fringe of icicles on the eaves. The temperature dial
   grows and melts them, and passing the pointer sends a shine along the ice. */

export const meta = {
  slug: 'icicle-shimmer-header',
  name: 'Icicle shimmer header',
  group: 'Snow, Frost & Winter Atmosphere',
  blurb: 'A market header with real icicles on the eaves. One temperature dial lengthens or melts them; a pointer pass runs a shine along the row and the readout names the state.',
  hint: 'drag the temperature'
};

const html = `
<header class="wf-ish__bar">
  <span class="wf-ish__brand">North Market <i>07</i></span>
  <nav class="wf-ish__nav" aria-label="Market sections">
    <span>Winter hall</span><span>Lights</span><span>Gifts</span>
  </nav>
  <span class="wf-ish__chip">3 pieces · ₹4,800</span>
</header>
<div class="wf-ish__eaves" aria-hidden="true"></div>
<section class="wf-ish__body">
  <p class="wf-ish__eyebrow">EAVES / ICE STUDY</p>
  <h3 class="wf-ish__title">Frost on<br /><em>the eaves.</em></h3>
  <p class="wf-ish__read" data-read>-09°C · FROSTED · 09 SPIKES</p>
</section>
<div class="wf-ish__ctl">
  <span class="wf-ish__label">Eaves</span>
  <input class="wf-ish__range" type="range" min="-12" max="4" step="1" value="-9" data-temp aria-label="Eaves temperature" />
  <button type="button" class="wf-ish__btn" data-snap>Thaw</button>
</div>
`;

const css = `
.wf-ish{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;
  background:radial-gradient(120% 130% at 12% 0%,#16232C 0%,#0C1218 52%,#080B0F 100%);
  color:#EDF2F4;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;
  display:flex;flex-direction:column}
.wf-ish *,.wf-ish *::before,.wf-ish *::after{box-sizing:border-box}
.wf-ish__bar{position:relative;display:flex;align-items:center;gap:16px;padding:13px 18px 12px;
  border-bottom:1px solid rgba(201,220,228,.16);background:linear-gradient(180deg,rgba(24,38,48,.72),rgba(12,19,24,.5))}
.wf-ish__brand{font-size:13px;letter-spacing:-.01em;white-space:nowrap}
.wf-ish__brand i{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.12em;color:#8FC7D8;border:1px solid rgba(143,199,216,.4);padding:2px 4px;margin-left:4px;vertical-align:1px}
.wf-ish__nav{display:flex;gap:13px;margin-left:auto;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:8px;letter-spacing:.13em;color:#8C9AA3;white-space:nowrap}
.wf-ish__nav span:first-child{color:#E4C27B}
.wf-ish__chip{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;
  color:#C9DCE4;border:1px solid rgba(201,220,228,.22);padding:5px 7px;white-space:nowrap}
.wf-ish__eaves{position:relative;height:78px;flex:none;background:linear-gradient(180deg,#0F171D,#0B1116);
  border-bottom:1px solid rgba(201,220,228,.07)}
.wf-ish__eaves::before{content:'';position:absolute;inset:0 0 auto 0;height:6px;
  background:linear-gradient(180deg,#2A3A44,#131E25);box-shadow:0 4px 8px rgba(0,0,0,.5)}
.wf-ish__drip{position:absolute;top:4px;left:9%;width:100%;height:100%;pointer-events:none;
  background:
    linear-gradient(180deg,rgba(223,241,247,.96),rgba(159,198,214,.92) 58%,rgba(117,163,180,.88)),
    linear-gradient(180deg,rgba(223,241,247,.96),rgba(159,198,214,.92) 58%,rgba(117,163,180,.88));
  background-repeat:no-repeat;
  background-size:26px 100%,26px 100%;
  background-position:0 0,120px 0;
  clip-path:polygon(0 0,26px 0,26px 100%,13px 46%,0 100%);
  background-clip:border-box;
  filter:drop-shadow(0 3px 6px rgba(4,10,14,.5))}
.wf-ish__drip--b{left:42%;background-position:0 0,190px 0}
.wf-ish__drip--c{left:74%;background-position:0 0,150px 0}
.wf-ish__body{position:relative;flex:1;padding:16px 20px 0;min-height:0}
.wf-ish__eyebrow{margin:0 0 8px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.2em;color:#7E8C95}
.wf-ish__title{margin:0;font-size:clamp(24px,4.2vw,34px);font-weight:500;line-height:.94;letter-spacing:-.045em}
.wf-ish__title em{font-style:normal;font-weight:300;color:#9FC6D6}
.wf-ish__read{position:absolute;right:20px;bottom:6px;margin:0;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:8px;letter-spacing:.12em;color:#C9DCE4;font-variant-numeric:tabular-nums}
.wf-ish__ctl{position:relative;display:flex;align-items:center;gap:10px;padding:12px 20px 14px;
  border-top:1px solid rgba(201,220,228,.1)}
.wf-ish__label{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.18em;
  color:#8C9AA3;text-transform:uppercase}
.wf-ish__range{flex:1;appearance:none;-webkit-appearance:none;height:22px;background:transparent;cursor:pointer}
.wf-ish__range::-webkit-slider-runnable-track{height:2px;background:linear-gradient(90deg,#8FC7D8,#2C3D46)}
.wf-ish__range::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:12px;height:12px;margin-top:-5px;
  background:#EAF3F6;border:1px solid #0B1116;box-shadow:0 0 0 1px rgba(143,199,216,.8)}
.wf-ish__range::-moz-range-track{height:2px;background:#33454F}
.wf-ish__range::-moz-range-thumb{width:12px;height:12px;border:1px solid #0B1116;background:#EAF3F6;border-radius:0}
.wf-ish__range:focus-visible{outline:1px solid #8FC7D8;outline-offset:3px}
.wf-ish__btn{appearance:none;cursor:pointer;min-height:30px;padding:6px 10px;border:1px solid rgba(228,194,123,.42);
  background:transparent;color:#E4C27B;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.14em;text-transform:uppercase;transition:background .25s,color .25s}
.wf-ish__btn:hover{background:#E4C27B;color:#191307}
.wf-ish__btn:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
.wf-ish .wf-ish__ice{position:absolute;top:0;transform-origin:top center;will-change:transform;
  background:linear-gradient(180deg,rgba(230,244,249,.97),rgba(159,198,214,.93) 56%,rgba(110,156,175,.9));
  transition:transform .5s cubic-bezier(.2,.9,.2,1),opacity .5s;
  filter:drop-shadow(0 4px 7px rgba(3,8,11,.55))}
.wf-ish .wf-ish__ice::after{content:'';position:absolute;left:22%;top:0;width:22%;height:100%;
  background:linear-gradient(180deg,rgba(255,255,255,.85),rgba(255,255,255,0));opacity:.5}
.wf-ish.is-shimmer .wf-ish__ice{animation:wf-ish-shine 2.2s linear infinite}
.wf-ish.is-shimmer .wf-ish__ice:nth-child(odd){animation-delay:.5s}
.wf-ish.is-thaw .wf-ish__ice{opacity:.55}
.wf-ish.is-thaw .wf-ish__drip{opacity:0;transition:opacity .4s}
@keyframes wf-ish-shine{0%{filter:drop-shadow(0 4px 7px rgba(3,8,11,.55)) brightness(1)}
  48%{filter:drop-shadow(0 4px 7px rgba(3,8,11,.55)) brightness(1.45)}
  100%{filter:drop-shadow(0 4px 7px rgba(3,8,11,.55)) brightness(1)}}
@media (max-width:520px){.wf-ish__nav{display:none}.wf-ish__chip{display:none}
  .wf-ish__eaves{height:64px}.wf-ish__read{position:static;margin-top:8px}}
`;

const twHtml = `
<div class="wf-ish relative flex h-full min-h-[300px] w-full flex-col overflow-hidden bg-[#0A0F14] font-sans text-[#EDF2F4]">
  <header class="relative flex items-center gap-4 border-b border-[rgba(201,220,228,0.16)] bg-[linear-gradient(180deg,rgba(24,38,48,0.72),rgba(12,19,24,0.5))] px-[18px] pb-3 pt-[13px]">
    <span class="whitespace-nowrap text-[13px] tracking-[-0.01em]">North Market <i class="ml-1 border border-[rgba(143,199,216,0.4)] px-1 py-px align-[1px] font-mono text-[8px] not-italic tracking-[0.12em] text-[#8FC7D8]">07</i></span>
    <nav class="ml-auto hidden gap-[13px] whitespace-nowrap font-mono text-[8px] tracking-[0.13em] text-[#8C9AA3] sm:flex" aria-label="Market sections">
      <span class="text-[#E4C27B]">Winter hall</span><span>Lights</span><span>Gifts</span>
    </nav>
    <span class="hidden whitespace-nowrap border border-[rgba(201,220,228,0.22)] px-[7px] py-[5px] font-mono text-[8px] tracking-[0.1em] text-[#C9DCE4] sm:inline">3 pieces · ₹4,800</span>
  </header>
  <div class="wf-ish__eaves relative h-16 flex-none border-b border-[rgba(201,220,228,0.07)] bg-[linear-gradient(180deg,#0F171D,#0B1116)] sm:h-[78px]" aria-hidden="true">

  </div>
  <section class="relative min-h-0 flex-1 px-5 pt-4">
    <p class="mb-2 mt-0 font-mono text-[7.5px] tracking-[0.2em] text-[#7E8C95]">EAVES / ICE STUDY</p>
    <h3 class="m-0 text-[clamp(24px,4.2vw,34px)] font-medium leading-[0.94] tracking-[-0.045em]">Frost on<br /><em class="font-light not-italic text-[#9FC6D6]">the eaves.</em></h3>
    <p class="m-0 mt-3 font-mono text-[8px] tabular-nums tracking-[0.12em] text-[#C9DCE4] sm:absolute sm:-bottom-1 sm:right-5 sm:mt-0" data-read>-09°C · FROSTED · 09 SPIKES</p>
  </section>
  <div class="relative flex items-center gap-2.5 border-t border-[rgba(201,220,228,0.1)] px-5 pb-3.5 pt-3">
    <span class="font-mono text-[7.5px] uppercase tracking-[0.18em] text-[#8C9AA3]">Eaves</span>
    <input class="h-[22px] flex-1 cursor-pointer appearance-none bg-transparent" type="range" min="-12" max="4" step="1" value="-9" data-temp aria-label="Eaves temperature" />
    <button type="button" class="min-h-[30px] cursor-pointer border border-[rgba(228,194,123,0.42)] bg-transparent px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-[#E4C27B]" data-snap>Thaw</button>
  </div>
</div>
`;

const twCss = `
.wf-ish__drip{background:linear-gradient(180deg,rgba(223,241,247,0.96),rgba(159,198,214,0.92) 58%,rgba(117,163,180,0.88)),linear-gradient(180deg,rgba(223,241,247,0.96),rgba(159,198,214,0.92) 58%,rgba(117,163,180,0.88));background-repeat:no-repeat;background-size:26px 100%,26px 100%;background-position:0 0,120px 0;clip-path:polygon(0 0,26px 0,26px 100%,13px 46%,0 100%);filter:drop-shadow(0 3px 6px rgba(4,10,14,0.5));transition:opacity .4s}
.wf-ish__drip--b{background-position:0 0,190px 0}
.wf-ish__drip--c{background-position:0 0,150px 0}
.wf-ish__eaves::before{content:'';position:absolute;inset:0 0 auto 0;height:6px;background:linear-gradient(180deg,#2A3A44,#131E25);box-shadow:0 4px 8px rgba(0,0,0,0.5)}
.wf-ish__range::-webkit-slider-runnable-track{height:2px;background:linear-gradient(90deg,#8FC7D8,#2C3D46)}
.wf-ish__range::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:12px;height:12px;margin-top:-5px;background:#EAF3F6;border:1px solid #0B1116;box-shadow:0 0 0 1px rgba(143,199,216,0.8)}
.wf-ish__range::-moz-range-track{height:2px;background:#33454F}
.wf-ish__range::-moz-range-thumb{width:12px;height:12px;border:1px solid #0B1116;background:#EAF3F6;border-radius:0}
.wf-ish__range:focus-visible{outline:1px solid #8FC7D8;outline-offset:3px}
.wf-ish__btn{transition:background .25s,color .25s}
.wf-ish__btn:hover{background:#E4C27B;color:#191307}
.wf-ish__btn:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
.wf-ish .wf-ish__ice{position:absolute;top:0;transform-origin:top center;will-change:transform;background:linear-gradient(180deg,rgba(230,244,249,0.97),rgba(159,198,214,0.93) 56%,rgba(110,156,175,0.9));transition:transform .5s cubic-bezier(.2,.9,.2,1),opacity .5s;filter:drop-shadow(0 4px 7px rgba(3,8,11,0.55))}
.wf-ish .wf-ish__ice::after{content:'';position:absolute;left:22%;top:0;width:22%;height:100%;background:linear-gradient(180deg,rgba(255,255,255,0.85),rgba(255,255,255,0));opacity:.5}
.wf-ish.is-shimmer .wf-ish__ice{animation:wf-ish-shine 2.2s linear infinite}
.wf-ish.is-shimmer .wf-ish__ice:nth-child(odd){animation-delay:.5s}
.wf-ish.is-thaw .wf-ish__ice{opacity:.55}
.wf-ish.is-thaw .wf-ish__drip{opacity:0}
@keyframes wf-ish-shine{0%{filter:drop-shadow(0 4px 7px rgba(3,8,11,0.55)) brightness(1)}48%{filter:drop-shadow(0 4px 7px rgba(3,8,11,0.55)) brightness(1.45)}100%{filter:drop-shadow(0 4px 7px rgba(3,8,11,0.55)) brightness(1)}}
`;

function setup(root) {
  const range = root.querySelector('[data-temp]');
  const read = root.querySelector('[data-read]');
  const snap = root.querySelector('[data-snap]');
  const bar = root.querySelector('.wf-ish__eaves');
  const ac = new AbortController();

  const spikes = [
    { left: '4%', w: 18, h: 52 },
    { left: '8.5%', w: 13, h: 34 },
    { left: '12%', w: 22, h: 66 },
    { left: '18%', w: 11, h: 26 },
    { left: '21.5%', w: 20, h: 58 },
    { left: '28%', w: 15, h: 42 },
    { left: '33%', w: 24, h: 70 },
    { left: '39%', w: 12, h: 30 },
    { left: '43%', w: 19, h: 54 },
    { left: '49%', w: 14, h: 38 },
    { left: '54%', w: 23, h: 64 },
    { left: '60%', w: 12, h: 28 },
    { left: '64%', w: 20, h: 50 },
    { left: '70%', w: 16, h: 44 },
    { left: '75%', w: 25, h: 72 },
    { left: '81%', w: 11, h: 30 },
    { left: '85%', w: 19, h: 56 },
    { left: '91%', w: 15, h: 40 }
  ];

  const row = root.querySelector('.wf-ish__eaves');
  const made = [];
  if (row) {
    spikes.forEach((spike, index) => {
      const el = document.createElement('span');
      el.className = 'wf-ish__ice';
      el.setAttribute('aria-hidden', 'true');
      el.style.position = 'absolute';
      el.style.left = spike.left;
      el.style.top = '4px';
      el.style.width = spike.w + 'px';
      el.style.height = spike.h + 'px';
      el.style.clipPath = 'polygon(0 0,100% 0,64% 100%,42% 58%,22% 100%)';
      if (index % 3 === 0) el.style.opacity = '0.92';
      row.appendChild(el);
      made.push(el);
    });
  }

  const apply = () => {
    const value = Number(range ? range.value : -9);
    const k = Math.max(0, Math.min(1, (4 - value) / 16));
    made.forEach((el, index) => {
      const wobble = 0.82 + ((index * 37) % 23) / 100;
      el.style.transform = 'scaleY(' + (k * wobble).toFixed(3) + ')';
    });
    root.classList.toggle('is-thaw', value > 0);
    if (read) {
      const state = value > 0 ? 'THAWING' : value > -4 ? 'DRIPPING' : 'FROSTED';
      const count = value > 0 ? '00 SPIKES' : String(Math.max(1, Math.round(18 * k))).padStart(2, '0') + ' SPIKES';
      read.textContent = (value < 0 ? '-' : '+') + String(Math.abs(value)).padStart(2, '0') + '°C · ' + state + ' · ' + count;
    }
    if (snap) snap.textContent = value > 0 ? 'Freeze' : 'Thaw';
  };

  if (range) {
    range.addEventListener('input', apply, { signal: ac.signal });
  }
  if (snap) {
    snap.addEventListener('click', () => {
      if (!range) return;
      range.value = Number(range.value) > 0 ? '-10' : '3';
      apply();
    }, { signal: ac.signal });
  }
  if (bar) {
    bar.addEventListener('pointermove', () => root.classList.add('is-shimmer'), { signal: ac.signal });
    bar.addEventListener('pointerleave', () => root.classList.remove('is-shimmer'), { signal: ac.signal });
  }

  apply();

  return () => {
    ac.abort();
    made.forEach((el) => el.remove());
    root.classList.remove('is-shimmer', 'is-thaw');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-ish',
  componentName: 'IcicleShimmerHeader'
});

export const mount = component.mount;
export const code = component.code;
export default component;
