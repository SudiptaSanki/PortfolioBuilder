// Tiny hex helpers for the footer SVG watch glyphs.
function hexToRgb(hex) {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function toHex(r, g, b) {
  const c = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
  return `#${c(r)}${c(g)}${c(b)}`;
}
export function mix(hex, target, amount) {
  const [r, g, b] = hexToRgb(hex);
  const [tr, tg, tb] = target === 'white' ? [255, 255, 255] : [0, 0, 0];
  return toHex(r + (tr - r) * amount, g + (tg - g) * amount, b + (tb - b) * amount);
}
export function lighten(hex, amount) {
  return mix(hex, 'white', amount);
}
export function darken(hex, amount) {
  return mix(hex, 'black', amount);
}
