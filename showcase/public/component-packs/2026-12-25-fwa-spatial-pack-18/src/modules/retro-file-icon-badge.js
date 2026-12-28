import { define } from '../_kit.js';

/* 10 — Retro file icon badge
   A tiny retro desktop with four file icons. Single click selects an icon and
   shows its selection badge; double-click, Enter or the Open button pops a
   window with the file's folder, kind and size. Escape or Close puts it away. */

export const meta = {
  slug: 'retro-file-icon-badge',
  name: 'Retro file icon badge',
  group: 'Unzip & Desktop Metaphors',
  blurb: 'A retro desktop with four pixel file icons. Single click selects one and lights its badge; double-click or Enter opens a small window with the file kind, folder and size. Close or Escape puts the window away.',
  hint: 'click an icon to select · double-click to open its window'
};

const FILES = [
  { name: 'notes.txt', kind: 'Plain text · 4 KB', folder: 'Archive / 2026', glyph: 'txt' },
  { name: 'cover.png', kind: 'Image · 6.1 MB · 2400×2400', folder: 'Archive / art', glyph: 'img' },
  { name: 'mixdown.wav', kind: 'Audio · 48 kHz · 04:06', folder: 'Archive / audio', glyph: 'wav' },
  { name: 'readme.pdf', kind: 'Document · 12 pages', folder: 'Archive / docs', glyph: 'pdf' }
];

const iconHtml = FILES.map(function (f, i) {
  return '<button class="fx-rfi__icon" type="button" data-icon="' + i + '" aria-pressed="false" aria-label="' + f.name + '">' +
    '<span class="fx-rfi__glyph fx-rfi__glyph--' + f.glyph + '" aria-hidden="true"><i></i></span>' +
    '<span class="fx-rfi__name">' + f.name + '</span>' +
    '<span class="fx-rfi__badge" aria-hidden="true">NEW</span>' +
  '</button>';
}).join('');

const html = `
<div class="fx-rfi__inner" data-root>
  <div class="fx-rfi__desk" data-desk>
    <div class="fx-rfi__taskbar"><span class="fx-rfi__start" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="fx-rfi__taskname">ARCHIVE.OS</span><span class="fx-rfi__state" data-read>No selection</span></div>
    <div class="fx-rfi__icons" data-icons>
${iconHtml}
    </div>
    <div class="fx-rfi__window" data-window role="dialog" aria-modal="false" aria-labelledby="fx-rfi-title" aria-hidden="true">
      <div class="fx-rfi__wtop"><span class="fx-rfi__wtitle" id="fx-rfi-title" data-title>notes.txt</span><button class="fx-rfi__wclose" type="button" data-close aria-label="Close window">×</button></div>
      <div class="fx-rfi__wbody">
        <p class="fx-rfi__wkind" data-kind>Plain text · 4 KB</p>
        <p class="fx-rfi__wfolder" data-folder>Archive / 2026</p>
        <button class="fx-rfi__wopen" type="button" data-open>Open file</button>
      </div>
    </div>
  </div>
  <p class="fx-rfi__hint">Retro desktop · double-click an icon to open</p>
</div>
`;

