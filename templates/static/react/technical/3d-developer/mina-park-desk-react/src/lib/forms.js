// Small pure helpers: note form validation, receipt codes, mailto drafts, clipboard.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateNote({ name, email, message }) {
  const errors = {};
  if (!name || name.trim().length < 2) errors.name = 'Please add your name (2+ characters).';
  if (!EMAIL_RE.test((email || '').trim())) errors.email = 'That email address does not look right.';
  if (!message || message.trim().length < 10) errors.message = 'Tell me a little more — at least 10 characters.';
  return errors;
}

export function makeReceipt() {
  const n = 1000 + Math.floor(Math.random() * 9000);
  return `MP-26-${n}`;
}

export function mailtoHref({ name, email, message }, receipt) {
  const subject = `Hello from ${name.trim()} — ${receipt}`;
  const body = `${message.trim()}\n\n— ${name.trim()} (${email.trim()})\nNote receipt: ${receipt}`;
  return `mailto:hello@minapark.example?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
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
    '400 40px "Plus Jakarta Sans"', '500 40px "Plus Jakarta Sans"', '600 40px "Plus Jakarta Sans"',
    '700 40px "Plus Jakarta Sans"', '800 40px "Plus Jakarta Sans"',
    '500 40px "Caveat"', '700 40px "Caveat"',
    '400 40px "Kalam"', '700 40px "Kalam"',
    '400 24px "JetBrains Mono"', '500 24px "JetBrains Mono"', '600 24px "JetBrains Mono"', '700 24px "JetBrains Mono"',
  ];
  try {
    await Promise.all(faces.map((f) => document.fonts.load(f)));
    await document.fonts.ready;
  } catch (e) {
    /* system fallbacks still render */
  }
}
