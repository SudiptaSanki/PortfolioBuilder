import { define } from '../_kit.js';

/* 02 — Spine shelf hover pull
   Five archive spines stand on a shelf rail. Pointer or keyboard focus pulls
   a spine forward out of the row, and clicking locks one open in the detail
   card below. Only one stays open at a time; aria-pressed names the open spine. */

export const meta = {
  slug: 'spine-shelf-hover-pull',
  name: 'Spine shelf hover pull',
  group: 'Spatial Archives & Media Cases',
  blurb: 'Five archive spines stand on a shelf. Hovering or focusing a spine pulls it out of the row with a soft spring, and clicking locks one open in the detail card below with its format, year and a one-line note.',
  hint: 'hover or Tab the spines · click one to lock it open'
};

const RECORDS = [
  { title: 'Night Ferry', code: 'NF-11', year: '2024', format: '12" clear vinyl', note: 'Recorded on the last crossing of the season.', hue: 'amber' },
  { title: 'Low Tide Radio', code: 'LT-07', year: '2023', format: 'Cassette, 40 min', note: 'Field loops from the harbour wall at dawn.', hue: 'ice' },
  { title: 'Paper Satellites', code: 'PS-02', year: '2025', format: 'Jewel case + zine', note: 'Twelve short transmissions about distance.', hue: 'amber' },
  { title: 'Glass Orchard', code: 'GO-19', year: '2022', format: '2×LP, gatefold', note: 'A slow suite for strings and tape delay.', hue: 'ice' },
  { title: 'Afterglow Tapes', code: 'AT-04', year: '2021', format: 'MiniDisc', note: 'The first pressing of the studio archive.', hue: 'amber' }
];

const spineHtml = RECORDS.map(function (r, i) {
  return '<button class="fx-ssh__spine fx-ssh__spine--' + r.hue + '" type="button" data-spine="' + i + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '" aria-label="' + r.title + ', ' + r.year + '">' +
    '<i class="fx-ssh__year">' + r.year + '</i>' +
    '<b class="fx-ssh__title">' + r.title + '</b>' +
    '<i class="fx-ssh__code">' + r.code + '</i>' +
  '</button>';
}).join('');

const html = `
<div class="fx-ssh__inner" data-root>
  <div class="fx-ssh__shelf" data-shelf role="group" aria-label="Archive spines">
${spineHtml}
    <span class="fx-ssh__rail" aria-hidden="true"></span>
  </div>
  <div class="fx-ssh__detail" data-detail>
    <div class="fx-ssh__dhead">
      <strong data-title>Night Ferry</strong>
      <span data-code>NF-11</span>
    </div>
    <p class="fx-ssh__dnote" data-note>Recorded on the last crossing of the season.</p>
    <div class="fx-ssh__dmeta"><span data-format>12" clear vinyl</span><span data-year>2024</span></div>
  </div>
  <p class="fx-ssh__hint">Pull a spine, click to open its sleeve</p>
</div>
`;

