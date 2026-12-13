import { FILMS, getFilm } from './data.js';
import { paintStill } from './still.js';

const reel = document.getElementById('reel');
const stage = document.querySelector('.reel-stage');
const track = document.querySelector('.reel-track');
const scrub = document.getElementById('scrub');
const tcOut = document.getElementById('tc');
const countOut = document.getElementById('frameCount');
const frames = Array.from(document.querySelectorAll('.frame'));

const REEL_SECONDS = 9 * 60 + 36; // the whole showreel runs 09:36
const pad = (n) => String(n).padStart(2, '0');

function timecode(seconds) {
  const s = Math.max(0, seconds);
  const hh = Math.floor(s / 3600);
  const mm = Math.floor((s % 3600) / 60);
  const ss = Math.floor(s % 60);
  const ff = Math.floor((s % 1) * 24);
  return `${pad(hh)}:${pad(mm)}:${pad(ss)}:${pad(ff)}`;
}

function isPinned() {
  return getComputedStyle(stage).position === 'sticky';
}

let maxTravel = 0;
let startY = 0;

function measure() {
  if (!reel || !stage || !track) return;
  if (!isPinned()) {
    reel.style.height = '';
    track.style.transform = '';
    maxTravel = 0;
    syncFromTrack();
    return;
  }
  const headH = document.querySelector('.site-head')?.offsetHeight || 0;
  track.style.transform = 'translate3d(0,0,0)';
  maxTravel = Math.max(0, track.scrollWidth - stage.clientWidth);
  reel.style.height = `${stage.offsetHeight + maxTravel}px`;
  startY = reel.offsetTop - headH;
  sync();
}

function progressPin() {
  if (!maxTravel) return 0;
  return Math.min(1, Math.max(0, (window.scrollY - startY) / maxTravel));
}

function progressTrack() {
  const span = track.scrollWidth - track.clientWidth;
  return span > 0 ? Math.min(1, Math.max(0, track.scrollLeft / span)) : 0;
}

let current = 0;
function paintReadout(p) {
  current = p;
  if (tcOut) tcOut.textContent = timecode(p * REEL_SECONDS);
  scrub?.setAttribute('aria-valuenow', String(Math.round(p * 100)));
  scrub?.setAttribute('aria-valuetext', `${timecode(p * REEL_SECONDS)}, frame ${Math.round(p * (frames.length - 1)) + 1} of ${frames.length}`);
  if (countOut) {
    const idx = Math.min(frames.length, Math.round(p * (frames.length - 1)) + 1);
    countOut.textContent = `${pad(idx)} / ${pad(frames.length)}`;
  }
  const fill = scrub?.querySelector('.scrub-fill');
  const head = scrub?.querySelector('.scrub-head');
  if (fill) fill.style.width = `${p * 100}%`;
  if (head) head.style.left = `${p * 100}%`;
}

function sync() {
  if (!isPinned()) return;
  const p = progressPin();
  track.style.transform = `translate3d(${-p * maxTravel}px, 0, 0)`;
  paintReadout(p);
}

function syncFromTrack() {
  paintReadout(progressTrack());
}

function seek(p) {
  const clamped = Math.min(1, Math.max(0, p));
  if (isPinned()) {
    window.scrollTo(0, Math.round(startY + clamped * maxTravel));
    sync();
  } else {
    track.scrollTo({ left: clamped * (track.scrollWidth - track.clientWidth), behavior: 'auto' });
    syncFromTrack();
  }
}

let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    sync();
  });
}

window.addEventListener('scroll', onScroll, { passive: true });
track?.addEventListener('scroll', syncFromTrack, { passive: true });
window.addEventListener('resize', measure);

