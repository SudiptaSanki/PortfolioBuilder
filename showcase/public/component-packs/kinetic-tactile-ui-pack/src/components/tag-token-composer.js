import { define } from '../_kit.js';

/* 28 — Tag token composer
   A field that eats commas: type and press Enter or comma to commit a chip,
   Backspace on an empty field removes the last one, and each chip can go. */

export const meta = {
  slug: 'tag-token-composer',
  name: 'Tag token composer',
  group: 'Tactile & Interactive Controls',
  blurb: 'A field that eats commas: Enter or comma commits a chip, Backspace on an empty field takes the last one back, and duplicates are refused.',
  hint: 'add a tag'
};

const initial = ['Ember', 'Bone', 'Charcoal'];

const chip = (name) => `      <span class="gx-ttc__chip" data-chip><i></i>${name}<button type="button" data-remove aria-label="Remove ${name}">×</button></span>`;

const html = `
<div class="gx-ttc__stage" data-stage>
  <div class="gx-ttc__hud"><span>COMPOSER / 28</span><span data-read>3 TAGS</span></div>
  <div class="gx-ttc__field" data-field>
    <span class="gx-ttc__chips" data-chips>
${initial.map(chip).join('\n')}
    </span>
    <input class="gx-ttc__input" data-input type="text" placeholder="Add a tag…" aria-label="Add a tag" autocomplete="off" spellcheck="false" />
  </div>
  <div class="gx-ttc__suggest"><span>TRY</span><button type="button" data-suggest="motion">motion</button><button type="button" data-suggest="tactile">tactile</button><button type="button" data-suggest="kinetic">kinetic</button></div>
  <div class="gx-ttc__foot"><span>ENTER OR COMMA COMMITS</span><span data-note>BACKSPACE REMOVES LAST</span></div>
</div>
`;

const css = `
.gx-ttc{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:linear-gradient(170deg,#141414 0%,#0F0F0F 58%,#090909 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-ttc *,.gx-ttc *::before,.gx-ttc *::after{box-sizing:border-box}
.gx-ttc__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:10px;padding:42px 20px 34px}
.gx-ttc__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#767771}
.gx-ttc__hud [data-read]{color:#FF6A3D}
.gx-ttc__field{display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-height:64px;padding:9px 10px;
  border:1px solid rgba(236,234,227,.16);border-radius:4px;background:rgba(20,20,20,.85);cursor:text;
  transition:border-color .3s,box-shadow .3s}
.gx-ttc__field.is-focus{border-color:rgba(255,106,61,.55);box-shadow:0 0 0 3px rgba(255,106,61,.08)}
.gx-ttc__chips{display:flex;flex-wrap:wrap;gap:5px}
.gx-ttc__chip{display:inline-flex;align-items:center;gap:5px;padding:4px 5px 4px 8px;border:1px solid rgba(236,234,227,.18);
  border-radius:3px;background:rgba(236,234,227,.05);font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;
  letter-spacing:.06em;color:#ECEAE3;animation:gx-ttc-in .33s cubic-bezier(.16,1,.3,1) both}
@keyframes gx-ttc-in{from{opacity:0;transform:translateY(-4px) scale(.96)}to{opacity:1;transform:none}}
.gx-ttc__chip i{width:4px;height:4px;border-radius:50%;background:#FF6A3D;flex:none}
.gx-ttc__chip button{border:0;background:transparent;color:#767771;font:inherit;font-size:11px;line-height:1;
  padding:2px 2px;cursor:pointer;transition:color .2s}
.gx-ttc__chip button:hover{color:#FF6A3D}
.gx-ttc__chip button:focus-visible{outline:none;color:#FF6A3D}
.gx-ttc__chip.is-dup{animation:gx-ttc-shake .36s}
@keyframes gx-ttc-shake{0%,100%{transform:none}25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}
.gx-ttc__input{flex:1;min-width:110px;border:0;background:transparent;color:#ECEAE3;font:inherit;font-size:11.5px;
  outline:none;padding:5px 2px}
.gx-ttc__input::placeholder{color:#5F605B}
.gx-ttc__suggest{display:flex;align-items:center;gap:5px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:7px;letter-spacing:.14em;color:#5F605B}
.gx-ttc__suggest button{border:1px dashed rgba(236,234,227,.18);background:transparent;color:#8A8B85;font:inherit;
  font-size:7px;letter-spacing:.12em;padding:3px 6px;cursor:pointer;transition:color .2s,border-color .2s}
.gx-ttc__suggest button:hover{color:#FF6A3D;border-color:rgba(255,106,61,.5)}
.gx-ttc__foot{position:absolute;left:20px;right:20px;bottom:13px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.14em;color:#4E4F4A}
.gx-ttc__foot [data-note]{color:#8A8B85}
.gx-ttc.is-dup .gx-ttc__field{border-color:rgba(216,65,47,.6)}
@media (max-width:480px){.gx-ttc__field{min-height:58px}}
`;

