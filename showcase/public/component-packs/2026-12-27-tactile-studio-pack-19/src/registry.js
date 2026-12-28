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
    note: 'Six tactile studio instruments from the 10-Desk series — a heavy darkroom safelight rocker, a kiln oxidation ↔ reduction dial, a 2.5× draggable optical loupe, a wax seal stamp that crimps on release, a three-ink riso toggle bar with a drift slider and a brass kitchen-timer crown you twist by hand.'
  },
  {
    id: 'b',
    index: '02',
    name: 'Analog Print, Fabric & Lab Controls',
    short: 'Print & Lab',
    note: 'Six analog bench controls — a pressed herbarium plate with index tabs, a cloth swatch fan pinned on one brass rivet, a daylight ↔ 365 nm UV lamp bar, a watchmaker’s escape wheel ticking once a second, a 4 × 3 glaze test-tile tray with a sliding brass cursor and a perforated despatch slip with a live reference.'
  },
  {
    id: 'c',
    index: '03',
    name: '7-FX Rendering Inspector Controls',
    short: '7-FX Inspector',
    note: 'Six controls that drive the 7-effect rendering stack — a PBR foil card tilting in CSS 3D, a four-layer soft-shadow elevation slider, an HDRI softbox dome compass, a planar-reflection gloss scrubber, a volumetric beam dimmer with spread and colour temperature, and a four-look LUT filmstrip with live strength.'
  },
  {
    id: 'd',
    index: '04',
    name: 'Kinetic Feedback & Micro-Physics',
    short: 'Kinetic',
    note: 'Six kinetic feedback pieces — a CTA that throws a canvas spark burst, a pill that springs an FX drawer open, a stereo VU meter pill with three live signal sources, a three-card deck that swaps Stack / Fan / Focus, a chromatic focus ring that glides on real keyboard focus and an animated Bayer dither horizon band.'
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
