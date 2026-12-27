import { define } from '../_kit.js';

/* 07 — Spinning minidisc player card
   A minidisc on a glass shelf: the data side is a conic interference
   pattern under a clear shell, the spindle turns while the deck plays, and
   the progress ring is the real position in the selected track. */

export const meta = {
  slug: 'minidisc-player',
  name: 'Spinning minidisc player',
  group: 'CD-ROM, Audio & Glass Frames',
  blurb: 'A minidisc under a clear shell: conic interference on the data side, a spindle that turns while the deck plays, and a progress ring that is the real position in the selected track.',
  hint: 'play · pick a track · scrub by click'
};

const TRACKS = [
  { no: '01', name: 'Aero Drift', time: 214 },
  { no: '02', name: 'Chrome Bloom', time: 187 },
  { no: '03', name: 'Gel Static', time: 243 },
  { no: '04', name: 'Deep Aqua', time: 198 }
];

const trackHtml = TRACKS.map((track, index) => `
        <li><button class="fx-md__track${index === 0 ? ' is-on' : ''}" type="button" data-track="${index}" aria-pressed="${index === 0 ? 'true' : 'false'}">
          <b>${track.no}</b><span>${track.name}</span><i>${Math.floor(track.time / 60)}:${String(track.time % 60).padStart(2, '0')}</i>
        </button></li>`).join('');

const html = `
<div class="fx-md" data-root>
  <span class="fx-md__room" aria-hidden="true"></span>

  <div class="fx-md__deck">
    <div class="fx-md__shelf">
      <div class="fx-md__disc" data-disc aria-hidden="true">
        <span class="fx-md__data"></span>
        <span class="fx-md__sheen"></span>
        <span class="fx-md__label"><b>MD</b><i>80</i></span>
        <svg class="fx-md__ring" data-ring viewBox="0 0 100 100" aria-hidden="true">
          <circle class="fx-md__ring-bg" cx="50" cy="50" r="45" />
          <circle class="fx-md__ring-fg" cx="50" cy="50" r="45" data-arc />
        </svg>
      </div>
      <span class="fx-md__spindle" aria-hidden="true"></span>
    </div>

    <div class="fx-md__panel">
      <header class="fx-md__head">
        <span class="fx-md__kicker">AQUA DECK · MD-80</span>
        <span class="fx-md__clock" data-clock>00:00 / 03:34</span>
      </header>

      <ul class="fx-md__list">${trackHtml}
      </ul>

      <div class="fx-md__keys">
        <button class="fx-md__play" type="button" data-play aria-pressed="true" aria-label="Play">
          <i aria-hidden="true"></i><span data-play-label>Play</span>
        </button>
        <button class="fx-md__step" type="button" data-step="-1" aria-label="Previous track">◀◀</button>
        <button class="fx-md__step" type="button" data-step="1" aria-label="Next track">▶▶</button>
      </div>

      <p class="fx-md__hint">PLAY · PICK A TRACK · CLICK THE LIST</p>
    </div>
  </div>
</div>
`;

