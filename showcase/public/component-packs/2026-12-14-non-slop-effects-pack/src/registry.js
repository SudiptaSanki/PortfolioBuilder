/* The pack's single source of truth in the browser: 20 modules, two groups. */

import * as liquidCursorReveal from './modules/liquid-cursor-reveal.js';
import * as particleAssembly from './modules/particle-assembly.js';
import * as agenticBuildStage from './modules/agentic-build-stage.js';
import * as pageFlythrough from './modules/3d-page-flythrough.js';
import * as objectMomentum from './modules/object-click-momentum.js';
import * as hyperspaceTunnel from './modules/hyperspace-tunnel.js';
import * as productFlip from './modules/3d-product-flip.js';
import * as grainDissolve from './modules/grain-dissolve-reveal.js';
import * as colourFlood from './modules/colour-flood-transition.js';
import * as brushstrokeTransition from './modules/brushstroke-transition.js';

import * as rembrandtPlate from './modules/rembrandt-lighting-plate.js';
import * as chiaroscuroCard from './modules/chiaroscuro-contrast-card.js';
import * as rimLightHero from './modules/rim-light-cutout-hero.js';
import * as godRays from './modules/volumetric-god-rays.js';
import * as venetianShadow from './modules/venetian-blinds-shadow.js';
import * as goldenHour from './modules/golden-hour-grade.js';
import * as blueHour from './modules/blue-hour-ambient.js';
import * as neonSplit from './modules/neon-split-lighting.js';
import * as dappledCanopy from './modules/dappled-canopy-light.js';
import * as screenGlow from './modules/screen-glow-portrait.js';

export const groups = [
  {
    id: 'a',
    index: '01',
    name: 'Non-Slop Website Effects',
    short: 'Effects',
    note: 'Ten interactions that carry a real photograph — liquid reveals, particle assembly, a build stage, a Z flythrough, throw physics and three plate transitions.'
  },
  {
    id: 'b',
    index: '02',
    name: 'Cinematic Lighting & Cutout Presets',
    short: 'Lighting',
    note: 'Ten light set-ups borrowed from a film set — Rembrandt key, chiaroscuro, rim glow, god rays, slats, golden hour, blue hour, neon split, canopy gobo and screen cast.'
  }
];

export const components = [
  liquidCursorReveal.component,
  particleAssembly.component,
  agenticBuildStage.component,
  pageFlythrough.component,
  objectMomentum.component,
  hyperspaceTunnel.component,
  productFlip.component,
  grainDissolve.component,
  colourFlood.component,
  brushstrokeTransition.component,

  rembrandtPlate.component,
  chiaroscuroCard.component,
  rimLightHero.component,
  godRays.component,
  venetianShadow.component,
  goldenHour.component,
  blueHour.component,
  neonSplit.component,
  dappledCanopy.component,
  screenGlow.component
];
