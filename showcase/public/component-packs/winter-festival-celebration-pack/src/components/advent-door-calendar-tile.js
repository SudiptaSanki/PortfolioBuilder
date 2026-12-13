import { define } from '../_kit.js';

/* 07 — Advent door calendar tile
   Twenty-four numbered doors on a printed calendar. Each opens on a hinge to a
   word for the day; the tile for today is marked in gold and the count updates. */

export const meta = {
  slug: 'advent-door-calendar-tile',
  name: 'Advent door calendar tile',
  group: 'Christmas & Advent Interactions',
  blurb: 'A printed 24-door advent calendar. Each door swings open on its hinge to a word for the day; today is marked in gold and the open count keeps tally.',
  hint: 'open a door'
};

const html = `
<div class="wf-adc__head">
  <span class="wf-adc__brand">ADVENT / DECEMBER</span>
  <span class="wf-adc__count" data-read>DOOR — · 00 OPEN</span>
</div>
<div class="wf-adc__grid" data-grid role="group" aria-label="Advent calendar, twenty-four doors"></div>
<div class="wf-adc__foot">
  <span class="wf-adc__note">ONE WORD BEHIND EVERY DOOR · TODAY IS 07</span>
  <button type="button" class="wf-adc__btn" data-close-all>Close all</button>
</div>
`;

const css = `
.wf-adc{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;
  background:radial-gradient(120% 120% at 8% 0%,#16211C 0%,#0D1310 46%,#080B09 100%);
  color:#EDE9DC;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;
  display:flex;flex-direction:column;padding:14px 16px 12px}
.wf-adc *,.wf-adc *::before,.wf-adc *::after{box-sizing:border-box}
.wf-adc__head{display:flex;align-items:center;justify-content:space-between;gap:10px;
  padding-bottom:9px;border-bottom:1px solid rgba(228,194,123,.2);margin-bottom:9px}
.wf-adc__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.2em;color:#B08E52}
.wf-adc__count{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.13em;color:#EDE9DC;
  font-variant-numeric:tabular-nums}
.wf-adc__grid{flex:1;display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:5px;min-height:0}
.wf-adc__door{position:relative;appearance:none;border:0;background:transparent;padding:0;cursor:pointer;
  perspective:420px;min-width:0;min-height:0}
.wf-adc__face{position:absolute;inset:0;display:grid;place-items:center;border:1px solid rgba(228,194,123,.24);
  background:linear-gradient(160deg,#1B2A22,#121B16);transition:transform .62s cubic-bezier(.24,.9,.24,1),opacity .5s;
  backface-visibility:hidden;overflow:hidden}
.wf-adc__face--front{transform-origin:left center}
.wf-adc__face--front i{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:10px;
  letter-spacing:.06em;color:#D8D2BE;font-variant-numeric:tabular-nums}
.wf-adc__face--front::after{content:'';position:absolute;inset:3px;border:1px solid rgba(228,194,123,.1);pointer-events:none}
.wf-adc__door.is-today .wf-adc__face--front{border-color:rgba(228,194,123,.7);background:linear-gradient(160deg,#2B3521,#1A2116)}
.wf-adc__door.is-today .wf-adc__face--front i{color:#E4C27B}
.wf-adc__door.is-today .wf-adc__face--front::before{content:'';position:absolute;right:4px;top:4px;width:3px;height:3px;
  border-radius:50%;background:#E4C27B;box-shadow:0 0 7px #E4C27B}
.wf-adc__face--back{transform:rotateY(102deg);transform-origin:left center;background:#E7E1CE;border-color:#E7E1CE}
.wf-adc__face--back b{font-weight:500;font-size:8px;letter-spacing:.02em;color:#2A3226;text-align:center;padding:2px;
  line-height:1.1}
.wf-adc__door.is-open .wf-adc__face--front{transform:rotateY(-104deg);opacity:.25}
.wf-adc__door.is-open .wf-adc__face--back{transform:rotateY(0deg)}
.wf-adc__door:focus-visible .wf-adc__face--front{outline:1px solid #E4C27B;outline-offset:2px}
.wf-adc__door:hover .wf-adc__face--front{border-color:rgba(228,194,123,.5)}
.wf-adc__foot{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:9px}
.wf-adc__note{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.13em;color:#7C8577}
.wf-adc__btn{appearance:none;cursor:pointer;min-height:28px;padding:5px 9px;border:1px solid rgba(228,194,123,.3);
  background:transparent;color:#C9BE9F;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.13em;text-transform:uppercase;transition:background .25s,color .25s}
.wf-adc__btn:hover{background:#E4C27B;color:#1A1608}
.wf-adc__btn:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
@media (max-width:520px){.wf-adc{padding:11px 12px 10px}.wf-adc__grid{grid-template-columns:repeat(6,minmax(0,1fr));gap:4px}
  .wf-adc__note{display:none}.wf-adc__face--back b{font-size:7px}}
`;

