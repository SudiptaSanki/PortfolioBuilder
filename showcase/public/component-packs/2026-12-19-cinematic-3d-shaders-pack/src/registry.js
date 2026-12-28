/* The pack's single source of truth in the browser: 24 modules, four groups of six. */

import * as opticalReticleStage from './modules/optical-reticle-stage.js';
import * as filmGateFrame from './modules/film-gate-frame.js';
import * as cutoutParallaxPedestal from './modules/cutout-parallax-pedestal.js';
import * as dualPlateCrossfadeHero from './modules/dual-plate-crossfade-hero.js';
import * as isobarContourBackdrop from './modules/isobar-contour-backdrop.js';
import * as anamorphicStreakCard from './modules/anamorphic-streak-card.js';

import * as voronoiCrackSeamCompare from './modules/voronoi-crack-seam-compare.js';
import * as halationFilmGrainOverlay from './modules/halation-film-grain-overlay.js';
import * as chromaticSplitHover from './modules/chromatic-split-hover.js';
import * as volumetricLightSweep from './modules/volumetric-light-sweep.js';
import * as liquidMercuryReveal from './modules/liquid-mercury-reveal.js';
import * as ditheredHalftoneMask from './modules/dithered-halftone-mask.js';

import * as magneticBrassDial from './modules/magnetic-brass-dial.js';
import * as solderBeadToggle from './modules/solder-bead-toggle.js';
import * as springLoadedTabRail from './modules/spring-loaded-tab-rail.js';
import * as protocolFlipCard from './modules/3d-flip-protocol-card.js';
import * as splitFlapDepartureRow from './modules/split-flap-departure-row.js';
import * as chladniFrequencySlider from './modules/chladni-frequency-slider.js';

import * as liveSmpteTimecodePill from './modules/live-smpte-timecode-pill.js';
import * as expandableLedgerRow from './modules/expandable-ledger-row.js';
import * as zeroClsStreamingCard from './modules/zero-cls-streaming-card.js';
import * as keyboardDialogShell from './modules/keyboard-accessible-dialog-shell.js';
import * as optInWebAudioSwitch from './modules/opt-in-web-audio-switch.js';
import * as densityAwareFilterBar from './modules/density-aware-filter-bar.js';

export const groups = [
  {
    id: 'a',
    index: '01',
    name: '4-Plane Depth & Cutout Stages',
    short: 'Depth Stages',
    note: 'Six camera-room stages built on real Pexels plates — an optical reticle on four Z depths, a 2.39:1 film gate, a cutout pedestal, a dual-plate crossfade, an isobar contour chart and an anamorphic streak card.'
  },
  {
    id: 'b',
    index: '02',
    name: 'Voronoi & Shader Transitions',
    short: 'Shader Transitions',
    note: 'Six computed transitions — a Voronoi crack seam, halation and film grain, a true RGB channel split, volumetric shafts, a mercury metaball reveal and a Bayer halftone mask.'
  },
  {
    id: 'c',
    index: '03',
    name: 'Physics & Tactile Controls',
    short: 'Physics & Tactile',
    note: 'Six physical controls — a magnetic brass dial, a solder-bead switch, a spring-loaded tab rail, a 3D flip protocol card, a Solari split-flap board and a Chladni frequency slider.'
  },
  {
    id: 'd',
    index: '04',
    name: 'Editorial & Telemetry Micro-UI',
    short: 'Telemetry Micro-UI',
    note: 'Six editorial and telemetry pieces — a live SMPTE timecode pill, an expandable ledger row, a zero-CLS streaming card, a focus-trapped dialog shell, an opt-in Web Audio switch and a density-aware filter bar.'
  }
];

export const components = [
  opticalReticleStage.component,
  filmGateFrame.component,
  cutoutParallaxPedestal.component,
  dualPlateCrossfadeHero.component,
  isobarContourBackdrop.component,
  anamorphicStreakCard.component,

  voronoiCrackSeamCompare.component,
  halationFilmGrainOverlay.component,
  chromaticSplitHover.component,
  volumetricLightSweep.component,
  liquidMercuryReveal.component,
  ditheredHalftoneMask.component,

  magneticBrassDial.component,
  solderBeadToggle.component,
  springLoadedTabRail.component,
  protocolFlipCard.component,
  splitFlapDepartureRow.component,
  chladniFrequencySlider.component,

  liveSmpteTimecodePill.component,
  expandableLedgerRow.component,
  zeroClsStreamingCard.component,
  keyboardDialogShell.component,
  optInWebAudioSwitch.component,
  densityAwareFilterBar.component
];
