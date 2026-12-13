import { define } from '../_kit.js';

/* 17 — Lineup hover ledger
   A ledger of acts where the row under the pointer opens its poster to
   the side. Posters are generated duotone art, one per act. */

export const meta = {
  slug: 'lineup-hover-ledger',
  name: 'Lineup hover ledger',
  group: 'Schedule & Rules',
  blurb: 'An act ledger with generated duotone posters that open beside the row under the pointer, and pin on click.',
  hint: 'hover a row, click to pin'
};

const ACTS = [
  { name: 'Low Fog', stage: 'Riverside', day: '12 DEC', time: '21:30', tone: 'pink', initial: 'LF' },
  { name: 'Mira Vale', stage: 'Riverside', day: '12 DEC', time: '20:00', tone: 'violet', initial: 'MV' },
  { name: 'Ember', stage: 'Kiln Yard', day: '13 DEC', time: '21:00', tone: 'amber', initial: 'EM' },
  { name: 'Plate Reverb', stage: 'Kiln Yard', day: '13 DEC', time: '19:30', tone: 'cyan', initial: 'PR' },
  { name: 'Quiet Set', stage: 'Attic', day: '14 DEC', time: '22:00', tone: 'lime', initial: 'QS' },
  { name: 'Brass Collective', stage: 'Riverside', day: '15 DEC', time: '18:30', tone: 'coral', initial: 'BC' }
];

const rows = ACTS.map(
  (act, i) => `    <li class="fx-ll__row" data-row="${i}" data-tone="${act.tone}">
      <span class="fx-ll__i">${String(i + 1).padStart(2, '0')}</span>
      <span class="fx-ll__name">${act.name}</span>
      <span class="fx-ll__stage">${act.stage}</span>
      <span class="fx-ll__when">${act.day} · ${act.time}</span>
      <span class="fx-ll__dot" aria-hidden="true"></span>
    </li>`
).join('\n');

const html = `
<div class="fx-ll">
  <div class="fx-ll__head">
    <p class="fx-ll__kicker">LINE-UP LEDGER</p>
    <p class="fx-ll__count">06 OF 48</p>
  </div>

  <div class="fx-ll__cols" aria-hidden="true"><span>#</span><span>ACT</span><span>STAGE</span><span>SET</span></div>

  <ul class="fx-ll__list" data-list>
${rows}
  </ul>

  <div class="fx-ll__poster" data-poster aria-hidden="true">
    <span class="fx-ll__posterArt" data-art></span>
    <span class="fx-ll__posterName" data-poster-name></span>
    <span class="fx-ll__posterMeta" data-poster-meta></span>
  </div>

  <p class="fx-ll__read" data-read>HOVER TO PREVIEW · CLICK TO PIN</p>
</div>
`;

