/* Koi Pond — demo page wiring (controls, editable headline, code drawer). */
import { createKoiPond } from './koi-pond-engine.js';
import { SNIPPETS } from './snippets.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const body = document.body;
const dock = $('#dock');
const dockToggle = $('#dockToggle');
const dockToggleLabel = $('#dockToggleLabel');

/* ---------- boot the pond ---------- */
const pond = createKoiPond($('#pond'), {
  assets: window.KOI_POND_ASSETS || undefined,
  speed: 1,
  interactive: true,
  fishMode: 'scatter',
  fishCount: 6,
  sunlight: 1,
  quality: 'high',
  reducedMotion: 'auto'
});
window.__koiPond = pond;

/* ---------- dock: open on wide screens, collapsed on phones/landscape ---------- */
const applyDockDefault = () => {
  const wide = window.innerWidth >= 900 && window.innerHeight >= 480;
  setDock(wide);
};
function setDock(open) {
  dock.classList.toggle('is-open', open);
  dockToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  dockToggleLabel.textContent = open ? 'Hide' : 'Controls';
}
// default: open on desktop, collapsed on smaller viewports
let userTouchedDock = false;
dockToggle.addEventListener('click', () => {
  userTouchedDock = true;
  setDock(!dock.classList.contains('is-open'));
});
applyDockDefault();
window.addEventListener('resize', () => { if (!userTouchedDock) applyDockDefault(); });

/* ---------- speed ---------- */
const speedBtns = $$('[data-speed]');
function setSpeed(v) {
  pond.setOptions({ speed: v });
  speedBtns.forEach((b) => b.setAttribute('aria-pressed', String(parseFloat(b.dataset.speed) === v)));
}
speedBtns.forEach((b) => b.addEventListener('click', () => setSpeed(parseFloat(b.dataset.speed))));

/* ---------- fish mode ---------- */
const modeBtns = $$('[data-fishmode]');
function setFishMode(mode) {
  pond.setOptions({ fishMode: mode });
  modeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.fishmode === mode)));
}
modeBtns.forEach((b) => b.addEventListener('click', () => setFishMode(b.dataset.fishmode)));

/* ---------- pointer ripples on / off ---------- */
const btnRipples = $('#btnRipples');
const btnRipplesLabel = $('#btnRipplesLabel');
let ripplesOn = true;
btnRipples.addEventListener('click', () => {
  ripplesOn = !ripplesOn;
  pond.setOptions({ interactive: ripplesOn });
  btnRipples.setAttribute('aria-pressed', String(ripplesOn));
  btnRipplesLabel.textContent = ripplesOn ? 'Ripples On' : 'Ripples Off';
});

/* ---------- headline show / hide ---------- */
const btnHeadline = $('#btnHeadline');
const btnHeadlineLabel = $('#btnHeadlineLabel');
let headlineOn = true;
btnHeadline.addEventListener('click', () => {
  headlineOn = !headlineOn;
  body.classList.toggle('headline-hidden', !headlineOn);
  btnHeadline.setAttribute('aria-pressed', String(headlineOn));
  btnHeadlineLabel.textContent = headlineOn ? 'Showing' : 'Hidden';
});

/* ---------- pause / play ---------- */
const btnPause = $('#btnPause');
const btnPauseLabel = $('#btnPauseLabel');
const pauseIcon = $('#pauseIcon');
let paused = false;
btnPause.addEventListener('click', () => {
  paused = !paused;
  pond.setPaused(paused);
  dock.classList.toggle('is-paused', paused);
  btnPause.setAttribute('aria-pressed', String(paused));
  btnPauseLabel.textContent = paused ? 'Play' : 'Pause';
  pauseIcon.innerHTML = paused
    ? '<path d="M4.6 2.8v10.4a.8.8 0 0 0 1.22.68l8.4-5.2a.8.8 0 0 0 0-1.36l-8.4-5.2A.8.8 0 0 0 4.6 2.8Z" fill="currentColor"/>'
    : '<rect x="3.4" y="2.6" width="3.1" height="10.8" rx="1" fill="currentColor"/><rect x="9.5" y="2.6" width="3.1" height="10.8" rx="1" fill="currentColor"/>';
});

/* ---------- editable headline: keep it single-line & clean ---------- */
const headline = $('#headline');
headline.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') { e.preventDefault(); headline.blur(); }
});
headline.addEventListener('paste', (e) => {
  e.preventDefault();
  const text = (e.clipboardData || window.clipboardData).getData('text/plain').replace(/\s+/g, ' ');
  document.execCommand('insertText', false, text);
});

/* ---------- code drawer ---------- */
const dialog = $('#codeDialog');
const tabs = $$('.tab', dialog);
const panels = $$('.panel', dialog);

Object.keys(SNIPPETS).forEach((key) => {
  const el = $('#code-' + key);
  if (el) el.textContent = SNIPPETS[key];
});

function selectTab(key, focus = false) {
  tabs.forEach((t) => {
    const on = t.dataset.tab === key;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    if (on && focus) t.focus();
  });
  panels.forEach((p) => { p.hidden = p.dataset.panel !== key; });
  const panel = panels.find((p) => p.dataset.panel === key);
  if (panel) {
    const pre = $('pre', panel);
    if (pre) pre.scrollLeft = 0;
  }
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => selectTab(t.dataset.tab));
  t.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      selectTab(tabs[next].dataset.tab, true);
    } else if (e.key === 'Home') { e.preventDefault(); selectTab(tabs[0].dataset.tab, true); }
    else if (e.key === 'End') { e.preventDefault(); selectTab(tabs[tabs.length - 1].dataset.tab, true); }
  });
});

const openDrawer = () => {
  if (typeof dialog.showModal === 'function') {
    if (!dialog.open) dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
  }
  selectTab('react');
  document.body.classList.add('drawer-open');
};
const closeDrawer = () => {
  if (typeof dialog.close === 'function' && dialog.open) dialog.close();
  else dialog.removeAttribute('open');
  document.body.classList.remove('drawer-open');
};
$('#btnCode').addEventListener('click', openDrawer);
$('#drawerClose').addEventListener('click', closeDrawer);
dialog.addEventListener('close', () => document.body.classList.remove('drawer-open'));
// click on the backdrop (outside the sheet) closes the drawer
dialog.addEventListener('click', (e) => {
  if (e.target === dialog) closeDrawer();
});

/* ---------- copy buttons ---------- */
async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (e) { /* fall through to legacy path */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch (e) {
    return false;
  }
}

$$('.copy-btn', dialog).forEach((btn) => {
  let timer = 0;
  btn.addEventListener('click', async () => {
    const key = btn.dataset.copy;
    const text = SNIPPETS[key] || '';
    const ok = await copyText(text);
    const label = $('span', btn);
    btn.classList.toggle('is-copied', ok);
    label.textContent = ok ? 'Copied' : 'Press Ctrl+C';
    btn.dataset.copied = ok ? '1' : '0';
    clearTimeout(timer);
    timer = setTimeout(() => {
      btn.classList.remove('is-copied');
      label.textContent = 'Copy';
      delete btn.dataset.copied;
    }, 1800);
  });
});

// expose small debug hook for automated verification
window.__koiDemo = {
  setSpeed, setFishMode, setDock, openDrawer, closeDrawer, selectTab,
  setRipples(v) { if (v !== ripplesOn) btnRipples.click(); },
  setHeadline(v) { if (v !== headlineOn) btnHeadline.click(); },
  setPaused(v) { if (v !== paused) btnPause.click(); }
};
