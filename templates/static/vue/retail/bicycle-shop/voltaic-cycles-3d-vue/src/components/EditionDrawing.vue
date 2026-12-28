<script setup>
// Hand-authored SVG side-elevation technical drawing for each V—01 edition.
// No bitmap assets: frame, wheels, cargo deck, fenders and dimension lines are
// vector geometry, with a slow idle rotation on the spoke groups.
import { computed } from 'vue'
import { EDITIONS } from '../data/platform.js'

const props = defineProps({
  edition: { type: Object, required: true },
  compact: { type: Boolean, default: false },
})

const uid = `ed${Math.random().toString(36).slice(2, 8)}`

const GEO = {
  city: {
    rear: [184, 240],
    front: [468, 240],
    R: 66,
    bb: [272, 250],
    seatTop: [224, 142],
    headTop: [402, 130],
    headBot: [414, 164],
    saddle: [204, 110],
    bar: [392, 96],
    hubR: 14,
    barType: 'flat',
    fenders: [true, true],
    cargo: false,
    knobby: false,
    susp: false,
    wheelbase: '1,090 mm',
    chips: ['120 KM ECO', '16.2 KG', '700 × 40C'],
    callouts: [
      { label: '540 WH SPINE', lx: 252, ly: 104, tx: 300, ty: 196, anchor: 'end' },
      { label: '95 NM HUB', lx: 54, ly: 174, tx: 178, ty: 234, anchor: 'start' },
    ],
  },
  cargo: {
    rear: [150, 240],
    front: [498, 240],
    R: 66,
    bb: [262, 248],
    seatTop: [214, 140],
    headTop: [420, 126],
    headBot: [432, 160],
    saddle: [194, 108],
    bar: [410, 92],
    hubR: 17,
    barType: 'flat',
    fenders: [true, true],
    cargo: true,
    knobby: false,
    susp: false,
    wheelbase: '1,280 mm',
    chips: ['85 KM URBAN', '24.8 KG', '20 × 2.6 IN'],
    callouts: [
      { label: '68 × 42 CM DECK', lx: 40, ly: 86, tx: 112, ty: 152, anchor: 'start' },
      { label: '95 NM HUB', lx: 38, ly: 182, tx: 146, ty: 234, anchor: 'start' },
      { label: '180 KG PAYLOAD', lx: 244, ly: 86, tx: 228, ty: 146, anchor: 'start' },
    ],
  },
  gravel: {
    rear: [176, 240],
    front: [470, 240],
    R: 66,
    bb: [266, 250],
    seatTop: [218, 140],
    headTop: [404, 128],
    headBot: [416, 160],
    saddle: [198, 108],
    bar: [394, 94],
    hubR: 14,
    barType: 'drop',
    fenders: [false, false],
    cargo: false,
    knobby: true,
    susp: true,
    wheelbase: '1,065 mm',
    chips: ['95 KM MIXED', '15.4 KG', '700 × 45C'],
    callouts: [
      { label: '40 MM AIR FORK', lx: 466, ly: 152, tx: 438, ty: 172, anchor: 'start' },
      { label: '95 NM · LOOSE MAP', lx: 30, ly: 170, tx: 170, ty: 234, anchor: 'start' },
    ],
  },
}

const g = computed(() => GEO[props.edition.slug] || GEO.city)

function polar(cx, cy, r, deg) {
  const a = (deg * Math.PI) / 180
  return [+(cx + Math.cos(a) * r).toFixed(1), +(cy - Math.sin(a) * r).toFixed(1)]
}
function arc(cx, cy, r, a0, a1) {
  const p0 = polar(cx, cy, r, a0)
  const p1 = polar(cx, cy, r, a1)
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0
  return `M ${p0[0]} ${p0[1]} A ${r} ${r} 0 ${large} 0 ${p1[0]} ${p1[1]}`
}
const line = (a, b) => `M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`

const spokes = (cx, cy, hubR, R) => {
  const out = []
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * 360
    const p0 = polar(cx, cy, hubR + 2, a)
    const p1 = polar(cx, cy, R - 11, a + (k % 2 ? 5 : -5))
    out.push(`M ${p0[0]} ${p0[1]} L ${p1[0]} ${p1[1]}`)
  }
  return out.join(' ')
}

