import { define } from '../_kit.js';

/* 06 — Dock magnifier bar
   A seven-icon dock where proximity is the only input: each icon scales on a
   gaussian curve around the pointer, lifts off the shelf and settles back. */

export const meta = {
  slug: 'dock-magnifier-bar',
  name: 'Dock magnifier bar',
  group: 'Kinetic Navigation & Drawers',
  blurb: 'Seven icons on a shelf. Each one scales on a gaussian curve around the pointer, lifts off the shelf and settles back under its own weight.',
  hint: 'run along the dock'
};

const icons = [
  ['Files', '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'],
  ['Search', '<circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/>'],
  ['Terminal', '<rect x="4" y="5" width="16" height="14" rx="1.5"/><path d="M7 10l2.5 2L7 14"/><path d="M12.5 14h4"/>'],
  ['Notes', '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6"/><path d="M9 16h4"/>'],
  ['Charts', '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M2 20h20"/>'],
  ['Mail', '<rect x="3" y="6" width="18" height="12" rx="1.5"/><path d="M3 7l9 6 9-6"/>'],
  ['Settings', '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>']
];

const iconMarkup = (pad) => icons.map(([name, path]) => `${pad}<button class="gx-dmb__icon" type="button" data-icon data-name="${name}" aria-label="${name}">
${pad}  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${path}</svg>
${pad}  <em aria-hidden="true"></em>
${pad}</button>`).join('\n');

const html = `
<div class="gx-dmb__stage" data-stage>
  <div class="gx-dmb__hud"><span>DOCK / 06</span><span data-read>HOVER THE DOCK</span></div>
  <div class="gx-dmb__mid">
    <div class="gx-dmb__bar">
      <div class="gx-dmb__dock" data-dock aria-label="Application dock">
${iconMarkup('        ')}
      </div>
      <span class="gx-dmb__shelf" aria-hidden="true"></span>
    </div>
  </div>
  <div class="gx-dmb__hint"><span>PROXIMITY SCALE · 0 → 1.5×</span><span>7 ICONS</span></div>
</div>
`;

const css = `
.gx-dmb{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:radial-gradient(120% 100% at 50% 100%,#1A1A1A 0%,#101010 52%,#090909 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-dmb *,.gx-dmb *::before,.gx-dmb *::after{box-sizing:border-box}
.gx-dmb__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:46px 20px 42px}
.gx-dmb__hud,.gx-dmb__hint{position:absolute;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.16em;color:#767771}
.gx-dmb__hud{top:15px}
.gx-dmb__hud [data-read]{color:#FF6A3D;transition:color .25s}
.gx-dmb__hint{bottom:15px}
.gx-dmb__mid{display:flex;justify-content:center}
.gx-dmb__bar{position:relative;display:flex;flex-direction:column;align-items:center}
.gx-dmb__dock{position:relative;display:flex;align-items:flex-end;gap:6px;padding:8px;border:1px solid rgba(236,234,227,.14);border-radius:16px;
  background:rgba(26,26,26,.82);backdrop-filter:blur(10px);
  box-shadow:0 24px 60px rgba(0,0,0,.65),inset 0 1px 0 rgba(236,234,227,.08)}
.gx-dmb__icon{position:relative;width:40px;height:40px;display:grid;place-items:center;border:1px solid rgba(236,234,227,.09);
  border-radius:10px;background:linear-gradient(160deg,#262626,#161616);color:#C7C8C2;cursor:pointer;
  transform-origin:bottom center;will-change:transform;
  transition:transform .18s cubic-bezier(.2,.8,.2,1),color .25s,border-color .25s,background .25s}
.gx-dmb__icon svg{width:19px;height:19px}
.gx-dmb__icon em{position:absolute;left:50%;bottom:-7px;width:4px;height:4px;border-radius:50%;background:#FF6A3D;
  transform:translateX(-50%) scale(0);transition:transform .25s}
.gx-dmb__icon:hover{border-color:rgba(255,106,61,.45);color:#ECEAE3}
.gx-dmb__icon:focus-visible{outline:none;box-shadow:0 0 0 2px rgba(255,106,61,.45)}
.gx-dmb__icon.is-active{background:linear-gradient(160deg,#3A2118,#1C1310);border-color:rgba(255,106,61,.5);color:#FF8A63}
.gx-dmb__icon.is-active em{transform:translateX(-50%) scale(1)}
.gx-dmb__shelf{position:absolute;left:6%;right:6%;bottom:-13px;height:16px;border-radius:50%;
  background:radial-gradient(50% 100% at 50% 0%,rgba(255,106,61,.16),transparent 70%);filter:blur(3px);pointer-events:none}
@media (max-width:520px){.gx-dmb__icon{width:34px;height:34px}.gx-dmb__dock{gap:4px;padding:6px}.gx-dmb__icon svg{width:16px;height:16px}}
`;

