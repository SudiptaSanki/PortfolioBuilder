import { define } from '../_kit.js';

/* 03 — Winamp-style 12-band EQ meter
   Twelve bands on a dark spectrum deck: each band runs a decaying level
   around a preset curve, peaks hold for a beat, and clicking a band steps its
   gain up so the curve you hear is the curve you see. */

export const meta = {
  slug: 'winamp-eq-meter',
  name: 'Winamp-style 12-band EQ',
  group: 'Aqua & Chrome Controls',
  blurb: 'Twelve bands of segments on a dark deck, each running a decaying level around a preset curve. Peaks hold for a beat; click a band to step its gain and the curve moves with it.',
  hint: 'click a band · presets · play/pause'
};

const BANDS = ['60', '100', '170', '310', '600', '1k', '2k', '4k', '6k', '8k', '12k', '16k'];
const PRESETS = {
  ROCK: [0.78, 0.7, 0.6, 0.44, 0.34, 0.42, 0.56, 0.68, 0.6, 0.52, 0.46, 0.4],
  CLUB: [0.86, 0.8, 0.66, 0.5, 0.4, 0.36, 0.34, 0.44, 0.58, 0.7, 0.78, 0.84],
  FLAT: [0.42, 0.42, 0.42, 0.42, 0.42, 0.42, 0.42, 0.42, 0.42, 0.42, 0.42, 0.42]
};

const bandHtml = BANDS.map((label, index) => `
      <button class="fx-eq__band" type="button" data-band="${index}" aria-label="Band ${label} hertz">
        <span class="fx-eq__col" data-col></span>
        <span class="fx-eq__peak" data-peak aria-hidden="true"></span>
        <b>${label}</b>
      </button>`).join('');

const html = `
<div class="fx-eq" data-root>
  <div class="fx-eq__deck">
    <header class="fx-eq__head">
      <span class="fx-eq__brand">AQUAMP<b>2.4</b></span>
      <span class="fx-eq__preset" data-preset>ROCK</span>
      <span class="fx-eq__time" data-clock aria-hidden="true">00:00</span>
    </header>

    <div class="fx-eq__scope" aria-hidden="true"><span data-scope></span></div>

    <div class="fx-eq__bands" role="group" aria-label="Twelve band equaliser">${bandHtml}
    </div>

    <div class="fx-eq__rail">
      <div class="fx-eq__preamp" aria-hidden="true"><i data-preamp></i><span>PRE</span></div>
      <div class="fx-eq__buttons" role="group" aria-label="Equaliser presets">
        <button class="fx-eq__key is-on" type="button" data-preset-key="ROCK">ROCK</button>
        <button class="fx-eq__key" type="button" data-preset-key="CLUB">CLUB</button>
        <button class="fx-eq__key" type="button" data-preset-key="FLAT">FLAT</button>
      </div>
      <button class="fx-eq__play" type="button" data-play aria-pressed="true" aria-label="Pause meter">
        <i aria-hidden="true"></i><span data-play-label>PAUSE</span>
      </button>
    </div>

    <p class="fx-eq__hint">CLICK A BAND TO STEP ITS GAIN · PRESETS RECURVE THE DECK</p>
  </div>
</div>
`;