const css = `
.fx-ll{position:relative;width:100%;height:100%;overflow:hidden;background:#0D1117;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;padding:14px 16px}
.fx-ll *,.fx-ll *::before,.fx-ll *::after{box-sizing:border-box}
.fx-ll__head{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:10px}
.fx-ll__kicker{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.24em;
  color:#EC4899}
.fx-ll__count{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.14em;
  color:#5B6878}
.fx-ll__cols{display:grid;grid-template-columns:22px 1fr 70px 62px;gap:8px;padding:0 6px 5px;
  border-bottom:1px solid rgba(233,239,246,.12);
  font-family:'Commit Mono',ui-monospace,monospace;font-size:5.5px;letter-spacing:.16em;color:#5B6878}
.fx-ll__list{list-style:none;margin:0;padding:0;position:relative}
.fx-ll__row{display:grid;grid-template-columns:22px 1fr 70px 62px;gap:8px;align-items:center;
  padding:8px 6px;border-bottom:1px solid rgba(233,239,246,.07);cursor:pointer;
  transition:background .2s,padding-left .2s;position:relative}
.fx-ll__row:hover,.fx-ll__row.is-on{background:#171F2A;padding-left:12px}
.fx-ll__row:hover .fx-ll__name,.fx-ll__row.is-on .fx-ll__name{color:#fff}
.fx-ll__row:hover .fx-ll__dot,.fx-ll__row.is-on .fx-ll__dot{background:#C8FF00;border-color:#C8FF00}
.fx-ll__i{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;color:#5B6878}
.fx-ll__name{font-size:11.5px;font-weight:500;letter-spacing:-.01em;color:#C7D3E0;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:color .2s}
.fx-ll__stage{font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.08em;
  color:#8492A2;text-transform:uppercase;white-space:nowrap}
.fx-ll__when{font-family:'Commit Mono',ui-monospace,monospace;font-size:5.5px;letter-spacing:.06em;
  color:#5B6878;white-space:nowrap}
.fx-ll__dot{width:5px;height:5px;border-radius:50%;border:1px solid rgba(233,239,246,.3);justify-self:end;
  transition:background .2s,border-color .2s}
.fx-ll__poster{position:absolute;right:16px;top:70px;width:96px;height:124px;border-radius:10px;
  overflow:hidden;padding:9px;display:flex;flex-direction:column;justify-content:flex-end;
  border:1px solid rgba(233,239,246,.2);opacity:0;transform:translateY(8px) scale(.94) rotate(3deg);
  transition:opacity .22s,transform .28s cubic-bezier(.2,.9,.3,1.2);pointer-events:none;z-index:4;
  box-shadow:0 18px 40px rgba(0,0,0,.6);background:#141B24}
.fx-ll__poster.is-on{opacity:1;transform:translateY(0) scale(1) rotate(-2deg)}
.fx-ll__posterArt{position:absolute;inset:0;opacity:.9}
.fx-ll__posterName{position:relative;font-size:10px;font-weight:600;line-height:1.05;letter-spacing:-.01em;color:#0D1117}
.fx-ll__posterMeta{position:relative;font-family:'Commit Mono',ui-monospace,monospace;font-size:5.5px;
  letter-spacing:.08em;color:#0D1117;opacity:.75;margin-top:3px}
.fx-ll__poster[data-tone="pink"] .fx-ll__posterArt{background:
  radial-gradient(circle at 30% 22%,#EC4899,transparent 62%),repeating-linear-gradient(120deg,rgba(236,72,153,.5) 0 3px,transparent 3px 14px),#2A0A1C}
.fx-ll__poster[data-tone="violet"] .fx-ll__posterArt{background:
  radial-gradient(circle at 66% 30%,#8B6CFF,transparent 60%),repeating-linear-gradient(45deg,rgba(139,108,255,.4) 0 2px,transparent 2px 12px),#180F2C}
.fx-ll__poster[data-tone="amber"] .fx-ll__posterArt{background:
  radial-gradient(circle at 40% 70%,#FFB347,transparent 60%),repeating-linear-gradient(0deg,rgba(255,179,71,.4) 0 3px,transparent 3px 15px),#291804}
.fx-ll__poster[data-tone="cyan"] .fx-ll__posterArt{background:
  radial-gradient(circle at 70% 60%,#37E6D2,transparent 60%),repeating-linear-gradient(90deg,rgba(55,230,210,.4) 0 2px,transparent 2px 16px),#04201E}
.fx-ll__poster[data-tone="lime"] .fx-ll__posterArt{background:
  radial-gradient(circle at 30% 40%,#C8FF00,transparent 62%),repeating-linear-gradient(140deg,rgba(200,255,0,.35) 0 3px,transparent 3px 13px),#141F03}
.fx-ll__poster[data-tone="coral"] .fx-ll__posterArt{background:
  radial-gradient(circle at 60% 20%,#FF6B6B,transparent 60%),repeating-linear-gradient(20deg,rgba(255,107,107,.4) 0 3px,transparent 3px 14px),#2B0E10}
.fx-ll__read{position:absolute;left:16px;bottom:9px;margin:0;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6px;letter-spacing:.16em;color:#5B6878}
.fx-ll__read.is-on{color:#C8FF00}
@media (prefers-reduced-motion:reduce){.fx-ll__row,.fx-ll__poster{transition:none}}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] px-4 py-3.5 text-[#E9EFF6] font-sans">
  <div class="mb-2.5 flex items-baseline justify-between">
    <p class="m-0 font-mono text-[7px] tracking-[0.24em] text-[#EC4899]">LINE-UP LEDGER</p>
    <p class="m-0 font-mono text-[6.5px] tracking-[0.14em] text-[#5B6878]">06 OF 48</p>
  </div>

  <div class="grid grid-cols-[22px_1fr_70px_62px] gap-2 border-b border-[rgba(233,239,246,0.12)] px-1.5 pb-1 font-mono text-[5.5px] tracking-[0.16em] text-[#5B6878]" aria-hidden="true"><span>#</span><span>ACT</span><span>STAGE</span><span>SET</span></div>

  <ul class="fx-ll__list relative m-0 list-none p-0" data-list>
${rows}
  </ul>

  <div class="fx-ll__poster absolute right-4 top-[70px] z-[4] flex h-[124px] w-24 flex-col justify-end overflow-hidden rounded-[10px] border border-[rgba(233,239,246,0.2)] bg-[#141B24] p-[9px] shadow-[0_18px_40px_rgba(0,0,0,0.6)]" data-poster aria-hidden="true">
    <span class="fx-ll__posterArt absolute inset-0 opacity-90" data-art></span>
    <span class="relative text-[10px] font-semibold leading-[1.05] tracking-[-0.01em] text-[#0D1117]" data-poster-name></span>
    <span class="relative mt-[3px] font-mono text-[5.5px] tracking-[0.08em] text-[#0D1117] opacity-75" data-poster-meta></span>
  </div>

  <p class="absolute bottom-[9px] left-4 m-0 font-mono text-[6px] tracking-[0.16em] text-[#5B6878]" data-read>HOVER TO PREVIEW · CLICK TO PIN</p>
</div>
`;

