/* The pack's single source of truth in the browser: 30 modules, five groups. */

import * as magneticPillNav from './components/magnetic-pill-nav.js';
import * as splitCurtainDrawer from './components/split-curtain-drawer.js';
import * as radialCommandWheel from './components/radial-command-wheel.js';
import * as breadcrumbMorphTrail from './components/breadcrumb-morph-trail.js';
import * as keyboardChordPalette from './components/keyboard-chord-palette.js';
import * as dockMagnifierBar from './components/dock-magnifier-bar.js';

import * as specularFoilCard from './components/specular-foil-card.js';
import * as parallaxDepthLayers from './components/parallax-depth-layers.js';
import * as flipLedgerCard from './components/flip-ledger-card.js';
import * as isometricStackDeck from './components/isometric-stack-deck.js';
import * as perspectiveLoupeCard from './components/perspective-loupe-card.js';
import * as hologramEdgeFrame from './components/hologram-edge-frame.js';

import * as chapterSpineScrubber from './components/chapter-spine-scrubber.js';
import * as velocitySkewMarquee from './components/velocity-skew-marquee.js';
import * as pinnedStepTimeline from './components/pinned-step-timeline.js';
import * as readingArcRing from './components/reading-arc-ring.js';
import * as stickyHeaderCompress from './components/sticky-header-compress.js';
import * as horizonParallaxStrip from './components/horizon-parallax-strip.js';

import * as sparklineHoverProbe from './components/sparkline-hover-probe.js';
import * as matrixStatusGrid from './components/matrix-status-grid.js';
import * as liveDeltaTicker from './components/live-delta-ticker.js';
import * as segmentedMeterBar from './components/segmented-meter-bar.js';
import * as radialGaugeDial from './components/radial-gauge-dial.js';
import * as diffSplitCompare from './components/diff-split-compare.js';

import * as holdToConfirmRing from './components/hold-to-confirm-ring.js';
import * as springDetentSlider from './components/spring-detent-slider.js';
import * as multiStatePillToggle from './components/multi-state-pill-toggle.js';
import * as tagTokenComposer from './components/tag-token-composer.js';
import * as toastStackQueue from './components/toast-stack-queue.js';
import * as dragReorderList from './components/drag-reorder-list.js';

export const groups = [
  { id: 'navigation', index: '01', name: 'Kinetic Navigation & Drawers', note: 'Ways in and out: rails that lean, curtains that drop, wheels that fan, palettes that filter.' },
  { id: 'depth', index: '02', name: '3D Tilt & Depth Cards', note: 'Panels with thickness — specular foil, layered depth, stacked plate decks and edge light.' },
  { id: 'scroll', index: '03', name: 'Scroll & Progress Mechanics', note: 'Scrubbing, skewing, compressing and reading: mechanics that publish their own position.' },
  { id: 'telemetry', index: '04', name: 'Data & Telemetry Micro-UI', note: 'Small instruments: sparkline probes, status matrices, meters, dials and diffs.' },
  { id: 'controls', index: '05', name: 'Tactile & Interactive Controls', note: 'Controls with weight and refusal: hold rings, detents, toggles, tokens and drag order.' }
];

export const components = [
  magneticPillNav,
  splitCurtainDrawer,
  radialCommandWheel,
  breadcrumbMorphTrail,
  keyboardChordPalette,
  dockMagnifierBar,
  specularFoilCard,
  parallaxDepthLayers,
  flipLedgerCard,
  isometricStackDeck,
  perspectiveLoupeCard,
  hologramEdgeFrame,
  chapterSpineScrubber,
  velocitySkewMarquee,
  pinnedStepTimeline,
  readingArcRing,
  stickyHeaderCompress,
  horizonParallaxStrip,
  sparklineHoverProbe,
  matrixStatusGrid,
  liveDeltaTicker,
  segmentedMeterBar,
  radialGaugeDial,
  diffSplitCompare,
  holdToConfirmRing,
  springDetentSlider,
  multiStatePillToggle,
  tagTokenComposer,
  toastStackQueue,
  dragReorderList
];
