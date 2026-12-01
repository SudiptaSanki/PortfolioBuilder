/* Kairo & Vale — shared behaviour: chrome, menu, modal, sound, forms, motion. */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const state = {
  ready: false,
  menu: { isOpen: () => document.body.classList.contains('menu-open'), lastTrigger: null },
  sound: { enabled: false, context: null, toggle: null },
  forms: { sent: 0, invalid: 0 },
  modal: null,
  monolith: null,
};

/* ---------- scroll subscribers ---------- */

const scrollFns = [];
function onFrame(fn) {
  scrollFns.push(fn);
}
let lastScroll = -1;
function tickScroll() {
  const y = window.scrollY || window.pageYOffset || 0;
  if (Math.abs(y - lastScroll) > 0.4) {
    lastScroll = y;
    scrollFns.forEach((fn) => {
      try {
        fn(y);
      } catch (e) {
        /* keep the frame alive */
      }
    });
  }
  requestAnimationFrame(tickScroll);
}

/* ---------- reveal ---------- */

document.documentElement.classList.add('reveal-armed');
const revealEls = $$('[data-reveal], .line-mask');
if ('IntersectionObserver' in window && !reduceMotion) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -4% 0px' }
  );
  revealEls.forEach((el) => io.observe(el));
  // anything already inside the first viewport reveals on the next beat
  setTimeout(() => {
    revealEls.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92) el.classList.add('is-in');
    });
  }, 80);
} else {
  revealEls.forEach((el) => el.classList.add('is-in'));
}
// safety net: nothing stays invisible
setTimeout(() => revealEls.forEach((el) => el.classList.add('is-in')), 3200);

/* ---------- header ---------- */

const head = $('.site-head');
function headerState(y) {
  if (head) head.classList.toggle('is-stuck', y > 20);
}
onFrame(headerState);
window.addEventListener('scroll', () => headerState(window.scrollY || 0), { passive: true });
headerState(window.scrollY || 0);

/* ---------- overlay menu ---------- */

const menu = $('#overlayMenu');
const menuTriggers = $$('[data-menu-trigger]');
const menuClose = $('[data-menu-close]');

