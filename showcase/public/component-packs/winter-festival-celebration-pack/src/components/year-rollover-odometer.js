import { define } from '../_kit.js';

/* 18 — Year rollover odometer
   Four mechanical digit columns that roll from 2026 to 2027 and back. Each
   drum carries two full sets of digits, so every roll is a real revolution. */

export const meta = {
  slug: 'year-rollover-odometer',
  name: 'Year rollover odometer',
  group: 'New Year Countdown & Celebration',
  blurb: 'A mechanical odometer for the year: four drums carrying two sets of digits roll from 2026 to 2027 with staggered weight, and back again if you want the year once more.',
  hint: 'roll the year'
};

const html = `
<div class="wf-yro__plinth" aria-hidden="true"></div>
<div class="wf-yro__row" data-odometer aria-label="Year odometer"></div>
<p class="wf-yro__read" data-read>2026 · SET</p>
<div class="wf-yro__hud">
  <span>ODOMETER / YEAR 18</span>
  <span>DRUM · 20 CELLS</span>
</div>
<div class="wf-yro__foot">
  <button type="button" class="wf-yro__btn" data-roll>Roll over</button>
  <span class="wf-yro__note">EVERY DIGIT IS A DRUM</span>
</div>
`;

const css = `
.wf-yro{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#F2EEE3;
  background:radial-gradient(120% 110% at 50% 0%,#1B1A20 0%,#101014 46%,#070708 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.wf-yro *,.wf-yro *::before,.wf-yro *::after{box-sizing:border-box}
.wf-yro__plinth{position:absolute;left:50%;top:50%;width:80%;height:96px;transform:translate(-50%,-58%);
  background:linear-gradient(180deg,rgba(228,194,123,.1),rgba(228,194,123,.01));border-top:1px solid rgba(228,194,123,.18);
  border-bottom:1px solid rgba(228,194,123,.08)}
.wf-yro__row{position:absolute;left:0;right:0;top:50%;transform:translateY(-64%);
  display:flex;justify-content:center;gap:6px;font-variant-numeric:tabular-nums}
.wf-yro__col{position:relative;width:clamp(40px,5.8vw,52px);height:clamp(40px,6vw,54px);overflow:hidden;
  background:linear-gradient(180deg,#26242B 0%,#1B1A20 44%,#131217 50%,#1D1C22 56%,#26242B 100%);
  border:1px solid rgba(228,194,123,.18);border-radius:3px;
  box-shadow:inset 0 14px 18px -12px rgba(0,0,0,.95),inset 0 -14px 18px -12px rgba(0,0,0,.95),
  inset 0 1px 0 rgba(255,255,255,.05)}
.wf-yro__col::after{content:'';position:absolute;left:0;right:0;top:50%;height:1px;background:rgba(0,0,0,.6);
  box-shadow:0 1px 0 rgba(255,255,255,.05);pointer-events:none;z-index:2}
.wf-yro__strip{display:block;font-size:clamp(40px,6vw,54px);will-change:transform;transition:transform 1.05s cubic-bezier(.22,.9,.2,1)}
.wf-yro__strip b{display:block;height:1em;line-height:1;text-align:center;
  font-size:inherit;font-weight:500;color:#F4EFE2;letter-spacing:-.03em}
.wf-yro__read{position:absolute;left:0;right:0;bottom:56px;margin:0;text-align:center;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#C9B57C;
  font-variant-numeric:tabular-nums}
.wf-yro__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#75706A}
.wf-yro__foot{position:absolute;left:20px;right:20px;bottom:14px;display:flex;align-items:center;
  justify-content:space-between;gap:12px}
.wf-yro__btn{appearance:none;cursor:pointer;min-height:30px;padding:6px 12px;border:1px solid rgba(228,194,123,.4);
  background:rgba(10,9,8,.6);color:#E4C27B;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.15em;text-transform:uppercase;transition:background .25s,color .25s}
.wf-yro__btn:hover{background:#E4C27B;color:#171307}
.wf-yro__btn:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
.wf-yro__note{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.14em;color:#6D6862}
.wf-yro.is-rolled .wf-yro__col{border-color:rgba(228,194,123,.42)}
.wf-yro.is-rolled .wf-yro__strip b{color:#FFE9B8}
@media (max-width:480px){.wf-yro__row{gap:4px}.wf-yro__read{bottom:50px}}
`;