const css = `
.fx-ssh{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0C0F14;color:#EAF0F6;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-ssh,.fx-ssh *,.fx-ssh *::before,.fx-ssh *::after{box-sizing:border-box}
.fx-ssh__inner{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;gap:12px;padding:18px 18px 14px;background:radial-gradient(80% 70% at 50% 24%,#17212F 0%,#0C0F14 60%,#080B10 100%)}
.fx-ssh__shelf{position:relative;display:flex;align-items:flex-end;gap:7px;height:172px;padding:0 8px 10px}
.fx-ssh__rail{position:absolute;left:0;right:0;bottom:0;height:8px;border-radius:4px;background:linear-gradient(180deg,#233042,#121821);box-shadow:inset 0 1px 0 rgba(234,240,246,.16),0 6px 14px rgba(0,0,0,.5)}
.fx-ssh__spine{appearance:none;position:relative;flex:1;height:152px;padding:12px 2px 10px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;border-radius:5px 6px 3px 3px;border:1px solid rgba(234,240,246,.2);cursor:pointer;outline:none;touch-action:manipulation;font-family:inherit;color:#EAF0F6;transform-origin:50% 100%;transition:transform .44s cubic-bezier(.2,1.25,.3,1),box-shadow .34s,border-color .3s,filter .3s;box-shadow:inset 1px 0 0 rgba(255,255,255,.16),inset -3px 0 6px rgba(0,0,0,.35),0 8px 16px rgba(0,0,0,.4)}
.fx-ssh__spine--amber{background:linear-gradient(180deg,#4A3410 0%,#2A1D08 58%,#16120B 100%)}
.fx-ssh__spine--ice{background:linear-gradient(180deg,#0D3449 0%,#0A2333 58%,#0B141B 100%)}
.fx-ssh__spine:focus-visible{outline:2px solid #F59E0B;outline-offset:3px;transform:translateY(-12px) translateX(-2px) rotate(-1.4deg)}
.fx-ssh__spine:active{transform:translateY(-4px) scale(.985)}
@media (hover:hover){
  .fx-ssh__spine:hover{transform:translateY(-16px) translateX(-3px) rotate(-1.6deg);box-shadow:inset 1px 0 0 rgba(255,255,255,.3),inset -3px 0 6px rgba(0,0,0,.35),0 20px 26px rgba(0,0,0,.5),0 0 0 1px rgba(125,211,252,.4)}
  .fx-ssh__spine--amber:hover{border-color:rgba(245,158,11,.7)}
  .fx-ssh__spine--ice:hover{border-color:rgba(125,211,252,.7)}
}
.fx-ssh__spine.is-open{transform:translateY(-22px) translateX(-4px) rotate(-2deg);z-index:3}
.fx-ssh__spine--amber.is-open{border-color:rgba(245,158,11,.8);box-shadow:0 22px 30px rgba(0,0,0,.55),0 0 0 1px rgba(245,158,11,.4),inset 1px 0 0 rgba(255,255,255,.34)}
.fx-ssh__spine--ice.is-open{border-color:rgba(125,211,252,.8);box-shadow:0 22px 30px rgba(0,0,0,.55),0 0 0 1px rgba(125,211,252,.4),inset 1px 0 0 rgba(255,255,255,.34)}
.fx-ssh__year{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.06em;color:rgba(234,240,246,.66);writing-mode:vertical-rl;transform:rotate(180deg)}
.fx-ssh__title{writing-mode:vertical-rl;transform:rotate(180deg);font-size:13.5px;font-weight:700;letter-spacing:-.01em;white-space:nowrap;color:#F6F8FB}
.fx-ssh__code{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.08em;color:#F59E0B;background:rgba(245,158,11,.14);border:1px solid rgba(245,158,11,.35);border-radius:4px;padding:2px 4px}
.fx-ssh__spine--ice .fx-ssh__code{color:#7DD3FC;background:rgba(125,211,252,.12);border-color:rgba(125,211,252,.36)}
.fx-ssh__spine.is-open .fx-ssh__title{color:#FEF3C7}
.fx-ssh__spine--ice.is-open .fx-ssh__title{color:#E0F2FE}
.fx-ssh__detail{flex:none;padding:14px 16px;border-radius:16px;border:1px solid rgba(234,240,246,.12);background:linear-gradient(160deg,rgba(22,29,40,.94),rgba(11,15,21,.97));box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 14px 30px rgba(0,0,0,.36)}
.fx-ssh__dhead{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
.fx-ssh__dhead strong{font-size:17px;font-weight:650;letter-spacing:-.035em;line-height:1.1;color:#F6F8FB}
.fx-ssh__dhead span{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#F59E0B;border:1px solid rgba(245,158,11,.36);border-radius:5px;padding:2px 6px}
.fx-ssh__dnote{margin:6px 0 8px;font-size:12px;line-height:1.5;color:#B7C2CF}
.fx-ssh__dmeta{display:flex;gap:14px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.07em;color:#7DD3FC;font-variant-numeric:tabular-nums}
.fx-ssh__hint{margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;color:rgba(183,194,207,.62);text-transform:uppercase}
@container (max-width:390px){
  .fx-ssh__inner{padding:12px 12px 10px;gap:8px}
  .fx-ssh__shelf{height:138px;gap:5px;padding:0 3px 8px}
  .fx-ssh__spine{height:122px;padding:9px 1px 8px}
  .fx-ssh__title{font-size:11.5px}
  .fx-ssh__detail{padding:11px 12px}
  .fx-ssh__dhead strong{font-size:15px}
  .fx-ssh__hint{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-ssh__spine{transition:none !important}
}
`;

