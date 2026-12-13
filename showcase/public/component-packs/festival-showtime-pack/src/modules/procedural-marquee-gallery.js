import { define } from '../_kit.js';

/* 10 — Procedural marquee gallery
   Two marquee rows of generated poster tiles, running opposite ways at a
   speed you can set. Art is drawn from a fixed seed: no images, no IDs. */

export const meta = {
  slug: 'procedural-marquee-gallery',
  name: 'Procedural marquee gallery',
  group: 'Scroll & Motion',
  blurb: 'Opposing marquee rows of procedurally drawn poster tiles, pause on hover, with three speed steps and a click-to-select caption.',
  hint: 'hover to pause, pick a speed, click a poster'
};

const TONES = [
  ['#EC4899', '#2A0A1C'],
  ['#C8FF00', '#141F03'],
  ['#8B6CFF', '#180F2C'],
  ['#37E6D2', '#04201E'],
  ['#FFB347', '#291804'],
  ['#FF6B6B', '#2B0E10'],
  ['#4D7CFE', '#08152E'],
  ['#F2E9FF', '#221E16']
];

const TITLES = ['LOW FOG', 'BRASS', 'KILN', 'ATTIC', 'MARKET', 'ENCORE', 'RIVER', 'DARK ROOM'];

let seed = 20261211;
function rnd() {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
}

function art(index) {
  const tone = TONES[index % TONES.length];
  const kind = index % 6;
  const fg = tone[0];
  const bg = tone[1];
  let shapes = '';
  if (kind === 0) {
    shapes = `<circle cx="66" cy="70" r="44" fill="none" stroke="${fg}" stroke-width="2"/>
      <circle cx="66" cy="70" r="30" fill="none" stroke="${fg}" stroke-width="1" opacity=".6"/>
      <circle cx="66" cy="70" r="10" fill="${fg}"/>`;
  } else if (kind === 1) {
    shapes = [0, 1, 2, 3, 4].map((i) =>
      `<rect x="${8 + i * 25}" y="${26 + (i % 2) * 18}" width="12" height="${72 - i * 6}" fill="${fg}" opacity="${0.9 - i * 0.1}"/>`
    ).join('');
  } else if (kind === 2) {
    shapes = `<path d="M22 128V64a44 44 0 0 1 88 0v64" fill="none" stroke="${fg}" stroke-width="10"/>
      <path d="M44 128V66a22 22 0 0 1 44 0v62" fill="none" stroke="${bg}" stroke-width="8"/>
      <circle cx="66" cy="52" r="6" fill="${fg}"/>`;
  } else if (kind === 3) {
    shapes = `<path d="M66 18 78 56l40 2-32 24 12 38-32-22-32 22 12-38-32-24 40-2Z" fill="${fg}" opacity=".95"/>`;
  } else if (kind === 4) {
    shapes = `<g stroke="${fg}" stroke-width="2" fill="none">
      <path d="M10 108c14-26 34-26 48 0s34 26 48 0"/>
      <path d="M10 86c14-26 34-26 48 0s34 26 48 0" opacity=".7"/>
      <path d="M10 64c14-26 34-26 48 0s34 26 48 0" opacity=".45"/>
      <path d="M10 42c14-26 34-26 48 0s34 26 48 0" opacity=".25"/></g>`;
  } else {
    let dots = '';
    for (let r = 0; r < 5; r += 1) {
      for (let c = 0; c < 4; c += 1) {
        if (rnd() > 0.58) dots += `<circle cx="${24 + c * 28}" cy="${40 + r * 22}" r="${2 + rnd() * 4}" fill="${fg}" opacity="${0.4 + rnd() * 0.6}"/>`;
      }
    }
    shapes = dots;
  }
  return `<svg viewBox="0 0 132 150" aria-hidden="true"><rect width="132" height="150" fill="${bg}"/>${shapes}</svg>`;
}

const TILES = TITLES.map((title, i) => ({
  title,
  tag: 'N' + String(i + 1).padStart(2, '0'),
  art: art(i)
}));

function tileHtml(tile, i, row) {
  return `      <button class="fx-mq__tile mr-3" type="button" data-tile="${tile.title}" data-row="${row}" aria-pressed="false">
${tile.art}
        <span class="fx-mq__cap"><b>${tile.tag}</b>${tile.title}</span>
      </button>`;
}

const rowA = TILES.map((t, i) => tileHtml(t, i, 'a')).join('\n');
const rowB = TILES.slice().reverse().map((t, i) => tileHtml(t, i, 'b')).join('\n');