if (menu) {
  const links = $$('.menu-link', menu);
  const previews = $$('.menu-preview .pv', menu);
  const showPreview = (key) => {
    previews.forEach((p) => p.classList.toggle('is-on', p.dataset.for === key));
    const empty = $('.menu-preview .empty', menu);
    if (empty) empty.style.opacity = previews.some((p) => p.classList.contains('is-on')) ? '0' : '1';
  };

  links.forEach((link, i) => {
    link.style.setProperty('--d', `${0.04 + i * 0.055}s`);
    link.addEventListener('mouseenter', () => showPreview(link.dataset.key));
    link.addEventListener('focus', () => showPreview(link.dataset.key));
  });

  const openMenu = () => {
    state.menu.lastTrigger = document.activeElement;
    document.body.classList.add('menu-open', 'is-locked');
    menu.setAttribute('aria-hidden', 'false');
    menuTriggers.forEach((b) => b.setAttribute('aria-expanded', 'true'));
    const first = $('.menu-link', menu);
    if (first) setTimeout(() => first.focus({ preventScroll: true }), 340);
  };

  const closeMenu = () => {
    document.body.classList.remove('menu-open', 'is-locked');
    menu.setAttribute('aria-hidden', 'true');
    menuTriggers.forEach((b) => b.setAttribute('aria-expanded', 'false'));
    showPreview('');
    if (state.modal && state.modal.isOpen()) return;
    const t = state.menu.lastTrigger;
    if (t && t.focus) t.focus({ preventScroll: true });
  };

  state.menu.open = openMenu;
  state.menu.close = closeMenu;

  menuTriggers.forEach((b) =>
    b.addEventListener('click', () => {
      if (state.menu.isOpen()) closeMenu();
      else openMenu();
    })
  );
  if (menuClose) menuClose.addEventListener('click', closeMenu);
  menu.addEventListener('click', (e) => {
    if (e.target === menu || e.target.classList.contains('menu-scrim')) closeMenu();
  });

  // leaving the overlay via a link shouldn't keep the page locked
  $$('.menu-link, .menu-foot a', menu).forEach((a) =>
    a.addEventListener('click', () => {
      document.body.classList.remove('menu-open', 'is-locked');
    })
  );

  document.addEventListener('keydown', (e) => {
    if (!state.menu.isOpen()) return;
    if (e.key === 'Escape') {
      closeMenu();
      return;
    }
    if (e.key !== 'Tab') return;
    const focusables = $$('a[href], button:not([disabled])', menu).filter(
      (el) => el.offsetParent !== null && el.getAttribute('tabindex') !== '-1'
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
}

/* ---------- ambient sound ---------- */

const soundBtn = $('.sound-btn');

function buildAmbient(ctx) {
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  filter.Q.value = 0.8;
  filter.connect(master);

  const freqs = [55, 82.41, 110];
  const oscs = freqs.map((f, i) => {
    const osc = ctx.createOscillator();
    osc.type = i === 2 ? 'triangle' : 'sine';
    osc.frequency.value = f;
    osc.detune.value = i * 4 - 4;
    const g = ctx.createGain();
    g.gain.value = [0.28, 0.14, 0.07][i];
    osc.connect(g).connect(filter);
    osc.start();
    return osc;
  });

  // slow air: filtered noise, barely there
  const len = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02;
    data[i] = last * 3.2;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  noise.loop = true;
  const nGain = ctx.createGain();
  nGain.gain.value = 0.05;
  const nFilter = ctx.createBiquadFilter();
  nFilter.type = 'bandpass';
  nFilter.frequency.value = 700;
  nFilter.Q.value = 0.5;
  noise.connect(nFilter).connect(nGain).connect(master);
  noise.start();

  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.07;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 140;
  lfo.connect(lfoGain).connect(filter.frequency);
  lfo.start();

  return { master, oscs };
}

if (soundBtn) {
  let ambient = null;
  const label = $('.sound-label', soundBtn);

  const setPressed = (on) => {
    state.sound.enabled = on;
    soundBtn.setAttribute('aria-pressed', String(on));
    soundBtn.setAttribute('aria-label', on ? 'Turn ambient sound off' : 'Turn ambient sound on');
    if (label) label.textContent = on ? 'SOUND ON' : 'SOUND OFF';
  };

  const toggle = async () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    if (!state.sound.context) {
      state.sound.context = new AudioCtx();
      ambient = buildAmbient(state.sound.context);
    }
    const ctx = state.sound.context;
    if (ctx.state === 'suspended') await ctx.resume().catch(() => {});
    const now = ctx.currentTime;
    const on = !state.sound.enabled;
    ambient.master.gain.cancelScheduledValues(now);
    ambient.master.gain.setValueAtTime(ambient.master.gain.value, now);
    ambient.master.gain.linearRampToValueAtTime(on ? 0.085 : 0, now + (on ? 1.4 : 0.6));
    setPressed(on);
    return on;
  };

  state.sound.toggle = toggle;
  soundBtn.addEventListener('click', () => toggle());
  setPressed(false);
}

/* ---------- custom cursor + magnetic ---------- */

const cursor = $('.cursor');
const cursorDot = $('.cursor-dot');

if (finePointer && cursor && cursorDot && !reduceMotion) {
  document.body.classList.add('has-cursor');
  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let cx = mx;
  let cy = my;
  let seen = false;

  window.addEventListener(
    'pointermove',
    (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!seen) {
        seen = true;
        cx = mx;
        cy = my;
      }
      const labelEl = e.target.closest('[data-cursor]');
      if (labelEl) {
        cursor.classList.add('is-label');
        const text = $('.cursor-text', cursor);
        if (text) text.textContent = labelEl.dataset.cursor;
      } else {
        cursor.classList.remove('is-label');
      }
    },
    { passive: true }
  );

  const loop = () => {
    cx += (mx - cx) * 0.18;
    cy += (my - cy) * 0.18;
    const size = cursor.classList.contains('is-label') ? 74 : 40;
    cursor.style.transform = `translate(${cx - size / 2}px, ${cy - size / 2}px)`;
    cursor.style.width = `${size}px`;
    cursor.style.height = `${size}px`;
    cursorDot.style.transform = `translate(${mx - 2.5}px, ${my - 2.5}px)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  $$('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const py = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      el.style.transform = `translate(${px * 6}px, ${py * 4}px)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  });

  document.addEventListener('mouseleave', () => document.body.classList.remove('has-cursor'));
  document.addEventListener('mouseenter', () => document.body.classList.add('has-cursor'));
}

