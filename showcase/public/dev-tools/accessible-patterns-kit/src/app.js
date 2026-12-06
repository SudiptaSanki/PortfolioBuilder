/* Tabstop page wiring: mounts the six patterns, runs their audits, and drives
   the code drawer. The pattern modules themselves carry no page-specific code. */

import { SNIPPETS } from './snippets.js';
import { createCommandPalette } from './patterns/palette.js';
import { createDialog } from './patterns/modal.js';
import { createTabsToolbar } from './patterns/tabs.js';
import { createCombobox } from './patterns/combobox.js';
import { createToastStack } from './patterns/toast.js';
import { createChordRegistry } from './patterns/chords.js';
import { AUDITS, scoreRows } from './audit.js';

const KEYS = ['palette', 'modal', 'tabs', 'combobox', 'toast', 'chords'];
const ORDER = KEYS;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- inject the same markup the copy drawer ships ---------- */

KEYS.forEach((key) => {
  const host = $(`[data-pattern="${key}"]`);
  if (host && SNIPPETS[key]) host.innerHTML = SNIPPETS[key].html;
});

/* ---------- mount ---------- */

const toasts = createToastStack($('.p-toast'));

const dialogs = createDialog($('.p-modal'), {
  onEvent: (event) => {
    if (event.type === 'confirm') {
      toasts.push({ tone: 'success', title: 'Environment deleted', body: 'staging-eu-2 has stopped receiving deploys.' });
    } else if (event.type === 'apply') {
      const status = event.status.length ? event.status.join(', ') : 'no status';
      toasts.push({ tone: 'info', title: 'Filters applied', body: `${status} · ${event.region} · ${event.uptime}% uptime.` });
    } else if (event.type === 'reset') {
      toasts.push({ tone: 'info', title: 'Filters reset', body: 'Ready only, all regions, 99% minimum uptime.' });
    }
  },
});

const tabs = createTabsToolbar($('.p-tabs'));

const CITIES = [
  { label: 'Lisbon', meta: 'Portugal' },
  { label: 'Porto', meta: 'Portugal' },
  { label: 'London', meta: 'United Kingdom' },
  { label: 'Manchester', meta: 'United Kingdom' },
  { label: 'Tokyo', meta: 'Japan' },
  { label: 'Osaka', meta: 'Japan' },
  { label: 'Toronto', meta: 'Canada' },
  { label: 'Vancouver', meta: 'Canada' },
  { label: 'New York', meta: 'United States' },
  { label: 'San Francisco', meta: 'United States' },
  { label: 'Austin', meta: 'United States' },
  { label: 'Berlin', meta: 'Germany' },
  { label: 'Munich', meta: 'Germany' },
  { label: 'Paris', meta: 'France' },
  { label: 'Lyon', meta: 'France' },
  { label: 'Madrid', meta: 'Spain' },
  { label: 'Barcelona', meta: 'Spain' },
  { label: 'Seoul', meta: 'South Korea' },
  { label: 'Busan', meta: 'South Korea' },
  { label: 'Singapore', meta: 'Singapore' },
  { label: 'Sydney', meta: 'Australia' },
  { label: 'Melbourne', meta: 'Australia' },
  { label: 'Mumbai', meta: 'India' },
  { label: 'Bengaluru', meta: 'India' },
];

const combobox = createCombobox($('.p-combobox'), { options: CITIES });

/* ---------- scrolling + palette commands ---------- */

function goTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
}

function stepPattern(direction) {
  const marker = window.scrollY + 180;
  let index = 0;
  ORDER.forEach((key, i) => {
    const el = document.getElementById(key);
    if (el && el.offsetTop <= marker) index = i;
  });
  const next = Math.min(ORDER.length - 1, Math.max(0, index + direction));
  goTo(ORDER[next]);
}

const toastSuccess = () => toasts.push({ tone: 'success', title: 'Deploy finished', body: 'v4f21c is live in 3 regions after a 48s build.' });
const toastWarning = () => toasts.push({ tone: 'warning', title: 'Rate limit at 88%', body: 'Requests above 90% wait in the queue.' });
const toastInfo = () => toasts.push({ tone: 'info', title: 'Weekly report is ready', body: '12 deploys, 4 rollbacks and 1 incident, summarised.' });

