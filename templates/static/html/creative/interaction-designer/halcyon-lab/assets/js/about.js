/* About — portrait, portal preview, inquiry validation. */
import { initSite, reduceMotion } from './site.js';
import { PROJECTS, paintScene, fitCanvas } from './art.js';
import { initEyes } from './eyes.js';

initSite();
initEyes();

/* ---------- Portrait illustration (eyes are DOM, everything else canvas) ---------- */
function drawPortrait() {
  const canvas = document.querySelector('[data-portrait-canvas]');
  if (!canvas) return;
  const { ctx, w, h } = fitCanvas(canvas, 1.7);
  ctx.fillStyle = '#0b1017';
  ctx.fillRect(0, 0, w, h);

  // faint contour background
  ctx.strokeStyle = 'rgba(45,212,191,0.16)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.42, w * (0.3 + i * 0.09), 0, Math.PI * 2);
    ctx.stroke();
  }

  const cx = w * 0.5;
  const headCy = h * 0.47;
  const headRx = w * 0.29;
  const headRy = h * 0.30;

  // shoulders
  ctx.fillStyle = '#141d27';
  ctx.beginPath();
  ctx.moveTo(w * 0.04, h);
  ctx.bezierCurveTo(w * 0.12, h * 0.79, w * 0.28, h * 0.74, w * 0.36, h * 0.72);
  ctx.lineTo(w * 0.64, h * 0.72);
  ctx.bezierCurveTo(w * 0.74, h * 0.75, w * 0.9, h * 0.8, w * 0.96, h);
  ctx.closePath();
  ctx.fill();

  // collar accent
  ctx.strokeStyle = '#14b8a6';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w * 0.38, h * 0.75);
  ctx.lineTo(cx, h * 0.86);
  ctx.lineTo(w * 0.62, h * 0.75);
  ctx.stroke();

  // neck
  ctx.fillStyle = '#9fb4c4';
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.1, h * 0.62);
  ctx.lineTo(cx + w * 0.1, h * 0.62);
  ctx.lineTo(cx + w * 0.12, h * 0.76);
  ctx.lineTo(cx - w * 0.12, h * 0.76);
  ctx.closePath();
  ctx.fill();

  // head
  const grad = ctx.createLinearGradient(cx - headRx, 0, cx + headRx, 0);
  grad.addColorStop(0, '#c3d3de');
  grad.addColorStop(0.55, '#b2c4d2');
  grad.addColorStop(1, '#8ea6b7');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(cx, headCy, headRx, headRy, 0, 0, Math.PI * 2);
  ctx.fill();

  // hair mass
  ctx.fillStyle = '#1b2733';
  ctx.beginPath();
  ctx.moveTo(cx - headRx * 1.06, headCy - headRy * 0.1);
  ctx.bezierCurveTo(cx - headRx * 1.2, headCy - headRy * 0.95, cx + headRx * 0.2, headCy - headRy * 1.35, cx + headRx * 0.92, headCy - headRy * 0.72);
  ctx.bezierCurveTo(cx + headRx * 1.18, headCy - headRy * 0.4, cx + headRx * 1.06, headCy + headRy * 0.2, cx + headRx * 1.0, headCy + headRy * 0.05);
  ctx.bezierCurveTo(cx + headRx * 0.92, headCy - headRy * 0.42, cx + headRx * 0.3, headCy - headRy * 0.85, cx - headRx * 0.2, headCy - headRy * 0.62);
  ctx.bezierCurveTo(cx - headRx * 0.6, headCy - headRy * 0.45, cx - headRx * 0.9, headCy - headRy * 0.15, cx - headRx * 1.06, headCy - headRy * 0.1);
  ctx.fill();

  // side strand
  ctx.beginPath();
  ctx.moveTo(cx - headRx * 1.02, headCy - headRy * 0.4);
  ctx.bezierCurveTo(cx - headRx * 1.25, headCy, cx - headRx * 1.12, headCy + headRy * 0.5, cx - headRx * 0.92, headCy + headRy * 0.72);
  ctx.bezierCurveTo(cx - headRx * 0.86, headCy + headRy * 0.2, cx - headRx * 0.9, headCy - headRy * 0.1, cx - headRx * 0.82, headCy - headRy * 0.4);
  ctx.fill();

  // brows above the DOM eyes
  ctx.strokeStyle = '#22303d';
  ctx.lineWidth = Math.max(2, w * 0.008);
  ctx.lineCap = 'round';
  const eyeY = h * 0.40;
  const gap = w * 0.075;
  ctx.beginPath();
  ctx.moveTo(cx - gap - w * 0.055, eyeY - h * 0.045);
  ctx.quadraticCurveTo(cx - gap, eyeY - h * 0.058, cx - gap + w * 0.05, eyeY - h * 0.042);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx + gap - w * 0.05, eyeY - h * 0.042);
  ctx.quadraticCurveTo(cx + gap, eyeY - h * 0.058, cx + gap + w * 0.055, eyeY - h * 0.045);
  ctx.stroke();

  // nose
  ctx.strokeStyle = 'rgba(88,108,124,0.8)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(cx + w * 0.01, eyeY + h * 0.03);
  ctx.quadraticCurveTo(cx + w * 0.035, eyeY + h * 0.115, cx - w * 0.005, eyeY + h * 0.13);
  ctx.stroke();

  // mouth
  ctx.strokeStyle = '#6f5a62';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.055, eyeY + h * 0.19);
  ctx.quadraticCurveTo(cx, eyeY + h * 0.205, cx + w * 0.055, eyeY + h * 0.186);
  ctx.stroke();

  // teal rim light on the right edge
  ctx.strokeStyle = 'rgba(45,212,191,0.65)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(cx + 2, headCy, headRx, headRy, 0, -1.2, 0.9);
  ctx.stroke();

  // earring
  ctx.fillStyle = '#a3e635';
  ctx.beginPath();
  ctx.arc(cx - headRx * 0.96, headCy + headRy * 0.42, Math.max(2.4, w * 0.008), 0, Math.PI * 2);
  ctx.fill();

  // print grain
  let seed = 7;
  for (let i = 0; i < 120; i++) {
    seed = (seed * 16807) % 2147483647;
    const x = (seed / 2147483647) * w;
    seed = (seed * 16807) % 2147483647;
    const y = (seed / 2147483647) * h;
    ctx.fillStyle = 'rgba(238,242,246,0.1)';
    ctx.fillRect(x, y, 1, 1);
  }
}

