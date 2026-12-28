/* The pack's single source of truth in the browser: 24 modules, four groups of six. */

import * as safelightRocker from './modules/safelight-rocker.js';
import * as kilnAtmosphereDial from './modules/kiln-atmosphere-dial.js';
import * as loupeMagnifierLens from './modules/loupe-magnifier-lens.js';
import * as waxSealStamp from './modules/wax-seal-stamp.js';
import * as inkDrumToggleBar from './modules/ink-drum-toggle-bar.js';
import * as kitchenTimerCrown from './modules/kitchen-timer-crown.js';

import * as specimenPlateTab from './modules/specimen-plate-tab.js';
import * as fabricSwatchFan from './modules/fabric-swatch-fan.js';
import * as uvFluorescenceBar from './modules/uv-fluorescence-bar.js';
import * as escapeWheelTicker from './modules/escape-wheel-ticker.js';
import * as glazeTileMatrix from './modules/glaze-tile-matrix.js';
import * as packingTagReceipt from './modules/packing-tag-receipt.js';

import * as pbrFoilTiltCard from './modules/pbr-foil-tilt-card.js';
import * as softShadowElevSlider from './modules/soft-shadow-elev-slider.js';
import * as hdriDomeCompass from './modules/hdri-dome-compass.js';
import * as planarReflectCurtain from './modules/planar-reflect-curtain.js';
import * as volumetricBeamDimmer from './modules/volumetric-beam-dimmer.js';
import * as lutGradePresetStrip from './modules/lut-grade-preset-strip.js';

import * as particleSparkCta from './modules/particle-spark-cta.js';
import * as springDrawerPill from './modules/spring-drawer-pill.js';
import * as stereoVuMeterPill from './modules/stereo-vu-meter-pill.js';
import * as cardStackDeckSwap from './modules/card-stack-deck-swap.js';
import * as chromaticFocusRing from './modules/chromatic-focus-ring.js';
import * as ditherHorizonDivider from './modules/dither-horizon-divider.js';

export const groups = [
  {
    id: 'a',
    index: '01',
    name: 'Studio Instruments & Switches',
    short: 'Instruments',
    note: 'Switches, dials and presses for theme toggles and studio presets: a two-state safelight rocker, an oxidation ↔ reduction dial, a 2.5× drag loupe, a seal-stamp confirmation, a three-ink layer toggle bar with a drift slider and a crown timer.'
  },
  {
    id: 'b',
    index: '02',
    name: 'Analog Print, Fabric & Lab Controls',
    short: 'Print & Lab',
    note: 'Reference tabs, variant swatches and comparison tools: a specimen plate tab stack, a cloth swatch fan, a daylight ↔ UV comparison wipe, a 1 Hz escape-wheel ticker, a 4 × 3 colour tile picker and an order-slip receipt with copy and packed state.'
  },
  {
    id: 'c',
    index: '03',
    name: '7-FX Rendering Inspector Controls',
    short: '7-FX Inspector',
    note: 'Inspector controls for rendering and design tokens: a CSS 3D foil tilt card, a four-layer elevation slider with real shadow values, a key-light azimuth compass, a gloss / roughness scrubber, a beam dimmer with spread and temperature, and a four-look LUT strip with strength.'
  },
  {
    id: 'd',
    index: '04',
    name: 'Kinetic Feedback & Micro-Physics',
    short: 'Kinetic',
    note: 'Feedback and micro-physics for real actions: a CTA with a canvas spark burst, a collapsible settings drawer pill, a silent dual-channel VU meter, a Stack / Fan / Focus card deck, a keyboard focus ring grid and a Bayer dither section divider.'
  }
];

export const components = [
  safelightRocker.component,
  kilnAtmosphereDial.component,
  loupeMagnifierLens.component,
  waxSealStamp.component,
  inkDrumToggleBar.component,
  kitchenTimerCrown.component,

  specimenPlateTab.component,
  fabricSwatchFan.component,
  uvFluorescenceBar.component,
  escapeWheelTicker.component,
  glazeTileMatrix.component,
  packingTagReceipt.component,

  pbrFoilTiltCard.component,
  softShadowElevSlider.component,
  hdriDomeCompass.component,
  planarReflectCurtain.component,
  volumetricBeamDimmer.component,
  lutGradePresetStrip.component,

  particleSparkCta.component,
  springDrawerPill.component,
  stereoVuMeterPill.component,
  cardStackDeckSwap.component,
  chromaticFocusRing.component,
  ditherHorizonDivider.component
];
