/* Meridian Craft — shared behaviour.
   Vanilla ES module. No dependencies, no network calls. */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Clipboard ---------- */
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    area.remove();
    return ok;
  }
}

/* ---------- Toasts ---------- */
const toastHost = $('[data-toasts]');

function dismissToast(el) {
  if (!el || el.classList.contains('is-out')) return;
  clearTimeout(el._timer);
  el.classList.add('is-out');
  window.setTimeout(() => el.remove(), 190);
}

function toast(message, { duration = 3400 } = {}) {
  if (!toastHost) return null;
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML =
    '<span class="toast-mark" aria-hidden="true"></span>' +
    '<span class="toast-text"></span>' +
    '<button class="toast-close" type="button" aria-label="Dismiss notification">×</button>';
  el.querySelector('.toast-text').textContent = message;
  el.querySelector('.toast-close').addEventListener('click', () => dismissToast(el));
  toastHost.appendChild(el);

  const live = $$('.toast', toastHost).filter((el) => !el.classList.contains('is-out'));
  if (live.length > 3) dismissToast(live[0]);
  el._timer = window.setTimeout(() => dismissToast(el), duration);
  return el;
}

/* ---------- Overlay stack (drawers + scrim + scroll lock) ---------- */
const scrim = $('[data-scrim]');
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

let activeLayer = null;

function lockScroll() {
  const gap = window.innerWidth - document.documentElement.clientWidth;
  document.documentElement.classList.add('is-locked');
  document.body.classList.add('is-locked');
  if (gap > 0) document.body.style.paddingRight = gap + 'px';
}

function unlockScroll() {
  document.documentElement.classList.remove('is-locked');
  document.body.classList.remove('is-locked');
  document.body.style.paddingRight = '';
}

function openLayer(el, opener) {
  if (!el) return;
  if (activeLayer) closeLayer(true, false);
  activeLayer = { el, opener: opener || document.activeElement };
  el.inert = false;
  el.removeAttribute('inert');
  el.setAttribute('aria-hidden', 'false');
  // Force a frame so the closed transform is committed before the open class.
  void el.offsetWidth;
  el.classList.add('is-open');
  if (scrim) {
    scrim.classList.add('is-open');
    scrim.setAttribute('aria-hidden', 'false');
  }
  lockScroll();
  document.body.classList.add('has-drawer');
  const first = el.querySelector(FOCUSABLE);
  window.setTimeout(() => (first || el).focus({ preventScroll: true }), 30);
  if (opener && opener.hasAttribute('data-menu-open')) {
    opener.setAttribute('aria-expanded', 'true');
  }
}

function closeLayer(immediate = false, restoreFocus = true) {
  if (!activeLayer) return;
  const { el, opener } = activeLayer;
  activeLayer = null;
  el.classList.remove('is-open');
  el.setAttribute('aria-hidden', 'true');
  el.inert = true;
  el.setAttribute('inert', '');
  el.style.transform = '';
  if (scrim) {
    scrim.classList.remove('is-open');
    scrim.setAttribute('aria-hidden', 'true');
  }
  unlockScroll();
  document.body.classList.remove('has-drawer');
  const menuBtn = $('[data-menu-open]');
  if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  if (restoreFocus && opener && typeof opener.focus === 'function') {
    window.setTimeout(() => opener.focus({ preventScroll: true }), immediate ? 0 : 40);
  }
}

function trapFocus(event, container) {
  if (event.key !== 'Tab') return;
  const nodes = $$(FOCUSABLE, container).filter(
    (n) => n.offsetParent !== null || n === document.activeElement
  );
  if (!nodes.length) return;
  const first = nodes[0];
  const last = nodes[nodes.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

/* Drawer triggers */
$$('[data-menu-open]').forEach((btn) =>
  btn.addEventListener('click', () => openLayer($('#menu-drawer'), btn))
);
$$('[data-menu-close]').forEach((btn) =>
  btn.addEventListener('click', () => closeLayer())
);
$$('[data-drawer-open]').forEach((btn) =>
  btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-drawer-open');
    openLayer(document.getElementById(id), btn);
  })
);
$$('[data-drawer-close]').forEach((btn) =>
  btn.addEventListener('click', () => closeLayer())
);
if (scrim) scrim.addEventListener('click', () => closeLayer());