const css = `
.fx-eq{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(78% 62% at 50% 30%,#123A48,#071E27 68%,#040F15 100%);color:#C8F2FF;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-eq,.fx-eq *,.fx-eq *::before,.fx-eq *::after{box-sizing:border-box}
.fx-eq__deck{position:relative;height:100%;display:flex;flex-direction:column;gap:clamp(6px,1.4cqw,10px);
  padding:clamp(10px,2.6cqw,18px)}
.fx-eq__head{display:flex;align-items:center;gap:10px;padding:5px 9px;border-radius:6px;
  background:linear-gradient(180deg,#143642,#0A2530);border:1px solid rgba(140,220,255,.3);
  box-shadow:0 1px 0 rgba(190,240,255,.24) inset,0 4px 10px rgba(0,0,0,.4)}
.fx-eq__brand{font-family:'Michroma','Archivo',sans-serif;font-size:9px;letter-spacing:.06em;color:#8FE6FF}
.fx-eq__brand b{font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;color:#4E8DA1;margin-left:4px;letter-spacing:0}
.fx-eq__preset{margin-left:auto;font-family:'Silkscreen',ui-monospace,monospace;font-size:7px;letter-spacing:.08em;
  color:#0B2A33;background:linear-gradient(180deg,#C6FFE4,#7BE9B4);padding:3px 6px 2px;border-radius:3px;
  box-shadow:0 1px 0 rgba(255,255,255,.8) inset}
.fx-eq__time{font-family:'Silkscreen',ui-monospace,monospace;font-size:8px;color:#7FD9F2;letter-spacing:.06em;
  font-variant-numeric:tabular-nums}
.fx-eq__scope{position:relative;height:clamp(22px,5cqw,34px);border-radius:4px;overflow:hidden;
  background:linear-gradient(180deg,#02141B,#062631);border:1px solid rgba(140,220,255,.22);
  box-shadow:0 2px 6px rgba(0,0,0,.5) inset}
.fx-eq__scope span{position:absolute;left:0;right:0;top:50%;height:2px;margin-top:-1px;
  background:linear-gradient(90deg,transparent,#4FE3FF 12%,#B6FFDD 50%,#4FE3FF 88%,transparent);
  filter:blur(.4px);transform-origin:50% 50%;
  animation:fx-eq-scope 2.6s ease-in-out infinite alternate}
@keyframes fx-eq-scope{
  0%{transform:scaleY(.6) scaleX(1.02)}
  50%{transform:scaleY(3.4) scaleX(.98)}
  100%{transform:scaleY(1.2) scaleX(1)}
}
.fx-eq__bands{flex:1;min-height:0;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:clamp(2px,.7cqw,5px)}
.fx-eq__band{position:relative;appearance:none;border:0;padding:0;background:transparent;cursor:pointer;
  display:grid;grid-template-rows:minmax(0,1fr) auto;gap:3px;border-radius:3px}
.fx-eq__band:focus-visible{outline:2px solid #4FE3FF;outline-offset:1px}
.fx-eq__col{position:relative;display:flex;flex-direction:column-reverse;gap:2px;padding:2px;border-radius:3px;
  background:linear-gradient(180deg,#04191F,#062229);border:1px solid rgba(120,210,245,.16);
  box-shadow:0 2px 6px rgba(0,0,0,.55) inset;overflow:hidden}
.fx-eq__col i{display:block;flex:1;border-radius:1px;background:rgba(90,180,205,.12);
  box-shadow:0 0 0 1px rgba(0,0,0,.28) inset;transition:background .08s linear}
.fx-eq__col i.is-low{background:linear-gradient(180deg,#9BFFD8,#35D6A0)}
.fx-eq__col i.is-mid{background:linear-gradient(180deg,#C9FFE8,#FFE98A)}
.fx-eq__col i.is-hot{background:linear-gradient(180deg,#FFE2E2,#FF6B8B)}
.fx-eq__peak{position:absolute;left:3px;right:3px;bottom:18px;height:2px;opacity:0;background:#EFFFFF;
  box-shadow:0 0 6px #9BFFEA;transition:opacity .2s}
.fx-eq__peak.is-on{opacity:.95}
.fx-eq__band b{font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;font-weight:400;letter-spacing:.02em;
  color:#5FA6BB;text-align:center}
.fx-eq__band:hover b{color:#B6F0FF}
.fx-eq__rail{display:flex;align-items:center;gap:8px}
.fx-eq__preamp{display:flex;align-items:center;gap:5px;font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;color:#4E8DA1}
.fx-eq__preamp i{display:block;width:52px;height:6px;border-radius:2px;
  background:linear-gradient(90deg,#35D6A0,#9BFFD8);box-shadow:0 0 0 1px rgba(0,0,0,.4) inset}
.fx-eq__buttons{display:flex;gap:4px;margin-left:auto}
.fx-eq__key{appearance:none;border:1px solid rgba(140,220,255,.28);border-radius:3px;cursor:pointer;
  background:linear-gradient(180deg,#1B4553,#0C2A34);color:#7FD9F2;padding:5px 7px 4px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;letter-spacing:.05em;
  box-shadow:0 1px 0 rgba(190,240,255,.22) inset;transition:background .18s,color .18s,box-shadow .18s}
.fx-eq__key:hover{color:#E8FFFF}
.fx-eq__key.is-on{color:#04181F;background:linear-gradient(180deg,#C6FFE4,#5FD8FF);
  box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 0 12px rgba(95,216,255,.6)}
.fx-eq__play{appearance:none;display:inline-flex;align-items:center;gap:5px;cursor:pointer;
  border:1px solid rgba(140,220,255,.3);border-radius:3px;padding:5px 8px 4px;
  background:linear-gradient(180deg,#1B4553,#0C2A34);color:#9BE9FF;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;letter-spacing:.05em;
  box-shadow:0 1px 0 rgba(190,240,255,.22) inset}
.fx-eq__play i{width:6px;height:6px;display:block;background:#4FE3FF;box-shadow:0 0 7px #4FE3FF}
.fx-eq__play[aria-pressed="false"] i{background:#F2579B;box-shadow:0 0 7px #F2579B}
.fx-eq__hint{position:absolute;left:0;right:0;bottom:2px;margin:0;text-align:center;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.05em;color:#2F6478}
@container (max-width:430px){
  .fx-eq__hint{display:none}
  .fx-eq__bands{gap:2px}
  .fx-eq__band b{font-size:5px}
  .fx-eq__col{padding:1px;gap:1px}
  .fx-eq__preamp{display:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[radial-gradient(78%_62%_at_50%_30%,#123A48,#071E27_68%,#040F15_100%)] text-[#C8F2FF] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="relative flex h-full flex-col gap-[clamp(6px,1.4cqw,10px)] p-[clamp(10px,2.6cqw,18px)]">
    <header class="flex items-center gap-2.5 rounded-md border border-[rgba(140,220,255,0.3)] bg-[linear-gradient(180deg,#143642,#0A2530)] px-2.5 py-[5px] shadow-[0_1px_0_rgba(190,240,255,0.24)_inset,0_4px_10px_rgba(0,0,0,0.4)]">
      <span class="font-[Michroma,Archivo,sans-serif] text-[9px] tracking-[0.06em] text-[#8FE6FF]">AQUAMP<b class="ml-1 font-[Silkscreen,ui-monospace,monospace] text-[6px] tracking-normal text-[#4E8DA1]">2.4</b></span>
      <span class="ml-auto rounded-[3px] bg-[linear-gradient(180deg,#C6FFE4,#7BE9B4)] px-1.5 py-[3px] font-[Silkscreen,ui-monospace,monospace] text-[7px] tracking-[0.08em] text-[#0B2A33] shadow-[0_1px_0_rgba(255,255,255,0.8)_inset]" data-preset>ROCK</span>
      <span class="font-[Silkscreen,ui-monospace,monospace] text-[8px] tracking-[0.06em] text-[#7FD9F2] tabular-nums" data-clock aria-hidden="true">00:00</span>
    </header>

    <div class="fx-eq__scope relative h-[clamp(22px,5cqw,34px)] overflow-hidden rounded border border-[rgba(140,220,255,0.22)] bg-[linear-gradient(180deg,#02141B,#062631)] shadow-[0_2px_6px_rgba(0,0,0,0.5)_inset]" aria-hidden="true"><span data-scope></span></div>

    <div class="fx-eq__bands grid min-h-0 flex-1 grid-cols-12 gap-[clamp(2px,0.7cqw,5px)]" role="group" aria-label="Twelve band equaliser">${bandHtml}
    </div>

    <div class="flex items-center gap-2">
      <div class="flex items-center gap-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6px] text-[#4E8DA1]" aria-hidden="true">
        <i class="block h-1.5 w-[52px] rounded-sm bg-[linear-gradient(90deg,#35D6A0,#9BFFD8)] shadow-[0_0_0_1px_rgba(0,0,0,0.4)_inset]" data-preamp></i><span>PRE</span>
      </div>
      <div class="ml-auto flex gap-1" role="group" aria-label="Equaliser presets">
        <button class="fx-eq__key is-on rounded-[3px] border border-[rgba(140,220,255,0.28)] px-[7px] py-[5px] font-[Silkscreen,ui-monospace,monospace] text-[6px] tracking-[0.05em]" type="button" data-preset-key="ROCK">ROCK</button>
        <button class="fx-eq__key rounded-[3px] border border-[rgba(140,220,255,0.28)] px-[7px] py-[5px] font-[Silkscreen,ui-monospace,monospace] text-[6px] tracking-[0.05em]" type="button" data-preset-key="CLUB">CLUB</button>
        <button class="fx-eq__key rounded-[3px] border border-[rgba(140,220,255,0.28)] px-[7px] py-[5px] font-[Silkscreen,ui-monospace,monospace] text-[6px] tracking-[0.05em]" type="button" data-preset-key="FLAT">FLAT</button>
      </div>
      <button class="fx-eq__play inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border border-[rgba(140,220,255,0.3)] px-2 py-[5px] font-[Silkscreen,ui-monospace,monospace] text-[6px] tracking-[0.05em]" type="button" data-play aria-pressed="true" aria-label="Pause meter">
        <i class="block size-1.5 bg-[#4FE3FF] shadow-[0_0_7px_#4FE3FF]" aria-hidden="true"></i><span data-play-label>PAUSE</span>
      </button>
    </div>

    <p class="absolute inset-x-0 bottom-0.5 m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.05em] text-[#2F6478]">CLICK A BAND TO STEP ITS GAIN · PRESETS RECURVE THE DECK</p>
  </div>
</div>
`;