const twCss = `
.fx-ll__row{display:grid;grid-template-columns:22px 1fr 70px 62px;gap:8px;align-items:center;padding:8px 6px;border-bottom:1px solid rgba(233,239,246,0.07);cursor:pointer;transition:background .2s,padding-left .2s;position:relative}
.fx-ll__row:hover,.fx-ll__row.is-on{background:#171F2A;padding-left:12px}
.fx-ll__row:hover .fx-ll__name,.fx-ll__row.is-on .fx-ll__name{color:#fff}
.fx-ll__row:hover .fx-ll__dot,.fx-ll__row.is-on .fx-ll__dot{background:#C8FF00;border-color:#C8FF00}
.fx-ll__i{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;color:#5B6878}
.fx-ll__name{font-size:11.5px;font-weight:500;letter-spacing:-.01em;color:#C7D3E0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:color .2s}
.fx-ll__stage{font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.08em;color:#8492A2;text-transform:uppercase;white-space:nowrap}
.fx-ll__when{font-family:'Commit Mono',ui-monospace,monospace;font-size:5.5px;letter-spacing:.06em;color:#5B6878;white-space:nowrap}
.fx-ll__dot{width:5px;height:5px;border-radius:50%;border:1px solid rgba(233,239,246,0.3);justify-self:end;transition:background .2s,border-color .2s}
.fx-ll__poster{opacity:0;transform:translateY(8px) scale(.94) rotate(3deg);transition:opacity .22s,transform .28s cubic-bezier(.2,.9,.3,1.2);pointer-events:none}
.fx-ll__poster.is-on{opacity:1;transform:translateY(0) scale(1) rotate(-2deg)}
.fx-ll__poster[data-tone="pink"] .fx-ll__posterArt{background:radial-gradient(circle at 30% 22%,#EC4899,transparent 62%),repeating-linear-gradient(120deg,rgba(236,72,153,0.5) 0 3px,transparent 3px 14px),#2A0A1C}
.fx-ll__poster[data-tone="violet"] .fx-ll__posterArt{background:radial-gradient(circle at 66% 30%,#8B6CFF,transparent 60%),repeating-linear-gradient(45deg,rgba(139,108,255,0.4) 0 2px,transparent 2px 12px),#180F2C}
.fx-ll__poster[data-tone="amber"] .fx-ll__posterArt{background:radial-gradient(circle at 40% 70%,#FFB347,transparent 60%),repeating-linear-gradient(0deg,rgba(255,179,71,0.4) 0 3px,transparent 3px 15px),#291804}
.fx-ll__poster[data-tone="cyan"] .fx-ll__posterArt{background:radial-gradient(circle at 70% 60%,#37E6D2,transparent 60%),repeating-linear-gradient(90deg,rgba(55,230,210,0.4) 0 2px,transparent 2px 16px),#04201E}
.fx-ll__poster[data-tone="lime"] .fx-ll__posterArt{background:radial-gradient(circle at 30% 40%,#C8FF00,transparent 62%),repeating-linear-gradient(140deg,rgba(200,255,0,0.35) 0 3px,transparent 3px 13px),#141F03}
.fx-ll__poster[data-tone="coral"] .fx-ll__posterArt{background:radial-gradient(circle at 60% 20%,#FF6B6B,transparent 60%),repeating-linear-gradient(20deg,rgba(255,107,107,0.4) 0 3px,transparent 3px 14px),#2B0E10}
.fx-ll__read.is-on{color:#C8FF00}
@media (prefers-reduced-motion:reduce){.fx-ll__row,.fx-ll__poster{transition:none}}
`;

