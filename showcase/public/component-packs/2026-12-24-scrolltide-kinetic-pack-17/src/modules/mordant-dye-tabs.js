import { define } from '../_kit.js';

/* 22 — Mordant dye tabs
   A linen-textured tab bar where the active dye softly bleeds across the
   selected label. One indicator pill (tinted per dye) glides between the
   tabs on a soft landing curve and, on each selection, a blurred bloom of
   the same dye swells and fades behind the text like ink wicking into cloth.
   Full tablist semantics with roving tabindex and arrow keys. */

export const meta = {
  slug: 'mordant-dye-tabs',
  name: 'Mordant dye tabs',
  group: 'Inputs, Toggles & Micro-Flows',
  blurb: 'A linen-feel tab bar where the active dye softly bleeds across the selected label. One indicator pill — tinted per natural dye — glides between the tabs on a soft landing curve, and on every selection a blurred bloom of the same dye wicks outward behind the text and fades like ink spreading through cloth. Four dyes, full tablist semantics with arrow keys and roving tabindex, and a panel that cross-fades with each dye record.',
  hint: 'choose a dye tab · arrow keys move between dyes · watch the bloom bleed through the linen'
};

const TABS = [
  { id: 'indigo', label: 'Indigo', dyeA: '#818CF8', dyeB: '#6366F1', dyeInk: '#141433', title: 'Indigo · Ferrous vat', spec: 'FERMENTED 6 DAYS · 4 DIPS', copy: 'A cool blue that builds slowly. Each dip oxidises green, then settles into deep violet-blue; the cloth keeps its breathe and softens at the fold.' },
  { id: 'madder', label: 'Madder', dyeA: '#FB7185', dyeB: '#E11D48', dyeInk: '#3B0812', title: 'Madder root · Alum mordant', spec: 'ROOT BARK · 60 °C · 3 H', copy: 'Warm brick rose that blooms where the cloth is folded. Alum mordant keeps the reds clear; a pinch of chalk pushes it toward coral.' },
  { id: 'weld', label: 'Weld', dyeA: '#BEF264', dyeB: '#84CC16', dyeInk: '#1A2A06', title: 'Weld · Yellow on lime', spec: 'DRIED TOPS · 80 °C · 1 H', copy: 'The clearest natural yellow — a signal lime at strength, pale citron when thinned. Over-dye with indigo and it turns a steady leaf green.' },
  { id: 'logwood', label: 'Logwood', dyeA: '#C084FC', dyeB: '#7E22CE', dyeInk: '#220A3A', title: 'Logwood chips · Iron shift', spec: 'HEARTWOOD · 70 °C · 2 H', copy: 'Violet-black that shifts plum with a splash of iron water. Brush it on cotton for ink-blue, boil it on silk for a deep aubergine.' }
];

const tabHtml = TABS.map(function (t, i) {
  return '<button class="fx-mdt__tab" type="button" role="tab" id="fx-mdt-tab-' + i + '" aria-controls="fx-mdt-panel-' + i + '" aria-selected="' + (i === 0 ? 'true' : 'false') + '" tabindex="' + (i === 0 ? '0' : '-1') + '" data-tab="' + i + '" data-a="' + t.dyeA + '" data-b="' + t.dyeB + '" data-ink="' + t.dyeInk + '"><span>' + t.label + '</span></button>';
}).join('');

const panelHtml = TABS.map(function (t, i) {
  return '<section class="fx-mdt__panel" role="tabpanel" id="fx-mdt-panel-' + i + '" aria-labelledby="fx-mdt-tab-' + i + '"' + (i === 0 ? '' : ' hidden') + '>' +
    '<span class="fx-mdt__swatch" aria-hidden="true"><i></i></span>' +
    '<div class="fx-mdt__copywrap">' +
      '<span class="fx-mdt__spec">' + t.spec + '</span>' +
      '<h3 class="fx-mdt__ptitle">' + t.title + '</h3>' +
      '<p class="fx-mdt__pcopy">' + t.copy + '</p>' +
    '</div>' +
  '</section>';
}).join('');

const html = `
<div class="fx-mdt__inner" data-root>
  <div class="fx-mdt__card">
    <div class="fx-mdt__hud">
      <span class="fx-mdt__tag"><i aria-hidden="true"></i>MORDANT · DYE TABS</span>
      <span class="fx-mdt__read" data-read>INDIGO · 01 / 04 · BLEEDS 0</span>
    </div>

    <div class="fx-mdt__bar" role="tablist" aria-label="Natural dyes" data-tablist>
      <span class="fx-mdt__dye" data-dye aria-hidden="true"></span>
      <span class="fx-mdt__bloom" data-bloom aria-hidden="true"></span>
      ${tabHtml}
    </div>

    <div class="fx-mdt__panels">
      ${panelHtml}
    </div>

    <p class="fx-mdt__hint">LINEN WEAVE · INDICATOR GLIDES · BLOOM WICKS OUT AND FADES</p>
  </div>
</div>
`;

