/* The pack's single source of truth in the browser: 20 modules, four families of five. */

import * as bouncingBall from './modules/bouncing-ball.js';
import * as spinnerArc from './modules/spinner-arc.js';
import * as bouncingDots from './modules/bouncing-dots.js';
import * as pulseRings from './modules/pulse-rings.js';
import * as indeterminateBar from './modules/indeterminate-bar.js';

import * as skeletonShimmer from './modules/skeleton-shimmer.js';
import * as orbit from './modules/orbit.js';
import * as equalizerBars from './modules/equalizer-bars.js';
import * as squareMorph from './modules/square-morph.js';
import * as liquidFill from './modules/liquid-fill.js';

import * as dotGridWave from './modules/dot-grid-wave.js';
import * as infinityTrail from './modules/infinity-trail.js';
import * as flippingSquare from './modules/flipping-square.js';
import * as gradientRing from './modules/gradient-ring.js';
import * as typingDots from './modules/typing-dots.js';

import * as spokeSpinner from './modules/spoke-spinner.js';
import * as percentBar from './modules/percent-bar.js';
import * as chasingSquares from './modules/chasing-squares.js';
import * as textShimmer from './modules/text-shimmer.js';
import * as batteryCharge from './modules/battery-charge.js';

export const groups = [
  {
    id: 'a',
    index: '01',
    name: 'Core Spinners & Pulses',
    short: 'Core',
    note: 'The everyday loading vocabulary: a gravity-eased bouncing ball with squash and shadow, a breathing SVG spinner arc, three staggered bouncing dots, expanding pulse rings and a dual-phase indeterminate bar.'
  },
  {
    id: 'b',
    index: '02',
    name: 'Surfaces, Shapes & Fluid',
    short: 'Surfaces',
    note: 'Loaders that hold a surface or shape: a content-card skeleton with diagonal sheen, two counter-rotating orbits, five pumping equalizer bars, a square that morphs into a circle, and a liquid-fill gauge with a live 0–100% scrubber.'
  },
  {
    id: 'c',
    index: '03',
    name: 'Grids, Trails & Kinetic Geometry',
    short: 'Kinetic',
    note: 'Geometry in motion: a 4 × 4 dot grid pulsing on a diagonal wave, a comet with a fading tail on a figure-eight track, a 3D tumbling tile, a conic gradient ring with a glowing tip, and a chat typing bubble.'
  },
  {
    id: 'd',
    index: '04',
    name: 'Precision Readouts & Determinate Progress',
    short: 'Progress',
    note: 'Measured progress and precise spinners: a twelve-spoke radial spinner, a determinate percent bar with live scrubber, eight chasing squares, a shimmering loading headline, and a battery charge widget with amber, cyan and mint levels.'
  }
];

export const components = [
  bouncingBall.component,
  spinnerArc.component,
  bouncingDots.component,
  pulseRings.component,
  indeterminateBar.component,

  skeletonShimmer.component,
  orbit.component,
  equalizerBars.component,
  squareMorph.component,
  liquidFill.component,

  dotGridWave.component,
  infinityTrail.component,
  flippingSquare.component,
  gradientRing.component,
  typingDots.component,

  spokeSpinner.component,
  percentBar.component,
  chasingSquares.component,
  textShimmer.component,
  batteryCharge.component
];