/* ---------- Console preview + modal ---------- */
function paintConsole(canvas) {
  if (!canvas) return;
  canvas.width = 1600;
  canvas.height = 1000;
  const ctx = canvas.getContext('2d');
  paintScene(ctx, 1600, 1000, PROJECTS[0]);
  ctx.fillStyle = 'rgba(8,12,18,0.74)';
  ctx.fillRect(0, 0, 1600 * 0.17, 1000);
  ctx.fillStyle = '#14b8a6';
  ctx.fillRect(40, 56, 26, 3);
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i === 1 ? '#eef2f6' : 'rgba(148,163,184,0.55)';
    ctx.fillRect(40, 150 + i * 74, 108, 4);
  }
  ctx.strokeStyle = 'rgba(148,163,184,0.3)';
  ctx.lineWidth = 2;
  ctx.strokeRect(530, 118, 430, 190);
  ctx.strokeRect(1050, 118, 420, 190);
  ctx.strokeStyle = 'rgba(45,212,191,0.5)';
  ctx.strokeRect(530, 380, 940, 480);
  ctx.fillStyle = 'rgba(244,63,94,0.92)';
  ctx.fillRect(556, 406, 8, 8);
  ctx.fillStyle = 'rgba(238,242,246,0.8)';
  ctx.fillRect(580, 406, 52, 8);
}

const thumb = document.querySelector('[data-thumb-canvas]');
paintConsole(thumb);
const modal = document.querySelector('[data-modal]');
const modalCanvas = document.querySelector('[data-modal-canvas]');
let lastFocus = null;

function openModal() {
  if (!modal) return;
  lastFocus = document.activeElement;
  if (modalCanvas) paintConsole(modalCanvas);
  modal.hidden = false;
  document.body.classList.add('no-scroll');
  requestAnimationFrame(() => {
    modal.classList.add('open');
    const close = modal.querySelector('.modal-close');
    if (close) close.focus();
    requestAnimationFrame(() => paintConsole(modalCanvas));
  });
  document.addEventListener('keydown', onModalKey);
}