/* ---------- modal ---------- */

const modalEl = $('#siteModal');
let lastFocused = null;

function openModal(html, opts = {}) {
  if (!modalEl) return;
  lastFocused = document.activeElement;
  const body = $('#modalBody', modalEl);
  if (body && html != null) body.innerHTML = html;
  modalEl.classList.add('is-open');
  modalEl.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open', 'is-locked');
  const modalTitle = $('#modalTitle', modalEl);
  const modalSub = $('#modalSub', modalEl);
  if (modalTitle) {
    if (opts.title) modalTitle.textContent = opts.title;
    modalTitle.style.display = opts.hideHead ? 'none' : '';
  }
  if (modalSub) {
    if (opts.sub) modalSub.textContent = opts.sub;
    modalSub.style.display = opts.hideHead ? 'none' : '';
  }
  const title = $('#modalTitle', modalEl);
  if (title && opts.labelledBy === false) title.removeAttribute('id');
  const focusTarget = $('[data-autofocus]', modalEl) || $('.modal-close', modalEl);
  if (focusTarget) setTimeout(() => focusTarget.focus({ preventScroll: true }), 80);
}

function closeModal() {
  if (!modalEl) return;
  modalEl.classList.remove('is-open');
  modalEl.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open', 'is-locked');
  if (lastFocused && lastFocused.focus) lastFocused.focus({ preventScroll: true });
}

state.modal = { open: openModal, close: closeModal, isOpen: () => !!modalEl && modalEl.classList.contains('is-open') };

