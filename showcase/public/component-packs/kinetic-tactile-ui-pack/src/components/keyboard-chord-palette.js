import { define } from '../_kit.js';

/* 05 — Keyboard chord palette
   A command palette that opens on Ctrl/⌘ K, filters as you type, walks the
   list with the arrow keys and runs the highlighted row with Enter. */

export const meta = {
  slug: 'keyboard-chord-palette',
  name: 'Keyboard chord palette',
  group: 'Kinetic Navigation & Drawers',
  blurb: 'A palette that opens on Ctrl or ⌘ K, filters while you type, walks rows with the arrow keys and runs the highlighted one on Enter.',
  hint: 'press Ctrl K'
};

const commands = [
  ['Jump to work', 'G W'],
  ['Open archive', 'G A'],
  ['New document', 'N D'],
  ['Toggle inspector', 'I'],
  ['Copy share link', 'S L']
];

const html = `
<div class="gx-kcp__stage" data-stage>
  <div class="gx-kcp__poster">
    <span class="gx-kcp__eyebrow">PALETTE / 05</span>
    <h3 class="gx-kcp__title">Say it in<br />chords.</h3>
    <p class="gx-kcp__copy">Ctrl or ⌘ K opens the field. Type to filter, arrows to walk, Enter to run.</p>
  </div>
  <div class="gx-kcp__veil" data-veil></div>
  <div class="gx-kcp__palette" data-palette role="dialog" aria-label="Command palette" aria-modal="false">
    <div class="gx-kcp__field">
      <span class="gx-kcp__chord" aria-hidden="true">⌘</span>
      <input class="gx-kcp__input" data-input type="text" placeholder="Type a command…" aria-label="Search commands" autocomplete="off" spellcheck="false" />
      <span class="gx-kcp__count" data-count>5</span>
    </div>
    <ul class="gx-kcp__list" data-list>
${commands.map(([name, keys]) => `      <li class="gx-kcp__row" data-row><button class="gx-kcp__cmd" type="button" data-cmd data-name="${name.toLowerCase()}"><span>${name}</span><kbd>${keys}</kbd></button></li>`).join('\n')}
    </ul>
    <div class="gx-kcp__foot"><span data-read>TYPE TO FILTER</span><span>↑↓ MOVE · ↵ RUN · ESC CLOSE</span></div>
  </div>
  <button class="gx-kcp__trigger" type="button" data-trigger aria-expanded="false"><span data-trigger-label>MENU</span><kbd>CTRL K</kbd></button>
</div>
`;

