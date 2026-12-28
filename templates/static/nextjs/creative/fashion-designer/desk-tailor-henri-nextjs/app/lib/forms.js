// Tiny helpers shared by the desk UI: fonts, clipboard, fitting codes and mailto drafts.
import { PERSON } from '../data/content.js';

export function fontsReady() {
  if (typeof document === 'undefined' || !document.fonts || !document.fonts.ready) return Promise.resolve();
  // ask for the faces the canvas textures draw with, so no texture bakes with a fallback
  try {
    document.fonts.load("600 40px 'Bodoni Moda'");
    document.fonts.load("italic 500 40px 'Bodoni Moda'");
    document.fonts.load("500 24px 'Archivo'");
    document.fonts.load("600 24px 'IBM Plex Mono'");
    document.fonts.load("400 40px 'La Belle Aurore'");
  } catch (e) { /* noop */ }
  return document.fonts.ready.then(() => undefined).catch(() => undefined);
}

export async function copyText(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (e) { /* fall through to the legacy path */ }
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
    ta.remove();
    return ok;
  } catch (e) {
    return false;
  }
}

function fnv1a(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function fittingCode(r) {
  const key = [r.name.trim().toLowerCase(), r.email.trim().toLowerCase(), r.date, r.commission, r.place].join('|');
  const n = 1000 + (fnv1a(key) % 9000);
  return `${PERSON.code}-${n}`;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function isoToText(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map((n) => parseInt(n, 10));
  if (!y || !m || !d) return iso;
  const dt = new Date(y, m - 1, d);
  return `${DAYS[dt.getDay()]} ${d} ${MONTHS[m - 1]} ${y}`;
}

export function todayISO() {
  const n = new Date();
  const p = (v) => String(v).padStart(2, '0');
  return `${n.getFullYear()}-${p(n.getMonth() + 1)}-${p(n.getDate())}`;
}

export function mailtoFor(r) {
  const dateText = isoToText(r.date);
  const subject = `Fitting request ${r.code} — ${r.commission}, ${dateText}`;
  const lines = [
    'Hello Henri,',
    '',
    'I would like to request a fitting.',
    '',
    `Reference: ${r.code}`,
    `Name: ${r.name.trim()}`,
    `Email: ${r.email.trim()}`,
    `Commission: ${r.commission}`,
    `Where: ${r.place}`,
    `Preferred date: ${dateText}`,
  ];
  if (r.notes && r.notes.trim()) lines.push(`Notes: ${r.notes.trim()}`);
  lines.push('', 'Merci,', r.name.trim());
  return `mailto:${PERSON.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\r\n'))}`;
}

export function requestText(r) {
  const lines = [
    `Fitting request — ${r.code}`,
    `Name: ${r.name.trim()}`,
    `Email: ${r.email.trim()}`,
    `Commission: ${r.commission}`,
    `Where: ${r.place}`,
    `Preferred date: ${isoToText(r.date)}`,
  ];
  if (r.notes && r.notes.trim()) lines.push(`Notes: ${r.notes.trim()}`);
  return lines.join('\n');
}