const css = `
.fx-md{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(72% 62% at 34% 26%,#1B4657,#0A2530 62%,#04141B 100%);color:#D6F4FF;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-md,.fx-md *,.fx-md *::before,.fx-md *::after{box-sizing:border-box}
.fx-md__room{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(38% 28% at 70% 12%,rgba(120,230,255,.22),transparent 70%),
    radial-gradient(52% 44% at 22% 86%,rgba(124,107,255,.18),transparent 74%)}
.fx-md__deck{position:relative;height:100%;display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr);
  align-items:center;gap:clamp(8px,2.4cqw,22px);padding:clamp(10px,2.6cqw,20px)}
.fx-md__shelf{position:relative;display:grid;place-items:center;align-self:stretch}
.fx-md__disc{position:relative;width:min(84%,196px);aspect-ratio:1;border-radius:50%;
  background:conic-gradient(from 218deg,#BFEFFF,#FFC6E6 12%,#FFF2BC 24%,#C3FFD6 37%,#CCD6FF 51%,#FFD0EC 66%,#C9F4FF 80%,#BFEFFF);
  box-shadow:0 0 0 1px rgba(255,255,255,.6),0 18px 34px rgba(0,10,16,.6),0 0 42px rgba(120,225,255,.22);
  animation:fx-md-spin 7s linear infinite;animation-play-state:paused;
  transition:filter .3s}
.fx-md__disc.is-playing{animation-play-state:running}
.fx-md__data{position:absolute;inset:0;border-radius:50%;
  background:repeating-conic-gradient(from 0deg,rgba(255,255,255,.42) 0deg 1.2deg,rgba(255,255,255,0) 1.2deg 3.6deg);
  mix-blend-mode:screen;opacity:.5}
.fx-md__sheen{position:absolute;inset:-2%;border-radius:50%;
  background:conic-gradient(from 40deg,rgba(255,255,255,0) 0 18%,rgba(255,255,255,.85) 24%,rgba(255,255,255,0) 31% 62%,rgba(255,255,255,.5) 70%,rgba(255,255,255,0) 78%);
  mix-blend-mode:screen;opacity:.75;filter:blur(.4px)}
.fx-md__label{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:44%;aspect-ratio:1;border-radius:50%;
  display:grid;place-content:center;justify-items:center;gap:1px;
  background:radial-gradient(circle at 40% 30%,#FDFEFF,#CFE6F1 46%,#9FBECF 74%,#E7F5FB 100%);
  border:1px solid rgba(255,255,255,.95);
  box-shadow:0 1px 0 #fff inset,0 2px 6px rgba(0,20,30,.5)}
.fx-md__label b{font-family:'Michroma','Archivo',sans-serif;font-size:11px;color:#0A4A60;letter-spacing:.02em}
.fx-md__label i{font-family:'Silkscreen',ui-monospace,monospace;font-style:normal;font-size:6px;color:#7098A9}
.fx-md__ring{position:absolute;inset:-7%;width:114%;height:114%;pointer-events:none;
  transform:rotate(-90deg)}
.fx-md__ring circle{fill:none;stroke-width:2.2}
.fx-md__ring-bg{stroke:rgba(123,240,255,.16)}
.fx-md__ring-fg{stroke:#7BF0FF;stroke-linecap:round;filter:drop-shadow(0 0 3px rgba(123,240,255,.9))}
@keyframes fx-md-spin{to{transform:rotate(360deg)}}
.fx-md__spindle{position:absolute;bottom:2%;left:50%;transform:translateX(-50%);width:64%;height:9px;border-radius:50%;
  background:radial-gradient(ellipse at 50% 40%,rgba(140,230,255,.5),rgba(10,40,52,.05) 70%);filter:blur(3px)}
.fx-md__panel{display:flex;flex-direction:column;gap:clamp(6px,1.6cqw,10px);min-width:0}
.fx-md__head{display:flex;align-items:baseline;gap:8px}
.fx-md__kicker{font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;letter-spacing:.05em;color:#5FA8BE;
  text-transform:uppercase}
.fx-md__clock{margin-left:auto;font-family:'Silkscreen',ui-monospace,monospace;font-size:7px;color:#9BE9FF;
  font-variant-numeric:tabular-nums}
.fx-md__list{list-style:none;margin:0;padding:0;display:grid;gap:3px;min-height:0}
.fx-md__track{appearance:none;width:100%;cursor:pointer;display:grid;grid-template-columns:14px minmax(0,1fr) auto;
  align-items:center;gap:6px;padding:6px 8px;border-radius:5px;border:1px solid rgba(140,220,255,.18);
  background:linear-gradient(180deg,rgba(24,62,76,.7),rgba(10,36,46,.7));color:#B9E4F2;
  font-family:'Archivo','Segoe UI',sans-serif;font-size:10px;text-align:left;
  box-shadow:0 1px 0 rgba(190,240,255,.12) inset;transition:background .18s,color .18s,border-color .18s}
.fx-md__track b{font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;color:#5FA8BE}
.fx-md__track i{font-family:'Silkscreen',ui-monospace,monospace;font-style:normal;font-size:6px;color:#5FA8BE}
.fx-md__track:hover{color:#EAFEFF;border-color:rgba(140,220,255,.4)}
.fx-md__track.is-on{color:#04181F;border-color:#7BF0FF;
  background:linear-gradient(180deg,#CFF8FF,#7BE0FA 60%,#3FBEDD);
  box-shadow:0 1px 0 rgba(255,255,255,.8) inset,0 0 14px rgba(123,240,255,.45)}
.fx-md__track.is-on b,.fx-md__track.is-on i{color:#0A5A70}
.fx-md__track:focus-visible{outline:2px solid #7BF0FF;outline-offset:2px}
.fx-md__keys{display:flex;align-items:center;gap:6px}
.fx-md__play{appearance:none;cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:7px 12px 6px;
  border-radius:999px;border:1px solid #2E7F97;
  background:linear-gradient(180deg,#CFF8FF 0%,#5FD4F2 34%,#1A9EC4 70%,#0A6E8C 100%);color:#04181F;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:7px;letter-spacing:.05em;text-transform:uppercase;
  box-shadow:0 1px 0 rgba(255,255,255,.85) inset,0 4px 12px rgba(0,80,110,.4)}
.fx-md__play i{width:7px;height:8px;display:block;background:#04181F;
  clip-path:polygon(0 0,100% 50%,0 100%)}
.fx-md__play[aria-pressed="false"] i{clip-path:polygon(0 0,38% 0,38% 100%,0 100%,100% 0,100% 100%,62% 100%,62% 0)}
.fx-md__step{appearance:none;cursor:pointer;padding:7px 9px 6px;border-radius:6px;border:1px solid rgba(140,220,255,.28);
  background:linear-gradient(180deg,#1F4C5D,#0C2A35);color:#8FD9EE;font-size:8px;letter-spacing:.02em;
  box-shadow:0 1px 0 rgba(190,240,255,.16) inset}
.fx-md__step:hover{color:#EAFEFF;border-color:#7BF0FF}
.fx-md__hint{position:absolute;left:0;right:0;bottom:2px;margin:0;text-align:center;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.05em;color:#3D7C90}
@container (max-width:460px){
  .fx-md__deck{grid-template-columns:minmax(0,1fr);gap:6px;padding:10px}
  .fx-md__shelf{position:absolute;right:8px;top:8px;width:34%;opacity:.9}
  .fx-md__disc{width:min(100%,104px)}
  .fx-md__label b{font-size:7px}
  .fx-md__panel{margin-right:36%}
  .fx-md__hint{display:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[radial-gradient(72%_62%_at_34%_26%,#1B4657,#0A2530_62%,#04141F_100%)] text-[#D6F4FF] [container-type:inline-size] [isolation:isolate]" data-root>
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(38%_28%_at_70%_12%,rgba(120,230,255,0.22),transparent_70%),radial-gradient(52%_44%_at_22%_86%,rgba(124,107,255,0.18),transparent_74%)]" aria-hidden="true"></span>

  <div class="relative grid h-full grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] items-center gap-[clamp(8px,2.4cqw,22px)] p-[clamp(10px,2.6cqw,20px)]">
    <div class="relative grid place-items-center self-stretch">
      <div class="fx-md__disc relative aspect-square w-[min(84%,196px)] rounded-full" data-disc aria-hidden="true">
        <span class="fx-md__data absolute inset-0 rounded-full"></span>
        <span class="fx-md__sheen absolute -inset-0.5 rounded-full"></span>
        <span class="absolute left-1/2 top-1/2 grid aspect-square w-[44%] -translate-x-1/2 -translate-y-1/2 place-content-center justify-items-center gap-px rounded-full border border-white/95 bg-[radial-gradient(circle_at_40%_30%,#FDFEFF,#CFE6F1_46%,#9FBECF_74%,#E7F5FB_100%)] shadow-[0_1px_0_#fff_inset,0_2px_6px_rgba(0,20,30,0.5)]">
          <b class="font-[Michroma,Archivo,sans-serif] text-[11px] tracking-[0.02em] text-[#0A4A60]">MD</b>
          <i class="font-[Silkscreen,ui-monospace,monospace] text-[6px] not-italic text-[#7098A9]">80</i>
        </span>
        <svg class="fx-md__ring absolute -inset-[7%]" data-ring viewBox="0 0 100 100" aria-hidden="true">
          <circle class="fx-md__ring-bg" cx="50" cy="50" r="45" />
          <circle class="fx-md__ring-fg" cx="50" cy="50" r="45" data-arc />
        </svg>
      </div>
      <span class="pointer-events-none absolute bottom-[2%] left-1/2 h-[9px] w-[64%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_50%_40%,rgba(140,230,255,0.5),rgba(10,40,52,0.05)_70%)] blur-[3px]" aria-hidden="true"></span>
    </div>

    <div class="flex min-w-0 flex-col gap-[clamp(6px,1.6cqw,10px)]">
      <header class="flex items-baseline gap-2">
        <span class="font-[Silkscreen,ui-monospace,monospace] text-[6px] uppercase tracking-[0.05em] text-[#5FA8BE]">AQUA DECK · MD-80</span>
        <span class="ml-auto font-[Silkscreen,ui-monospace,monospace] text-[7px] text-[#9BE9FF] tabular-nums" data-clock>00:00 / 03:34</span>
      </header>

      <ul class="fx-md__list m-0 grid list-none gap-[3px] p-0">${trackHtml}
      </ul>

      <div class="flex items-center gap-1.5">
        <button class="fx-md__play inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#2E7F97] px-3 pb-1.5 pt-[7px] font-[Silkscreen,ui-monospace,monospace] text-[7px] uppercase tracking-[0.05em]" type="button" data-play aria-pressed="true" aria-label="Play">
          <i class="block h-2 w-[7px] bg-[#04181F] [clip-path:polygon(0_0,100%_50%,0_100%)]" aria-hidden="true"></i><span data-play-label>Play</span>
        </button>
        <button class="fx-md__step cursor-pointer rounded-md border border-[rgba(140,220,255,0.28)] px-[9px] pb-1.5 pt-[7px] text-[8px]" type="button" data-step="-1" aria-label="Previous track">◀◀</button>
        <button class="fx-md__step cursor-pointer rounded-md border border-[rgba(140,220,255,0.28)] px-[9px] pb-1.5 pt-[7px] text-[8px]" type="button" data-step="1" aria-label="Next track">▶▶</button>
      </div>

      <p class="absolute inset-x-0 bottom-0.5 m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.05em] text-[#3D7C90]">PLAY · PICK A TRACK · CLICK THE LIST</p>
    </div>
  </div>
</div>
`;