function closeModal() {
  if (!modal || modal.hidden) return;
  modal.classList.remove('open');
  document.body.classList.remove('no-scroll');
  setTimeout(() => { modal.hidden = true; }, 320);
  document.removeEventListener('keydown', onModalKey);
  if (lastFocus) lastFocus.focus();
}

function onModalKey(e) {
  if (e.key === 'Escape') {
    e.preventDefault();
    closeModal();
  }
  if (e.key === 'Tab') {
    e.preventDefault();
    const close = modal.querySelector('.modal-close');
    if (close) close.focus();
  }
}

const thumbBtn = document.querySelector('[data-screen-thumb]');
if (thumbBtn) thumbBtn.addEventListener('click', openModal);
document.querySelectorAll('[data-modal-close]').forEach((el) => {
  el.addEventListener('click', closeModal);
});

/* ---------- Inquiry validation ---------- */
const form = document.querySelector('[data-inquiry]');
if (form) {
  const status = form.querySelector('[data-status]');
  const statusText = form.querySelector('[data-status-text]');
  const draft = form.querySelector('[data-mail-draft]');
  const submitBtn = form.querySelector('[data-submit]');

  const rules = {
    name: (v) => v.trim().length >= 2,
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    type: (v) => v.trim().length > 0,
    message: (v) => v.trim().length >= 20
  };

  const fieldOf = (input) => input.closest('.field');

  function validate(input, show = true) {
    const rule = rules[input.name];
    if (!rule) return true;
    const ok = rule(input.value);
    const field = fieldOf(input);
    if (field) {
      if (show) field.classList.toggle('invalid', !ok);
      input.setAttribute('aria-invalid', ok ? 'false' : 'true');
    }
    return ok;
  }

  function allInputs() {
    return ['name', 'email', 'type', 'message']
      .map((n) => form.elements[n])
      .filter(Boolean);
  }

  allInputs().forEach((input) => {
    input.addEventListener('blur', () => validate(input, true));
    input.addEventListener('input', () => {
      const field = fieldOf(input);
      if (field && field.classList.contains('invalid')) validate(input, true);
    });
    input.addEventListener('change', () => {
      if (input.tagName === 'SELECT') validate(input, true);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let firstBad = null;
    allInputs().forEach((input) => {
      const ok = validate(input, true);
      if (!ok && !firstBad) firstBad = input;
    });
    if (firstBad) {
      firstBad.focus();
      if (status) status.classList.remove('show');
      return;
    }

    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const org = String(data.get('org') || '').trim();
    const type = String(data.get('type') || '').trim();
    const budget = String(data.get('budget') || '').trim() || 'not stated';
    const when = String(data.get('when') || '').trim() || 'not stated';
    const message = String(data.get('message') || '').trim();

    const subject = `Project inquiry — ${name}${org ? `, ${org}` : ''}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      org ? `Studio: ${org}` : null,
      `Project: ${type}`,
      `Budget: ${budget}`,
      `Timeline: ${when}`,
      '',
      message
    ].filter((line) => line !== null).join('\n');

    if (draft) {
      draft.href = `mailto:hello@halcyonlab.nl?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
    if (statusText) {
      statusText.textContent = `Addressed to hello@halcyonlab.nl, subject “${subject}”. This page does not post anywhere — the link opens your mail app with the brief filled in.`;
    }
    if (status) status.classList.add('show');
    if (submitBtn) {
      submitBtn.textContent = 'Brief ready';
      setTimeout(() => { submitBtn.textContent = 'Prepare the brief'; }, 2600);
    }
  });
}

/* ---------- first paint ---------- */
requestAnimationFrame(() => {
  drawPortrait();
  paintConsole(thumb);
});

let resizeTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    drawPortrait();
    paintConsole(thumb);
    if (modal && !modal.hidden) paintConsole(modalCanvas);
  }, 160);
});

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => drawPortrait());
}

if (reduceMotion) {
  document.documentElement.classList.add('reduced');
}

window.__halcyon = { openModal, closeModal };