const html = `
<div class="fx-mq" data-speed="normal">
  <div class="fx-mq__head">
    <p class="fx-mq__kicker">POSTER WALL · GENERATED</p>
    <div class="fx-mq__speeds" role="group" aria-label="Marquee speed">
      <button class="fx-mq__speed" type="button" data-speed-btn="slow" aria-pressed="false">0.5×</button>
      <button class="fx-mq__speed is-on" type="button" data-speed-btn="normal" aria-pressed="true">1×</button>
      <button class="fx-mq__speed" type="button" data-speed-btn="fast" aria-pressed="false">2×</button>
    </div>
  </div>

  <div class="fx-mq__window">
    <div class="fx-mq__row" data-row-a>
${rowA}
${rowA}
    </div>
    <div class="fx-mq__row fx-mq__row--rev">
${rowB}
${rowB}
    </div>
  </div>

  <p class="fx-mq__read" data-read aria-live="polite">HOVER PAUSES · CLICK SELECTS</p>
</div>
`;

const css = `
.fx-mq{position:relative;width:100%;height:100%;overflow:hidden;background:#0D1117;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;display:flex;flex-direction:column}
.fx-mq *,.fx-mq *::before,.fx-mq *::after{box-sizing:border-box}
.fx-mq__head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 18px 10px}
.fx-mq__kicker{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.22em;color:#8492A2}
.fx-mq__speeds{display:flex;gap:2px;border:1px solid rgba(233,239,246,.16);border-radius:999px;padding:2px}
.fx-mq__speed{appearance:none;border:0;background:transparent;color:#8492A2;cursor:pointer;
  border-radius:999px;padding:4px 8px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;
  letter-spacing:.06em;transition:background .2s,color .2s}
.fx-mq__speed.is-on{background:#C8FF00;color:#0D1117}
.fx-mq__speed:focus-visible{outline:2px solid #C8FF00;outline-offset:2px}
.fx-mq__window{flex:1;display:flex;flex-direction:column;justify-content:center;gap:12px;
  overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
.fx-mq__row{display:flex;gap:0;width:max-content;animation:fx-mq-run 34s linear infinite;
  will-change:transform}
.fx-mq__row--rev{animation-direction:reverse;animation-duration:42s}
.fx-mq__window:hover .fx-mq__row{animation-play-state:paused}
.fx-mq[data-speed="slow"] .fx-mq__row{animation-duration:72s}
.fx-mq[data-speed="slow"] .fx-mq__row--rev{animation-duration:84s}
.fx-mq[data-speed="fast"] .fx-mq__row{animation-duration:16s}
.fx-mq[data-speed="fast"] .fx-mq__row--rev{animation-duration:20s}
.fx-mq__tile{position:relative;flex:0 0 auto;width:112px;height:132px;margin-right:12px;border-radius:6px;overflow:hidden;
  border:1px solid rgba(233,239,246,.16);background:#141B24;padding:0;cursor:pointer;
  transition:transform .25s cubic-bezier(.2,.7,.2,1),border-color .2s}
.fx-mq__tile:hover{transform:translateY(-4px);border-color:rgba(200,255,0,.5)}
.fx-mq__tile.is-on{outline:2px solid #C8FF00;outline-offset:2px}
.fx-mq__tile:focus-visible{outline:2px solid #C8FF00;outline-offset:2px}
.fx-mq__tile svg{display:block;width:100%;height:100%}
.fx-mq__cap{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:baseline;gap:5px;
  padding:14px 8px 7px;background:linear-gradient(transparent,rgba(5,8,12,.9));
  font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:#E9EFF6}
.fx-mq__cap b{color:#C8FF00;font-weight:400}
.fx-mq__read{margin:0;padding:8px 18px 13px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:7px;letter-spacing:.16em;color:#5B6878;min-height:26px}
.fx-mq__read.is-on{color:#C8FF00}
@keyframes fx-mq-run{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){
  .fx-mq__row{animation:none}
  .fx-mq__tile{transition:none}
}
`;

