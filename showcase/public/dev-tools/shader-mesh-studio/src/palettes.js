/* Refract — curated four-stop palettes.
   High contrast, cool-biased by default; no warm-cream or terracotta presets. */

export const PALETTES = [
  {
    id: 'signal',
    name: 'Cobalt Signal',
    colors: ['#05070D', '#1E3A8A', '#38BDF8', '#E8F9FF']
  },
  {
    id: 'violet',
    name: 'Ultraviolet',
    colors: ['#08040F', '#33146B', '#8B5CF6', '#D9F0FF']
  },
  {
    id: 'acid',
    name: 'Acid Terrace',
    colors: ['#06120A', '#14532D', '#A3E635', '#F4FFDE']
  },
  {
    id: 'mint',
    name: 'Mint Chrome',
    colors: ['#04100C', '#0F766E', '#2DD4BF', '#ECFEFF']
  },
  {
    id: 'vapor',
    name: 'Vapor Relay',
    colors: ['#0B0316', '#4C1D95', '#F472B6', '#FFEAF5']
  },
  {
    id: 'mono',
    name: 'Mono Ice',
    colors: ['#0A0A0A', '#3D3D3D', '#A3A3A3', '#F5F5F5']
  }
];

/* Per-shader starting angles, so each effect opens on its strongest composition. */
export const SHADER_ANGLE = {
  ambient: 0,
  aurora: 0,
  chrome: -8,
  plasma: 0,
  silk: 24,
  topo: -12,
  caustics: 0,
  halftone: 18,
  dither: 0
};