const css = `
.fx-rfi{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0C0F14;color:#EAF0F6;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-rfi,.fx-rfi *,.fx-rfi *::before,.fx-rfi *::after{box-sizing:border-box}
.fx-rfi__inner{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;padding:14px;background:radial-gradient(86% 80% at 50% 36%,#172333 0%,#0C0F14 62%,#080B10 100%)}
.fx-rfi__desk{position:relative;flex:1;min-height:0;border-radius:16px;border:1px solid rgba(234,240,246,.14);overflow:hidden;background:#0F2438 repeating-linear-gradient(0deg,rgba(125,211,252,.06) 0 1px,transparent 1px 4px),repeating-linear-gradient(90deg,rgba(125,211,252,.06) 0 1px,transparent 1px 4px);box-shadow:inset 0 0 0 2px rgba(12,15,20,.5)}
.fx-rfi__taskbar{position:relative;z-index:3;display:flex;align-items:center;gap:8px;height:30px;padding:0 8px;background:linear-gradient(180deg,#2A3D52,#152433);border-bottom:1px solid rgba(234,240,246,.16)}
.fx-rfi__start{display:flex;gap:2px;align-items:center}
.fx-rfi__start i{display:block;width:5px;height:5px;background:#F59E0B;border-radius:1px}
.fx-rfi__start i:nth-child(2){background:#7DD3FC}
.fx-rfi__start i:nth-child(3){background:#FDE68A}
.fx-rfi__start i:nth-child(4){background:#F59E0B}
.fx-rfi__taskname{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.14em;color:#FDE68A}
.fx-rfi__state{margin-left:auto;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.06em;color:#C6D4E2;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-rfi__icons{position:relative;z-index:2;display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:16px 12px 8px}
.fx-rfi__icon{appearance:none;position:relative;display:flex;flex-direction:column;align-items:center;gap:5px;min-height:112px;padding:10px 4px 8px;border-radius:8px;border:1px dashed transparent;background:transparent;color:#EAF0F6;font-family:inherit;cursor:pointer;outline:none;touch-action:manipulation;transition:background .18s,border-color .18s,transform .26s cubic-bezier(.2,1.4,.4,1)}
.fx-rfi__icon:focus-visible{outline:2px solid #F59E0B;outline-offset:1px}
.fx-rfi__icon:active{transform:scale(.96)}
.fx-rfi__icon.is-selected{background:rgba(245,158,11,.16);border-color:rgba(245,158,11,.55)}
.fx-rfi__glyph{position:relative;display:block;width:46px;height:52px;border-radius:3px;background:linear-gradient(180deg,#E9EEF3,#B9C6D3);box-shadow:3px 3px 0 rgba(12,15,20,.55),inset 0 1px 0 #fff}
.fx-rfi__glyph::before{content:"";position:absolute;right:0;top:0;width:14px;height:14px;background:#8FA4B8;clip-path:polygon(0 0,100% 100%,100% 0);border-radius:0 3px 0 0}
.fx-rfi__glyph i{position:absolute;left:7px;right:7px;bottom:9px;height:3px;border-radius:1px;background:#42566B;box-shadow:0 -7px 0 #42566B,0 -14px 0 #42566B}
.fx-rfi__glyph--img{background:linear-gradient(180deg,#BFE6F7,#7FC2E4)}
.fx-rfi__glyph--img i{left:8px;top:12px;right:auto;bottom:auto;width:16px;height:16px;border-radius:50%;box-shadow:none;background:#FDE68A}
.fx-rfi__glyph--wav{background:linear-gradient(180deg,#FDE68A,#F59E0B)}
.fx-rfi__glyph--wav i{background:#3B2A12;box-shadow:none;height:12px;bottom:14px;border-radius:2px;background:repeating-linear-gradient(90deg,#3B2A12 0 2px,transparent 2px 5px)}
.fx-rfi__glyph--pdf{background:linear-gradient(180deg,#F8C9C2,#E7786A)}
.fx-rfi__glyph--pdf i{background:#5B1F18;box-shadow:0 -7px 0 #5B1F18}
.fx-rfi__name{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.02em;color:#F2F6FA;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;padding:2px 4px;border-radius:2px}
.fx-rfi__icon.is-selected .fx-rfi__name{background:#F59E0B;color:#1A1206}
.fx-rfi__badge{position:absolute;right:2px;top:2px;padding:1px 4px;border-radius:2px;background:#F59E0B;color:#1A1206;font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;font-weight:700;letter-spacing:.08em;opacity:0;transform:scale(.7);transition:opacity .2s,transform .28s cubic-bezier(.2,1.6,.4,1)}
.fx-rfi__icon.is-selected .fx-rfi__badge{opacity:1;transform:scale(1)}
.fx-rfi__window{position:absolute;right:12px;bottom:12px;width:min(236px,74%);z-index:5;border-radius:8px;border:1px solid rgba(234,240,246,.3);background:linear-gradient(180deg,#1D2C3D,#101A26);box-shadow:0 16px 30px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.16);opacity:0;transform:translateY(10px) scale(.96);pointer-events:none;transition:opacity .24s,transform .32s cubic-bezier(.2,1.15,.3,1);visibility:hidden}
.fx-rfi__window.is-open{opacity:1;transform:none;pointer-events:auto;visibility:visible;overscroll-behavior:contain}
.fx-rfi__wtop{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:4px 4px 4px 10px;background:linear-gradient(180deg,#3B2B10,#2A1E0B);border-bottom:1px solid rgba(234,240,246,.16);border-radius:7px 7px 0 0}
.fx-rfi__wtitle{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.06em;color:#FDE68A;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-rfi__wclose{appearance:none;width:44px;height:44px;margin:-8px -4px -8px 0;border:0;background:transparent;color:#F6F8FB;font-size:17px;line-height:1;cursor:pointer;border-radius:6px;touch-action:manipulation;outline:none;transition:background .18s,color .18s}
.fx-rfi__wclose:focus-visible{outline:2px solid #F59E0B;outline-offset:-2px}
@media (hover:hover){.fx-rfi__wclose:hover{background:#E7786A;color:#1A0A08}}
.fx-rfi__wclose:active{background:#C95A4C}
.fx-rfi__wbody{padding:10px 12px 12px;display:flex;flex-direction:column;gap:6px}
.fx-rfi__wkind{margin:0;font-size:11px;font-weight:600;color:#F6F8FB}
.fx-rfi__wfolder{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.05em;color:#7DD3FC}
.fx-rfi__wopen{appearance:none;align-self:flex-start;min-height:44px;padding:0 14px;border-radius:6px;border:1px solid rgba(125,211,252,.5);background:rgba(125,211,252,.14);color:#E0F2FE;font-family:inherit;font-size:11px;font-weight:600;cursor:pointer;touch-action:manipulation;outline:none;transition:background .2s,color .2s,transform .24s cubic-bezier(.2,1.4,.4,1)}
.fx-rfi__wopen:focus-visible{outline:2px solid #F59E0B;outline-offset:2px}
.fx-rfi__wopen:active{transform:scale(.95)}
@media (hover:hover){.fx-rfi__wopen:hover{background:#7DD3FC;color:#082F49}}
.fx-rfi__hint{margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;color:rgba(183,194,207,.62);text-transform:uppercase}
@container (max-width:390px){
  .fx-rfi__inner{padding:10px;gap:6px}
  .fx-rfi__icons{gap:4px;padding:12px 6px 6px}
  .fx-rfi__icon{min-height:96px;padding:8px 2px 6px}
  .fx-rfi__glyph{width:38px;height:44px}
  .fx-rfi__name{font-size:6.5px}
  .fx-rfi__window{width:min(200px,82%);right:8px;bottom:8px}
  .fx-rfi__hint{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-rfi__icon,.fx-rfi__badge,.fx-rfi__window,.fx-rfi__wopen{transition:none !important}
}
`;