const twCss = `
.fx-eq__scope span{position:absolute;left:0;right:0;top:50%;height:2px;margin-top:-1px;background:linear-gradient(90deg,transparent,#4FE3FF_12%,#B6FFDD_50%,#4FE3FF_88%,transparent);filter:blur(0.4px);transform-origin:50%_50%;animation:fx-eq-scope_2.6s_ease-in-out_infinite_alternate}
@keyframes fx-eq-scope{0%{transform:scaleY(0.6)_scaleX(1.02)}50%{transform:scaleY(3.4)_scaleX(0.98)}100%{transform:scaleY(1.2)_scaleX(1)}}
.fx-eq__band{position:relative;appearance:none;border:0;padding:0;background:transparent;cursor:pointer;display:grid;grid-template-rows:minmax(0,1fr)_auto;gap:3px;border-radius:3px}
.fx-eq__band:focus-visible{outline:2px solid #4FE3FF;outline-offset:1px}
.fx-eq__band b{font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;font-weight:400;letter-spacing:0.02em;color:#5FA6BB;text-align:center}
.fx-eq__band:hover b{color:#B6F0FF}
.fx-eq__col{position:relative;display:flex;flex-direction:column-reverse;gap:2px;padding:2px;border-radius:3px;background:linear-gradient(180deg,#04191F,#062229);border:1px solid rgba(120,210,245,0.16);box-shadow:0_2px_6px_rgba(0,0,0,0.55)_inset;overflow:hidden}
.fx-eq__col i{display:block;flex:1;border-radius:1px;background:rgba(90,180,205,0.12);box-shadow:0_0_0_1px_rgba(0,0,0,0.28)_inset;transition:background_0.08s_linear}
.fx-eq__col i.is-low{background:linear-gradient(180deg,#9BFFD8,#35D6A0)}
.fx-eq__col i.is-mid{background:linear-gradient(180deg,#C9FFE8,#FFE98A)}
.fx-eq__col i.is-hot{background:linear-gradient(180deg,#FFE2E2,#FF6B8B)}
.fx-eq__peak{position:absolute;left:3px;right:3px;bottom:18px;height:2px;opacity:0;background:#EFFFFF;box-shadow:0_0_6px_#9BFFEA;transition:opacity_0.2s}
.fx-eq__peak.is-on{opacity:0.95}
.fx-eq__key{appearance:none;background:linear-gradient(180deg,#1B4553,#0C2A34);color:#7FD9F2;box-shadow:0_1px_0_rgba(190,240,255,0.22)_inset;transition:background_0.18s,color_0.18s,box-shadow_0.18s}
.fx-eq__key:hover{color:#E8FFFF}
.fx-eq__key.is-on{color:#04181F;background:linear-gradient(180deg,#C6FFE4,#5FD8FF);box-shadow:0_1px_0_rgba(255,255,255,0.9)_inset,0_0_12px_rgba(95,216,255,0.6)}
.fx-eq__play{appearance:none;background:linear-gradient(180deg,#1B4553,#0C2A34);color:#9BE9FF;box-shadow:0_1px_0_rgba(190,240,255,0.22)_inset}
.fx-eq__play[aria-pressed="false"] i{background:#F2579B;box-shadow:0_0_7px_#F2579B}
@container (max-width:430px){
  .fx-eq__band b{font-size:5px}
  .fx-eq__col{padding:1px;gap:1px}
}
`;