const twHtml = `
<div class="gx-ttc relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="pointer-events-none absolute inset-x-5 top-4 flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#767771]"><span>COMPOSER / 28</span><span class="text-[#FF6A3D]" data-read>3 TAGS</span></div>
  <div class="absolute inset-0 flex flex-col justify-center gap-2.5 px-5 pb-8 pt-10">
    <div class="flex min-h-[64px] cursor-text flex-wrap items-center gap-1.5 rounded border border-[rgba(236,234,227,0.16)] bg-[rgba(20,20,20,0.85)] px-2.5 py-2" data-field>
      <span class="flex flex-wrap gap-1.5" data-chips>
${initial.map((name) => `        <span class="flex items-center gap-1 rounded-sm border border-[rgba(236,234,227,0.18)] bg-[rgba(236,234,227,0.05)] py-1 pl-2 pr-1 font-mono text-[9px] tracking-[0.06em]" data-chip><i class="h-1 w-1 flex-none rounded-full bg-[#FF6A3D]"></i>${name}<button class="border-0 bg-transparent px-0.5 text-[11px] leading-none text-[#767771] hover:text-[#FF6A3D]" type="button" data-remove aria-label="Remove ${name}">×</button></span>`).join('\n')}
      </span>
      <input class="min-w-[110px] flex-1 border-0 bg-transparent px-0.5 py-1 text-[11.5px] text-[#ECEAE3] outline-none placeholder:text-[#5F605B]" data-input type="text" placeholder="Add a tag…" aria-label="Add a tag" autocomplete="off" spellcheck="false" />
    </div>
    <div class="flex items-center gap-1.5 font-mono text-[7px] tracking-[0.14em] text-[#5F605B]"><span>TRY</span><button class="border border-dashed border-[rgba(236,234,227,0.18)] bg-transparent px-1.5 py-0.5 text-[7px] tracking-[0.12em] text-[#8A8B85] hover:text-[#FF6A3D]" type="button" data-suggest="motion">motion</button><button class="border border-dashed border-[rgba(236,234,227,0.18)] bg-transparent px-1.5 py-0.5 text-[7px] tracking-[0.12em] text-[#8A8B85] hover:text-[#FF6A3D]" type="button" data-suggest="tactile">tactile</button><button class="border border-dashed border-[rgba(236,234,227,0.18)] bg-transparent px-1.5 py-0.5 text-[7px] tracking-[0.12em] text-[#8A8B85] hover:text-[#FF6A3D]" type="button" data-suggest="kinetic">kinetic</button></div>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-3 flex justify-between font-mono text-[6.5px] tracking-[0.14em] text-[#4E4F4A]"><span>ENTER OR COMMA COMMITS</span><span class="text-[#8A8B85]" data-note>BACKSPACE REMOVES LAST</span></div>
</div>
`;

