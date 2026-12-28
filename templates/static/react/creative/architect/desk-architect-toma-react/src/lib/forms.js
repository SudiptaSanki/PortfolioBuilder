// Small pure helpers: inquiry validation, receipt codes, mailto drafts, clipboard, font warm-up.
import { PERSON } from '../data/profile.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateInquiry({ name, email, message }) {
  const errors = {};
  if (!name || name.trim().length < 2) errors.name = 'Please add your name (2 characters or more).';
  if (!EMAIL_RE.test((email || '').trim())) errors.email = 'That email address does not look right.';
  if (!message || message.trim().length < 10) errors.message = 'Tell me a little more — at least 10 characters.';
  return errors;
}

// Deterministic receipt from the note itself, so the same draft always gets the same number.
export function receiptFor({ name, email, message }) {
  const src = `${(name || '').trim().toLowerCase()}|${(email || '').trim().toLowerCase()}|${(message || '').trim()}`;
  let h = 2166136261;
  for (let i = 0; i < src.length; i += 1) {
    h ^= src.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const n = 1000 + ((h >>> 0) % 9000);
  return `${PERSON.receiptPrefix}-${n}`;
}

export function mailtoHref({ name, email, message, type }, receipt) {
  const subject = `Project inquiry from ${name.trim()}${type ? ` — ${type}` : ''} [${receipt}]`;
  const body = `${message.trim()}\n\n— ${name.trim()} (${email.trim()})\nInquiry: ${type || 'Not specified'}\nDesk receipt: ${receipt}`;
  return `mailto:${PERSON.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function copyText(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (e) {
    /* fall through to the legacy path */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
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

export async function fontsReady() {
  if (!document.fonts || !document.fonts.load) return;
  const faces = [
    '400 40px "Space Grotesk"', '500 40px "Space Grotesk"', '600 40px "Space Grotesk"', '700 40px "Space Grotesk"',
    '400 40px "Fraunces"', '500 40px "Fraunces"', '600 40px "Fraunces"', '700 40px "Fraunces"', '900 40px "Fraunces"',
    '400 40px "Caveat"', '600 40px "Caveat"', '700 40px "Caveat"',
    '400 24px "JetBrains Mono"', '500 24px "JetBrains Mono"', '600 24px "JetBrains Mono"', '700 24px "JetBrains Mono"', '800 24px "JetBrains Mono"',
  ];
  try {
    await Promise.all(faces.map((f) => document.fonts.load(f)));
    await document.fonts.ready;
  } catch (e) {
    /* system fallbacks still render */
  }
}