const twHtml = `
<div class="wf-yro relative h-full min-h-[300px] w-full overflow-hidden bg-[#08080B] font-sans text-[#F2EEE3]">
  <div class="absolute left-1/2 top-1/2 h-24 w-4/5 -translate-x-1/2 -translate-y-[58%] border-y border-[rgba(228,194,123,0.12)] bg-[linear-gradient(180deg,rgba(228,194,123,0.1),rgba(228,194,123,0.01))]" aria-hidden="true"></div>
  <div class="absolute inset-x-0 top-1/2 flex -translate-y-[64%] justify-center gap-1 tabular-nums sm:gap-1.5" data-odometer aria-label="Year odometer"></div>
  <p class="absolute inset-x-0 bottom-14 m-0 text-center font-mono text-[8.5px] tabular-nums tracking-[0.2em] text-[#C9B57C]" data-read>2026 · SET</p>
  <div class="pointer-events-none absolute inset-x-5 top-[15px] flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#75706A]">
    <span>ODOMETER / YEAR 18</span><span>DRUM · 20 CELLS</span>
  </div>
  <div class="absolute inset-x-5 bottom-3.5 flex items-center justify-between gap-3">
    <button type="button" class="min-h-[30px] cursor-pointer border border-[rgba(228,194,123,0.4)] bg-[rgba(10,9,8,0.6)] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.15em] text-[#E4C27B]" data-roll>Roll over</button>
    <span class="hidden font-mono text-[7px] tracking-[0.14em] text-[#6D6862] sm:inline">EVERY DIGIT IS A DRUM</span>
  </div>
</div>
`;

const twCss = `
.wf-yro__col{position:relative;width:clamp(40px,5.8vw,52px);height:clamp(40px,6vw,54px);overflow:hidden;background:linear-gradient(180deg,#26242B 0%,#1B1A20 44%,#131217 50%,#1D1C22 56%,#26242B 100%);border:1px solid rgba(228,194,123,0.18);border-radius:3px;box-shadow:inset 0 14px 18px -12px rgba(0,0,0,0.95),inset 0 -14px 18px -12px rgba(0,0,0,0.95),inset 0 1px 0 rgba(255,255,255,0.05)}
.wf-yro__col::after{content:'';position:absolute;left:0;right:0;top:50%;height:1px;background:rgba(0,0,0,0.6);box-shadow:0 1px 0 rgba(255,255,255,0.05);pointer-events:none;z-index:2}
.wf-yro__strip{display:block;font-size:clamp(40px,6vw,54px);will-change:transform;transition:transform 1.05s cubic-bezier(.22,.9,.2,1)}
.wf-yro__strip b{display:block;height:1em;line-height:1;text-align:center;font-size:inherit;font-weight:500;color:#F4EFE2;letter-spacing:-.03em}
.wf-yro.is-rolled .wf-yro__col{border-color:rgba(228,194,123,0.42)}
.wf-yro.is-rolled .wf-yro__strip b{color:#FFE9B8}
.wf-yro__btn{transition:background .25s,color .25s}
.wf-yro__btn:hover{background:#E4C27B;color:#171307}
.wf-yro__btn:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
`;

function setup(root) {
  const row = root.querySelector('[data-odometer]');
  const read = root.querySelector('[data-read]');
  const roll = root.querySelector('[data-roll]');
  if (!row) return () => {};
  const ac = new AbortController();
  const THIS = [2, 0, 2, 6];
  const NEXT = [2, 0, 2, 7];
  const cols = [];
  let rolled = false;

  THIS.forEach((digit, index) => {
    const col = document.createElement('span');
    col.className = 'wf-yro__col';
    col.dataset.col = String(index);
    const strip = document.createElement('span');
    strip.className = 'wf-yro__strip';
    for (let pass = 0; pass < 2; pass += 1) {
      for (let d = 0; d < 10; d += 1) {
        const cell = document.createElement('b');
        cell.textContent = String(d);
        strip.appendChild(cell);
      }
    }
    strip.style.transform = 'translateY(-' + digit + 'em)';
    col.appendChild(strip);
    row.appendChild(col);
    cols.push({ strip, digit });
  });

  const paintRead = () => {
    if (read) read.textContent = rolled ? THIS.join('') + ' → ' + NEXT.join('') + ' · ROLLED' : THIS.join('') + ' · SET';
    root.dataset.year = rolled ? NEXT.join('') : THIS.join('');
  };

  const spin = (next) => {
    rolled = next;
    cols.forEach((col, index) => {
      const target = next ? NEXT[index] + 10 : THIS[index];
      window.setTimeout(() => {
        col.strip.style.transform = 'translateY(-' + target + 'em)';
      }, index * 90);
    });
    paintRead();
    root.classList.toggle('is-rolled', next);
  };

  if (roll) {
    roll.addEventListener('click', () => {
      spin(!rolled);
    }, { signal: ac.signal });
  }

  paintRead();

  return () => {
    ac.abort();
    row.innerHTML = '';
    cols.length = 0;
    root.classList.remove('is-rolled');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-yro',
  componentName: 'YearRolloverOdometer'
});

export const mount = component.mount;
export const code = component.code;
export default component;
