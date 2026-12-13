import { define } from '../_kit.js';

/* 18 — Pagination
   A page bar that keeps the first and last page in view, folds the
   rest behind ellipses, and accepts a typed jump. */

export const meta = {
  slug: 'pagination',
  name: 'Pagination',
  group: 'Controls & Feedback',
  blurb: 'A ten-page bar that folds its middle behind ellipses, steps with prev and next, and takes a typed page number to jump.',
  hint: 'page forward, then jump to 9'
};

const html = `
<div class="gx-pg__stage" data-stage data-page="1" data-total="10">
  <div class="gx-pg__bar">
    <span class="gx-pg__brand">RESULTS</span>
    <span class="gx-pg__read" data-read>PAGE 1 OF 10</span>
  </div>

  <div class="gx-pg__body">
    <p class="gx-pg__count"><b data-from>1</b>–<b data-to>12</b> of <b>118</b> prints</p>
    <div class="gx-pg__grid" aria-hidden="true">
      <i></i><i></i><i></i><i></i><i></i><i></i>
      <i></i><i></i><i></i><i></i><i></i><i></i>
    </div>
  </div>

  <nav class="gx-pg__nav" aria-label="Pagination">
    <button class="gx-pg__arrow" type="button" data-prev aria-label="Previous page">←</button>
    <div class="gx-pg__pages" data-pages></div>
    <button class="gx-pg__arrow" type="button" data-next aria-label="Next page">→</button>
  </nav>

  <form class="gx-pg__jump" data-form>
    <label class="gx-pg__jumpLabel">Jump to
      <input type="number" min="1" max="10" value="1" data-input aria-label="Jump to page" />
    </label>
    <button type="submit" data-go>Go</button>
  </form>
</div>
`;