if (modalEl) {
  modalEl.addEventListener('click', (e) => {
    if (e.target === modalEl || e.target.classList.contains('modal-backdrop') || e.target.closest('.modal-close')) {
      closeModal();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (!state.modal.isOpen()) return;
    if (e.key === 'Escape') {
      closeModal();
      return;
    }
    if (e.key !== 'Tab') return;
    const focusables = $$(
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
      modalEl
    ).filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
}

/* ---------- brief forms ---------- */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

function fieldOf(input) {
  return input.closest('.field') || input.closest('.budget-set');
}

function setError(input, message) {
  const field = fieldOf(input);
  if (!field) return;
  field.classList.add('has-error');
  input.setAttribute('aria-invalid', 'true');
  const err = $('.err', field);
  if (err) err.textContent = message;
}

function clearError(input) {
  const field = fieldOf(input);
  if (!field) return;
  field.classList.remove('has-error');
  input.removeAttribute('aria-invalid');
}

function validateInput(input) {
  const value = (input.value || '').trim();
  if (input.type === 'email') {
    if (!value) return 'Enter an email address so we can reply.';
    if (!EMAIL_RE.test(value)) return 'That email address looks incomplete.';
    return '';
  }
  if (input.tagName === 'TEXTAREA') {
    if (value.length < 10) return 'A sentence or two is enough, ten characters minimum.';
    return '';
  }
  if (input.tagName === 'SELECT') {
    if (!value) return 'Pick the closest option.';
    return '';
  }
  if (input.type === 'radio') {
    const group = input.name;
    const checked = $(`input[name="${group}"]:checked`, input.form);
    if (!checked) return 'Choose a range.';
    return '';
  }
  if (!value) return 'This one is needed.';
  if (value.length < 2) return 'A little more detail, please.';
  return '';
}

function initForm(form) {
  if (!form || form.dataset.bound === 'true') return;
  form.dataset.bound = 'true';
  const success = form.parentElement.querySelector('[data-form-success]');
  const submit = $('[type="submit"]', form);

  const inputs = $$('input, textarea, select', form).filter(
    (el) => el.type !== 'hidden' && el.type !== 'submit' && el.type !== 'button'
  );

  inputs.forEach((input) => {
    input.addEventListener('input', () => {
      if (fieldOf(input)?.classList.contains('has-error')) {
        if (!validateInput(input)) clearError(input);
      }
    });
    input.addEventListener('blur', () => {
      if (input.value.trim() && validateInput(input)) setError(input, validateInput(input));
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let firstBad = null;
    const checkedNames = new Set();
    inputs.forEach((input) => {
      if (!input.required) return;
      if (input.type === 'radio') {
        if (checkedNames.has(input.name)) return;
        checkedNames.add(input.name);
      }
      const message = validateInput(input);
      if (message) {
        setError(input, message);
        if (!firstBad) firstBad = input;
      } else if (input.type !== 'radio') {
        clearError(input);
      }
    });

    if (firstBad) {
      state.forms.invalid += 1;
      if (firstBad.type === 'radio') {
        const firstRadio = $(`input[name="${firstBad.name}"]`, form);
        (firstRadio || firstBad).focus({ preventScroll: false });
      } else {
        firstBad.focus({ preventScroll: false });
      }
      return;
    }

    if (submit) {
      submit.disabled = true;
      submit.dataset.label = submit.textContent;
      submit.textContent = 'Sending…';
    }

    setTimeout(() => {
      state.forms.sent += 1;
      form.classList.add('is-sent');
      if (success) {
        success.classList.add('is-on');
        const heading = $('h3', success);
        if (heading) heading.focus?.();
      }
      if (submit) {
        submit.disabled = false;
        submit.textContent = submit.dataset.label || 'Send';
      }
      form.reset();
      form.dispatchEvent(new CustomEvent('kv:sent', { bubbles: true }));
    }, 650);
  });
}

function briefMarkup() {
  return `
    <form data-brief novalidate>
      <div class="form-grid">
        <div class="field">
          <label for="m-name">Your name</label>
          <input class="input" id="m-name" name="name" type="text" autocomplete="name" required placeholder="Alex Moreau">
          <span class="err"></span>
        </div>
        <div class="field">
          <label for="m-email">Email</label>
          <input class="input" id="m-email" name="email" type="email" autocomplete="email" required placeholder="hello@example.com">
          <span class="err"></span>
        </div>
      </div>
      <div class="form-grid">
        <div class="field">
          <label for="m-company">Company</label>
          <input class="input" id="m-company" name="company" type="text" autocomplete="organization" placeholder="Optional">
          <span class="err"></span>
        </div>
        <div class="field">
          <label for="m-type">What do you need</label>
          <select class="select" id="m-type" name="type" required>
            <option value="">Choose one</option>
            <option>Brand system</option>
            <option>Product and interface</option>
            <option>Website</option>
            <option>Spatial and retail</option>
            <option>Something else</option>
          </select>
          <span class="err"></span>
        </div>
      </div>
      <div class="field">
        <label for="m-budget">Budget</label>
        <select class="select" id="m-budget" name="budget" required>
          <option value="">Choose a range</option>
          <option>Under $25k</option>
          <option>$25k – $60k</option>
          <option>$60k – $120k</option>
          <option>Above $120k</option>
        </select>
        <span class="err"></span>
      </div>
      <div class="field">
        <label for="m-msg">The short version</label>
        <textarea class="textarea" id="m-msg" name="message" required placeholder="What you're building, who it's for, and when it needs to exist."></textarea>
        <span class="err"></span>
      </div>
      <div class="form-actions">
        <span class="mono" style="color:var(--dim-2)">We reply within two working days.</span>
        <button class="btn-solid" type="submit">Send the brief <span class="arrow">↗</span></button>
      </div>
      <p class="form-note">This demo form validates and confirms in the page. Nothing is sent to a server.</p>
    </form>
    <div class="form-success" data-form-success tabindex="-1">
      <div class="tick" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 9.5l4 4 8-9" stroke="currentColor" stroke-width="1.4"/></svg>
      </div>
      <h3 tabindex="-1">Brief received.</h3>
      <p>Thanks. A producer reads every note that comes in, and you'll hear back within two working days at the address you left.</p>
      <button class="pill pill--ghost" type="button" style="margin-top:22px" data-close-modal>Close</button>
    </div>`;
}

$$('[data-open-brief]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    if (state.menu.isOpen()) document.body.classList.remove('menu-open', 'is-locked');
    openModal(briefMarkup(), {
      title: 'Start a project',
      sub: 'Tell us what you\'re making. A producer reads every note and replies within two working days.',
    });
    const form = $('[data-brief]', modalEl);
    initForm(form);
    const first = $('#m-name', modalEl);
    if (first) setTimeout(() => first.focus({ preventScroll: true }), 120);
  });
});

document.addEventListener('click', (e) => {
  if (e.target.closest('[data-close-modal]')) closeModal();
  const reset = e.target.closest('[data-reset-form]');
  if (reset) {
    const shell = reset.closest('.brief-form') || document;
    const form = shell.querySelector('form[data-brief]');
    const success = shell.querySelector('[data-form-success]');
    if (form) form.classList.remove('is-sent');
    if (success) success.classList.remove('is-on');
    const first = form && form.querySelector('input, select, textarea');
    if (first) first.focus({ preventScroll: true });
  }
});

$$('form[data-brief]').forEach(initForm);

/* ---------- marquee ---------- */

$$('[data-marquee] .marquee-track').forEach((track) => {
  if (track.dataset.cloned === 'true') return;
  track.innerHTML = track.innerHTML + track.innerHTML;
  track.dataset.cloned = 'true';
});

/* ---------- counters ---------- */

$$('[data-count]').forEach((el) => {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  if (Number.isNaN(target)) return;
  if (reduceMotion) {
    el.textContent = `${target}${suffix}`;
    return;
  }
  let done = false;
  const run = () => {
    if (done) return;
    done = true;
    const start = performance.now();
    const dur = 1500;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => en.isIntersecting && run()), {
      threshold: 0.4,
    });
    io.observe(el);
  } else run();
});