const twHtml = `
<div class="gx-dmb relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="pointer-events-none absolute inset-x-5 top-4 flex justify-between font-mono text-[8.5px] tracking-[0.16em] text-[#767771]">
    <span>DOCK / 06</span><span class="text-[#FF6A3D]" data-read>HOVER THE DOCK</span>
  </div>
  <div class="absolute inset-0 flex flex-col justify-end px-5 pb-11 pt-12">
    <div class="relative flex flex-col items-center">
      <div class="relative flex items-end gap-1.5 rounded-2xl border border-[rgba(236,234,227,0.14)] bg-[rgba(26,26,26,0.82)] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur" data-dock aria-label="Application dock">
        <button class="gx-dmb__icon" type="button" data-icon data-name="Files" aria-label="Files"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg><em aria-hidden="true"></em></button>
        <button class="gx-dmb__icon" type="button" data-icon data-name="Search" aria-label="Search"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/></svg><em aria-hidden="true"></em></button>
        <button class="gx-dmb__icon" type="button" data-icon data-name="Terminal" aria-label="Terminal"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="14" rx="1.5"/><path d="M7 10l2.5 2L7 14"/><path d="M12.5 14h4"/></svg><em aria-hidden="true"></em></button>
        <button class="gx-dmb__icon" type="button" data-icon data-name="Notes" aria-label="Notes"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6"/><path d="M9 16h4"/></svg><em aria-hidden="true"></em></button>
        <button class="gx-dmb__icon" type="button" data-icon data-name="Charts" aria-label="Charts"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M2 20h20"/></svg><em aria-hidden="true"></em></button>
        <button class="gx-dmb__icon" type="button" data-icon data-name="Mail" aria-label="Mail"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="1.5"/><path d="M3 7l9 6 9-6"/></svg><em aria-hidden="true"></em></button>
        <button class="gx-dmb__icon" type="button" data-icon data-name="Settings" aria-label="Settings"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg><em aria-hidden="true"></em></button>
      </div>
      <span class="pointer-events-none absolute inset-x-[6%] -bottom-3 h-4 rounded-full bg-[radial-gradient(50%_100%_at_50%_0%,rgba(255,106,61,0.16),transparent_70%)] blur-[3px]" aria-hidden="true"></span>
    </div>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-4 flex justify-between font-mono text-[8.5px] tracking-[0.16em] text-[#767771]"><span>PROXIMITY SCALE · 0 → 1.5×</span><span>7 ICONS</span></div>
</div>
`;

const twCss = `
.gx-dmb [data-icon]{position:relative;width:40px;height:40px;display:grid;place-items:center;border:1px solid rgba(236,234,227,0.09);border-radius:10px;background:linear-gradient(160deg,#262626,#161616);color:#C7C8C2;cursor:pointer;transform-origin:bottom center;will-change:transform;transition:transform .18s cubic-bezier(.2,.8,.2,1),color .25s,border-color .25s}
.gx-dmb [data-icon] svg{width:19px;height:19px}
.gx-dmb [data-icon] em{position:absolute;left:50%;bottom:-7px;width:4px;height:4px;border-radius:50%;background:#FF6A3D;transform:translateX(-50%) scale(0);transition:transform .25s}
.gx-dmb [data-icon]:hover{border-color:rgba(255,106,61,0.45);color:#ECEAE3}
.gx-dmb [data-icon].is-active{background:linear-gradient(160deg,#3A2118,#1C1310);border-color:rgba(255,106,61,0.5);color:#FF8A63}
.gx-dmb [data-icon].is-active em{transform:translateX(-50%) scale(1)}
`;

function setup(root) {
  const dock = root.querySelector('[data-dock]');
  const icons = Array.from(root.querySelectorAll('[data-icon]'));
  const read = root.querySelector('[data-read]');
  if (!dock || !icons.length) return () => {};
  const ac = new AbortController();
  let active = -1;

  const reset = () => {
    icons.forEach((icon) => { icon.style.transform = ''; });
    if (read) read.textContent = active >= 0 ? 'OPEN / ' + icons[active].getAttribute('data-name').toUpperCase() : 'HOVER THE DOCK';
  };

  const track = (event) => {
    const rect = dock.getBoundingClientRect();
    const x = event.clientX - rect.left;
    let best = 1;
    let bestIndex = -1;
    icons.forEach((icon, index) => {
      const center = icon.offsetLeft + icon.offsetWidth / 2;
      const distance = Math.abs(x - center);
      const scale = 1 + 0.5 * Math.exp(-Math.pow(distance / 66, 2));
      const lift = -(scale - 1) * 22;
      icon.style.transform = 'translateY(' + lift.toFixed(2) + 'px) scale(' + scale.toFixed(3) + ')';
      if (scale > best) { best = scale; bestIndex = index; }
    });
    if (read && bestIndex >= 0) {
      read.textContent = icons[bestIndex].getAttribute('data-name').toUpperCase() + ' · ' + best.toFixed(2) + '×';
    }
  };

  dock.addEventListener('pointermove', track, { signal: ac.signal });
  dock.addEventListener('pointerleave', reset, { signal: ac.signal });

  icons.forEach((icon, index) => {
    icon.addEventListener('click', () => {
      icons.forEach((other) => other.classList.remove('is-active'));
      icon.classList.add('is-active');
      active = index;
      if (read) read.textContent = 'OPEN / ' + icon.getAttribute('data-name').toUpperCase();
    }, { signal: ac.signal });
    icon.addEventListener('focus', () => {
      if (read) read.textContent = icon.getAttribute('data-name').toUpperCase();
    }, { signal: ac.signal });
  });

  return () => {
    ac.abort();
    icons.forEach((icon) => { icon.style.transform = ''; });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-dmb',
  componentName: 'DockMagnifierBar'
});

export const mount = component.mount;
export const code = component.code;
export default component;