const twHtml = `
<div class="fx-rfi__inner absolute inset-0 flex flex-col gap-2 p-3.5" data-root>
  <div class="fx-rfi__desk relative min-h-0 flex-1 overflow-hidden rounded-2xl" data-desk>
    <div class="fx-rfi__taskbar relative z-[3] flex h-[30px] items-center gap-2 px-2"><span class="fx-rfi__start flex items-center gap-0.5" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="fx-rfi__taskname font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.14em]">ARCHIVE.OS</span><span class="fx-rfi__state ml-auto truncate font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.06em]" data-read>No selection</span></div>
    <div class="fx-rfi__icons relative z-[2] grid grid-cols-4 gap-2 px-3 pb-2 pt-4" data-icons>
${iconHtml}
    </div>
    <div class="fx-rfi__window absolute bottom-3 right-3 z-[5] w-[min(236px,74%)] rounded-lg" data-window role="dialog" aria-modal="false" aria-labelledby="fx-rfi-title" aria-hidden="true">
      <div class="fx-rfi__wtop flex items-center justify-between gap-2 rounded-t-[7px] py-1 pl-2.5 pr-1"><span class="fx-rfi__wtitle truncate font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.06em]" id="fx-rfi-title" data-title>notes.txt</span><button class="fx-rfi__wclose size-11 cursor-pointer touch-manipulation rounded-md text-[17px] leading-none" type="button" data-close aria-label="Close window">×</button></div>
      <div class="fx-rfi__wbody flex flex-col gap-1.5 px-3 pb-3 pt-2.5">
        <p class="fx-rfi__wkind m-0 text-[11px] font-semibold" data-kind>Plain text · 4 KB</p>
        <p class="fx-rfi__wfolder m-0 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.05em]" data-folder>Archive / 2026</p>
        <button class="fx-rfi__wopen min-h-11 cursor-pointer touch-manipulation self-start rounded-md px-3.5 text-[11px] font-semibold" type="button" data-open>Open file</button>
      </div>
    </div>
  </div>
  <p class="fx-rfi__hint m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] uppercase tracking-[0.12em]">Retro desktop · double-click an icon to open</p>
</div>
`;