// The quick-jump action for the drawer lands on craft.html#drawer; open it there.
if (pageName() === 'craft' && window.location.hash === '#drawer') {
  window.setTimeout(() => openLayer($('#brief-drawer'), null), 350);
}

$$('.drawer').forEach((drawer) => {
  drawer.addEventListener('keydown', (event) => {
    trapFocus(event, drawer);
    if (event.key === 'Escape') {
      event.preventDefault();
      closeLayer();
    }
  });

  // Swipe right to dismiss: same spatial axis as the entrance.
  let startX = 0;
  let startY = 0;
  let dx = 0;
  let pid = null;
  let swiping = false;

  drawer.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    startX = event.clientX;
    startY = event.clientY;
    dx = 0;
    pid = event.pointerId;
    swiping = false;
  });

  drawer.addEventListener('pointermove', (event) => {
    if (pid === null || event.pointerId !== pid) return;
    const moveX = event.clientX - startX;
    const moveY = event.clientY - startY;
    if (!swiping) {
      if (Math.abs(moveX) < 10 || Math.abs(moveX) < Math.abs(moveY)) return;
      if (moveX <= 0) return;
      swiping = true;
      drawer.classList.add('is-dragging');
      document.body.classList.add('is-gesture');
      window.getSelection()?.removeAllRanges();
      try { drawer.setPointerCapture(pid); } catch {}
    }
    dx = Math.max(0, moveX);
    drawer.style.transform = `translateX(${dx}px)`;
  });

  const endSwipe = () => {
    if (pid === null) return;
    pid = null;
    if (!swiping) return;
    swiping = false;
    drawer.classList.remove('is-dragging');
    document.body.classList.remove('is-gesture');
    const width = drawer.getBoundingClientRect().width || 1;
    const velocity = dx / Math.max(1, width);
    if (dx > width * 0.25 || velocity > 0.25) {
      drawer.style.transform = '';
      closeLayer();
    } else {
      drawer.style.transform = '';
    }
  };
  drawer.addEventListener('pointerup', endSwipe);
  drawer.addEventListener('pointercancel', endSwipe);
  drawer.addEventListener('lostpointercapture', endSwipe);
});

/* ---------- Quick jump ---------- */
const qj = $('[data-qj]');
const qjInput = $('[data-qj-input]');
const qjList = $('[data-qj-list]');
let qjOpen = false;
let qjWarm = false;
let qjActive = 0;
let qjResults = [];
let qjReturnFocus = null;

const QJ_ITEMS = [
  { kind: 'Page', label: 'Index', href: 'index.html', hint: 'home', keys: 'home start studio' },
  { kind: 'Page', label: 'Craft lab', href: 'craft.html', hint: 'craft', keys: 'lab specimens motion' },
  { kind: 'Page', label: 'Work', href: 'work.html', hint: 'studies', keys: 'case studies projects' },
  { kind: 'Page', label: 'Contact', href: 'contact.html', hint: 'inquiry', keys: 'email hire brief' },
  { kind: 'Specimen', label: 'Spring graph', href: 'craft.html#springs', hint: '01', keys: 'spring curve physics graph' },
  { kind: 'Specimen', label: 'Drawer and toasts', href: 'craft.html#drawer', hint: '02', keys: 'drawer toast slide-over' },
  { kind: 'Specimen', label: 'Quick jump', href: 'craft.html#quickjump-section', hint: '03', keys: 'palette command k keyboard' },
  { kind: 'Specimen', label: 'Gesture peek', href: 'craft.html#peek', hint: '04', keys: 'swipe drag gesture threshold' },
  { kind: 'Specimen', label: 'Press states', href: 'craft.html#press', hint: '05', keys: 'button press switch' },
  { kind: 'Study', label: 'Ledger', href: 'work.html#ledger', hint: '2026', keys: 'fintech trading order ticket' },
  { kind: 'Study', label: 'Selene', href: 'work.html#selene', hint: '2026', keys: 'satellite onboarding' },
  { kind: 'Study', label: 'Halden', href: 'work.html#halden', hint: '2025', keys: 'commerce furniture checkout' },
  { kind: 'Study', label: 'Fieldnote', href: 'work.html#fieldnote', hint: '2025', keys: 'offline research map' },
  { kind: 'Study', label: 'Aperture', href: 'work.html#aperture', hint: '2024', keys: 'editorial photo review' },
  { kind: 'Action', label: 'Copy email address', action: 'copy-email', hint: 'clipboard', keys: 'contact mail hello' },
  { kind: 'Action', label: 'Open project drawer', action: 'open-drawer', hint: 'craft', keys: 'drawer panel brief' }
];