const css = `
.fx-mdt{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-mdt,.fx-mdt *,.fx-mdt *::before,.fx-mdt *::after{box-sizing:border-box}
.fx-mdt__inner{position:absolute;inset:0;overflow:hidden;display:flex;align-items:center;justify-content:center;padding:16px;background:radial-gradient(90% 85% at 50% 34%,#15122A 0%,#08090C 58%,#05060A 100%)}
.fx-mdt__card{display:flex;flex-direction:column;gap:14px;width:min(100%,440px);padding:18px 18px 14px;border-radius:24px;border:1px solid rgba(244,244,241,.14);background:linear-gradient(170deg,rgba(24,21,42,.94),rgba(10,10,16,.97));box-shadow:inset 0 1px 0 rgba(255,255,255,.09),0 24px 50px rgba(0,0,0,.48)}
.fx-mdt__hud{display:flex;align-items:center;justify-content:space-between;gap:8px}
.fx-mdt__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(167,139,250,.38);background:rgba(8,9,12,.62);color:#A78BFA;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap}
.fx-mdt__tag i{width:5px;height:5px;border-radius:50%;background:#A78BFA;box-shadow:0 0 9px #A78BFA}
.fx-mdt__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.2px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
/* linen tab bar */
.fx-mdt__bar{position:relative;display:flex;align-items:center;gap:2px;padding:6px;border-radius:16px;border:1px solid rgba(244,244,241,.16);background-color:#191726;background-image:repeating-linear-gradient(0deg,rgba(255,255,255,.055) 0 1px,rgba(0,0,0,.12) 1px 3px),repeating-linear-gradient(90deg,rgba(255,255,255,.045) 0 1px,rgba(0,0,0,.13) 1px 3px);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 12px 26px rgba(0,0,0,.4);overflow:hidden;isolation:isolate}
.fx-mdt__dye{position:absolute;top:6px;bottom:6px;left:0;width:0;z-index:1;border-radius:11px;background:radial-gradient(120% 150% at 30% 20%,var(--mdt-a,#818CF8),var(--mdt-b,#6366F1) 62%,var(--mdt-b,#6366F1) 100%);opacity:.94;box-shadow:0 6px 18px rgba(0,0,0,.34),inset 0 1px 0 rgba(255,255,255,.4);transition:transform .5s cubic-bezier(.2,.95,.25,1),width .5s cubic-bezier(.2,.95,.25,1),background .4s}
.fx-mdt__bloom{position:absolute;top:2px;bottom:2px;left:0;width:0;z-index:1;border-radius:14px;background:radial-gradient(closest-side,var(--mdt-a,#818CF8),var(--mdt-b,#6366F1) 70%,transparent 100%);filter:blur(7px);opacity:0;pointer-events:none}
.fx-mdt__bloom.is-bleeding{animation:fx-mdt-bleed .72s cubic-bezier(.2,.7,.3,1)}
@keyframes fx-mdt-bleed{
  0%{opacity:.78;transform:scale(.86,1)}
  45%{opacity:.5;transform:scale(1.12,1.24)}
  100%{opacity:0;transform:scale(1.28,1.44)}
}
.fx-mdt__tab{appearance:none;position:relative;z-index:2;flex:1 1 0;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 6px;border:0;border-radius:11px;background:transparent;color:#BCB6D6;font-family:inherit;font-size:13px;font-weight:600;letter-spacing:-.02em;cursor:pointer;outline:none;white-space:nowrap;touch-action:manipulation;transition:color .3s}
.fx-mdt__tab[aria-selected="true"]{color:var(--mdt-ink,#141433)}
.fx-mdt__tab:focus-visible{outline:2px solid #F4F4F1;outline-offset:2px}
@media (hover:hover){
  .fx-mdt__tab:hover{color:#F4F4F1}
  .fx-mdt__tab[aria-selected="true"]:hover{color:var(--mdt-ink,#141433)}
}
.fx-mdt__panels{position:relative;min-height:150px}
.fx-mdt__panel{display:flex;gap:14px;align-items:flex-start;padding:14px 14px 16px;border-radius:18px;border:1px solid rgba(244,244,241,.11);background:rgba(8,9,14,.66);animation:fx-mdt-panel .4s cubic-bezier(.2,1,.3,1)}
.fx-mdt__panel[hidden]{display:none}
@keyframes fx-mdt-panel{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}
.fx-mdt__swatch{position:relative;flex:none;display:block;width:62px;height:62px;border-radius:14px;overflow:hidden;border:1px solid rgba(244,244,241,.2);background-color:#17151F;background-image:repeating-linear-gradient(0deg,rgba(255,255,255,.07) 0 1px,rgba(0,0,0,.14) 1px 3px),repeating-linear-gradient(90deg,rgba(255,255,255,.06) 0 1px,rgba(0,0,0,.14) 1px 3px);box-shadow:inset 0 1px 0 rgba(255,255,255,.16)}
.fx-mdt__swatch i{position:absolute;inset:0;background:radial-gradient(130% 130% at 28% 22%,var(--mdt-a,#818CF8),var(--mdt-b,#6366F1) 62%,rgba(10,10,18,.7) 100%);opacity:.94}
.fx-mdt__copywrap{min-width:0}
.fx-mdt__spec{display:block;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.14em;color:#A3E635;margin-bottom:6px}
.fx-mdt__ptitle{margin:0 0 6px;font-size:17px;font-weight:600;letter-spacing:-.035em;line-height:1.1;color:#F4F4F1;text-wrap:balance}
.fx-mdt__pcopy{margin:0;font-size:12px;line-height:1.58;color:#AEA9C6;text-wrap:pretty}
.fx-mdt__hint{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.6);text-align:center}
@container (max-width:390px){
  .fx-mdt__inner{padding:8px}
  .fx-mdt__card{padding:14px 12px 11px;border-radius:20px;gap:11px}
  .fx-mdt__tab{font-size:11.5px;padding:0 3px}
  .fx-mdt__panel{padding:12px;gap:11px}
  .fx-mdt__swatch{width:50px;height:50px}
  .fx-mdt__ptitle{font-size:15px}
  .fx-mdt__pcopy{font-size:11px}
  .fx-mdt__hint{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-mdt__tab,.fx-mdt__dye{transition:none !important}
  .fx-mdt__bloom.is-bleeding,.fx-mdt__panel{animation:none !important}
}
`;