const css = `
.gx-pg{position:relative;width:100%;height:100%;overflow:hidden;background:#0B0E12;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-pg *,.gx-pg *::before,.gx-pg *::after{box-sizing:border-box}
.gx-pg__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-pg__bar{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;
  border-bottom:1px solid rgba(226,238,250,.1)}
.gx-pg__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#8593A3}
.gx-pg__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#35E0D0}
.gx-pg__body{flex:1;padding:12px 14px 0;min-height:0}
.gx-pg__count{margin:0 0 9px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.06em;
  color:#5C6B7C}
.gx-pg__count b{color:#B6C2CF;font-weight:400}
.gx-pg__grid{display:grid;grid-template-columns:repeat(6,1fr);gap:3px}
.gx-pg__grid i{display:block;height:26px;background:#131A22;border:1px solid rgba(226,238,250,.07)}
.gx-pg__nav{display:flex;align-items:center;gap:3px;padding:0 14px}
.gx-pg__arrow{appearance:none;width:23px;height:23px;flex:none;display:grid;place-items:center;border:1px solid rgba(226,238,250,.16);
  background:transparent;color:#C6D1DC;border-radius:2px;cursor:pointer;font-size:10px;transition:border-color .2s,opacity .2s}
.gx-pg__arrow:hover:not(:disabled){border-color:rgba(53,224,208,.6);color:#8FF3E9}
.gx-pg__arrow:disabled{opacity:.28;cursor:not-allowed}
.gx-pg__pages{display:flex;align-items:center;gap:2px;flex:1;justify-content:center}
.gx-pg__page{appearance:none;min-width:22px;height:23px;padding:0 5px;border:1px solid transparent;background:transparent;
  color:#8593A3;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;border-radius:2px;cursor:pointer;
  transition:color .2s,border-color .2s,background .2s}
.gx-pg__page:hover{color:#E9EFF6;border-color:rgba(226,238,250,.24)}
.gx-pg__page.is-on{color:#04120F;background:#35E0D0;border-color:#35E0D0;font-weight:600}
.gx-pg__gap{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;color:#3A4753;padding:0 2px}
.gx-pg__jump{display:flex;align-items:center;gap:6px;padding:10px 14px 12px;border-top:1px solid rgba(226,238,250,.1);
  margin-top:10px}
.gx-pg__jump label{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;
  text-transform:uppercase;color:#5C6B7C;display:inline-flex;align-items:center;gap:6px}
.gx-pg__jump input{width:44px;appearance:none;border:1px solid rgba(226,238,250,.16);background:#0F141A;color:#E9EFF6;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;padding:4px 6px;border-radius:2px}
.gx-pg__jump input:focus{outline:none;border-color:rgba(53,224,208,.7)}
.gx-pg__jump button{appearance:none;border:1px solid rgba(53,224,208,.45);background:rgba(53,224,208,.1);color:#8FF3E9;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;text-transform:uppercase;
  padding:4px 9px;border-radius:2px;cursor:pointer}
.gx-pg__jump button:hover{background:rgba(53,224,208,.2)}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#0B0E12] text-[#E9EFF6]" data-stage data-page="1" data-total="10">
  <div class="flex items-center justify-between border-b border-[rgba(226,238,250,0.1)] px-3.5 py-2.5">
    <span class="font-mono text-[8.5px] tracking-[0.2em] text-[#8593A3]">RESULTS</span>
    <span class="font-mono text-[8px] tracking-[0.1em] text-[#35E0D0]" data-read>PAGE 1 OF 10</span>
  </div>
  <div class="min-h-0 flex-1 px-3.5 pt-3">
    <p class="m-0 mb-2 font-mono text-[8px] tracking-[0.06em] text-[#5C6B7C]"><b class="font-normal text-[#B6C2CF]" data-from>1</b>–<b class="font-normal text-[#B6C2CF]" data-to>12</b> of <b class="font-normal text-[#B6C2CF]">118</b> prints</p>
    <div class="gx-pg__grid grid grid-cols-6 gap-[3px]" aria-hidden="true">
      <i class="block h-[26px] border border-[rgba(226,238,250,0.07)] bg-[#131A22]"></i><i class="block h-[26px] border border-[rgba(226,238,250,0.07)] bg-[#131A22]"></i><i class="block h-[26px] border border-[rgba(226,238,250,0.07)] bg-[#131A22]"></i><i class="block h-[26px] border border-[rgba(226,238,250,0.07)] bg-[#131A22]"></i><i class="block h-[26px] border border-[rgba(226,238,250,0.07)] bg-[#131A22]"></i><i class="block h-[26px] border border-[rgba(226,238,250,0.07)] bg-[#131A22]"></i>
      <i class="block h-[26px] border border-[rgba(226,238,250,0.07)] bg-[#131A22]"></i><i class="block h-[26px] border border-[rgba(226,238,250,0.07)] bg-[#131A22]"></i><i class="block h-[26px] border border-[rgba(226,238,250,0.07)] bg-[#131A22]"></i><i class="block h-[26px] border border-[rgba(226,238,250,0.07)] bg-[#131A22]"></i><i class="block h-[26px] border border-[rgba(226,238,250,0.07)] bg-[#131A22]"></i><i class="block h-[26px] border border-[rgba(226,238,250,0.07)] bg-[#131A22]"></i>
    </div>
  </div>
  <nav class="flex items-center gap-[3px] px-3.5" aria-label="Pagination">
    <button class="grid h-[23px] w-[23px] shrink-0 place-items-center rounded-sm border border-[rgba(226,238,250,0.16)] text-[10px] text-[#C6D1DC] hover:border-[rgba(53,224,208,0.6)] disabled:opacity-30" type="button" data-prev aria-label="Previous page">←</button>
    <div class="flex flex-1 items-center justify-center gap-0.5" data-pages></div>
    <button class="grid h-[23px] w-[23px] shrink-0 place-items-center rounded-sm border border-[rgba(226,238,250,0.16)] text-[10px] text-[#C6D1DC] hover:border-[rgba(53,224,208,0.6)] disabled:opacity-30" type="button" data-next aria-label="Next page">→</button>
  </nav>
  <form class="mt-2.5 flex items-center gap-1.5 border-t border-[rgba(226,238,250,0.1)] px-3.5 pb-3 pt-2.5" data-form>
    <label class="flex items-center gap-1.5 font-mono text-[7.5px] uppercase tracking-[0.1em] text-[#5C6B7C]">Jump to
      <input class="w-11 rounded-sm border border-[rgba(226,238,250,0.16)] bg-[#0F141A] px-1.5 py-1 font-mono text-[9px] text-[#E9EFF6]" type="number" min="1" max="10" value="1" data-input aria-label="Jump to page" />
    </label>
    <button class="rounded-sm border border-[rgba(53,224,208,0.45)] bg-[rgba(53,224,208,0.1)] px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-[#8FF3E9]" type="submit" data-go>Go</button>
  </form>
</div>
`;