function setup(root) {
  const rows = Array.from(root.querySelectorAll('[data-row]'));
  const poster = root.querySelector('[data-poster]');
  const nameEl = root.querySelector('[data-poster-name]') || root.querySelector('[data-poster-name]');
  const metaEl = root.querySelector('[data-poster-meta]') || root.querySelector('[data-poster-meta]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  let pinned = null;

  const DATA = [
  { name: 'Low Fog', stage: 'Riverside', day: '12 DEC', time: '21:30', tone: 'pink', initial: 'LF' },
  { name: 'Mira Vale', stage: 'Riverside', day: '12 DEC', time: '20:00', tone: 'violet', initial: 'MV' },
  { name: 'Ember', stage: 'Kiln Yard', day: '13 DEC', time: '21:00', tone: 'amber', initial: 'EM' },
  { name: 'Plate Reverb', stage: 'Kiln Yard', day: '13 DEC', time: '19:30', tone: 'cyan', initial: 'PR' },
  { name: 'Quiet Set', stage: 'Attic', day: '14 DEC', time: '22:00', tone: 'lime', initial: 'QS' },
  { name: 'Brass Collective', stage: 'Riverside', day: '15 DEC', time: '18:30', tone: 'coral', initial: 'BC' }
];

  function show(index, pin) {
    const act = DATA[index];
    if (!act) return;
    nameEl.textContent = act.name;
    metaEl.textContent = act.stage.toUpperCase() + ' · ' + act.day + ' · ' + act.time;
    poster.dataset.tone = act.tone;
    poster.classList.add('is-on');
    rows.forEach((row, i) => row.classList.toggle('is-on', i === index));
    read.textContent = pin ? 'PINNED — ' + act.name.toUpperCase() : act.stage.toUpperCase() + ' · ' + act.day;
    read.classList.add('is-on');
    if (pin) pinned = index;
  }

  function hide() {
    if (pinned !== null) return;
    poster.classList.remove('is-on');
    rows.forEach((row) => row.classList.remove('is-on'));
    read.textContent = 'HOVER TO PREVIEW · CLICK TO PIN';
    read.classList.remove('is-on');
  }

  rows.forEach((row, i) => {
    row.addEventListener('pointerenter', () => show(i, false), { signal });
    row.addEventListener('pointerleave', hide, { signal });
    row.addEventListener('click', () => {
      if (pinned === i) {
        pinned = null;
        hide();
        return;
      }
      show(i, true);
    }, { signal });
    row.setAttribute('tabindex', '0');
    row.setAttribute('role', 'button');
    row.setAttribute('aria-label', 'Preview ' + DATA[i].name);
    row.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        show(i, true);
      }
    }, { signal });
  });

  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ll',
  componentName: 'LineupHoverLedger'
});

export const mount = component.mount;
export const code = component.code;
export default component;