const twHtml = `
<div class="wf-adc relative flex h-full min-h-[300px] w-full flex-col overflow-hidden bg-[#0A0E0C] px-4 pb-3 pt-3.5 font-sans text-[#EDE9DC]">
  <div class="mb-2 flex items-center justify-between gap-2.5 border-b border-[rgba(228,194,123,0.2)] pb-2">
    <span class="font-mono text-[7.5px] tracking-[0.2em] text-[#B08E52]">ADVENT / DECEMBER</span>
    <span class="font-mono text-[8px] tabular-nums tracking-[0.13em] text-[#EDE9DC]" data-read>DOOR — · 00 OPEN</span>
  </div>
  <div class="grid flex-1 grid-cols-6 gap-1 sm:grid-cols-8" data-grid role="group" aria-label="Advent calendar, twenty-four doors"></div>
  <div class="flex items-center justify-between gap-2.5 pt-2">
    <span class="hidden font-mono text-[7px] tracking-[0.13em] text-[#7C8577] sm:inline">ONE WORD BEHIND EVERY DOOR · TODAY IS 07</span>
    <button type="button" class="min-h-[28px] cursor-pointer border border-[rgba(228,194,123,0.3)] bg-transparent px-[9px] py-[5px] font-mono text-[7.5px] uppercase tracking-[0.13em] text-[#C9BE9F]" data-close-all>Close all</button>
  </div>
</div>
`;

const twCss = `
.wf-adc__door{position:relative;appearance:none;border:0;background:transparent;padding:0;cursor:pointer;perspective:420px;min-width:0;min-height:0}
.wf-adc__face{position:absolute;inset:0;display:grid;place-items:center;border:1px solid rgba(228,194,123,0.24);background:linear-gradient(160deg,#1B2A22,#121B16);transition:transform .62s cubic-bezier(.24,.9,.24,1),opacity .5s;backface-visibility:hidden;overflow:hidden}
.wf-adc__face--front{transform-origin:left center}
.wf-adc__face--front i{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:10px;letter-spacing:.06em;color:#D8D2BE;font-variant-numeric:tabular-nums}
.wf-adc__face--front::after{content:'';position:absolute;inset:3px;border:1px solid rgba(228,194,123,0.1);pointer-events:none}
.wf-adc__door.is-today .wf-adc__face--front{border-color:rgba(228,194,123,0.7);background:linear-gradient(160deg,#2B3521,#1A2116)}
.wf-adc__door.is-today .wf-adc__face--front i{color:#E4C27B}
.wf-adc__door.is-today .wf-adc__face--front::before{content:'';position:absolute;right:4px;top:4px;width:3px;height:3px;border-radius:50%;background:#E4C27B;box-shadow:0 0 7px #E4C27B}
.wf-adc__face--back{transform:rotateY(102deg);transform-origin:left center;background:#E7E1CE;border-color:#E7E1CE}
.wf-adc__face--back b{font-weight:500;font-size:8px;letter-spacing:.02em;color:#2A3226;text-align:center;padding:2px;line-height:1.1}
.wf-adc__door.is-open .wf-adc__face--front{transform:rotateY(-104deg);opacity:.25}
.wf-adc__door.is-open .wf-adc__face--back{transform:rotateY(0deg)}
.wf-adc__door:hover .wf-adc__face--front{border-color:rgba(228,194,123,0.5)}
.wf-adc__door:focus-visible .wf-adc__face--front{outline:1px solid #E4C27B;outline-offset:2px}
.wf-adc__btn{transition:background .25s,color .25s}
.wf-adc__btn:hover{background:#E4C27B;color:#1A1608}
.wf-adc__btn:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
`;

function setup(root) {
  const grid = root.querySelector('[data-grid]');
  const read = root.querySelector('[data-read]');
  const closeAll = root.querySelector('[data-close-all]');
  if (!grid) return () => {};
  const ac = new AbortController();
  const words = ['Cocoa', 'Pine', 'Frost', 'Candle', 'Cinnamon', 'Wool', 'Star', 'Ribbon',
    'Orange', 'Carol', 'Mittens', 'Chestnut', 'Lantern', 'Silent', 'Holly', 'Firelight',
    'Clementine', 'Fir', 'Velvet', 'Sugar', 'Midnight', 'Sleigh', 'Snow', 'Home'];
  const open = new Set();
  const doors = [];

  words.forEach((word, index) => {
    const day = index + 1;
    const door = document.createElement('button');
    door.className = 'wf-adc__door' + (day === 7 ? ' is-today' : '');
    door.type = 'button';
    door.dataset.door = String(day);
    door.setAttribute('aria-pressed', 'false');
    door.setAttribute('aria-label', 'Door ' + String(day).padStart(2, '0') + ', ' + word);

    const front = document.createElement('span');
    front.className = 'wf-adc__face wf-adc__face--front';
    const num = document.createElement('i');
    num.textContent = String(day).padStart(2, '0');
    front.appendChild(num);

    const back = document.createElement('span');
    back.className = 'wf-adc__face wf-adc__face--back';
    const label = document.createElement('b');
    label.textContent = word;
    back.appendChild(label);

    door.append(front, back);
    grid.appendChild(door);
    doors.push(door);

    door.addEventListener('click', () => {
      const isOpen = door.classList.toggle('is-open');
      door.setAttribute('aria-pressed', isOpen ? 'true' : 'false');
      if (isOpen) open.add(day);
      else open.delete(day);
      if (read) {
        read.textContent = 'DOOR ' + String(day).padStart(2, '0') + ' · ' + String(open.size).padStart(2, '0') + ' OPEN';
      }
    }, { signal: ac.signal });
  });

  if (closeAll) {
    closeAll.addEventListener('click', () => {
      doors.forEach((door) => {
        door.classList.remove('is-open');
        door.setAttribute('aria-pressed', 'false');
      });
      open.clear();
      if (read) read.textContent = 'DOOR — · 00 OPEN';
    }, { signal: ac.signal });
  }

  return () => {
    ac.abort();
    grid.innerHTML = '';
    open.clear();
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-adc',
  componentName: 'AdventDoorCalendarTile'
});

export const mount = component.mount;
export const code = component.code;
export default component;