const css = `
.gx-kcp{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:radial-gradient(120% 120% at 100% 0%,#191919 0%,#0F0F0F 55%,#090909 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-kcp *,.gx-kcp *::before,.gx-kcp *::after{box-sizing:border-box}
.gx-kcp__stage{position:absolute;inset:0;overflow:hidden}
.gx-kcp__poster{position:absolute;inset:0;padding:44px 24px 24px;display:flex;flex-direction:column;gap:10px}
.gx-kcp__eyebrow{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.18em;color:#767771}
.gx-kcp__title{margin:0;font-size:clamp(30px,7.6cqi,46px);line-height:.92;font-weight:500;letter-spacing:-.05em}
.gx-kcp__copy{max-width:30ch;margin:0;font-size:12px;line-height:1.55;color:#8A8B85}
.gx-kcp__veil{position:absolute;inset:0;background:rgba(8,8,8,.72);backdrop-filter:blur(6px);opacity:0;
  pointer-events:none;transition:opacity .3s;z-index:2}
.gx-kcp.is-open .gx-kcp__veil{opacity:1;pointer-events:auto}
.gx-kcp__palette{position:absolute;left:14px;right:14px;top:50%;z-index:3;display:flex;flex-direction:column;
  border:1px solid rgba(236,234,227,.16);background:#131313;border-radius:4px;overflow:hidden;
  box-shadow:0 30px 70px rgba(0,0,0,.7),0 0 0 1px rgba(0,0,0,.4);
  opacity:0;transform:translateY(calc(-50% - 10px)) scale(.985);pointer-events:none;
  transition:opacity .28s,transform .42s cubic-bezier(.16,1,.3,1)}
.gx-kcp.is-open .gx-kcp__palette{opacity:1;transform:translateY(-50%) scale(1);pointer-events:auto}
.gx-kcp__field{display:flex;align-items:center;gap:9px;padding:11px 12px;border-bottom:1px solid rgba(236,234,227,.1)}
.gx-kcp__chord{display:grid;place-items:center;width:20px;height:20px;border:1px solid rgba(255,106,61,.45);border-radius:3px;
  color:#FF6A3D;font-family:'Commit Mono',ui-monospace,monospace;font-size:10px;flex:none}
.gx-kcp__input{flex:1;min-width:0;border:0;background:transparent;color:#ECEAE3;font:inherit;font-size:13px;outline:none;padding:2px 0}
.gx-kcp__input::placeholder{color:#5F605B}
.gx-kcp__count{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#767771;flex:none}
.gx-kcp__list{list-style:none;margin:0;padding:5px;max-height:168px;overflow:auto}
.gx-kcp__row[hidden]{display:none}
.gx-kcp__cmd{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;padding:8px 9px;border:0;
  border-radius:3px;background:transparent;color:#B4B5AF;font:inherit;font-size:12.5px;text-align:left;cursor:pointer;
  transition:background .18s,color .18s}
.gx-kcp__cmd:hover{background:rgba(236,234,227,.05);color:#ECEAE3}
.gx-kcp__cmd:focus-visible{outline:none;box-shadow:inset 0 0 0 1px rgba(255,106,61,.5)}
.gx-kcp__row.is-sel .gx-kcp__cmd{background:rgba(255,106,61,.14);color:#ECEAE3;box-shadow:inset 2px 0 0 #FF6A3D}
.gx-kcp__cmd kbd{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#767771;
  border:1px solid rgba(236,234,227,.14);border-radius:2px;padding:2px 4px;white-space:nowrap}
.gx-kcp__row.is-sel kbd{color:#FF6A3D;border-color:rgba(255,106,61,.4)}
.gx-kcp__foot{display:flex;justify-content:space-between;gap:8px;padding:8px 12px;border-top:1px solid rgba(236,234,227,.1);
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;color:#5F605B}
.gx-kcp__foot [data-read]{color:#FF6A3D}
.gx-kcp__trigger{position:absolute;z-index:4;top:14px;right:14px;display:flex;align-items:center;gap:8px;padding:8px 11px;
  border:1px solid rgba(236,234,227,.18);border-radius:999px;background:rgba(14,14,14,.7);color:#ECEAE3;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.16em;cursor:pointer;
  transition:border-color .3s,color .3s}
.gx-kcp__trigger kbd{font-family:inherit;font-size:7.5px;color:#767771}
.gx-kcp__trigger:hover{border-color:rgba(255,106,61,.6);color:#FF6A3D}
.gx-kcp__trigger:focus-visible{outline:none;box-shadow:0 0 0 2px rgba(255,106,61,.35)}
.gx-kcp.is-open .gx-kcp__trigger{color:#FF6A3D;border-color:rgba(255,106,61,.5)}
@media (max-width:480px){.gx-kcp__palette{left:10px;right:10px}.gx-kcp__foot span:last-child{display:none}}
`;