function setup(root) {
  /* Local copy: setup is serialised into the snippets, so it can only see its
     own scope and the browser. */
  const PRESETS = {
    ROCK: [0.78, 0.7, 0.6, 0.44, 0.34, 0.42, 0.56, 0.68, 0.6, 0.52, 0.46, 0.4],
    CLUB: [0.86, 0.8, 0.66, 0.5, 0.4, 0.36, 0.34, 0.44, 0.58, 0.7, 0.78, 0.84],
    FLAT: [0.42, 0.42, 0.42, 0.42, 0.42, 0.42, 0.42, 0.42, 0.42, 0.42, 0.42, 0.42]
  };
  const bandEls = Array.prototype.slice.call(root.querySelectorAll('[data-band]'));
  const presetEl = root.querySelector('[data-preset]');
  const keys = Array.prototype.slice.call(root.querySelectorAll('[data-preset-key]'));
  const playBtn = root.querySelector('[data-play]');
  const playLabel = root.querySelector('[data-play-label]');
  const clockEl = root.querySelector('[data-clock]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const SEGMENTS = 14;
  const cols = bandEls.map((band) => {
    const col = band.querySelector('[data-col]');
    const peak = band.querySelector('[data-peak]');
    const cells = [];
    for (let i = 0; i < SEGMENTS; i += 1) {
      const cell = document.createElement('i');
      col.appendChild(cell);
      cells.push(cell);
    }
    return { cells, peak };
  });

  let preset = 'ROCK';
  let gains = PRESETS.ROCK.slice();
  let playing = true;
  let levels = gains.map(() => 0);
  let peaks = gains.map(() => 0);
  let hold = gains.map(() => 0);
  let frame = 0;
  let raf = 0;
  let started = Date.now();

  function paintPreset() {
    presetEl.textContent = preset;
    keys.forEach((key) => key.classList.toggle('is-on', key.dataset.presetKey === preset));
  }

  function paintBands() {
    for (let b = 0; b < cols.length; b += 1) {
      const lit = Math.round(levels[b] * SEGMENTS);
      const col = cols[b];
      col.cells.forEach((cell, index) => {
        const on = index < lit;
        cell.style.background = '';
        cell.className = on ? (index >= SEGMENTS - 2 ? 'is-hot' : index >= SEGMENTS - 6 ? 'is-mid' : 'is-low') : '';
      });
      const peakLit = Math.round(peaks[b] * SEGMENTS);
      col.peak.style.bottom = (4 + (peakLit / SEGMENTS) * 86).toFixed(1) + '%';
      col.peak.classList.toggle('is-on', peaks[b] > 0.08);
    }
  }

  function tick() {
    frame += 1;
    for (let b = 0; b < levels.length; b += 1) {
      const drift = reduce ? 0 : (Math.sin(frame * 0.07 + b * 1.1) * 0.5 + Math.sin(frame * 0.031 + b * 0.4) * 0.5) * 0.16;
      const target = playing ? Math.max(0.03, Math.min(1, gains[b] + drift)) : 0.02;
      levels[b] += (target - levels[b]) * (playing ? 0.22 : 0.08);
      if (levels[b] > peaks[b]) {
        peaks[b] = levels[b];
        hold[b] = 22;
      } else if (hold[b] > 0) {
        hold[b] -= 1;
      } else {
        peaks[b] = Math.max(0, peaks[b] - 0.006);
      }
    }
    if (frame % 6 === 0) paintBands();
    const total = Math.floor((Date.now() - started) / 1000);
    clockEl.textContent = String(Math.floor(total / 60)).padStart(2, '0') + ':' + String(total % 60).padStart(2, '0');
    raf = window.requestAnimationFrame(tick);
  }

  keys.forEach((key) => {
    key.addEventListener('click', () => {
      preset = key.dataset.presetKey;
      gains = PRESETS[preset].slice();
      paintPreset();
    });
  });

  bandEls.forEach((band, index) => {
    band.addEventListener('click', () => {
      gains[index] = Math.min(1, Math.max(0.12, gains[index] + 0.1));
      levels[index] = Math.min(1, levels[index] + 0.18);
    });
  });

  playBtn.addEventListener('click', () => {
    playing = !playing;
    playBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    playBtn.setAttribute('aria-label', playing ? 'Pause meter' : 'Play meter');
    playLabel.textContent = playing ? 'PAUSE' : 'PLAY';
  });

  paintPreset();
  paintBands();
  raf = window.requestAnimationFrame(tick);

  return () => {
    window.cancelAnimationFrame(raf);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-eq',
  componentName: 'WinampEqMeter'
});

export const mount = component.mount;
export const code = component.code;
export default component;
