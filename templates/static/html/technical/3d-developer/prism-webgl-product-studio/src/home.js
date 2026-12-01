// Solstice Interactive — home interactions.

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* ---------- scene preset controls ---------- */

function setGroup(group, value) {
  $$(`.ui-pills[data-group="${group}"] .ui-pill`).forEach((btn) => {
    const on = btn.dataset[group] === value;
    btn.classList.toggle('is-on', on);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
}

$$('.ui-pills').forEach((pills) => {
  const group = pills.dataset.group;
  pills.addEventListener('click', (e) => {
    const btn = e.target.closest('.ui-pill');
    if (!btn) return;
    const value = btn.dataset[group];
    setGroup(group, value);
    window.dispatchEvent(new CustomEvent(`solstice:${group}`, { detail: value }));
    if (window.__solstice && window.__solstice[`set${group[0].toUpperCase()}${group.slice(1)}`]) {
      window.__solstice[`set${group[0].toUpperCase()}${group.slice(1)}`](value);
    }
  });
});

// material swatches in the bento also drive the hero scene
$$('.swatch').forEach((sw) => {
  sw.addEventListener('click', () => {
    const map = { 'sw-chrome': 'chrome', 'sw-glass': 'glass', 'sw-clay': 'clay', 'sw-iris': 'chrome' };
    const name = map[Array.from(sw.classList).find((c) => c.startsWith('sw-'))] || 'chrome';
    setGroup('material', name);
    window.dispatchEvent(new CustomEvent('solstice:material', { detail: name }));
    if (window.__solstice && window.__solstice.setMaterial) window.__solstice.setMaterial(name);
  });
});

/* ---------- feature explorer tabs ---------- */

const SPECS = {
  scene: {
    kicker: 'Scene graph',
    title: 'A scene is a tree',
    copy: 'Every object has a name, a transform and a place in the tree. The animation targets names, so swapping a mesh does not reset the timeline.',
    code: `scene.add(mesh, 'Mesh_01')
timeline.to('Mesh_01', { rotationY: 1.2 })
scene.replace('Mesh_01', newMesh) // keeps the track`,
    list: ['Named nodes, addressable from your app', 'Dispose on unmount, checked in tests', 'Works with React, Vue or plain modules'],
  },
  material: {
    kicker: 'Materials',
    title: 'Physical, not painted',
    copy: 'We use physical materials with clearcoat and transmission. The highlight moves because the geometry moves, not because a texture was animated.',
    code: `const mat = new PhysicalMaterial({
  metalness: 0.9,
  roughness: 0.14,
  clearcoat: 1.0
})
mesh.material = mat`,
    list: ['Clearcoat, transmission, anisotropy', 'One environment map for the whole page', 'Swappable at runtime from your CMS'],
  },
  motion: {
    kicker: 'Motion',
    title: 'One timeline, three drivers',
    copy: 'Scroll, drag and an API call all move the same playhead. That means a scene can be a hero on desktop and a step-through on a phone without a second build.',
    code: `timeline
  .scrub('.section', { from: 0, to: 1 })
  .to('Mesh_01', { rotationY: Math.PI })
  .to('Light_Key', { intensity: 4 })`,
    list: ['Scroll, drag and programmatic control', 'No layout shift while scrubbing', 'Reduced motion falls back to stills'],
  },
};

const tabs = $$('.tab');
const panels = $$('.tab-panel');
let activeTab = 'scene';

function setTab(name) {
  activeTab = name;
  tabs.forEach((tab) => {
    const on = tab.dataset.tab === name;
    tab.classList.toggle('is-on', on);
    tab.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  panels.forEach((panel) => panel.classList.toggle('is-on', panel.dataset.panel === name));
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => setTab(tab.dataset.tab));
  tab.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const i = tabs.indexOf(tab);
    const next = e.key === 'ArrowDown' ? (i + 1) % tabs.length : (i - 1 + tabs.length) % tabs.length;
    tabs[next].focus();
    setTab(tabs[next].dataset.tab);
  });
});

/* spec drawer */

const specDrawer = $('#specDrawer');
const specBtn = $('#specBtn');