/* ---------- clocks, year ---------- */

$$('[data-current-year]').forEach((el) => (el.textContent = String(new Date().getFullYear())));

function paintClocks() {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const fmt = (offset) => {
    const d = new Date(utc + offset * 3600000);
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };
  $$('[data-clock]').forEach((el) => {
    el.textContent = fmt(Number(el.dataset.clock));
  });
}
paintClocks();
setInterval(paintClocks, 30000);

/* ---------- generic project sheet ---------- */

function openProject(data) {
  const tags = (data.tags || '').split('|').filter(Boolean);
  openModal(`
    <div class="proj-sheet">
      <div class="sheet-art">${data.art || ''}</div>
      <div class="tag-row sheet-tags">${tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
      <h3 id="projectSheetTitle">${data.title}</h3>
      <p>${data.body}</p>
      <p>${data.body2 || ''}</p>
      <dl>
        <div><dt>Client</dt><dd>${data.client}</dd></div>
        <div><dt>Year</dt><dd>${data.year}</dd></div>
        <div><dt>Scope</dt><dd>${data.scope}</dd></div>
        <div><dt>Team</dt><dd>${data.team}</dd></div>
      </dl>
    </div>
  `, { hideHead: true, title: data.title });
}

state.openProject = openProject;

/* ---------- boot ---------- */

requestAnimationFrame(tickScroll);
document.documentElement.classList.add('js-ready');
state.ready = true;
window.KAIRO = state;