function scoreItem(item, q) {
  if (!q) return 1;
  const label = item.label.toLowerCase();
  const keys = item.keys || '';
  if (label === q) return 100;
  if (label.startsWith(q)) return 80;
  if (label.includes(q)) return 60;
  if (item.kind.toLowerCase().startsWith(q)) return 40;
  if (keys.includes(q)) return 20;
  return 0;
}

function renderQj(q = '') {
  const needle = q.trim().toLowerCase();
  qjResults = QJ_ITEMS.map((item) => ({ item, score: scoreItem(item, needle) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.item);

  qjList.innerHTML = '';
  if (!qjResults.length) {
    const empty = document.createElement('li');
    empty.className = 'qj-empty';
    empty.textContent = 'Nothing matches that. Try a page, a specimen, or “email”.';
    qjList.appendChild(empty);
    qjActive = -1;
    qjInput.removeAttribute('aria-activedescendant');
    return;
  }

  qjResults.forEach((item, index) => {
    const li = document.createElement('li');
    li.className = 'qj-item';
    li.id = `qj-opt-${index}`;
    li.setAttribute('role', 'option');
    li.setAttribute('aria-selected', index === qjActive ? 'true' : 'false');
    li.innerHTML =
      `<span class="qj-item-kind">${item.kind}</span>` +
      `<span class="qj-item-label"></span>` +
      `<span class="qj-item-hint">${item.hint || ''}</span>`;
    li.querySelector('.qj-item-label').textContent = item.label;
    li.addEventListener('pointermove', () => setQjActive(index, false));
    li.addEventListener('click', () => chooseQj(index));
    qjList.appendChild(li);
  });
  setQjActive(Math.min(Math.max(qjActive, 0), qjResults.length - 1), false);
}

function setQjActive(index, scroll = true) {
  qjActive = index;
  const options = $$('.qj-item', qjList);
  options.forEach((option, i) => option.setAttribute('aria-selected', i === index ? 'true' : 'false'));
  const active = options[index];
  if (active) {
    qjInput.setAttribute('aria-activedescendant', active.id);
    if (scroll) active.scrollIntoView({ block: 'nearest' });
  }
}

async function chooseQj(index) {
  const item = qjResults[index];
  if (!item) return;
  closeQj(true);
  if (item.action === 'copy-email') {
    const ok = await copyText('hello@example.com');
    toast(ok ? 'Email copied: hello@example.com' : 'Copy blocked. hello@example.com');
    return;
  }
  if (item.action === 'open-drawer') {
    if (pageName() === 'craft') {
      window.setTimeout(() => openLayer($('#brief-drawer'), null), 80);
    } else {
      window.location.href = 'craft.html#drawer';
    }
    return;
  }
  window.location.href = item.href;
}

function pageName() {
  return document.body.getAttribute('data-page') || '';
}

function openQj(opener) {
  if (!qj || qjOpen) return;
  qjOpen = true;
  qjReturnFocus = (activeLayer && activeLayer.opener) || opener || document.activeElement;
  if (activeLayer) closeLayer(true, false);
  qj.inert = false;
  qj.removeAttribute('inert');
  qj.setAttribute('aria-hidden', 'false');
  qj.classList.add('is-open');
  if (!qjWarm) {
    qj.classList.add('is-intro');
    qjWarm = true;
    window.setTimeout(() => qj.classList.remove('is-intro'), 160);
  }
  qjInput.value = '';
  qjActive = 0;
  renderQj('');
  qjInput.setAttribute('aria-expanded', 'true');
  lockScroll();
  qjInput.focus({ preventScroll: true });
}

function closeQj(returnFocus = true) {
  if (!qj || !qjOpen) return;
  qjOpen = false;
  qj.classList.remove('is-open', 'is-intro');
  qj.setAttribute('aria-hidden', 'true');
  qj.inert = true;
  qj.setAttribute('inert', '');
  qjInput.setAttribute('aria-expanded', 'false');
  unlockScroll();
  if (returnFocus && qjReturnFocus && typeof qjReturnFocus.focus === 'function') {
    qjReturnFocus.focus({ preventScroll: true });
  }
}

if (qj) {
  $$('[data-quickjump]').forEach((btn) =>
    btn.addEventListener('click', () => openQj(btn))
  );
  const qjScrim = $('[data-qj-close]', qj);
  if (qjScrim) qjScrim.addEventListener('click', () => closeQj());

  qjInput.addEventListener('input', () => {
    qjActive = 0;
    renderQj(qjInput.value);
  });

  qj.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeQj();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (qjResults.length) setQjActive((qjActive + 1) % qjResults.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (qjResults.length) setQjActive((qjActive - 1 + qjResults.length) % qjResults.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      chooseQj(qjActive);
    } else if (event.key === 'Tab') {
      trapFocus(event, qj);
    }
  });

  document.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if ((event.metaKey || event.ctrlKey) && key === 'k') {
      event.preventDefault();
      if (qjOpen) closeQj();
      else openQj(document.activeElement);
    } else if (event.key === 'Escape' && !qjOpen && activeLayer) {
      closeLayer();
    }
  });
} else {
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && activeLayer) closeLayer();
  });
}

