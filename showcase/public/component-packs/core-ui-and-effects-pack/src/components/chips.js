import { define } from '../_kit.js';

/* 15 — Chips
   Tag chips that filter, select and delete. Backspace in an empty
   field takes out the last one; Enter in a filled field adds it. */

export const meta = {
  slug: 'chips',
  name: 'Chips',
  group: 'Controls & Feedback',
  blurb: 'Tags you can select as filters, remove one by one, add from the field, or delete from the keyboard with Backspace.',
  hint: 'select two, add one, then press Backspace'
};

const tags = [
  ['Design', true],
  ['Motion', false],
  ['Type', true],
  ['Editorial', false],
  ['Print', false],
  ['Systems', false]
];

const html = `
<div class="gx-ch__stage" data-stage>
  <div class="gx-ch__bar">
    <span class="gx-ch__brand">TAGS</span>
    <span class="gx-ch__read" data-read>6 CHIPS · 2 SELECTED</span>
  </div>

  <div class="gx-ch__chips" data-chips>
${tags.map(([label, on]) => `    <span class="gx-ch__chip${on ? ' is-on' : ''}" data-chip data-label="${label}">
      <button class="gx-ch__pick" type="button" data-pick aria-pressed="${on ? 'true' : 'false'}">${label}</button>
      <button class="gx-ch__x" type="button" data-x aria-label="Remove ${label}">✕</button>
    </span>`).join('\n')}
  </div>

  <div class="gx-ch__field">
    <input type="text" data-input placeholder="Add a tag" aria-label="Add a tag" autocomplete="off" />
    <button class="gx-ch__add" type="button" data-add>Add</button>
  </div>

  <p class="gx-ch__hint" data-hint>Enter adds · Backspace removes the last chip</p>
</div>
`;

const css = `
.gx-ch{position:relative;width:100%;height:100%;overflow:hidden;background:#0B0E12;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-ch *,.gx-ch *::before,.gx-ch *::after{box-sizing:border-box}
.gx-ch__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-ch__bar{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;
  border-bottom:1px solid rgba(226,238,250,.1)}
.gx-ch__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#8593A3}
.gx-ch__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#9E8CFF}
.gx-ch__chips{display:flex;flex-wrap:wrap;gap:6px;padding:16px 14px 10px;align-content:flex-start;flex:1;min-height:0;overflow:auto}
.gx-ch__chip{display:inline-flex;align-items:center;border:1px solid rgba(226,238,250,.16);background:#0F141A;
  border-radius:999px;overflow:hidden;transition:border-color .2s,background .2s,opacity .24s,transform .24s}
.gx-ch__chip.is-on{border-color:rgba(158,140,255,.75);background:rgba(158,140,255,.16)}
.gx-ch__chip.is-out{opacity:0;transform:scale(.86)}
.gx-ch__pick{appearance:none;border:0;background:transparent;color:#A9B8C7;font-family:inherit;font-size:10.5px;
  padding:5px 3px 5px 10px;cursor:pointer}
.gx-ch__chip.is-on .gx-ch__pick{color:#D6CFFF}
.gx-ch__x{appearance:none;border:0;background:transparent;color:#5C6B7C;font-size:8px;padding:5px 9px 5px 5px;
  cursor:pointer;line-height:1}
.gx-ch__x:hover{color:#FF9DBD}
.gx-ch__field{display:flex;gap:6px;padding:0 14px}
.gx-ch__field input{flex:1;min-width:0;appearance:none;border:1px solid rgba(226,238,250,.16);background:#0F141A;
  color:#E9EFF6;font-family:inherit;font-size:11px;padding:8px 10px;border-radius:3px;transition:border-color .2s}
.gx-ch__field input:focus{outline:none;border-color:rgba(158,140,255,.7)}
.gx-ch__add{appearance:none;border:1px solid rgba(158,140,255,.5);background:rgba(158,140,255,.12);color:#D6CFFF;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;text-transform:uppercase;
  padding:0 11px;border-radius:3px;cursor:pointer}
.gx-ch__add:hover{background:rgba(158,140,255,.24)}
.gx-ch__hint{margin:10px 0 0;padding:0 14px 12px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.08em;color:#5C6B7C}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#0B0E12] text-[#E9EFF6]" data-stage>
  <div class="flex items-center justify-between border-b border-[rgba(226,238,250,0.1)] px-3.5 py-2.5">
    <span class="font-mono text-[8.5px] tracking-[0.2em] text-[#8593A3]">TAGS</span>
    <span class="font-mono text-[8px] tracking-[0.1em] text-[#9E8CFF]" data-read>6 CHIPS · 2 SELECTED</span>
  </div>
  <div class="flex min-h-0 flex-1 flex-wrap content-start gap-1.5 overflow-auto px-3.5 pb-2.5 pt-4" data-chips>
${tags.map(([label, on]) => `    <span class="gx-ch__chip inline-flex items-center overflow-hidden rounded-full border border-[rgba(226,238,250,0.16)] bg-[#0F141A]${on ? ' is-on' : ''}" data-chip data-label="${label}">
      <button class="border-0 bg-transparent px-2.5 py-1.5 text-[10.5px] text-[#A9B8C7]" type="button" data-pick aria-pressed="${on ? 'true' : 'false'}">${label}</button>
      <button class="border-0 bg-transparent px-2 py-1.5 text-[8px] text-[#5C6B7C] hover:text-[#FF9DBD]" type="button" data-x aria-label="Remove ${label}">✕</button>
    </span>`).join('\n')}
  </div>
  <div class="flex gap-1.5 px-3.5">
    <input class="min-w-0 flex-1 rounded-sm border border-[rgba(226,238,250,0.16)] bg-[#0F141A] px-2.5 py-2 text-[11px] text-[#E9EFF6] focus:border-[rgba(158,140,255,0.7)] focus:outline-none" type="text" data-input placeholder="Add a tag" aria-label="Add a tag" autocomplete="off" />
    <button class="rounded-sm border border-[rgba(158,140,255,0.5)] bg-[rgba(158,140,255,0.12)] px-3 py-2 font-mono text-[8px] uppercase tracking-[0.1em] text-[#D6CFFF]" type="button" data-add>Add</button>
  </div>
  <p class="m-0 px-3.5 pb-3 pt-2.5 font-mono text-[7.5px] tracking-[0.08em] text-[#5C6B7C]">Enter adds · Backspace removes the last chip</p>
</div>
`;