const tabTw = TABS.map(function (t, i) {
  return '<button class="fx-mdt__tab relative z-[2] inline-flex min-h-11 flex-1 cursor-pointer touch-manipulation items-center justify-center rounded-[11px] px-1.5 font-semibold" type="button" role="tab" id="fx-mdt-tab-' + i + '" aria-controls="fx-mdt-panel-' + i + '" aria-selected="' + (i === 0 ? 'true' : 'false') + '" tabindex="' + (i === 0 ? '0' : '-1') + '" data-tab="' + i + '" data-a="' + t.dyeA + '" data-b="' + t.dyeB + '" data-ink="' + t.dyeInk + '"><span>' + t.label + '</span></button>';
}).join('\n      ');

const panelTw = TABS.map(function (t, i) {
  return '<section class="fx-mdt__panel flex items-start gap-3.5 rounded-[18px] px-3.5 pb-4 pt-3.5" role="tabpanel" id="fx-mdt-panel-' + i + '" aria-labelledby="fx-mdt-tab-' + i + '"' + (i === 0 ? '' : ' hidden') + '>' +
    '<span class="fx-mdt__swatch relative block size-[62px] flex-none overflow-hidden rounded-[14px]" aria-hidden="true"><i></i></span>' +
    '<div class="fx-mdt__copywrap min-w-0">' +
      '<span class="fx-mdt__spec mb-1.5 block font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.14em]">' + t.spec + '</span>' +
      '<h3 class="fx-mdt__ptitle m-0 mb-1.5 text-[17px] font-semibold" data-name>' + t.title + '</h3>' +
      '<p class="fx-mdt__pcopy m-0">' + t.copy + '</p>' +
    '</div>' +
  '</section>';
}).join('\n      ');