const twHtml = `
<div class="gx-kcp relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="absolute inset-0 flex flex-col gap-2.5 px-6 pb-6 pt-11">
    <span class="font-mono text-[8.5px] tracking-[0.18em] text-[#767771]">PALETTE / 05</span>
    <h3 class="m-0 text-[clamp(30px,7.6cqi,46px)] font-medium leading-[0.92] tracking-[-0.05em]">Say it in<br />chords.</h3>
    <p class="m-0 max-w-[30ch] text-xs leading-relaxed text-[#8A8B85]">Ctrl or ⌘ K opens the field. Type to filter, arrows to walk, Enter to run.</p>
  </div>
  <div class="absolute inset-0 z-[2] bg-[rgba(8,8,8,0.72)] opacity-0 backdrop-blur-sm transition-opacity duration-300" data-veil></div>
  <div class="absolute inset-x-3.5 top-1/2 z-[3] flex -translate-y-1/2 flex-col overflow-hidden rounded border border-[rgba(236,234,227,0.16)] bg-[#131313] shadow-[0_30px_70px_rgba(0,0,0,0.7)] opacity-0" data-palette role="dialog" aria-label="Command palette" aria-modal="false">
    <div class="flex items-center gap-2.5 border-b border-[rgba(236,234,227,0.1)] px-3 py-2.5">
      <span class="grid h-5 w-5 flex-none place-items-center rounded border border-[rgba(255,106,61,0.45)] font-mono text-[10px] text-[#FF6A3D]" aria-hidden="true">⌘</span>
      <input class="min-w-0 flex-1 border-0 bg-transparent py-0.5 text-[13px] text-[#ECEAE3] outline-none placeholder:text-[#5F605B]" data-input type="text" placeholder="Type a command…" aria-label="Search commands" autocomplete="off" spellcheck="false" />
      <span class="flex-none font-mono text-[8px] tracking-[0.1em] text-[#767771]" data-count>5</span>
    </div>
    <ul class="m-0 max-h-[168px] list-none overflow-auto p-1.5" data-list>
      <li class="gx-kcp__row" data-row><button class="flex w-full items-center justify-between gap-3 rounded bg-transparent px-2 py-2 text-left text-[12.5px] text-[#B4B5AF] hover:bg-[rgba(236,234,227,0.05)] hover:text-[#ECEAE3]" type="button" data-cmd data-name="jump to work"><span>Jump to work</span><kbd class="rounded border border-[rgba(236,234,227,0.14)] px-1 py-0.5 font-mono text-[8px] text-[#767771]">G W</kbd></button></li>
      <li class="gx-kcp__row" data-row><button class="flex w-full items-center justify-between gap-3 rounded bg-transparent px-2 py-2 text-left text-[12.5px] text-[#B4B5AF] hover:bg-[rgba(236,234,227,0.05)] hover:text-[#ECEAE3]" type="button" data-cmd data-name="open archive"><span>Open archive</span><kbd class="rounded border border-[rgba(236,234,227,0.14)] px-1 py-0.5 font-mono text-[8px] text-[#767771]">G A</kbd></button></li>
      <li class="gx-kcp__row" data-row><button class="flex w-full items-center justify-between gap-3 rounded bg-transparent px-2 py-2 text-left text-[12.5px] text-[#B4B5AF] hover:bg-[rgba(236,234,227,0.05)] hover:text-[#ECEAE3]" type="button" data-cmd data-name="new document"><span>New document</span><kbd class="rounded border border-[rgba(236,234,227,0.14)] px-1 py-0.5 font-mono text-[8px] text-[#767771]">N D</kbd></button></li>
      <li class="gx-kcp__row" data-row><button class="flex w-full items-center justify-between gap-3 rounded bg-transparent px-2 py-2 text-left text-[12.5px] text-[#B4B5AF] hover:bg-[rgba(236,234,227,0.05)] hover:text-[#ECEAE3]" type="button" data-cmd data-name="toggle inspector"><span>Toggle inspector</span><kbd class="rounded border border-[rgba(236,234,227,0.14)] px-1 py-0.5 font-mono text-[8px] text-[#767771]">I</kbd></button></li>
      <li class="gx-kcp__row" data-row><button class="flex w-full items-center justify-between gap-3 rounded bg-transparent px-2 py-2 text-left text-[12.5px] text-[#B4B5AF] hover:bg-[rgba(236,234,227,0.05)] hover:text-[#ECEAE3]" type="button" data-cmd data-name="copy share link"><span>Copy share link</span><kbd class="rounded border border-[rgba(236,234,227,0.14)] px-1 py-0.5 font-mono text-[8px] text-[#767771]">S L</kbd></button></li>
    </ul>
    <div class="flex justify-between gap-2 border-t border-[rgba(236,234,227,0.1)] px-3 py-2 font-mono text-[7.5px] tracking-[0.12em] text-[#5F605B]"><span class="text-[#FF6A3D]" data-read>TYPE TO FILTER</span><span>↑↓ MOVE · ↵ RUN · ESC CLOSE</span></div>
  </div>
  <button class="absolute right-3.5 top-3.5 z-[4] flex items-center gap-2 rounded-full border border-[rgba(236,234,227,0.18)] bg-[rgba(14,14,14,0.7)] px-3 py-2 font-mono text-[8.5px] tracking-[0.16em] text-[#ECEAE3] transition-colors hover:border-[rgba(255,106,61,0.6)] hover:text-[#FF6A3D]" type="button" data-trigger aria-expanded="false"><span data-trigger-label>MENU</span><kbd class="font-mono text-[7.5px] text-[#767771]">CTRL K</kbd></button>
</div>
`;

