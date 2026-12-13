/* Hollyhollow — shared chrome: header, drawer, sound switch, letter form,
   calendar downloads and small courtesies. */

import { Sound } from './sound.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ---------- header ---------- */

const head = $('.site-head');
if (head) {
  const onScroll = () => head.setAttribute('data-stuck', window.scrollY > 24 ? 'true' : 'false');
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---------- drawer ---------- */

const drawer = $('.drawer');
const menuBtn = $('.menu-btn');
if (drawer && menuBtn) {
  let lastFocus = null;
  const setOpen = (open) => {
    drawer.setAttribute('data-open', open ? 'true' : 'false');
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) {
      lastFocus = document.activeElement;
      const first = drawer.querySelector('a, button');
      if (first) window.setTimeout(() => first.focus(), 120);
    } else if (lastFocus && lastFocus.focus) {
      lastFocus.focus();
    }
  };
  setOpen(false);
  menuBtn.addEventListener('click', () => {
    setOpen(drawer.getAttribute('data-open') !== 'true');
    Sound.unlock();
  });
  $$('.drawer a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.getAttribute('data-open') === 'true') setOpen(false);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1060 && drawer.getAttribute('data-open') === 'true') setOpen(false);
  });
}

/* ---------- sound switch ---------- */

function paintSound() {
  const isOn = Sound.on;
  $$('[data-sound]').forEach((btn) => {
    btn.setAttribute('aria-pressed', isOn ? 'true' : 'false');
    btn.setAttribute('aria-label', isOn ? 'Turn village sound off' : 'Turn village sound on');
    const label = $('[data-sound-label]', btn);
    if (label) label.textContent = isOn ? 'Sound on' : 'Sound off';
  });
  document.documentElement.setAttribute('data-sound-state', isOn ? 'on' : 'off');
}
paintSound();
window.addEventListener('hh:sound', paintSound);
$$('button[data-sound]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const next = Sound.toggle();
    if (next) Sound.bell(Sound.notes.C5 * 1.5, 0, 1.4, 0.45);
    paintSound();
  });
});

/* any first gesture lets the browser unlock the audio context */
['pointerdown', 'keydown'].forEach((type) => {
  window.addEventListener(type, () => Sound.unlock(), { once: false, passive: true });
});

/* ---------- reveal on scroll ---------- */

const revealEls = $$('[data-reveal]');
if (revealEls.length) {
  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('is-in');
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    revealEls.forEach((el) => io.observe(el));
  }
}

/* ---------- letter form ---------- */

$$('.letter-form').forEach((form) => {
  const input = $('input[type="email"]', form);
  const msg = $('.form-msg', form);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!input) return;
    const v = input.value.trim();
    const ok = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v);
    input.setAttribute('aria-invalid', ok ? 'false' : 'true');
    if (msg) {
      msg.setAttribute('data-error', ok ? 'false' : 'true');
      msg.textContent = ok
        ? 'You are on the list. The first lantern letter leaves on the 1st.'
        : 'That address looks unfinished — one more look?';
    }
    if (ok) {
      input.value = '';
      Sound.chime([0, 7, 12], Sound.notes.C5, 0.09, 0.4);
    } else {
      input.focus();
    }
  });
});

/* ---------- calendar files ---------- */

function stamp(date) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

$$('[data-ics]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const raw = btn.getAttribute('data-date'); // 2026-12-12T16:00
    const title = btn.getAttribute('data-title') || 'Hollyhollow';
    const place = btn.getAttribute('data-place') || 'Hollyhollow Green';
    const mins = Number(btn.getAttribute('data-dur') || 120);
    const start = new Date(raw);
    if (Number.isNaN(start.getTime())) return;
    const end = new Date(start.getTime() + mins * 60000);
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Hollyhollow//Village Programme//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:hh-${start.getTime()}@hollyhollow.example`,
      `DTSTAMP:${stamp(new Date())}`,
      `DTSTART:${stamp(start)}`,
      `DTEND:${stamp(end)}`,
      `SUMMARY:${title} — Hollyhollow`,
      `LOCATION:${place}`,
      'DESCRIPTION:From the Hollyhollow winter programme. Dress for the cold; the green is lit until nine.',
      'END:VEVENT',
      'END:VCALENDAR'
    ];
    const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `hollyhollow-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    Sound.bell(Sound.notes.E5, 0, 1.2, 0.4);
    if (btn.tagName === 'BUTTON') {
      const prev = btn.textContent;
      btn.textContent = 'Saved to your calendar';
      window.setTimeout(() => { btn.textContent = prev; }, 2400);
    }
  });
});

/* ---------- opening hours, today ---------- */

const today = new Date().getDay();
$$('.hours [data-day]').forEach((row) => {
  if (Number(row.getAttribute('data-day')) === today) row.classList.add('is-today');
});

/* ---------- accordions ---------- */

$$('.acc-trigger').forEach((trigger) => {
  const panel = trigger.nextElementSibling;
  if (!panel) return;
  trigger.addEventListener('click', () => {
    const open = trigger.getAttribute('aria-expanded') === 'true';
    trigger.setAttribute('aria-expanded', open ? 'false' : 'true');
    if (open) {
      panel.style.height = panel.scrollHeight + 'px';
      requestAnimationFrame(() => { panel.style.height = '0px'; });
    } else {
      panel.style.height = panel.scrollHeight + 'px';
      window.setTimeout(() => {
        if (trigger.getAttribute('aria-expanded') === 'true') panel.style.height = 'auto';
      }, 460);
    }
    Sound.click();
  });
});

/* ---------- footer year ---------- */

$$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