const knobs = computed(() => {
  if (!g.value.knobby) return []
  const out = []
  for (let k = 0; k < 36; k++) {
    const a = (k / 36) * 360
    out.push({
      x1: polar(g.value.front[0], g.value.front[1], g.value.R, a)[0],
      y1: polar(g.value.front[0], g.value.front[1], g.value.R, a)[1],
      x2: polar(g.value.front[0], g.value.front[1], g.value.R + 5, a)[0],
      y2: polar(g.value.front[0], g.value.front[1], g.value.R + 5, a)[1],
    })
  }
  return out
})

const groundTicks = computed(() => {
  const arr = []
  for (let x = 28; x <= 612; x += 26) arr.push(x)
  return arr
})

const cargoDeck = computed(() => {
  const r = g.value.rear
  return {
    deck: { x: r[0] - 88, y: 150, w: 178, h: 10 },
    box: { x: r[0] - 66, y: 104, w: 134, h: 44 },
    rails: [
      `M ${r[0] - 70} 160 L ${r[0]} 240`,
      `M ${r[0] + 24} 160 L ${r[0] + 8} 240`,
      `M ${r[0] - 86} 150 L ${r[0] - 30} 132`,
      `M ${r[0] + 88} 150 L ${r[0] + 40} 134`,
    ],
  }
})

const styleVars = computed(() => ({
  '--ed-accent': props.edition.accent || '#C6FF3D',
}))
</script>

