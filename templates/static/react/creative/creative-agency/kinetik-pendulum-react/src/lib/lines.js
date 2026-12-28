// Break a short headline into two display lines: everything but the last word, then the last word.
// "Need a website?" -> ["Need a", "website?"]   "We got you." -> ["We got", "you."]
export function splitLines(text) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [''];
  if (words.length === 1) return [words[0]];
  return [words.slice(0, -1).join(' '), words[words.length - 1]];
}

export function brandParts(brand) {
  const words = String(brand || 'Kinetik Lab').trim().split(/\s+/).filter(Boolean);
  if (!words.length) return { first: 'Kinetik', rest: 'Lab' };
  return { first: words[0], rest: words.slice(1).join(' ') };
}