const twCss = `
div[data-gx="chips"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-ch__chip.is-on{border-color:rgba(158,140,255,0.75);background:rgba(158,140,255,0.16)}
.gx-ch__chip.is-on .gx-ch__pick{color:#D6CFFF}
.gx-ch__chip.is-out{opacity:0;transform:scale(.86)}
.gx-ch__chip{transition:border-color .2s,background .2s,opacity .24s,transform .24s}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const chips = root.querySelector('[data-chips]');
  const read = root.querySelector('[data-read]');
  const input = root.querySelector('[data-input]');
  const ac = new AbortController();
  const signal = ac.signal;

  function refresh() {
    const list = Array.from(chips.querySelectorAll('[data-chip]'));
    const on = list.filter((chip) => chip.classList.contains('is-on')).length;
    read.textContent = list.length + ' CHIPS · ' + on + ' SELECTED';
    stage.dataset.count = String(list.length);
    stage.dataset.selected = String(on);
    list.forEach((chip, i) => { chip.dataset.index = String(i); });
  }

  function removeChip(chip) {
    if (!chip) return;
    read.textContent = 'REMOVED · ' + chip.dataset.label.toUpperCase();
    chip.classList.add('is-out');
    window.setTimeout(() => {
      chip.remove();
      refresh();
    }, 220);
  }

  function addChip(label) {
    const text = label.trim();
    if (!text) return;
    const chip = document.createElement('span');
    chip.className = 'gx-ch__chip is-on';
    chip.dataset.chip = '';
    chip.dataset.label = text;
    chip.innerHTML =
      '<button class="gx-ch__pick" type="button" data-pick aria-pressed="true"></button>' +
      '<button class="gx-ch__x" type="button" data-x aria-label="Remove tag">✕</button>';
    chip.querySelector('[data-pick]').textContent = text;
    chip.querySelector('[data-pick]').addEventListener('click', () => toggle(chip));
    chip.querySelector('[data-x]').addEventListener('click', () => removeChip(chip));
    chips.appendChild(chip);
    refresh();
  }

  function toggle(chip) {
    const on = !chip.classList.contains('is-on');
    chip.classList.toggle('is-on', on);
    const pick = chip.querySelector('[data-pick]');
    pick.setAttribute('aria-pressed', on ? 'true' : 'false');
    refresh();
  }

  chips.addEventListener('click', (event) => {
    const pick = event.target.closest('[data-pick]');
    const x = event.target.closest('[data-x]');
    if (x) removeChip(x.closest('[data-chip]'));
    else if (pick) toggle(pick.closest('[data-chip]'));
  }, { signal });

  root.querySelector('[data-add]').addEventListener('click', () => {
    addChip(input.value);
    input.value = '';
    input.focus();
  }, { signal });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      addChip(input.value);
      input.value = '';
    } else if (event.key === 'Backspace' && input.value === '') {
      const list = Array.from(chips.querySelectorAll('[data-chip]'));
      const last = list[list.length - 1];
      if (last) {
        event.preventDefault();
        removeChip(last);
      }
    }
  }, { signal });

  refresh();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-ch',
  componentName: 'Chips'
});

export const mount = component.mount;
export const code = component.code;
export default component;