const twHtml = `
<div class="fx-ssh__inner absolute inset-0 flex flex-col justify-between gap-3 p-4" data-root>
  <div class="fx-ssh__shelf relative flex h-[172px] items-end gap-[7px] px-2 pb-2.5" data-shelf role="group" aria-label="Archive spines">
${spineHtml}
    <span class="fx-ssh__rail absolute bottom-0 left-0 right-0 h-2" aria-hidden="true"></span>
  </div>
  <div class="fx-ssh__detail flex-none rounded-2xl px-4 py-3.5" data-detail>
    <div class="fx-ssh__dhead flex items-baseline justify-between gap-2.5">
      <strong class="text-[17px] font-semibold" data-title>Night Ferry</strong>
      <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.08em]" data-code>NF-11</span>
    </div>
    <p class="fx-ssh__dnote my-2 text-xs leading-normal" data-note>Recorded on the last crossing of the season.</p>
    <div class="fx-ssh__dmeta flex gap-3.5 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.07em]"><span data-format>12" clear vinyl</span><span data-year>2024</span></div>
  </div>
  <p class="fx-ssh__hint m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] uppercase tracking-[0.12em]">Pull a spine, click to open its sleeve</p>
</div>
`;

const twCss = css;

function setup(root) {
  const spines = Array.from(root.querySelectorAll('[data-spine]'));
  const titleEl = root.querySelector('[data-title]');
  const codeEl = root.querySelector('[data-code]');
  const noteEl = root.querySelector('[data-note]');
  const formatEl = root.querySelector('[data-format]');
  const yearEl = root.querySelector('[data-year]');
  let open = 0;
  const DATA = spines.map(function (el) {
    return {
      title: el.querySelector('.fx-ssh__title').textContent,
      code: el.querySelector('.fx-ssh__code').textContent,
      year: el.querySelector('.fx-ssh__year').textContent
    };
  });
  const EXTRA = [
    ['12" clear vinyl', 'Recorded on the last crossing of the season.'],
    ['Cassette, 40 min', 'Field loops from the harbour wall at dawn.'],
    ['Jewel case + zine', 'Twelve short transmissions about distance.'],
    ['2×LP, gatefold', 'A slow suite for strings and tape delay.'],
    ['MiniDisc', 'The first pressing of the studio archive.']
  ];

  function paint() {
    spines.forEach(function (el, i) {
      el.classList.toggle('is-open', i === open);
      el.setAttribute('aria-pressed', i === open ? 'true' : 'false');
    });
    const d = DATA[open] || DATA[0];
    titleEl.textContent = d.title;
    codeEl.textContent = d.code;
    yearEl.textContent = d.year;
    formatEl.textContent = EXTRA[open][0];
    noteEl.textContent = EXTRA[open][1];
  }

  const handlers = spines.map(function (el, i) {
    const fn = function () { open = i; paint(); };
    el.addEventListener('click', fn);
    const focusFn = function () { el.classList.add('is-focus'); };
    const blurFn = function () { el.classList.remove('is-focus'); };
    el.addEventListener('focus', focusFn);
    el.addEventListener('blur', blurFn);
    return { el: el, fn: fn, focusFn: focusFn, blurFn: blurFn };
  });

  paint();
  return function () {
    handlers.forEach(function (h) {
      h.el.removeEventListener('click', h.fn);
      h.el.removeEventListener('focus', h.focusFn);
      h.el.removeEventListener('blur', h.blurFn);
    });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ssh',
  componentName: 'SpineShelfHoverPull'
});

export const mount = component.mount;
export const code = component.code;
export default component;