/* ---------- Generic toast triggers + copies ---------- */
const copiedBrief = [
  'Ledger command surface: project brief',
  'A trading desk runs on the order ticket. Rebuilt as a drawer over the blotter that keeps sort order and closes on the same axis it opened.',
  'Engagement: 6 weeks, 2026. Result: order run time down 38%. Stack: React, CSS transforms.'
].join('\n');

$$('[data-toast]').forEach((el) => {
  if (el.hasAttribute('data-copy-email') || el.hasAttribute('data-copy-brief')) return;
  el.addEventListener('click', () => toast(el.getAttribute('data-toast')));
});

$$('[data-copy-email]').forEach((el) =>
  el.addEventListener('click', async () => {
    const ok = await copyText('hello@example.com');
    toast(ok ? 'Email copied: hello@example.com' : 'Copy blocked. hello@example.com');
  })
);

$$('[data-copy-brief]').forEach((el) =>
  el.addEventListener('click', async () => {
    const ok = await copyText(copiedBrief);
    toast(ok ? 'Brief copied to the clipboard' : 'Copy blocked by the browser');
  })
);

/* ---------- Studies accordion ---------- */
function openStudy(id, scroll = true) {
  const article = document.getElementById(id);
  if (!article) return;
  const toggle = article.querySelector('[data-study-toggle]');
  const panel = toggle ? document.getElementById(toggle.getAttribute('aria-controls')) : null;
  if (!toggle || !panel) return;
  toggle.setAttribute('aria-expanded', 'true');
  panel.classList.add('is-open');
  if (scroll) {
    article.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }
}