const twHtml = `
<div class="fx-mdt__inner absolute inset-0 flex items-center justify-center overflow-hidden p-4" data-root>
  <div class="fx-mdt__card flex w-[min(100%,440px)] flex-col gap-3.5 rounded-3xl px-[18px] pb-3.5 pt-[18px]">
    <div class="fx-mdt__hud flex items-center justify-between gap-2">
      <span class="fx-mdt__tag inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>MORDANT · DYE TABS</span>
      <span class="fx-mdt__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.2px] tracking-[0.08em]" data-read>INDIGO · 01 / 04 · BLEEDS 0</span>
    </div>

    <div class="fx-mdt__bar relative isolate flex items-center gap-0.5 overflow-hidden rounded-2xl p-1.5" role="tablist" aria-label="Natural dyes" data-tablist>
      <span class="fx-mdt__dye absolute bottom-1.5 left-0 top-1.5 z-[1] w-0 rounded-[11px]" data-dye aria-hidden="true"></span>
      <span class="fx-mdt__bloom pointer-events-none absolute bottom-0.5 left-0 top-0.5 z-[1] w-0 rounded-[14px]" data-bloom aria-hidden="true"></span>
      ${tabTw}
    </div>

    <div class="fx-mdt__panels relative">
      ${panelTw}
    </div>

    <p class="fx-mdt__hint m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">LINEN WEAVE · INDICATOR GLIDES · BLOOM WICKS OUT AND FADES</p>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const tablist = root.querySelector('[data-tablist]');
  const dye = root.querySelector('[data-dye]');
  const bloom = root.querySelector('[data-bloom]');
  const readEl = root.querySelector('[data-read]');
  const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
  const panels = Array.from(root.querySelectorAll('[role="tabpanel"]'));
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const TABS = tabs.map(function (tab) {
    return {
      label: (tab.textContent || '').trim(),
      dyeA: tab.getAttribute('data-a'),
      dyeB: tab.getAttribute('data-b'),
      dyeInk: tab.getAttribute('data-ink')
    };
  });

  let active = 0;
  let bleeds = 0;
  let ro = null;

  function position(instant) {
    const tab = tabs[active];
    const br = tablist.getBoundingClientRect();
    const tr = tab.getBoundingClientRect();
    const x = tr.left - br.left;
    const w = tr.width;
    if (instant) {
      dye.style.transition = 'none';
      bloom.style.transition = 'none';
    } else {
      dye.style.transition = '';
      bloom.style.transition = '';
    }
    dye.style.width = w.toFixed(2) + 'px';
    dye.style.transform = 'translateX(' + x.toFixed(2) + 'px)';
    bloom.style.width = w.toFixed(2) + 'px';
    bloom.style.transform = 'translateX(' + x.toFixed(2) + 'px)';
    if (instant) {
      void dye.offsetWidth;
      dye.style.transition = '';
      bloom.style.transition = '';
    }
  }

  function applyColor() {
    const t = TABS[active];
    tablist.style.setProperty('--mdt-a', t.dyeA);
    tablist.style.setProperty('--mdt-b', t.dyeB);
    tablist.style.setProperty('--mdt-ink', t.dyeInk);
    panels.forEach(function (p) {
      p.style.setProperty('--mdt-a', t.dyeA);
      p.style.setProperty('--mdt-b', t.dyeB);
    });
  }

  function bleed() {
    if (reduce) return;
    bloom.classList.remove('is-bleeding');
    void bloom.offsetWidth;
    bloom.classList.add('is-bleeding');
  }

  function paint() {
    tabs.forEach(function (tab, i) {
      const on = i === active;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.setAttribute('tabindex', on ? '0' : '-1');
    });
    panels.forEach(function (panel, i) { panel.hidden = i !== active; });
    applyColor();
    position(false);
    readEl.textContent = TABS[active].label.toUpperCase() + ' · 0' + (active + 1) + ' / 04 · BLEEDS ' + bleeds;
  }

  function select(idx, focus) {
    const next = Math.max(0, Math.min(tabs.length - 1, idx));
    const changed = next !== active;
    active = next;
    if (changed) bleeds += 1;
    paint();
    if (changed) bleed();
    else position(false);
    if (focus) tabs[active].focus();
  }

  const handlers = tabs.map(function (tab, i) {
    const click = function () { select(i, false); };
    const key = function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        let next = active;
        if (e.key === 'ArrowRight') next = (active + 1) % tabs.length;
        if (e.key === 'ArrowLeft') next = (active - 1 + tabs.length) % tabs.length;
        if (e.key === 'Home') next = 0;
        if (e.key === 'End') next = tabs.length - 1;
        select(next, true);
      }
    };
    tab.addEventListener('click', click);
    tab.addEventListener('keydown', key);
    return { tab: tab, click: click, key: key };
  });

  if (window.ResizeObserver) {
    ro = new window.ResizeObserver(function () { position(true); });
    ro.observe(tablist);
  }

  applyColor();
  position(true);
  readEl.textContent = TABS[0].label.toUpperCase() + ' · 01 / 04 · BLEEDS 0';

  return function () {
    handlers.forEach(function (h) {
      h.tab.removeEventListener('click', h.click);
      h.tab.removeEventListener('keydown', h.key);
    });
    if (ro) ro.disconnect();
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-mdt',
  componentName: 'MordantDyeTabs'
});

export const mount = component.mount;
export const code = component.code;
export default component;
