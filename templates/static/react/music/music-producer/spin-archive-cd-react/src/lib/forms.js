// Validation, receipt codes and mailto drafting for the licensing / press form.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const EMPTY_PRESS = {
  name: '',
  email: '',
  organisation: '',
  type: '',
  catalog: 'Not specific',
  message: '',
};

export function validatePress(values, types) {
  const errors = {};
  const name = (values.name || '').trim();
  const email = (values.email || '').trim();
  const org = (values.organisation || '').trim();
  const message = (values.message || '').trim();

  if (name.length < 2) errors.name = 'Add your name so we know who to reply to.';
  else if (name.length > 90) errors.name = 'Keep your name under 90 characters.';

  if (!email) errors.email = 'Add an email address we can reply to.';
  else if (!EMAIL_RE.test(email)) errors.email = 'That email address looks incomplete. Check for a typo.';
  else if (email.length > 140) errors.email = 'That email address is too long.';

  if (org.length > 120) errors.organisation = 'Keep the organisation under 120 characters.';

  if (!values.type || !types.includes(values.type)) errors.type = 'Choose the kind of request.';

  if (!message) errors.message = 'Tell us what you would like to do with the recording.';
  else if (message.length < 20) errors.message = 'Tell us a little more (at least 20 characters).';
  else if (message.length > 1400) errors.message = 'Keep the message under 1,400 characters.';

  return errors;
}

export function makeReceipt(input, year = new Date().getFullYear()) {
  let h = 2166136261;
  const s = String(input);
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const n = ((h >>> 0) % 9000) + 1000;
  return `SA-${String(year).slice(-2)}-${n}`;
}

export function buildMailto(values, receipt, to) {
  const subject = `SPIN ARCHIVE request ${receipt} (${values.type})`;
  const lines = [
    `Reference: ${receipt}`,
    `Request type: ${values.type}`,
    `Catalogue: ${values.catalog || 'Not specific'}`,
    '',
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
  ];
  if (values.organisation.trim()) lines.push(`Organisation: ${values.organisation.trim()}`);
  lines.push('', 'What we would like to do:', values.message.trim(), '', 'Sent from the SPIN ARCHIVE licensing page.');
  const body = lines.join('\n');
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