$$('[data-study-toggle]').forEach((toggle) => {
  toggle.addEventListener('click', () => {
    const panel = document.getElementById(toggle.getAttribute('aria-controls'));
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    if (panel) panel.classList.toggle('is-open', !isOpen);
    if (!isOpen) {
      const rect = toggle.getBoundingClientRect();
      if (rect.top < 60) toggle.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  });
});

if (pageName() === 'work' && window.location.hash) {
  const id = window.location.hash.slice(1);
  if (document.getElementById(id)?.querySelector('[data-study-toggle]')) {
    window.setTimeout(() => openStudy(id, false), 60);
  }
}

/* ---------- Gesture peek ---------- */
const peek = $('[data-peek]');
if (peek) {
  const card = $('[data-peek-card]', peek);
  const readout = $('[data-peek-readout]', peek);
  const stateEl = $('[data-peek-state]', peek);
  const fill = document.querySelector('[data-peek-track]');
  const actions = $('.peek-actions', peek);
  const pinBtn = $('[data-peek-action="pin"]', peek);
  const dismissBtn = $('[data-peek-action="dismiss"]', peek);
  const unpinBtn = $('[data-peek-unpin]', peek);
  const TRAVEL = 140;
  let pinned = false;
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let offset = 0;
  let pid = null;
  let axisLocked = null;

  const hideActions = () => {
    actions.setAttribute('aria-hidden', 'true');
    [pinBtn, dismissBtn].forEach((btn) => btn && btn.setAttribute('tabindex', '-1'));
  };

  const paint = (progress, label) => {
    const pct = Math.round(progress * 100);
    readout.textContent = `${pct}%`;
    fill.style.width = `${pct}%`;
    if (label) stateEl.textContent = label;
    peek.classList.toggle('is-threshold', progress >= 0.5);
  };

  const rest = (nextPinned, announce = false) => {
    const changed = nextPinned !== pinned;
    pinned = nextPinned;
    card.classList.toggle('is-pinned', pinned);
    card.style.transform = 'translateX(0px)';
    peek.classList.remove('is-threshold');
    hideActions();
    fill.style.width = '0%';
    readout.textContent = pinned ? '100%' : '0%';
    stateEl.textContent = pinned ? 'pinned' : 'drag left';
    if (announce && changed) toast(pinned ? 'Pinned · ST-14 Selene' : 'Study unpinned');
  };

  card.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    if (event.target.closest('button, a')) return;
    dragging = true;
    axisLocked = null;
    startX = event.clientX;
    startY = event.clientY;
    pid = event.pointerId;
    offset = 0;
    card.classList.add('is-dragging');
    document.body.classList.add('is-gesture');
    card.focus({ preventScroll: true });
    event.preventDefault();
    try { card.setPointerCapture(pid); } catch {}
  });

  card.addEventListener('pointermove', (event) => {
    if (!dragging || event.pointerId !== pid) return;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    if (!axisLocked) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      axisLocked = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (axisLocked === 'y') {
        dragging = false;
        card.classList.remove('is-dragging');
        document.body.classList.remove('is-gesture');
        return;
      }
    }
    if (axisLocked !== 'x') return;
    event.preventDefault();
    offset = Math.min(0, Math.max(-TRAVEL, dx));
    card.style.transform = `translateX(${offset}px)`;
    const progress = Math.min(1, Math.max(0, -offset / TRAVEL));
    paint(progress, progress >= 0.5 ? 'release to pin' : progress > 0.04 ? 'peeking' : 'drag left');
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    card.classList.remove('is-dragging');
    document.body.classList.remove('is-gesture');
    if (pid !== null) {
      try { card.releasePointerCapture(pid); } catch {}
      pid = null;
    }
    const progress = Math.min(1, Math.max(0, -offset / TRAVEL));
    if (progress >= 0.5) {
      rest(true, true);
    } else {
      rest(pinned, false);
    }
  };
  card.addEventListener('pointerup', endDrag);
  card.addEventListener('pointercancel', endDrag);
  card.addEventListener('lostpointercapture', endDrag);

  card.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      rest(true, true);
    } else if (event.key === 'ArrowRight' || event.key === 'Escape') {
      event.preventDefault();
      rest(false, true);
    }
  });

  if (pinBtn) pinBtn.addEventListener('click', () => rest(true, true));
  if (dismissBtn) dismissBtn.addEventListener('click', () => rest(false, true));
  if (unpinBtn) unpinBtn.addEventListener('click', () => rest(false, true));

  rest(false, false);
}

/* ---------- Switch + press sound ---------- */
let soundOn = false;
let audioCtx = null;

function pressTone() {
  if (!soundOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const t = audioCtx.currentTime;
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.045, t + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
    gain.connect(audioCtx.destination);

    const top = audioCtx.createOscillator();
    top.type = 'sine';
    top.frequency.setValueAtTime(920, t);
    top.frequency.exponentialRampToValueAtTime(640, t + 0.05);
    top.connect(gain);
    top.start(t);
    top.stop(t + 0.07);

    const body = audioCtx.createOscillator();
    body.type = 'triangle';
    body.frequency.setValueAtTime(240, t);
    body.connect(gain);
    body.start(t);
    body.stop(t + 0.05);
  } catch { /* audio is optional */ }
}