const paletteItems = [
  { label: 'Top of page', group: 'Navigate', keywords: 'home scroll', run: () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }) },
  ...KEYS.map((key, i) => ({
    label: SNIPPETS[key].title,
    group: 'Navigate',
    keywords: `0${i + 1} ${key}`,
    run: () => goTo(key),
  })),
  { label: 'Open the delete dialog', group: 'Demo', keywords: 'modal confirm', run: () => dialogs.open('dialog') },
  { label: 'Open the filter drawer', group: 'Demo', keywords: 'sheet', run: () => dialogs.open('drawer') },
  { label: 'Queue a success toast', group: 'Demo', keywords: 'notification', run: toastSuccess },
  { label: 'Queue a warning toast', group: 'Demo', keywords: 'notification rate limit', run: toastWarning },
  { label: 'Queue an info toast', group: 'Demo', keywords: 'notification report', run: toastInfo },
  ...KEYS.map((key) => ({
    label: `Copy ${SNIPPETS[key].title.toLowerCase()} code`,
    group: 'Copy',
    keywords: `source ${key} drawer`,
    run: () => openCode(key, 'full'),
  })),
];

const palette = createCommandPalette($('.p-palette'), { items: paletteItems });

/* ---------- chords (global, with the input guard) ---------- */

const chords = createChordRegistry($('.p-chords'), {
  bindings: [
    { keys: 'g h', label: 'Jump to top', run: () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }) },
    { keys: 'g s', label: 'City search', run: () => { goTo('combobox'); const input = $('[data-pc-input]'); if (input) setTimeout(() => input.focus(), reduceMotion ? 0 : 320); } },
    { keys: 'n', label: 'Queue toast', run: toastSuccess },
    { keys: 't', label: 'Warning toast', run: toastWarning },
    { keys: '[', label: 'Previous', run: () => stepPattern(-1) },
    { keys: ']', label: 'Next', run: () => stepPattern(1) },
  ],
});
/* ---------- audits ---------- */

const instances = { palette, modal: dialogs, tabs, combobox, toast: toasts, chords };
const roots = {};
KEYS.forEach((key) => {
  roots[key] = $(`[data-pattern="${key}"]`);
});

const auditState = { pass: 0, fail: 0 };

function describeFocus(el) {
  if (!el || el === document.body) return 'body';
  const tag = el.tagName.toLowerCase();
  const id = el.id ? `#${el.id}` : '';
  const role = el.getAttribute('role');
  return `${tag}${id}${role ? ` [${role}]` : ''}`;
}

function renderAudit(key) {
  const container = $(`[data-audit="${key}"]`);
  if (!container) return;
  const root = roots[key];
  let rows = [];
  try {
    rows = AUDITS[key]({ root, instance: instances[key] });
  } catch (error) {
    rows = [{ label: 'Audit failed to read state', value: String(error.message).slice(0, 40), state: 'fail' }];
  }

  const list = $('[data-audit-list]', container);
  list.innerHTML = rows.map((r) => `
    <li class="audit-row" data-state="${r.state}">
      <span class="audit-dot" aria-hidden="true"></span>
      <span class="audit-label">${esc(r.label)}</span>
      <span class="audit-value" title="${esc(r.value)}">${esc(r.value)}</span>
    </li>`).join('');

  const score = scoreRows(rows);
  const badge = $('[data-score]', container);
  badge.textContent = score.tested ? `${score.pass}/${score.tested}` : '—';
  badge.dataset.state = score.fail ? 'fail' : score.tested ? 'pass' : 'idle';

  const focusEl = $('[data-audit-focus]', container);
  const inside = root.contains(document.activeElement);
  focusEl.textContent = inside ? describeFocus(document.activeElement) : 'focus outside this pattern';
  focusEl.classList.toggle('is-inside', inside);
  return score;
}

function refreshAll() {
  let passTotal = 0;
  let failTotal = 0;
  KEYS.forEach((key) => {
    const score = renderAudit(key);
    if (score) { passTotal += score.pass; failTotal += score.fail; }
  });
  auditState.pass = passTotal;
  auditState.fail = failTotal;
  const stat = $('[data-stat-checks]');
  if (stat) stat.textContent = String(passTotal);
  const passEl = $('[data-count-pass]');
  const failEl = $('[data-count-fail]');
  if (passEl) passEl.textContent = String(passTotal);
  if (failEl) failEl.textContent = String(failTotal);

  const active = document.activeElement;
  const path = $('[data-focus-path]');
  if (path) path.textContent = describeFocus(active);
  const roleEl = $('[data-focus-role]');
  const nameEl = $('[data-focus-name]');
  const tabEl = $('[data-focus-tab]');
  if (roleEl) roleEl.textContent = (active && active.getAttribute && active.getAttribute('role')) || '—';
  if (nameEl) {
    if (!active || active === document.body) nameEl.textContent = '—';
    else {
      const label = (active.getAttribute && active.getAttribute('aria-label')) || (active.labels && active.labels[0] && active.labels[0].textContent) || active.textContent;
      nameEl.textContent = label ? label.replace(/\s+/g, ' ').trim().slice(0, 24) || '—' : '—';
    }
  }
  if (tabEl) tabEl.textContent = active && active.getAttribute ? (active.getAttribute('tabindex') ?? 'auto') : '—';
}

