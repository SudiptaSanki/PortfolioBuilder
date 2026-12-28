/* Deterministic inquiry reference in the form LM-26-XXXX.
   Same inputs always produce the same code, so a visitor who jots it down can quote it. */

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // 32 unambiguous characters

export function referenceFor(parts) {
  const s = parts.join('|');
  let h1 = 2166136261;
  let h2 = 5381;
  for (let i = 0; i < s.length; i += 1) {
    const c = s.charCodeAt(i);
    h1 ^= c;
    h1 = Math.imul(h1, 16777619) >>> 0;
    h2 = (Math.imul(h2, 33) ^ c) >>> 0;
  }
  let out = '';
  for (let i = 0; i < 4; i += 1) {
    const shift = (i * 8) % 32;
    const mixed = (h1 >>> shift) ^ (h2 >>> ((shift + 11) % 32));
    out += ALPHABET[mixed & 31];
  }
  return `LM-26-${out}`;
}