const twCss = `
.gx-ttc [data-chip]{animation:gx-ttc-in .33s cubic-bezier(.16,1,.3,1) both}
@keyframes gx-ttc-in{from{opacity:0;transform:translateY(-4px) scale(.96)}to{opacity:1;transform:none}}
.gx-ttc [data-chip].is-dup{animation:gx-ttc-shake .36s}
@keyframes gx-ttc-shake{0%,100%{transform:none}25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}
.gx-ttc.is-focus [data-field]{border-color:rgba(255,106,61,0.55);box-shadow:0 0 0 3px rgba(255,106,61,0.08)}
.gx-ttc.is-dup [data-field]{border-color:rgba(216,65,47,0.6)}
`;

function setup(root) {
  const field = root.querySelector('[data-field]');
  const chips = root.querySelector('[data-chips]');
  const input = root.querySelector('[data-input]');
  const read = root.querySelector('[data-read]');
  const note = root.querySelector('[data-note]');
  if (!chips || !input) return () => {};
  const ac = new AbortController();
  let timer = 0;

  const sync = () => {
    const count = chips.querySelectorAll('[data-chip]').length;
    if (read) read.textContent = count + (count === 1 ? ' TAG' : ' TAGS');
  };

  const flash = (text, isDup) => {
    window.clearTimeout(timer);
    root.classList.toggle('is-dup', Boolean(isDup));
    if (note) note.textContent = text;
    timer = window.setTimeout(() => {
      root.classList.remove('is-dup');
      if (note) note.textContent = 'BACKSPACE REMOVES LAST';
    }, 1300);
  };

  const add = (raw) => {
    const name = String(raw || '').replace(/,/g, '').trim();
    if (!name) return false;
    const existing = Array.from(chips.querySelectorAll('[data-chip]')).map((chip) => chip.textContent.replace('×', '').trim().toLowerCase());
    if (existing.indexOf(name.toLowerCase()) !== -1) {
      flash('ALREADY ADDED · ' + name.toUpperCase(), true);
      input.value = '';
      return false;
    }
    const chip = document.createElement('span');
    chip.className = 'gx-ttc__chip';
    chip.setAttribute('data-chip', '');
    const dot = document.createElement('i');
    const label = document.createTextNode(name);
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.setAttribute('data-remove', '');
    remove.setAttribute('aria-label', 'Remove ' + name);
    remove.textContent = '×';
    chip.appendChild(dot);
    chip.appendChild(label);
    chip.appendChild(remove);
    chips.appendChild(chip);
    input.value = '';
    sync();
    flash('ADDED / ' + name.toUpperCase());
    return true;
  };

  const removeChip = (chip) => {
    if (!chip) return;
    chip.style.transition = 'opacity .18s,transform .18s';
    chip.style.opacity = '0';
    chip.style.transform = 'scale(.94)';
    window.setTimeout(() => {
      chip.remove();
      sync();
      flash('REMOVED');
    }, 150);
  };

  chips.addEventListener('click', (event) => {
    const button = event.target.closest ? event.target.closest('[data-remove]') : null;
    if (button) removeChip(button.closest('[data-chip]'));
  }, { signal: ac.signal });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ',') {
      event.preventDefault();
      add(input.value);
      return;
    }
    if (event.key === 'Backspace' && input.value === '') {
      const all = chips.querySelectorAll('[data-chip]');
      if (all.length) { event.preventDefault(); removeChip(all[all.length - 1]); }
    }
  }, { signal: ac.signal });

  input.addEventListener('focus', () => root.classList.add('is-focus'), { signal: ac.signal });
  input.addEventListener('blur', () => root.classList.remove('is-focus'), { signal: ac.signal });
  if (field) {
    field.addEventListener('click', (event) => {
      if (event.target === field) input.focus();
    }, { signal: ac.signal });
  }

  Array.from(root.querySelectorAll('[data-suggest]')).forEach((button) => {
    button.addEventListener('click', () => add(button.getAttribute('data-suggest')), { signal: ac.signal });
  });

  sync();

  return () => {
    window.clearTimeout(timer);
    ac.abort();
    root.classList.remove('is-focus', 'is-dup');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-ttc',
  componentName: 'TagTokenComposer'
});

export const mount = component.mount;
export const code = component.code;
export default component;