const twHtml = `
<div class="fx-mq relative flex h-full w-full flex-col overflow-hidden bg-[#0D1117] text-[#E9EFF6] font-sans" data-speed="normal">
  <div class="flex items-center justify-between gap-2.5 px-[18px] pb-2.5 pt-3.5">
    <p class="m-0 font-mono text-[7.5px] tracking-[0.22em] text-[#8492A2]">POSTER WALL · GENERATED</p>
    <div class="flex gap-0.5 rounded-full border border-[rgba(233,239,246,0.16)] p-0.5" role="group" aria-label="Marquee speed">
      <button class="fx-mq__speed cursor-pointer appearance-none rounded-full border-0 bg-transparent px-2 py-1 font-mono text-[7px] tracking-[0.06em] text-[#8492A2]" type="button" data-speed-btn="slow" aria-pressed="false">0.5×</button>
      <button class="fx-mq__speed is-on cursor-pointer appearance-none rounded-full border-0 bg-[#C8FF00] px-2 py-1 font-mono text-[7px] tracking-[0.06em] text-[#0D1117]" type="button" data-speed-btn="normal" aria-pressed="true">1×</button>
      <button class="fx-mq__speed cursor-pointer appearance-none rounded-full border-0 bg-transparent px-2 py-1 font-mono text-[7px] tracking-[0.06em] text-[#8492A2]" type="button" data-speed-btn="fast" aria-pressed="false">2×</button>
    </div>
  </div>

  <div class="fx-mq__window flex flex-1 flex-col justify-center gap-3 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
    <div class="fx-mq__row flex w-max" data-row-a>
${rowA}
${rowA}
    </div>
    <div class="fx-mq__row fx-mq__row--rev flex w-max">
${rowB}
${rowB}
    </div>
  </div>

  <p class="fx-mq__read m-0 min-h-[26px] px-[18px] pb-[13px] pt-2 font-mono text-[7px] tracking-[0.16em] text-[#5B6878]" data-read aria-live="polite">HOVER PAUSES · CLICK SELECTS</p>
</div>
`;

const twCss = `
.fx-mq__window{background:transparent}
.fx-mq__row{animation:fx-mq-run 34s linear infinite;will-change:transform}
.fx-mq__row--rev{animation-direction:reverse;animation-duration:42s}
.fx-mq__window:hover .fx-mq__row{animation-play-state:paused}
.fx-mq[data-speed="slow"] .fx-mq__row{animation-duration:72s}
.fx-mq[data-speed="slow"] .fx-mq__row--rev{animation-duration:84s}
.fx-mq[data-speed="fast"] .fx-mq__row{animation-duration:16s}
.fx-mq[data-speed="fast"] .fx-mq__row--rev{animation-duration:20s}
.fx-mq__tile{position:relative;width:112px;height:132px;flex:0 0 auto;margin-right:12px;overflow:hidden;border-radius:6px;border:1px solid rgba(233,239,246,0.16);background:#141B24;padding:0;cursor:pointer;transition:transform .25s cubic-bezier(.2,.7,.2,1),border-color .2s}
.fx-mq__tile:hover{transform:translateY(-4px);border-color:rgba(200,255,0,0.5)}
.fx-mq__tile.is-on{outline:2px solid #C8FF00;outline-offset:2px}
.fx-mq__tile svg{display:block;width:100%;height:100%}
.fx-mq__cap{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:baseline;gap:5px;padding:14px 8px 7px;background:linear-gradient(transparent,rgba(5,8,12,0.9));font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:#E9EFF6}
.fx-mq__cap b{color:#C8FF00;font-weight:400}
.fx-mq__speed.is-on{background:#C8FF00;color:#0D1117}
.fx-mq__speed:focus-visible{outline:2px solid #C8FF00;outline-offset:2px}
.fx-mq__read.is-on{color:#C8FF00}
@keyframes fx-mq-run{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.fx-mq__row{animation:none}.fx-mq__tile{transition:none}}
`;

function setup(root) {
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;

  root.querySelectorAll('[data-speed-btn]').forEach((button) => {
    button.addEventListener('click', () => {
      const speed = button.dataset.speedBtn;
      root.dataset.speed = speed;
      root.querySelectorAll('[data-speed-btn]').forEach((other) => {
        const on = other === button;
        other.classList.toggle('is-on', on);
        other.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      read.textContent = 'SPEED ' + button.textContent.trim();
      read.classList.add('is-on');
    }, { signal });
  });

  root.querySelectorAll('[data-tile]').forEach((tile) => {
    tile.addEventListener('click', () => {
      root.querySelectorAll('[data-tile]').forEach((other) => {
        other.classList.remove('is-on');
        other.setAttribute('aria-pressed', 'false');
      });
      tile.classList.add('is-on');
      tile.setAttribute('aria-pressed', 'true');
      read.textContent = 'SELECTED — ' + tile.dataset.tile;
      read.classList.add('is-on');
    }, { signal });
  });

  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-mq',
  componentName: 'ProceduralMarqueeGallery'
});

export const mount = component.mount;
export const code = component.code;
export default component;
