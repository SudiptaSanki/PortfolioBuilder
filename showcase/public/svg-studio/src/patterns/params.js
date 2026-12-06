/* Parameter descriptor helpers shared by every pattern family. */

export const R = (key, label, min, max, step, def, unit = '') => ({
  key, label, type: 'range', min, max, step, def, unit
});

export const SEED = (def = 7) => ({
  key: 'seed', label: 'Seed', type: 'range', min: 1, max: 999, step: 1, def
});

export const LINE = (def = 1.2, min = 0.4, max = 4) => ({
  key: 'lineWidth', label: 'Line width', type: 'range', min, max, step: 0.1, def
});

export const INK = (def = '#EDEDED') => ({ key: 'ink', label: 'Stroke colour', type: 'color', def });
export const PAPER = (def = '#0E0E0E') => ({ key: 'bg', label: 'Background', type: 'color', def });
export const COLORS = (ink = '#EDEDED', bg = '#0E0E0E') => [INK(ink), PAPER(bg)];