const twCss = css;

function setup(root) {
  const icons = Array.from(root.querySelectorAll('[data-icon]'));
  const readEl = root.querySelector('[data-read]');
  const win = root.querySelector('[data-window]');
  const titleEl = root.querySelector('[data-title]');
  const kindEl = root.querySelector('[data-kind]');
  const folderEl = root.querySelector('[data-folder]');
  const closeBtn = root.querySelector('[data-close]');
  const openBtn = root.querySelector('[data-open]');
  const DATA = icons.map(function (el) {
    return el.querySelector('.fx-rfi__name').textContent;
  });
  const META = [
    ['Plain text · 4 KB', 'Archive / 2026'],
    ['Image · 6.1 MB · 2400×2400', 'Archive / art'],
    ['Audio · 48 kHz · 04:06', 'Archive / audio'],
    ['Document · 12 pages', 'Archive / docs']
  ];
  let selected = -1;
  let opened = false;
  let lastTap = { index: -1, at: 0 };

  function paint() {
    icons.forEach(function (el, i) {
      el.classList.toggle('is-selected', i === selected);
      el.setAttribute('aria-pressed', i === selected ? 'true' : 'false');
    });
    win.classList.toggle('is-open', opened);
    win.setAttribute('aria-hidden', opened ? 'false' : 'true');
    if (opened && selected >= 0) {
      titleEl.textContent = DATA[selected];
      kindEl.textContent = META[selected][0];
      folderEl.textContent = META[selected][1];
    }
    if (opened && selected >= 0) readEl.textContent = 'Opened · ' + DATA[selected];
    else if (selected >= 0) readEl.textContent = 'Selected · ' + DATA[selected];
    else readEl.textContent = 'No selection';
  }

  function openWindow(i) {
    selected = i;
    opened = true;
    paint();
  }

  const handlers = icons.map(function (el, i) {
    const fn = function (e) {
      const now = Date.now();
      if (e.detail >= 2 || (lastTap.index === i && now - lastTap.at < 450)) {
        lastTap = { index: -1, at: 0 };
        openWindow(i);
        return;
      }
      lastTap = { index: i, at: now };
      selected = i;
      if (opened) paint();
      else paint();
    };
    const keyFn = function (e) {
      if (e.key === 'Enter') { openWindow(i); e.preventDefault(); }
    };
    el.addEventListener('click', fn);
    el.addEventListener('keydown', keyFn);
    return { el: el, fn: fn, keyFn: keyFn };
  });

  function close() {
    opened = false;
    paint();
    if (selected >= 0 && icons[selected]) icons[selected].focus();
  }
  function onOpen() {
    if (selected >= 0) readEl.textContent = 'File launched · ' + DATA[selected];
  }
  function onKey(e) {
    if (e.key === 'Escape' && opened) { close(); e.preventDefault(); }
  }

  closeBtn.addEventListener('click', close);
  openBtn.addEventListener('click', onOpen);
  root.addEventListener('keydown', onKey);
  paint();

  return function () {
    closeBtn.removeEventListener('click', close);
    openBtn.removeEventListener('click', onOpen);
    root.removeEventListener('keydown', onKey);
    handlers.forEach(function (h) {
      h.el.removeEventListener('click', h.fn);
      h.el.removeEventListener('keydown', h.keyFn);
    });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-rfi',
  componentName: 'RetroFileIconBadge'
});

export const mount = component.mount;
export const code = component.code;
export default component;
