/* The pack's single source of truth in the browser: 24 modules, four groups. */

import * as isobar from './modules/isobar-contour-cta-field.js';
import * as burin from './modules/burin-copperplate-hatch.js';
import * as voronoi from './modules/voronoi-crack-seam-compare.js';
import * as chladni from './modules/chladni-wave-slider.js';
import * as oilSlick from './modules/iridescent-oil-slick-plane.js';
import * as foil from './modules/holographic-foil-card.js';

import * as asciiPlasma from './modules/ascii-plasma-field.js';
import * as asciiTerrain from './modules/ascii-terrain-parallax.js';
import * as eclipse from './modules/ascii-solar-eclipse-corona.js';
import * as letterpress from './modules/letterpress-quoin-lockup.js';
import * as coverflow from './modules/caustic-coverflow-pane.js';
import * as dialogEmerge from './modules/dialog-emerge-trigger.js';

import * as solder from './modules/solder-bead-toggle.js';
import * as sundial from './modules/sundial-time-picker.js';
import * as dovetail from './modules/dovetail-stepper.js';
import * as gravityWell from './modules/gravity-well-button.js';
import * as brokenGrid from './modules/broken-grid-tilt-card.js';
import * as prismSplit from './modules/prism-split-display.js';

import * as taskQueue from './modules/agent-task-queue.js';
import * as waterfall from './modules/inference-waterfall-trace.js';
import * as taintFlow from './modules/taint-flow-guardrail-bar.js';
import * as contextMeter from './modules/context-window-meter.js';
import * as runTimeline from './modules/workflow-run-timeline.js';
import * as riskGate from './modules/approval-risk-gate.js';

export const groups = [
  {
    id: 'a',
    index: '01',
    name: 'Canvas & Shader Surfaces',
    short: 'Surfaces',
    note: 'Six surfaces computed per pixel: marching-squares isobars, a burin engraving, real Voronoi cells, the Chladni standing-wave solution, thin-film interference and a foil laminate that shifts with the tilt.'
  },
  {
    id: 'b',
    index: '02',
    name: 'ASCII & Kinetic Physics',
    short: 'ASCII',
    note: 'Six kinetic pieces: three ASCII fields on canvas, a forme locked by quoins, a caustic coverflow on a glass rail, and a dialog that unfolds from the button that opened it.'
  },
  {
    id: 'c',
    index: '03',
    name: 'CSS-3D & Micro-Craft',
    short: 'Micro-Craft',
    note: 'Six controls with real craft: a solder bead that melts, a gnomon dial, a dovetail key, per-letter gravity, plates off register that resolve on touch, and a prism split.'
  },
  {
    id: 'd',
    index: '04',
    name: 'Agent & Telemetry UI',
    short: 'Telemetry',
    note: 'Six working panels: a queue that promotes its own items, an inference waterfall, a taint rail with live guardrails, a context meter, a run timeline and an approval gate that refuses.'
  }
];

export const components = [
  isobar.component,
  burin.component,
  voronoi.component,
  chladni.component,
  oilSlick.component,
  foil.component,

  asciiPlasma.component,
  asciiTerrain.component,
  eclipse.component,
  letterpress.component,
  coverflow.component,
  dialogEmerge.component,

  solder.component,
  sundial.component,
  dovetail.component,
  gravityWell.component,
  brokenGrid.component,
  prismSplit.component,

  taskQueue.component,
  waterfall.component,
  taintFlow.component,
  contextMeter.component,
  runTimeline.component,
  riskGate.component
];