const twCss = `
.gx-kcp.is-open [data-palette]{opacity:1;transform:translateY(-50%) scale(1);pointer-events:auto}
.gx-kcp.is-open [data-veil]{opacity:1;pointer-events:auto}
.gx-kcp [data-palette]{transition:opacity .28s,transform .42s cubic-bezier(.16,1,.3,1);pointer-events:none}
.gx-kcp [data-row].is-sel button{background:rgba(255,106,61,0.14);color:#ECEAE3;box-shadow:inset 2px 0 0 #FF6A3D}
.gx-kcp [data-row].is-sel kbd{color:#FF6A3D;border-color:rgba(255,106,61,0.4)}
.gx-kcp [data-row][hidden]{display:none}
.gx-kcp [data-cmd]:focus-visible{outline:none;box-shadow:inset 0 0 0 1px rgba(255,106,61,0.5)}
`;

function setup(root) {
  const palette = root.querySelector('[data-palette]');
  const input = root.querySelector('[data-input]');
  const trigger = root.querySelector('[data-trigger]');
  const triggerLabel = root.querySelector('[data-trigger-label]');
  const rows = Array.from(root.querySelectorAll('[data-row]'));
  const cmds = Array.from(root.querySelectorAll('[data-cmd]'));
  const read = root.querySelector('[data-read]');
  const count = root.querySelector('[data-count]');
  if (!palette || !input) return () => {};
  const ac = new AbortController();
  let open = false;
  let selected = 0;
  let timer = 0;

  const visible = () => rows.filter((row) => !row.hidden);

  const select = (index) => {
    const list = visible();
    if (!list.length) return;
    selected = Math.max(0, Math.min(list.length - 1, index));
    rows.forEach((row) => row.classList.remove('is-sel'));
    list[selected].classList.add('is-sel');
    const name = list[selected].querySelector('[data-cmd]');
    if (read && name) read.textContent = '› ' + name.textContent.trim().toUpperCase();
  };

  const filter = () => {
    const query = input.value.trim().toLowerCase();
    let hits = 0;
    rows.forEach((row) => {
      const cmd = row.querySelector('[data-cmd]');
      const name = cmd ? cmd.getAttribute('data-name') || '' : '';
      const match = !query || name.includes(query);
      row.hidden = !match;
      if (match) hits += 1;
    });
    if (count) count.textContent = String(hits);
    if (read) read.textContent = hits ? (query ? hits + ' MATCH' : 'TYPE TO FILTER') : 'NO MATCH';
    selected = 0;
    rows.forEach((row) => row.classList.remove('is-sel'));
    const list = visible();
    if (list.length) list[0].classList.add('is-sel');
  };

  const set = (next) => {
    open = next;
    root.classList.toggle('is-open', open);
    palette.setAttribute('aria-modal', open ? 'true' : 'false');
    if (trigger) trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (triggerLabel) triggerLabel.textContent = open ? 'CLOSE' : 'MENU';
    if (open) {
      input.value = '';
      filter();
      window.setTimeout(() => input.focus(), 40);
    } else {
      input.blur();
    }
  };

  const run = (cmd) => {
    const name = cmd.getAttribute('data-name') || 'command';
    if (read) read.textContent = 'RAN / ' + name.toUpperCase();
    cmd.classList.add('is-run');
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      cmd.classList.remove('is-run');
      set(false);
      if (read) read.textContent = 'TYPE TO FILTER';
    }, 460);
  };

  if (trigger) trigger.addEventListener('click', () => set(!open), { signal: ac.signal });

  input.addEventListener('input', filter, { signal: ac.signal });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') { event.preventDefault(); select(selected + 1); }
    if (event.key === 'ArrowUp') { event.preventDefault(); select(selected - 1); }
    if (event.key === 'Enter') {
      event.preventDefault();
      const list = visible();
      if (list.length) run(list[Math.min(selected, list.length - 1)].querySelector('[data-cmd]'));
    }
  }, { signal: ac.signal });

  cmds.forEach((cmd) => {
    cmd.addEventListener('click', () => run(cmd), { signal: ac.signal });
  });

  document.addEventListener('keydown', (event) => {
    const key = (event.key || '').toLowerCase();
    if ((event.metaKey || event.ctrlKey) && key === 'k') {
      event.preventDefault();
      set(!open);
      return;
    }
    if (event.key === 'Escape' && open) { event.preventDefault(); set(false); }
  }, { signal: ac.signal });

  return () => {
    window.clearTimeout(timer);
    ac.abort();
    root.classList.remove('is-open');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-kcp',
  componentName: 'KeyboardChordPalette'
});

export const mount = component.mount;
export const code = component.code;
export default component;
