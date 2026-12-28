/* The pack's single source of truth in the browser: 24 modules, four groups of six. */

import * as glassBarsCaustics from './modules/glass-bars-caustics.js';
import * as glassDropsLens from './modules/glass-drops-lens.js';
import * as solidBlockEqualizer from './modules/solid-block-equalizer.js';
import * as solidFlatTide from './modules/solid-flat-tide.js';
import * as smokeIncensePlume from './modules/smoke-incense-plume.js';
import * as asciiSonarType from './modules/ascii-sonar-type.js';

import * as paperContourRidges from './modules/paper-contour-ridges.js';
import * as pixelLedWall from './modules/pixel-led-wall.js';
import * as lightCathedralBeams from './modules/light-cathedral-beams.js';
import * as particlesEmberDrift from './modules/particles-ember-drift.js';
import * as pixelDissolveWipe from './modules/pixel-dissolve-wipe.js';
import * as particlesDotRibbon from './modules/particles-dot-ribbon.js';

import * as sunlensNav from './modules/sunlens-nav.js';
import * as enamelDropTabs from './modules/enamel-drop-tabs.js';
import * as followspotRail from './modules/followspot-rail.js';
import * as prismKeyCta from './modules/prism-key-cta.js';
import * as fareSlideConfirm from './modules/fare-slide-confirm.js';
import * as shredUndoAction from './modules/shred-undo-action.js';

import * as blotInkToggle from './modules/blot-ink-toggle.js';
import * as dappleHalftoneCard from './modules/dapple-halftone-card.js';
import * as vellumFanDeck from './modules/vellum-fan-deck.js';
import * as sateenShimmerLoader from './modules/sateen-shimmer-loader.js';
import * as cosignWaxSeal from './modules/cosign-wax-seal.js';
import * as originDotGlobe from './modules/origin-dot-globe.js';

export const groups = [
  {
    id: 'a',
    index: '01',
    name: 'Glass & Elastic Backdrops',
    short: 'Glass & Backdrops',
    note: 'Six GPU-friendly Canvas 2D backdrop shaders — frosted glass bars with caustics, raindrop lenses, an isometric block equalizer, flat tide ribbons, a curl-advected incense plume and an ASCII sonar grid. Every one pauses off-screen and ships a static frame for reduced motion.'
  },
  {
    id: 'b',
    index: '02',
    name: 'ASCII, Paper, Pixel & Light',
    short: 'ASCII, Paper & Light',
    note: 'Six more backdrops across media — terraced paper contour ridges, a phosphor LED wall, volumetric cathedral beams, drifting embers, a grid-tile dissolve wipe and a twisted dot ribbon. Each has real controls and state readouts.'
  },
  {
    id: 'c',
    index: '03',
    name: 'Nav, Tabs & CTA Controls',
    short: 'Nav, Tabs & CTA',
    note: 'Six tactile navigation and action controls — a magnifying Sunlens nav, elastic Enamel Drop tabs, a Followspot chapter rail, the Prism Key CTA with a spectral rim, a brass Fare slide-to-confirm and a striped Shred delete with Undo.'
  },
  {
    id: 'd',
    index: '04',
    name: 'Surface & Signature Controls',
    short: 'Surface & Signature',
    note: 'Six surface-level pieces — a gooey Blot ink switch, a risograph Dapple halftone card, a Vellum fan deck, a Sateen shimmer skeleton loader, a Cosign ink signature with wax seal and an Origin dot-matrix globe.'
  }
];

export const components = [
  glassBarsCaustics.component,
  glassDropsLens.component,
  solidBlockEqualizer.component,
  solidFlatTide.component,
  smokeIncensePlume.component,
  asciiSonarType.component,

  paperContourRidges.component,
  pixelLedWall.component,
  lightCathedralBeams.component,
  particlesEmberDrift.component,
  pixelDissolveWipe.component,
  particlesDotRibbon.component,

  sunlensNav.component,
  enamelDropTabs.component,
  followspotRail.component,
  prismKeyCta.component,
  fareSlideConfirm.component,
  shredUndoAction.component,

  blotInkToggle.component,
  dappleHalftoneCard.component,
  vellumFanDeck.component,
  sateenShimmerLoader.component,
  cosignWaxSeal.component,
  originDotGlobe.component
];

export default components;
