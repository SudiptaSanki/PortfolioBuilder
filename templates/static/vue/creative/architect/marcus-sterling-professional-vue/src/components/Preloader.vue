<script setup>
// Blueprint-line SVG draw reveal (~0.7 s), skipped entirely under
// prefers-reduced-motion (App never mounts this component then).
import { ref, onMounted, onBeforeUnmount } from 'vue'

const emit = defineEmits(['done'])

const leaving = ref(false)
let t1 = 0
let t2 = 0

// ---- generate the diagrid elevation as draw-ready SVG paths ----------------
const VB_W = 1200
const VB_H = 750
const FLOORS = 10
const COLS = 8
const BASE_Y = 562
const TOP_Y = 148
const CX = 640
const HALF_BASE = 96
const HALF_TOP = 62

const halfW = (f) => HALF_BASE - (HALF_BASE - HALF_TOP) * Math.pow(f / FLOORS, 1.3)
const px = (i, f) => CX - halfW(f) + (i / COLS) * halfW(f) * 2
const py = (f) => BASE_Y - (f / FLOORS) * (BASE_Y - TOP_Y)
const fmt = (n) => n.toFixed(1)

const paths = []
// outline (two edges + top/bottom caps)
paths.push({
  d: `M${fmt(px(0, 0))} ${fmt(py(0))} L${fmt(px(0, FLOORS))} ${fmt(py(FLOORS))} L${fmt(px(COLS, FLOORS))} ${fmt(py(FLOORS))} L${fmt(px(COLS, 0))} ${fmt(py(0))}`,
  cls: 'bp--outline',
  group: 'outline',
})
// diagrid zig-zag per bay/floor
for (let f = 0; f < FLOORS; f++) {
  for (let i = 0; i < COLS; i++) {
    const a = (i + f) % 2 === 0
    const x1 = a ? px(i, f) : px(i, f + 1)
    const y1 = a ? py(f) : py(f + 1)
    const x2 = a ? px(i + 1, f + 1) : px(i + 1, f)
    const y2 = a ? py(f + 1) : py(f)
    paths.push({ d: `M${fmt(x1)} ${fmt(y1)} L${fmt(x2)} ${fmt(y2)}`, cls: 'bp--diag', group: 'diag' })
  }
}
// floor lines
for (let f = 0; f <= FLOORS; f++) {
  paths.push({ d: `M${fmt(px(0, f))} ${fmt(py(f))} L${fmt(px(COLS, f))} ${fmt(py(f))}`, cls: 'bp--floor', group: 'floor' })
}
// centre axis
paths.push({ d: `M${CX} 96 L${CX} 600`, cls: 'bp--axis', group: 'axis' })
// ground line
paths.push({ d: `M300 ${BASE_Y} L980 ${BASE_Y}`, cls: 'bp--ground', group: 'ground' })
// vertical dimension line
paths.push({ d: `M352 ${TOP_Y} L352 ${BASE_Y}`, cls: 'bp--dim', group: 'dim' })
paths.push({ d: `M344 ${TOP_Y} L360 ${TOP_Y} M344 ${BASE_Y} L360 ${BASE_Y} M344 ${(TOP_Y + BASE_Y) / 2} L360 ${(TOP_Y + BASE_Y) / 2}`, cls: 'bp--dim', group: 'dim' })
// level ticks
paths.push({ d: `M292 ${TOP_Y} L340 ${TOP_Y} M292 ${(TOP_Y + BASE_Y) / 2} L340 ${(TOP_Y + BASE_Y) / 2} M292 ${BASE_Y} L340 ${BASE_Y}`, cls: 'bp--dim', group: 'dim' })
// horizontal dimension
paths.push({ d: `M${fmt(px(0, 0))} 612 L${fmt(px(COLS, 0))} 612`, cls: 'bp--dim', group: 'dim' })
paths.push({ d: `M${fmt(px(0, 0))} 604 L${fmt(px(0, 0))} 620 M${fmt(px(COLS, 0))} 604 L${fmt(px(COLS, 0))} 620`, cls: 'bp--dim', group: 'dim' })
// sheet frame + crop marks
paths.push({ d: `M34 34 H${VB_W - 34} V${VB_H - 34} H34 Z`, cls: 'bp--frame', group: 'frame' })
paths.push({ d: `M56 56 H240 M56 56 V150`, cls: 'bp--mark', group: 'mark' })
paths.push({ d: `M${VB_W - 300} ${VB_H - 140} H${VB_W - 56} V${VB_H - 56} H${VB_W - 420} V${VB_H - 100}`, cls: 'bp--frame', group: 'frame' })
// scale bar
paths.push({ d: `M300 652 H520 M300 644 V660 M420 644 V660 M520 644 V660`, cls: 'bp--dim', group: 'dim' })

// stagger: draw order grouping so the whole sheet reads in ~0.66 s
const groups = ['frame', 'mark', 'axis', 'ground', 'outline', 'floor', 'diag', 'dim']
let k = 0
for (const g of groups) {
  const inG = paths.filter((p) => p.group === g)
  inG.forEach((p, j) => {
    p.delay = Math.round((g === 'diag' ? 120 : 0) + (k % 14) * 12 + j * 3)
    k++
  })
}

onMounted(() => {
  t1 = window.setTimeout(() => {
    leaving.value = true
  }, 700)
  t2 = window.setTimeout(() => emit('done'), 1090)
})

onBeforeUnmount(() => {
  clearTimeout(t1)
  clearTimeout(t2)
})
</script>