function fillSpec(name) {
  const spec = SPECS[name];
  if (!spec) return;
  const set = (sel, text) => {
    const el = $(sel);
    if (el) el.textContent = text;
  };
  set('#specKicker', spec.kicker);
  set('#specTitle', spec.title);
  set('#specCopy', spec.copy);
  set('#specCode', spec.code);
  const list = $('#specList');
  if (list) list.innerHTML = spec.list.map((item) => `<li>${item}</li>`).join('');
}

function openSpec() {
  if (!specDrawer) return;
  fillSpec(activeTab);
  specDrawer.classList.add('is-open');
  specDrawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');
  const close = $('.spec-close', specDrawer);
  if (close) setTimeout(() => close.focus({ preventScroll: true }), 60);
}

function closeSpec() {
  if (!specDrawer) return;
  specDrawer.classList.remove('is-open');
  specDrawer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('is-locked');
  if (specBtn) specBtn.focus({ preventScroll: true });
}

if (specDrawer) {
  specBtn && specBtn.addEventListener('click', openSpec);
  specDrawer.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-spec]')) closeSpec();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && specDrawer.classList.contains('is-open')) closeSpec();
  });
}

/* ---------- pricing ---------- */

const billingBtns = $$('[data-billing]');
let billing = 'monthly';

function applyBilling(mode) {
  billing = mode;
  billingBtns.forEach((b) => {
    const on = b.dataset.billing === mode;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  $$('.price-amount .num[data-monthly]').forEach((num) => {
    const value = Number(mode === 'annual' ? num.dataset.annual : num.dataset.monthly);
    num.textContent = value.toLocaleString('en-US');
  });
}

billingBtns.forEach((b) => b.addEventListener('click', () => applyBilling(b.dataset.billing)));
applyBilling('monthly');

/* ---------- ROI calculator ---------- */

const roiVisitors = $('#roiVisitors');
const roiConv = $('#roiConv');
const roiAov = $('#roiAov');
const roiBase = $('#roiBase');
const roiLift = $('#roiLift');
const money = (n) => '€' + Math.round(n).toLocaleString('en-US');

function calcRoi() {
  if (!roiVisitors) return;
  const visitors = Number(roiVisitors.value);
  const conv = Number(roiConv.value);
  const aov = Number(roiAov.value);
  const base = visitors * (conv / 100) * aov;
  const lift = base * 0.18;

  $('#roiVisitorsOut').textContent = visitors.toLocaleString('en-US');
  $('#roiConvOut').textContent = `${conv.toFixed(1)}%`;
  $('#roiAovOut').textContent = `€${aov}`;
  roiBase.textContent = money(base);
  roiLift.textContent = `+${money(lift)}`;
  window.__roi = { visitors, conv, aov, base, lift };
}

[roiVisitors, roiConv, roiAov].forEach((input) => input && input.addEventListener('input', calcRoi));
calcRoi();

/* ---------- testimonials ---------- */

const quotes = $$('.quote');
const dotsBox = $('#quoteDots');
const quoteIndex = $('#quoteIndex');
let qi = 0;
let quoteTimer = null;

quotes.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.setAttribute('aria-label', `Quote ${i + 1}`);
  dot.addEventListener('click', () => goQuote(i, true));
  dotsBox && dotsBox.appendChild(dot);
});
const qDots = dotsBox ? Array.from(dotsBox.children) : [];

function goQuote(next, manual) {
  if (!quotes.length) return;
  qi = (next + quotes.length) % quotes.length;
  quotes.forEach((q, i) => q.classList.toggle('is-on', i === qi));
  qDots.forEach((d, i) => d.classList.toggle('is-on', i === qi));
  if (quoteIndex) quoteIndex.textContent = String(qi + 1).padStart(2, '0');
  if (manual) restartQuotes();
}

function restartQuotes() {
  if (quoteTimer) clearInterval(quoteTimer);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  quoteTimer = setInterval(() => goQuote(qi + 1), 7000);
}

$('#quotePrev') && $('#quotePrev').addEventListener('click', () => goQuote(qi - 1, true));
$('#quoteNext') && $('#quoteNext').addEventListener('click', () => goQuote(qi + 1, true));
goQuote(0);
restartQuotes();

/* expose for verification */
window.__solsticeHome = {
  ready: true,
  setTab,
  openSpec,
  closeSpec,
  get billing() {
    return billing;
  },
  get quote() {
    return qi;
  },
};