$$('[data-switch]').forEach((btn) => {
  btn.addEventListener('click', () => {
    soundOn = btn.getAttribute('aria-checked') !== 'true';
    btn.setAttribute('aria-checked', String(soundOn));
    if (soundOn) pressTone();
    toast(soundOn ? 'Press sound on' : 'Press sound off');
  });
});

document.addEventListener(
  'click',
  (event) => {
    if (!soundOn) return;
    if (event.target.closest('.press, .peek-action, .seg-btn, .drawer-foot .btn')) pressTone();
  },
  true
);

/* ---------- Contact form (client-side demonstration) ---------- */
const form = $('[data-form]');
if (form) {
  const success = $('[data-form-success]');
  const successTitle = $('[data-success-title]');
  const successBody = $('[data-success-body]');

  const setError = (name, message) => {
    const field = form.querySelector(`[name="${name}"]`);
    const error = form.querySelector(`[data-error-for="${name}"]`);
    if (!field || !error) return;
    error.textContent = message || '';
    field.closest('.field').classList.toggle('has-error', Boolean(message));
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
  };

  const validate = () => {
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    let firstBad = null;
    setError('name', '');
    setError('email', '');
    setError('message', '');

    if (name.length < 2) {
      setError('name', 'A name, or what you would like to be called.');
      firstBad = firstBad || form.name;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError('email', 'An address we can reply to.');
      firstBad = firstBad || form.email;
    }
    if (message.length < 10) {
      setError('message', 'One sentence about the surface and the deadline.');
      firstBad = firstBad || form.message;
    }
    if (firstBad) {
      firstBad.focus();
      return null;
    }
    return { name, email, message, type: form.type.value };
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = validate();
    if (!data) {
      toast('Check the marked fields');
      return;
    }
    form.hidden = true;
    success.hidden = false;
    successTitle.textContent = `Thanks, ${data.name.split(' ')[0]}.`;
    successBody.textContent =
      `Your note is ready. This demo has no backend, so nothing was sent. Wire the form to your endpoint and replies would reach ${data.email} within two working days.`;
    success.focus({ preventScroll: true });
    toast('Inquiry captured · demo only, nothing sent');
  });

  ['name', 'email', 'message'].forEach((field) => {
    const input = form.querySelector(`[name="${field}"]`);
    if (!input) return;
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true' && input.value.trim().length > 1) {
        setError(field, '');
      }
    });
  });

  const resetBtn = $('[data-form-reset]');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      success.hidden = true;
      form.hidden = false;
      form.name.focus({ preventScroll: true });
    });
  }
}

/* ---------- Header state + reveal + rail ---------- */
const head = $('[data-head]');
if (head) {
  const onScroll = () => head.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

if ('IntersectionObserver' in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
  );
  $$('.reveal').forEach((el) => revealObserver.observe(el));
} else {
  $$('.reveal').forEach((el) => el.classList.add('in'));
}

const railLinks = $$('[data-rail-link]');
if (railLinks.length && 'IntersectionObserver' in window) {
  const map = new Map();
  railLinks.forEach((link) => {
    const id = link.getAttribute('href').slice(1);
    const section = document.getElementById(id);
    if (section) map.set(section, link);
  });
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          railLinks.forEach((l) => l.classList.remove('is-active'));
          const link = map.get(entry.target);
          if (link) link.classList.add('is-active');
        }
      });
    },
    { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
  );
  map.forEach((_, section) => spy.observe(section));
}