let auditFrame = 0;
function queueRefresh() {
  if (auditFrame) return;
  auditFrame = requestAnimationFrame(() => {
    auditFrame = 0;
    refreshAll();
  });
}

document.addEventListener('keydown', (event) => {
  keystrokes += 1;
  queueRefresh();
}, true);
document.addEventListener('focusin', () => {
  focusMoves += 1;
  queueRefresh();
}, true);
document.addEventListener('click', queueRefresh, true);

let keystrokes = 0;
let focusMoves = 0;

window.setInterval(() => {
  const keyEl = $('[data-count-keys]');
  const focusEl = $('[data-count-focus]');
  if (keyEl) keyEl.textContent = String(keystrokes);
  if (focusEl) focusEl.textContent = String(focusMoves);
  queueRefresh();
}, 320);

refreshAll();

/* ---------- scroll spy ---------- */

function updateNav() {
  const marker = 160;
  let current = null;
  KEYS.forEach((key) => {
    const el = document.getElementById(key);
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top <= marker && rect.bottom > marker) current = key;
  });
  $$('[data-nav-link]').forEach((link) => {
    if (link.dataset.navLink === current) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
}

let navFrame = 0;
window.addEventListener('scroll', () => {
  if (navFrame) return;
  navFrame = requestAnimationFrame(() => {
    navFrame = 0;
    updateNav();
  });
}, { passive: true });
updateNav();

/* ---------- code drawer ---------- */

const codeLayer = $('#codeLayer');
const codeSheet = $('[data-code-sheet]');
const codeTitle = $('#codeTitle');
const codeOut = $('[data-code-out]');
const codeMeta = $('[data-code-meta]');
const codeNote = $('[data-code-note]');
const codePanel = $('#code-panel');
const codeViewButtons = $$('[data-code-view]');
const copyBtn = $('[data-code-copy]');
const copyAction = $('.copy-action');
const copyStatus = $('[data-code-status]') || $('[data-copy-status]');

const codeState = { key: null, view: 'full', opener: null, timer: 0, inerted: [] };

const VIEW_NOTES = {
  full: 'One file: markup, styles and module inlined. Save it as .html and open it.',
  html: 'The markup fragment. It expects the matching stylesheet and module.',
  css: 'Self-contained: local custom properties, no page tokens required.',
  js: 'ES module with no imports. Call the exported factory after the markup is in the DOM.',
};

function setCodeView(view) {
  if (!codeState.key) return;
  const snippet = SNIPPETS[codeState.key];
  if (!snippet[view]) view = 'full';
  codeState.view = view;
  codeViewButtons.forEach((btn) => {
    const on = btn.dataset.codeView === view;
    btn.setAttribute('aria-selected', String(on));
    btn.tabIndex = on ? 0 : -1;
  });
  codePanel.setAttribute('aria-labelledby', `code-tab-${view}`);
  const text = snippet[view];
  codeOut.innerHTML = highlight(text, view === 'full' ? 'html' : view);
  const lines = text.split('\n').length;
  const kb = (new Blob([text]).size / 1024).toFixed(1);
  codeMeta.textContent = `${lines} lines · ${kb} KB · ${view}`;
  codeNote.textContent = VIEW_NOTES[view];
  const copyViewLabel = $('[data-copy-view]');
  if (copyViewLabel) copyViewLabel.textContent = view === 'full' ? 'full pattern' : view.toUpperCase();
  $('.code-pre').scrollTop = 0;
}

function setDrawerInert(on) {
  if (on) {
    codeState.inerted = $$('body > *')
      .filter((el) => el !== codeLayer && !['SCRIPT', 'STYLE', 'LINK', 'TEMPLATE'].includes(el.tagName))
      .map((el) => ({ el, was: el.inert }));
    codeState.inerted.forEach(({ el }) => { el.inert = true; });
  } else {
    codeState.inerted.forEach(({ el, was }) => { el.inert = was; });
    codeState.inerted = [];
  }
}

function openCode(key, view = 'full', opener = document.activeElement) {
  if (!SNIPPETS[key]) return;
  codeState.key = key;
  codeState.opener = opener;
  codeTitle.textContent = SNIPPETS[key].title;
  codeLayer.hidden = false;
  codeLayer.classList.remove('is-closing');
  codeOut.textContent = '';
  codeMeta.textContent = '—';
  if (copyStatus) copyStatus.textContent = '';
  setDrawerInert(true);
  document.body.classList.add('code-lock');
  setCodeView(view);
  requestAnimationFrame(() => {
    const tab = codeViewButtons.find((b) => b.dataset.codeView === codeState.view);
    if (tab) tab.focus();
    else codeSheet.focus();
  });
}

function closeCode(reason = 'programmatic') {
  if (!codeState.key) return;
  const opener = codeState.opener;
  codeState.key = null;
  setDrawerInert(false);
  document.body.classList.remove('code-lock');
  codeLayer.classList.add('is-closing');
  if (opener && document.contains(opener) && typeof opener.focus === 'function') opener.focus();
  window.clearTimeout(codeState.timer);
  codeState.timer = window.setTimeout(() => {
    codeLayer.hidden = true;
    codeLayer.classList.remove('is-closing');
  }, 160);
  if (reason === 'escape' && copyStatus) copyStatus.textContent = '';
}

$$('[data-code-open]').forEach((btn) => {
  btn.addEventListener('click', () => openCode(btn.dataset.codeOpen, 'full', btn));
});

codeLayer.querySelectorAll('[data-code-close]').forEach((el) => {
  el.addEventListener('click', () => closeCode(el.classList.contains('code-scrim') ? 'backdrop' : 'button'));
});

codeViewButtons.forEach((btn, index) => {
  btn.addEventListener('click', () => setCodeView(btn.dataset.codeView));
  btn.addEventListener('keydown', (event) => {
    let next = null;
    if (event.key === 'ArrowRight') next = index + 1;
    else if (event.key === 'ArrowLeft') next = index - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = codeViewButtons.length - 1;
    if (next === null) return;
    event.preventDefault();
    const target = codeViewButtons[(next + codeViewButtons.length) % codeViewButtons.length];
    setCodeView(target.dataset.codeView);
    target.focus();
  });
});

function focusables() {
  return $$('[role="tab"], [tabindex="0"], button, a[href], pre', codeLayer)
    .filter((el) => !el.disabled && el.getClientRects().length > 0 && el.tabIndex >= 0);
}

document.addEventListener('keydown', (event) => {
  if (!codeState.key) return;

  if (event.key === 'Escape') {
    event.preventDefault();
    event.stopPropagation();
    closeCode('escape');
    return;
  }

  if (event.key !== 'Tab') return;
  const f = focusables();
  if (!f.length) return;
  const first = f[0];
  const last = f[f.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}, true);

codeLayer.addEventListener('keydown', (event) => {
  if (!codeState.key) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    closeCode('escape');
  }
});

/* ---------- copy ---------- */

function fallbackCopy(text) {
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.top = '-1000px';
  document.body.appendChild(area);
  area.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch { ok = false; }
  area.remove();
  return ok;
}

copyBtn.addEventListener('click', async () => {
  if (!codeState.key) return;
  const text = SNIPPETS[codeState.key][codeState.view];
  let ok = false;
  try {
    await navigator.clipboard.writeText(text);
    ok = true;
  } catch {
    ok = fallbackCopy(text);
  }
  const label = codeState.view === 'full' ? 'full pattern' : codeState.view.toUpperCase();
  copyStatus.textContent = ok ? `Copied ${label} to the clipboard` : 'Copy failed. Select the code and copy it manually.';
  copyAction.textContent = ok ? 'Copied' : 'Copy failed';
  window.setTimeout(() => { copyAction.textContent = 'Copy'; }, 1600);
});

/* re-query the view label each time: it survives the button label change */

/* ---------- syntax highlighting ---------- */

const RULES = {
  js: /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*")|\b(const|let|var|function|return|if|else|for|of|in|new|class|export|import|default|await|async|true|false|null|undefined|this|try|catch|throw|typeof|while|switch|case|break|continue|delete|from)\b|\b(\d+(?:\.\d+)?)\b/g,
  html: /(<!--[\s\S]*?-->)|(<\/?[a-zA-Z][\w-]*)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g,
  css: /(\/\*[\s\S]*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(#[0-9a-fA-F]{3,8}\b)|\b(\d+(?:\.\d+)?)\b/g,
};

function highlight(code, lang) {
  const re = RULES[lang];
  if (!re) return esc(code);
  re.lastIndex = 0;
  let out = '';
  let last = 0;
  let m;
  while ((m = re.exec(code))) {
    out += esc(code.slice(last, m.index));
    let cls = 'tok-key';
    if (m[1]) cls = 'tok-com';
    else if (m[2]) cls = 'tok-str';
    else if (lang === 'html' && m[0].startsWith('<')) cls = 'tok-tag';
    else if (lang === 'css' && m[3]) cls = 'tok-num';
    out += `<span class="${cls}">${esc(m[0])}</span>`;
    last = m.index + m[0].length;
    if (m[0].length === 0) re.lastIndex += 1;
  }
  out += esc(code.slice(last));
  return out;
}