const twCss = `
.fx-md__disc{background:conic-gradient(from_218deg,#BFEFFF,#FFC6E6_12%,#FFF2BC_24%,#C3FFD6_37%,#CCD6FF_51%,#FFD0EC_66%,#C9F4FF_80%,#BFEFFF);box-shadow:0_0_0_1px_rgba(255,255,255,0.6),0_18px_34px_rgba(0,10,16,0.6),0_0_42px_rgba(120,225,255,0.22);animation:fx-md-spin_7s_linear_infinite;animation-play-state:paused;transition:filter_0.3s}
.fx-md__disc.is-playing{animation-play-state:running}
@keyframes fx-md-spin{to{transform:rotate(360deg)}}
.fx-md__data{background:repeating-conic-gradient(from_0deg,rgba(255,255,255,0.42)_0deg_1.2deg,rgba(255,255,255,0)_1.2deg_3.6deg);mix-blend-mode:screen;opacity:0.5}
.fx-md__sheen{background:conic-gradient(from_40deg,rgba(255,255,255,0)_0_18%,rgba(255,255,255,0.85)_24%,rgba(255,255,255,0)_31%_62%,rgba(255,255,255,0.5)_70%,rgba(255,255,255,0)_78%);mix-blend-mode:screen;opacity:0.75;filter:blur(0.4px)}
.fx-md__ring{position:absolute;inset:-7%;width:114%;height:114%;pointer-events:none;transform:rotate(-90deg)}
.fx-md__ring circle{fill:none;stroke-width:2.2}
.fx-md__ring-bg{stroke:rgba(123,240,255,0.16)}
.fx-md__ring-fg{stroke:#7BF0FF;stroke-linecap:round;filter:drop-shadow(0_0_3px_rgba(123,240,255,0.9))}
.fx-md__list{list-style:none;padding:0}
.fx-md__track{appearance:none;width:100%;cursor:pointer;display:grid;grid-template-columns:14px_minmax(0,1fr)_auto;align-items:center;gap:6px;padding:6px_8px;border-radius:5px;border:1px_solid_rgba(140,220,255,0.18);background:linear-gradient(180deg,rgba(24,62,76,0.7),rgba(10,36,46,0.7));color:#B9E4F2;font-size:10px;text-align:left;box-shadow:0_1px_0_rgba(190,240,255,0.12)_inset;transition:background_0.18s,color_0.18s,border-color_0.18s}
.fx-md__track b{font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;color:#5FA8BE}
.fx-md__track i{font-family:'Silkscreen',ui-monospace,monospace;font-style:normal;font-size:6px;color:#5FA8BE}
.fx-md__track:hover{color:#EAFEFF;border-color:rgba(140,220,255,0.4)}
.fx-md__track.is-on{color:#04181F;border-color:#7BF0FF;background:linear-gradient(180deg,#CFF8FF,#7BE0FA_60%,#3FBEDD);box-shadow:0_1px_0_rgba(255,255,255,0.8)_inset,0_0_14px_rgba(123,240,255,0.45)}
.fx-md__track.is-on b,.fx-md__track.is-on i{color:#0A5A70}
.fx-md__track:focus-visible{outline:2px_solid_#7BF0FF;outline-offset:2px}
.fx-md__play{background:linear-gradient(180deg,#CFF8FF_0%,#5FD4F2_34%,#1A9EC4_70%,#0A6E8C_100%);color:#04181F;box-shadow:0_1px_0_rgba(255,255,255,0.85)_inset,0_4px_12px_rgba(0,80,110,0.4)}
.fx-md__play[aria-pressed="false"] i{clip-path:polygon(0_0,38%_0,38%_100%,0_100%)}
.fx-md__step{background:linear-gradient(180deg,#1F4C5D,#0C2A35);color:#8FD9EE;box-shadow:0_1px_0_rgba(190,240,255,0.16)_inset}
.fx-md__step:hover{color:#EAFEFF;border-color:#7BF0FF}
@container (max-width:460px){
  .fx-md__label b{font-size:7px}
}
`;