/* ---------- Hero spring field ---------- */
const field = $('[data-hero-field]');
if (field) {
  const ctx = field.getContext('2d');
  const hero = field.closest('.hero');
  let width = 0;
  let height = 0;
  let dpr = 1;
  let mx = 0.76;
  let my = 0.3;
  let x = mx;
  let y = my;
  let vx = 0;
  let vy = 0;
  let last = performance.now();
  let interacted = false;
  let visible = true;
  const trail = [];

  const resize = () => {
    const rect = hero.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    field.width = Math.round(width * dpr);
    field.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const drawGrid = () => {
    ctx.clearRect(0, 0, width, height);
    const step = width < 700 ? 30 : 32;
    ctx.fillStyle = 'rgba(255,255,255,0.09)';
    for (let gx = step; gx < width; gx += step) {
      for (let gy = step; gy < height; gy += step) {
        ctx.fillRect(gx, gy, 1, 1);
      }
    }
    // Faint axis rules anchor the field to the layout.
    ctx.strokeStyle = 'rgba(255,255,255,0.035)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, height * 0.5);
    ctx.lineTo(width, height * 0.5);
    ctx.stroke();
  };

  const frame = (now) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;

    if (!interacted && !reduceMotion) {
      const t = now / 1000;
      mx = 0.76 + 0.07 * Math.sin(t * 0.32);
      my = 0.32 + 0.06 * Math.cos(t * 0.24);
    }

    const tx = mx * width;
    const ty = my * height;
    const steps = 4;
    for (let i = 0; i < steps; i++) {
      const h = dt / steps;
      const k = 90;
      const damp = 16;
      vx += (-k * (x * width - tx) / Math.max(width, 1) - damp * vx) * h;
      vy += (-k * (y * height - ty) / Math.max(height, 1) - damp * vy) * h;
      x += vx * h;
      y += vy * h;
    }

    const px = x * width;
    const py = y * height;

    if (visible) {
      drawGrid();

      trail.push([px, py]);
      if (trail.length > 40) trail.shift();

      if (trail.length > 2) {
        ctx.beginPath();
        trail.forEach(([tx2, ty2], i) => {
          if (i === 0) ctx.moveTo(tx2, ty2);
          else ctx.lineTo(tx2, ty2);
        });
        ctx.strokeStyle = 'rgba(255,106,61,0.16)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(px, py, 15, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,106,61,0.34)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // A wider field around the mark, faint enough to sit under the type.
      ctx.strokeStyle = 'rgba(255,255,255,0.045)';
      ctx.beginPath();
      ctx.arc(px, py, 72, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(px, py, 146, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.moveTo(px + Math.cos(a) * 146, py + Math.sin(a) * 146);
        ctx.lineTo(px + Math.cos(a) * 153, py + Math.sin(a) * 153);
      }
      ctx.strokeStyle = 'rgba(255,255,255,0.07)';
      ctx.stroke();

      // Reticle ticks, so the mark reads as a pointer and not a control.
      ctx.strokeStyle = 'rgba(255,106,61,0.42)';
      ctx.beginPath();
      ctx.moveTo(px - 23, py); ctx.lineTo(px - 19, py);
      ctx.moveTo(px + 19, py); ctx.lineTo(px + 23, py);
      ctx.moveTo(px, py - 23); ctx.lineTo(px, py - 19);
      ctx.moveTo(px, py + 19); ctx.lineTo(px, py + 23);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(px, py, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ff6a3d';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(tx, ty, 1.4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.4)';
      ctx.fill();
    }

    requestAnimationFrame(frame);
  };

  resize();
  x = 0.76;
  y = 0.3;
  hero.addEventListener('pointermove', (event) => {
    const rect = hero.getBoundingClientRect();
    mx = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    my = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    interacted = true;
  });
  hero.addEventListener('pointerleave', () => { interacted = false; });
  window.addEventListener('resize', resize);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(
      (entries) => entries.forEach((e) => { visible = e.isIntersecting; }),
      { threshold: 0 }
    ).observe(hero);
  }
  requestAnimationFrame(frame);
}

/* ---------- Instrumentation for automated checks ---------- */
window.__meridian = {
  get overlays() {
    return {
      drawer: activeLayer ? activeLayer.el.id : null,
      quickjump: qjOpen
    };
  },
  toastCount: () => $$('.toast', toastHost || document).length,
  openQj: () => openQj(document.activeElement),
  closeQj,
  openDrawer: (id) => openLayer(document.getElementById(id), null)
};