<template>
  <div id="preloader" class="pre" :class="{ 'is-leaving': leaving }" role="status" aria-label="Loading — drawing sheet 01">
    <svg class="pre__svg" :viewBox="`0 0 ${VB_W} ${VB_H}`" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path
        v-for="(p, i) in paths"
        :key="i"
        :d="p.d"
        pathLength="1"
        class="bp"
        :class="p.cls"
        :style="{ animationDelay: p.delay + 'ms' }"
      />
    </svg>

    <div class="pre__meta pre__meta--tl" aria-hidden="true">
      <span class="pre__brand">STERLING</span>
      <small>FACADE &amp; STRUCTURE · SHEET MS-2026/01 · REV C</small>
    </div>

    <div class="pre__meta pre__meta--levels mono" aria-hidden="true">
      <span>+48.000</span>
      <span>+24.000</span>
      <span>±0.000</span>
    </div>

    <div class="pre__meta pre__meta--bl" aria-hidden="true">
      <span class="mono">DIAGRID ELEVATION — TOWER MS-01</span>
      <small class="mono">16 COLUMNS × 12 STOREYS · SCALE 1:100 · DRAWING 01</small>
    </div>

    <div class="pre__bar" aria-hidden="true"><i></i></div>
  </div>
</template>

<style scoped>
.pre {
  position: fixed;
  inset: 0;
  z-index: 600;
  background:
    radial-gradient(60% 55% at 54% 46%, rgba(37, 70, 128, 0.32) 0%, transparent 70%),
    linear-gradient(rgba(148, 163, 184, 0.055) 1px, transparent 1px) 0 0 / 48px 48px,
    linear-gradient(90deg, rgba(148, 163, 184, 0.055) 1px, transparent 1px) 0 0 / 48px 48px,
    var(--navy-950, #050a14);
  color: var(--platinum, #f8fafc);
  transition: clip-path 0.42s cubic-bezier(0.76, 0, 0.24, 1), opacity 0.3s ease 0.08s;
  clip-path: inset(0 0 0 0);
  pointer-events: auto;
}

.pre.is-leaving {
  clip-path: inset(0 0 100% 0);
  opacity: 0.92;
  pointer-events: none;
}

.pre__svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.bp {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: bpDraw 0.36s cubic-bezier(0.3, 0.6, 0.2, 1) forwards;
}

.bp--frame {
  stroke: rgba(148, 163, 184, 0.5);
  stroke-width: 1.2;
}

.bp--mark {
  stroke: rgba(148, 163, 184, 0.55);
  stroke-width: 1.2;
}

.bp--axis {
  stroke: rgba(148, 163, 184, 0.32);
  stroke-width: 1;
}

.bp--ground {
  stroke: rgba(248, 250, 252, 0.62);
  stroke-width: 1.5;
}

.bp--outline {
  stroke: var(--platinum, #f8fafc);
  stroke-width: 2;
}

.bp--floor {
  stroke: rgba(148, 163, 184, 0.55);
  stroke-width: 1;
}

.bp--diag {
  stroke: var(--amber, #f59e0b);
  stroke-width: 1.7;
  filter: drop-shadow(0 0 4px rgba(245, 158, 11, 0.55));
}

.bp--dim {
  stroke: rgba(148, 163, 184, 0.78);
  stroke-width: 1.1;
}

.pre__meta {
  position: absolute;
  display: flex;
  flex-direction: column;
  gap: 6px;
  opacity: 0;
  animation: preMeta 0.34s ease 0.36s forwards;
}

.pre__meta--tl {
  top: clamp(22px, 4vw, 48px);
  left: clamp(22px, 4.4vw, 60px);
}

.pre__brand {
  font-family: var(--font-display, sans-serif);
  font-weight: 800;
  font-size: clamp(22px, 2.6vw, 34px);
  letter-spacing: 0.04em;
  line-height: 1;
}

.pre__meta small,
.pre__meta .mono {
  font-family: var(--font-mono, monospace);
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--pewter, #94a3b8);
}

.pre__meta--levels {
  top: 34%;
  left: clamp(10px, 21.5vw, 300px);
  justify-content: space-between;
  height: 52%;
  font-size: 9.5px;
  color: var(--pewter, #94a3b8);
  letter-spacing: 0.12em;
}

.pre__meta--bl {
  bottom: clamp(24px, 4.6vw, 56px);
  left: clamp(22px, 4.4vw, 60px);
  gap: 7px;
}

.pre__meta--bl .mono:first-child {
  color: var(--amber, #f59e0b);
  font-size: 11px;
  letter-spacing: 0.18em;
}

.pre__bar {
  position: absolute;
  left: clamp(22px, 4.4vw, 60px);
  right: clamp(22px, 4.4vw, 60px);
  bottom: clamp(14px, 2.4vw, 26px);
  height: 2px;
  background: rgba(148, 163, 184, 0.2);
  overflow: hidden;
}

.pre__bar i {
  display: block;
  height: 100%;
  width: 100%;
  background: linear-gradient(90deg, var(--amber-deep, #b45309), var(--amber, #f59e0b), var(--amber-bright, #fbbf24));
  transform-origin: 0 50%;
  transform: scaleX(0);
  animation: preBar 0.7s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}

@keyframes bpDraw {
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes preMeta {
  to {
    opacity: 1;
  }
}

@keyframes preBar {
  to {
    transform: scaleX(1);
  }
}

@media (max-width: 720px) {
  .pre__meta--levels {
    display: none;
  }

  .bp--diag {
    stroke-width: 2.1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bp,
  .pre__bar i {
    animation: none;
    stroke-dashoffset: 0;
    transform: none;
  }

  .pre__meta {
    animation: none;
    opacity: 1;
  }
}
</style>