function setup(root) {
  /* Local copy: setup is serialised into the snippets, so it can only see its
     own scope and the browser. */
  const TRACKS = [
    { no: '01', name: 'Aero Drift', time: 214 },
    { no: '02', name: 'Chrome Bloom', time: 187 },
    { no: '03', name: 'Gel Static', time: 243 },
    { no: '04', name: 'Deep Aqua', time: 198 }
  ];
  const disc = root.querySelector('[data-disc]');
  const ring = root.querySelector('[data-ring]');
  const clock = root.querySelector('[data-clock]');
  const playBtn = root.querySelector('[data-play]');
  const playLabel = root.querySelector('[data-play-label]');
  const tracks = Array.prototype.slice.call(root.querySelectorAll('[data-track]'));
  const steps = Array.prototype.slice.call(root.querySelectorAll('[data-step]'));

  let index = 0;
  let elapsed = 0;
  let playing = true;
  let raf = 0;
  let last = 0;

  function paint() {
    const track = TRACKS[index];
    const total = track.time;
    const ratio = Math.min(1, elapsed / total);
    const fmt = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
    clock.textContent = fmt(elapsed) + ' / ' + fmt(total);
    const arc = root.querySelector('[data-arc]');
    const C = 2 * Math.PI * 45;
    if (arc) {
      arc.setAttribute('stroke-dasharray', (ratio * C).toFixed(2) + ' ' + C.toFixed(2));
    }
    disc.classList.toggle('is-playing', playing);
    playBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    playBtn.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    playLabel.textContent = playing ? 'Pause' : 'Play';
    tracks.forEach((btn, i) => {
      btn.classList.toggle('is-on', i === index);
      btn.setAttribute('aria-pressed', i === index ? 'true' : 'false');
    });
  }

  function frame(now) {
    if (!last) last = now;
    const dt = (now - last) / 1000;
    last = now;
    if (playing) {
      elapsed += dt;
      if (elapsed >= TRACKS[index].time) {
        elapsed = 0;
        index = (index + 1) % TRACKS.length;
      }
      paint();
    }
    raf = window.requestAnimationFrame(frame);
  }

  playBtn.addEventListener('click', () => {
    playing = !playing;
    last = 0;
    paint();
  });

  tracks.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      index = i;
      elapsed = 0;
      playing = true;
      last = 0;
      paint();
    });
  });

  steps.forEach((btn) => {
    btn.addEventListener('click', () => {
      const dir = Number(btn.dataset.step);
      index = (index + dir + TRACKS.length) % TRACKS.length;
      elapsed = 0;
      last = 0;
      paint();
    });
  });

  paint();
  raf = window.requestAnimationFrame(frame);
  return () => {
    window.cancelAnimationFrame(raf);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-md',
  componentName: 'MinidiscPlayer'
});

export const mount = component.mount;
export const code = component.code;
export default component;
