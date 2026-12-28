/* The pack's single source of truth in the browser: 24 modules, four groups of six. */

import * as grabThrowMedallion from './modules/grab-throw-swinging-medallion.js';
import * as diagonalCordWipeStage from './modules/diagonal-cord-wipe-split-stage.js';
import * as dualPendulumCradle from './modules/dual-pendulum-newtons-cradle.js';
import * as elasticTetherBadge from './modules/elastic-tether-badge.js';
import * as gravityDropLogoReveal from './modules/gravity-drop-logo-reveal.js';
import * as magneticCordAnchor from './modules/magnetic-cord-anchor.js';

import * as cordAngleWipeHeadline from './modules/cord-angle-diagonal-wipe-headline.js';
import * as questionAnswerSweepMarquee from './modules/question-answer-sweep-marquee.js';
import * as curtainBladeSplitCard from './modules/curtain-blade-split-card.js';
import * as rotatingBeamSpotlightWipe from './modules/rotating-beam-spotlight-wipe.js';
import * as elasticBandAccordion from './modules/elastic-band-accordion.js';
import * as dualToneInversionPill from './modules/dual-tone-inversion-pill.js';

import * as specularBevelTile from './modules/specular-bevel-tile-grommet.js';
import * as dynamicShadowOffsetTag from './modules/dynamic-shadow-offset-tag.js';
import * as tiltResponsiveKeychain from './modules/tilt-responsive-keychain-badge.js';
import * as flippableBrassTag from './modules/flippable-brass-tag.js';
import * as foilEdgeMedallion from './modules/foil-edge-medallion.js';
import * as interactiveCustomiseDrawer from './modules/interactive-customise-drawer.js';

import * as industryPresetSwitcher from './modules/industry-preset-switcher-pill.js';
import * as liveSwingSpeedSlider from './modules/live-swing-speed-slider.js';
import * as uploadMarkDropzone from './modules/upload-your-mark-dropzone-tile.js';
import * as kineticWordCycleHeadline from './modules/kinetic-word-cycle-headline.js';
import * as scrollPendulumImpulse from './modules/scroll-triggered-pendulum-impulse.js';
import * as tactileSoundTickToggle from './modules/tactile-sound-tick-toggle.js';

export const groups = [
  {
    id: 'a',
    index: '01',
    name: 'Pendulum & Physics Tiles',
    short: 'Pendulum & Physics',
    note: 'Six physics-first pieces — a grab-and-throw medallion, the diagonal cord-wipe split stage, a Newton\u2019s cradle pair, an elastic tether badge, a gravity-drop logo reveal and a magnetic cord anchor.'
  },
  {
    id: 'b',
    index: '02',
    name: 'Kinetic Wipe & Clip-Path Reveals',
    short: 'Kinetic Wipe',
    note: 'Six clip-path reveals — a cord-angle headline wipe, a question-to-answer sweep marquee, a curtain-blade split card, a rotating beam spotlight, an elastic band accordion and a dual-tone inversion pill.'
  },
  {
    id: 'c',
    index: '03',
    name: '3D Glossy Medallions & Tactile Tags',
    short: 'Medallions & Tags',
    note: 'Six tactile 3D pieces — a specular bevel tile with grommet, a dynamic shadow-offset tag, a tilt-responsive keychain badge, a flippable brass tag, a foil-edge medallion and an interactive customise drawer.'
  },
  {
    id: 'd',
    index: '04',
    name: 'Hero & Nav Micro-Interactions',
    short: 'Hero & Nav',
    note: 'Six hero-and-nav controls — an industry preset switcher, a live swing-speed slider, a mark upload dropzone, a kinetic word-cycle headline, a scroll-triggered impulse and a tactile sound-tick toggle.'
  }
];

export const components = [
  grabThrowMedallion.component,
  diagonalCordWipeStage.component,
  dualPendulumCradle.component,
  elasticTetherBadge.component,
  gravityDropLogoReveal.component,
  magneticCordAnchor.component,

  cordAngleWipeHeadline.component,
  questionAnswerSweepMarquee.component,
  curtainBladeSplitCard.component,
  rotatingBeamSpotlightWipe.component,
  elasticBandAccordion.component,
  dualToneInversionPill.component,

  specularBevelTile.component,
  dynamicShadowOffsetTag.component,
  tiltResponsiveKeychain.component,
  flippableBrassTag.component,
  foilEdgeMedallion.component,
  interactiveCustomiseDrawer.component,

  industryPresetSwitcher.component,
  liveSwingSpeedSlider.component,
  uploadMarkDropzone.component,
  kineticWordCycleHeadline.component,
  scrollPendulumImpulse.component,
  tactileSoundTickToggle.component
];