const twCss = `
div[data-gx="pagination"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-pg__page{min-width:22px;height:23px;padding:0 5px;border:1px solid transparent;background:transparent;border-radius:2px;font-family:'Commit Mono',monospace;font-size:8.5px;color:#8593A3;cursor:pointer}
.gx-pg__page:hover{color:#E9EFF6;border-color:rgba(226,238,250,0.24)}
.gx-pg__page.is-on{color:#04120F;background:#35E0D0;border-color:#35E0D0;font-weight:600}
.gx-pg__gap{font-family:'Commit Mono',monospace;font-size:8.5px;color:#3A4753;padding:0 2px}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const pagesEl = root.querySelector('[data-pages]');
  const read = root.querySelector('[data-read]');
  const prev = root.querySelector('[data-prev]');
  const next = root.querySelector('[data-next]');
  const from = root.querySelector('[data-from]');
  const to = root.querySelector('[data-to]');
  const input = root.querySelector('[data-input]');
  const form = root.querySelector('[data-form]');
  const ac = new AbortController();
  const signal = ac.signal;
  const TOTAL = 10;
  let page = 1;

  function windowPages() {
    if (TOTAL <= 7) return Array.from({ length: TOTAL }, (_, i) => i + 1);
    const out = [1];
    if (page > 3) out.push('gap');
    const start = Math.max(2, Math.min(page - 1, TOTAL - 3));
    const end = Math.min(TOTAL - 1, Math.max(page + 1, 4));
    for (let i = start; i <= end; i += 1) out.push(i);
    if (page < TOTAL - 2) out.push('gap');
    out.push(TOTAL);
    return out;
  }

  function paint() {
    pagesEl.innerHTML = windowPages()
      .map((item) => item === 'gap'
        ? '<span class="gx-pg__gap">…</span>'
        : '<button class="gx-pg__page' + (item === page ? ' is-on' : '') + '" type="button" data-page="' + item + '" aria-label="Page ' + item + '"' + (item === page ? ' aria-current="page"' : '') + '>' + item + '</button>')
      .join('');
    read.textContent = 'PAGE ' + page + ' OF ' + TOTAL;
    stage.dataset.page = String(page);
    prev.disabled = page === 1;
    next.disabled = page === TOTAL;
    from.textContent = String((page - 1) * 12 + 1);
    to.textContent = String(Math.min(page * 12, 118));
    input.value = String(page);
  }

  function goTo(value) {
    const n = Math.max(1, Math.min(TOTAL, Math.round(Number(value) || 1)));
    page = n;
    paint();
  }

  pagesEl.addEventListener('click', (event) => {
    const button = event.target.closest('[data-page]');
    if (!button) return;
    goTo(button.dataset.page);
  }, { signal });

  prev.addEventListener('click', () => goTo(page - 1), { signal });
  next.addEventListener('click', () => goTo(page + 1), { signal });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    goTo(input.value);
  }, { signal });

  paint();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-pg',
  componentName: 'Pagination'
});

export const mount = component.mount;
export const code = component.code;
export default component;