<template>
  <svg
    class="ed-draw"
    :class="{ 'ed-draw--compact': compact }"
    viewBox="0 0 640 366"
    role="img"
    :aria-label="`Side-elevation technical drawing of the Voltaic ${edition.name}: ${edition.tagline} Key figures: ${edition.rangeLabel}, ${edition.weight}, ${edition.payload} payload, ${edition.tyre} tyres.`"
    :style="styleVars"
    fill="none"
  >
    <defs>
      <pattern :id="`${uid}-grid`" width="32" height="32" patternUnits="userSpaceOnUse">
        <path d="M 32 0 H 0 V 32" stroke="rgba(248,250,252,0.055)" stroke-width="1" />
      </pattern>
      <linearGradient :id="`${uid}-spine`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="var(--ed-accent)" stop-opacity="0.95" />
        <stop offset="1" stop-color="#F8FAFC" stop-opacity="0.5" />
      </linearGradient>
    </defs>

    <!-- drafting grid -->
    <rect x="0" y="0" width="640" height="366" :fill="`url(#${uid}-grid)`" />

    <!-- title block -->
    <g class="ed-draw__mono" fill="#98A1B2" font-size="10" letter-spacing="1.6">
      <text x="26" y="30">FIG. {{ edition.index }} — {{ edition.name.toUpperCase() }}</text>
      <text x="26" y="46" opacity="0.72">SIDE ELEVATION · 1:10 · MM</text>
      <text x="614" y="30" text-anchor="end" fill="var(--ed-accent)">{{ g.chips[0] }}</text>
      <text x="614" y="46" text-anchor="end">{{ g.chips[1] }} · {{ g.chips[2] }}</text>
    </g>

    <!-- ground line + ticks -->
    <g stroke="rgba(248,250,252,0.22)" stroke-width="1">
      <line x1="24" y1="306" x2="616" y2="306" />
      <line v-for="x in groundTicks" :key="x" :x1="x" y1="306" :x2="x - 6" y2="313" opacity="0.55" />
    </g>

    <!-- rear wheel -->
    <g :transform="`translate(${g.rear[0]} ${g.rear[1]})`">
      <circle r="66" stroke="#F8FAFC" stroke-width="2.4" />
      <circle r="56" stroke="#F8FAFC" stroke-opacity="0.45" stroke-width="1" />
      <g class="ed-spin">
        <path :d="spokes(0, 0, g.hubR, 66)" stroke="#F8FAFC" stroke-opacity="0.5" stroke-width="1.1" />
      </g>
      <circle r="27" stroke="#3B82F6" stroke-width="1" stroke-dasharray="3 4" opacity="0.65" />
      <circle :r="g.hubR" stroke="var(--ed-accent)" stroke-width="3.2" />
      <circle :r="g.hubR - 6" stroke="#F8FAFC" stroke-opacity="0.5" stroke-width="1" />
      <path v-if="g.knobby" :d="spokes(0, 0, 32, 66)" stroke="#F8FAFC" stroke-opacity="0.75" stroke-width="2.4" />
    </g>

    <!-- front wheel -->
    <g :transform="`translate(${g.front[0]} ${g.front[1]})`">
      <circle r="66" stroke="#F8FAFC" stroke-width="2.4" />
      <circle r="56" stroke="#F8FAFC" stroke-opacity="0.45" stroke-width="1" />
      <g class="ed-spin ed-spin--rev">
        <path :d="spokes(0, 0, g.hubR, 66)" stroke="#F8FAFC" stroke-opacity="0.5" stroke-width="1.1" />
      </g>
      <circle r="23" stroke="#3B82F6" stroke-width="1" stroke-dasharray="3 4" opacity="0.55" />
      <circle :r="g.hubR - 4" stroke="var(--ed-accent)" stroke-width="2.6" />
      <circle :r="g.hubR - 10" stroke="#F8FAFC" stroke-opacity="0.5" stroke-width="1" />
    </g>
    <g v-if="g.knobby" stroke="#F8FAFC" stroke-opacity="0.7" stroke-width="1.8" stroke-linecap="round">
      <line v-for="(k, i) in knobs" :key="i" :x1="k.x1" :y1="k.y1" :x2="k.x2" :y2="k.y2" />
    </g>

    <!-- fenders -->
    <template v-if="g.fenders[0]">
      <path :d="arc(g.rear[0], g.rear[1], 74, 14, 162)" stroke="var(--ed-accent)" stroke-width="3" stroke-linecap="round" opacity="0.9" />
    </template>
    <template v-if="g.fenders[1]">
      <path :d="arc(g.front[0], g.front[1], 74, 24, 146)" stroke="var(--ed-accent)" stroke-width="3" stroke-linecap="round" opacity="0.9" />
    </template>

    <!-- cargo deck -->
    <g v-if="g.cargo" class="ed-cargo">
      <rect :x="cargoDeck.deck.x" :y="cargoDeck.deck.y" :width="cargoDeck.deck.w" :height="cargoDeck.deck.h" rx="4" stroke="var(--ed-accent)" stroke-width="2.4" />
      <rect :x="cargoDeck.box.x" :y="cargoDeck.box.y" :width="cargoDeck.box.w" :height="cargoDeck.box.h" rx="5" stroke="#3B82F6" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.85" />
      <path :d="cargoDeck.rails.join(' ')" stroke="#F8FAFC" stroke-opacity="0.55" stroke-width="1.5" />
      <path :d="`M ${cargoDeck.deck.x + 16} ${cargoDeck.deck.y + 22} H ${cargoDeck.deck.x + cargoDeck.deck.w - 16} M ${cargoDeck.deck.x + 24} ${cargoDeck.deck.y + 32} H ${cargoDeck.deck.x + cargoDeck.deck.w - 24}`" stroke="#F8FAFC" stroke-opacity="0.35" stroke-width="1.4" />
    </g>

    <!-- frame -->
    <g stroke-linecap="round" stroke-linejoin="round">
      <!-- chainstay / seatstay -->
      <path :d="line(g.bb, g.rear)" stroke="#F8FAFC" stroke-width="4.6" />
      <path :d="line(g.seatTop, g.rear)" stroke="#F8FAFC" stroke-width="3.8" />
      <!-- seat tube & top tube -->
      <path :d="line(g.bb, g.seatTop)" stroke="#F8FAFC" stroke-width="7" />
      <path :d="line(g.seatTop, g.headTop)" stroke="#F8FAFC" stroke-width="6.2" />
      <!-- head tube -->
      <path :d="line(g.headTop, g.headBot)" stroke="#F8FAFC" stroke-width="8.5" />
      <!-- power spine (battery downtube) -->
      <path :d="line(g.headBot, g.bb)" stroke="var(--ed-accent)" stroke-width="14" />
      <path :d="line(g.headBot, g.bb)" stroke="#08090C" stroke-width="4" stroke-dasharray="7 6" opacity="0.62" />
      <!-- fork -->
      <template v-if="g.susp">
        <path :d="line(g.headBot, [g.headBot[0] + 14, g.headBot[1] + 44])" stroke="#F8FAFC" stroke-width="8" />
        <path :d="line([g.headBot[0] + 14, g.headBot[1] + 44], g.front)" stroke="var(--ed-accent)" stroke-width="4.4" />
        <path :d="line([g.headBot[0] - 12, g.headBot[1] - 2], [g.headBot[0] + 26, g.headBot[1] - 2])" stroke="#F8FAFC" stroke-width="5" />
      </template>
      <template v-else>
        <path :d="line(g.headBot, g.front)" stroke="#F8FAFC" stroke-width="5.6" />
      </template>
      <!-- seatpost + saddle -->
      <path :d="line(g.seatTop, [g.saddle[0] + 6, g.saddle[1] + 10])" stroke="#98A1B2" stroke-width="3" />
      <path
        :d="`M ${g.saddle[0] - 28} ${g.saddle[1] + 8} Q ${g.saddle[0] - 8} ${g.saddle[1] - 8} ${g.saddle[0] + 19} ${g.saddle[1] + 1} Q ${g.saddle[0] + 4} ${g.saddle[1] + 11} ${g.saddle[0] - 28} ${g.saddle[1] + 8} Z`"
        fill="#F8FAFC"
        stroke="#F8FAFC"
        stroke-width="2"
      />
      <!-- stem + handlebar -->
      <path :d="line(g.headTop, g.bar)" stroke="#F8FAFC" stroke-width="4" />
      <template v-if="g.barType === 'drop'">
        <path
          :d="`M ${g.bar[0] - 12} ${g.bar[1] - 2} H ${g.bar[0] + 20} Q ${g.bar[0] + 34} ${g.bar[1] + 4} ${g.bar[0] + 26} ${g.bar[1] + 26} H ${g.bar[0] + 8}`"
          stroke="#F8FAFC"
          stroke-width="4"
        />
        <path :d="`M ${g.bar[0] + 22} ${g.bar[1] + 26} L ${g.bar[0] + 34} ${g.bar[1] + 44}`" stroke="#98A1B2" stroke-width="3" />
      </template>
      <template v-else>
        <path :d="`M ${g.bar[0] - 12} ${g.bar[1] - 2} H ${g.bar[0] + 18}`" stroke="#F8FAFC" stroke-width="4.6" />
        <path :d="`M ${g.bar[0] + 12} ${g.bar[1]} L ${g.bar[0] + 30} ${g.bar[1] + 12}`" stroke="#98A1B2" stroke-width="2.6" />
      </template>
      <!-- crank -->
      <circle :cx="g.bb[0]" :cy="g.bb[1]" r="15" stroke="#F8FAFC" stroke-width="2" fill="#0C0E13" />
      <path :d="line(g.bb, [g.bb[0] + 12, g.bb[1] + 24])" stroke="#F8FAFC" stroke-width="4" />
      <circle :cx="g.bb[0] + 12" :cy="g.bb[1] + 24" r="4" fill="var(--ed-accent)" />
      <!-- headlight -->
      <circle :cx="g.headBot[0] + 10" :cy="g.headBot[1] + 2" r="4.5" fill="var(--ed-accent)" />
    </g>

    <!-- callouts -->
    <g class="ed-draw__callout">
      <template v-for="c in g.callouts" :key="c.label">
        <line :x1="c.lx" :y1="c.ly" :x2="c.tx" :y2="c.ty" stroke="#98A1B2" stroke-width="0.9" stroke-dasharray="2 3" />
        <circle :cx="c.tx" :cy="c.ty" r="2.6" fill="var(--ed-accent)" />
        <text :x="c.lx" :y="c.ly - 6" :text-anchor="c.anchor" fill="#F8FAFC" font-size="9.5" letter-spacing="1.2">{{ c.label }}</text>
      </template>
    </g>

    <!-- wheelbase dimension -->
    <g class="ed-draw__dim" stroke="#3B82F6" stroke-width="1.1">
      <line :x1="g.rear[0]" y1="336" :x2="g.front[0]" y2="336" />
      <line :x1="g.rear[0]" y1="328" :x2="g.rear[0]" y2="344" />
      <line :x1="g.front[0]" y1="328" :x2="g.front[0]" y2="344" />
      <text :x="(g.rear[0] + g.front[0]) / 2" y="330" text-anchor="middle" fill="#3B82F6" font-size="9" letter-spacing="1.4" stroke="none">
        WHEELBASE {{ g.wheelbase }}
      </text>
    </g>
  </svg>
</template>