// ---- scrubber interaction
let dragging = false;
function pctFromEvent(e) {
  const r = scrub.getBoundingClientRect();
  return (e.clientX - r.left) / r.width;
}
scrub?.addEventListener('pointerdown', (e) => {
  dragging = true;
  scrub.setPointerCapture(e.pointerId);
  scrub.focus({ preventScroll: true });
  seek(pctFromEvent(e));
});
scrub?.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  seek(pctFromEvent(e));
});
scrub?.addEventListener('pointerup', (e) => {
  dragging = false;
  try { scrub.releasePointerCapture(e.pointerId); } catch (err) { /* already released */ }
});
scrub?.addEventListener('pointercancel', () => { dragging = false; });
scrub?.addEventListener('keydown', (e) => {
  const step = 1 / (frames.length - 1) / 6;
  if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); seek(current + step); }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); seek(current - step); }
  if (e.key === 'Home') { e.preventDefault(); seek(0); }
  if (e.key === 'End') { e.preventDefault(); seek(1); }
});

// ---- stills
function paintFrames() {
  frames.forEach((frame) => {
    const film = getFilm(frame.dataset.slug);
    const canvas = frame.querySelector('canvas');
    if (!film || !canvas) return;
    paintStill(canvas, film, { width: 900, height: 506, bars: false });
  });
}

// ---- ledger preview
const preview = document.getElementById('preview');
const previewCanvas = preview?.querySelector('canvas');
const previewTitle = preview?.querySelector('.p-title');
const previewRun = preview?.querySelector('.p-run');
const previewTc = preview?.querySelector('.p-tc');
const rows = Array.from(document.querySelectorAll('.ledger-row'));

let px = 0, py = 0, tx = 0, ty = 0, rafId = 0;

function place(immediate) {
  if (!preview) return;
  const w = preview.offsetWidth;
  const h = preview.offsetHeight;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  let left = px + 26;
  let top = py - h / 2;
  if (left + w > vw - 16) left = px - w - 26;
  left = Math.max(12, Math.min(left, vw - w - 12));
  top = Math.max(12, Math.min(top, vh - h - 12));
  const k = immediate ? 1 : 0.22;
  tx += (left - tx) * k;
  ty += (top - ty) * k;
  preview.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${preview.classList.contains('show') ? 1 : 0.96})`;
  if (Math.abs(left - tx) > 0.6 || Math.abs(top - ty) > 0.6) {
    rafId = requestAnimationFrame(() => place(false));
  } else {
    rafId = 0;
  }
}

function showPreview(film, title) {
  if (!preview || !film) return;
  if (previewTitle) previewTitle.textContent = title || film.title;
  if (previewRun) previewRun.textContent = `${film.form} · ${film.runtime}`;
  if (previewTc) previewTc.textContent = timecode((film.year % 10) * 4 + film.runtime.charCodeAt(0) % 7);
  if (previewCanvas) paintStill(previewCanvas, film, { width: 640, height: 360, bars: false });
  preview.classList.add('show');
}

function hidePreview() {
  preview?.classList.remove('show');
  if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
}

rows.forEach((row) => {
  const film = getFilm(row.dataset.slug);
  row.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'touch') return;
    px = e.clientX; py = e.clientY;
    showPreview(film, row.querySelector('.f-title')?.textContent.trim());
    tx = px + 26; ty = py - 120;
    place(true);
  });
  row.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    px = e.clientX; py = e.clientY;
    if (!rafId) rafId = requestAnimationFrame(() => { rafId = 0; place(false); });
  });
  row.addEventListener('focus', () => {
    const r = row.getBoundingClientRect();
    px = r.right - 40; py = r.top + r.height / 2;
    showPreview(film, row.querySelector('.f-title')?.textContent.trim());
    tx = Math.min(px + 26, window.innerWidth - 360);
    ty = r.top;
    place(true);
  });
  row.addEventListener('blur', hidePreview);
});
document.querySelector('.ledger')?.addEventListener('pointerleave', hidePreview);
window.addEventListener('scroll', hidePreview, { passive: true });

// ---- boot
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    paintFrames();
    measure();
    paintReadout(0);
  });
} else {
  paintFrames();
}
measure();
paintReadout(0);
window.addEventListener('load', measure);
