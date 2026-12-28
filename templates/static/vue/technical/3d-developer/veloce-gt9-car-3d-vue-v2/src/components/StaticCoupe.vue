<script setup>
import { computed } from 'vue'
import { PAINT_BY_ID, CALIPER_BY_ID, LOOK_RENDER } from '../data/showroom'

const props = defineProps({
  paint: { type: String, default: 'titanium' },
  wheel: { type: String, default: 'forged' },
  caliper: { type: String, default: 'cyan' },
  look: { type: String, default: 'showroom' },
})

function mix(hex, target, t) {
  const n = parseInt(hex.slice(1), 16)
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255
  const tr = (target >> 16) & 255, tg = (target >> 8) & 255, tb = target & 255
  return '#' + [r + (tr - r) * t, g + (tg - g) * t, b + (tb - b) * t].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')
}

const paint = computed(() => PAINT_BY_ID[props.paint] || PAINT_BY_ID.titanium)
const caliperHex = computed(() => (CALIPER_BY_ID[props.caliper] || CALIPER_BY_ID.cyan).hex)
const lookBg = computed(() => {
  const L = LOOK_RENDER[props.look] || LOOK_RENDER.showroom
  return `radial-gradient(120% 95% at 50% 38%, ${mix(L.bg, 0xffffff, 0.14)} 0%, ${L.bg} 62%)`
})
const stops = computed(() => ({
  hi: mix(paint.value.hex, 0xffffff, paint.value.satin ? 0.22 : 0.3),
  mid: paint.value.hex,
  lo: mix(paint.value.hex, 0x000000, paint.value.satin ? 0.42 : 0.6),
  rim: mix(paint.value.hex, 0xffffff, 0.55),
  glass: mix(paint.value.hex, 0x06090d, 0.72),
}))

const polar = (r, a) => [Math.cos(a) * r, Math.sin(a) * r]

const spokes = computed(() => {
  const out = []
  if (props.wheel === 'track') {
    for (let i = 0; i < 10; i += 1) {
      const a = (i / 10) * Math.PI * 2 + Math.PI / 10
      const [x1, y1] = polar(11, a)
      const [x2, y2] = polar(42, a)
      out.push({ x1, y1, x2, y2 })
    }
  } else {
    // forged: five Y-spokes (short stem plus two arms)
    for (let k = 0; k < 5; k += 1) {
      const a = (k / 5) * Math.PI * 2
      const [sx1, sy1] = polar(11, a)
      const [sx2, sy2] = polar(23, a)
      out.push({ x1: sx1, y1: sy1, x2: sx2, y2: sy2, w: 5.4 })
      for (const off of [-0.17, 0.17]) {
        const [x1, y1] = polar(21, a + off)
        const [x2, y2] = polar(42, a + off * 1.25)
        out.push({ x1, y1, x2, y2, w: 4.6 })
      }
    }
  }
  return out
})

const slotPaths = computed(() => {
  const out = []
  for (let k = 0; k < 5; k += 1) {
    const mid = (k / 5) * Math.PI * 2 + 0.3
    const h = 0.25
    const outer = []
    const inner = []
    for (let i = 0; i <= 6; i += 1) outer.push(polar(35, mid - h + (2 * h * i) / 6))
    for (let i = 6; i >= 0; i -= 1) inner.push(polar(17, mid - h + (2 * h * i) / 6))
    const pts = outer.concat(inner).map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ') + ' Z'
    out.push(pts)
  }
  return out
})
</script>

<template>
  <div class="static-coupe" :style="{ background: lookBg }" aria-hidden="true">
    <svg viewBox="0 0 1200 460" preserveAspectRatio="xMidYMid meet" role="presentation">
      <defs>
        <linearGradient id="sc-paint" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" :stop-color="stops.hi" />
          <stop offset="0.42" :stop-color="stops.mid" />
          <stop offset="1" :stop-color="stops.lo" />
        </linearGradient>
        <linearGradient id="sc-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#8aa3b8" stop-opacity="0.55" />
          <stop offset="0.25" :stop-color="stops.glass" />
          <stop offset="1" stop-color="#070b10" stop-opacity="0.96" />
        </linearGradient>
        <radialGradient id="sc-shadow">
          <stop offset="0" stop-color="#020304" stop-opacity="0.78" />
          <stop offset="0.6" stop-color="#020304" stop-opacity="0.42" />
          <stop offset="1" stop-color="#020304" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="sc-rim" cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stop-color="#f2f5f8" />
          <stop offset="0.55" stop-color="#aab3bd" />
          <stop offset="1" stop-color="#565e69" />
        </radialGradient>
        <filter id="sc-glow" x="-60%" y="-150%" width="220%" height="400%">
          <feGaussianBlur stdDeviation="7" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="sc-glow-red" x="-60%" y="-150%" width="220%" height="400%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      <!-- showroom floor line -->
      <line x1="40" y1="362" x2="1160" y2="362" stroke="rgba(217,223,229,0.14)" stroke-width="1.5" />
      <ellipse cx="600" cy="366" rx="500" ry="22" fill="url(#sc-shadow)" />

      <!-- body shell -->
      <path
        d="M 70 240
           C 97 236 130 230 190 214
           C 280 168 380 128 500 118
           C 560 113 610 116 660 148
           C 690 168 716 194 742 214
           C 850 222 980 232 1080 264
           C 1112 274 1136 286 1140 302
           C 1144 326 1112 344 1058 348
           L 948 352
           A 80 80 0 1 0 790 352
           L 410 352
           A 80 80 0 1 0 250 352
           L 150 352
           C 108 350 80 338 72 316
           C 62 290 62 256 70 240 Z"
        fill="url(#sc-paint)"
        stroke="rgba(255,255,255,0.16)"
        stroke-width="1.5"
      />
      <!-- shoulder highlight -->
      <path d="M 150 238 C 400 216 800 226 1096 272" fill="none" stroke="rgba(255,255,255,0.38)" stroke-width="2.4" stroke-linecap="round" opacity="0.7" />
      <!-- rocker shadow -->
      <path d="M 250 346 L 790 346 L 800 354 L 244 354 Z" fill="rgba(4,6,9,0.55)" />
      <!-- chin splitter tucked under the nose -->
      <path d="M 1068 336 C 1100 336 1128 334 1146 330 L 1140 342 C 1120 348 1090 350 1058 349 Z" fill="rgba(6,8,11,0.92)" />
      <!-- ducktail lip -->
      <path d="M 66 244 C 96 230 132 226 176 216 L 182 224 C 136 234 102 240 76 254 Z" fill="rgba(6,8,11,0.85)" />

      <!-- glass canopy -->
      <path
        d="M 744 210
           C 698 158 634 118 548 112
           C 452 108 356 152 262 212
           C 400 224 610 218 744 210 Z"
        fill="url(#sc-glass)"
        stroke="rgba(190,214,232,0.35)"
        stroke-width="1.5"
      />
      <path d="M 330 196 C 420 148 540 124 630 130" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="3" stroke-linecap="round" opacity="0.55" />

      <!-- side mirror -->
      <path d="M 706 204 l 26 -12 l 14 4 l -8 12 z" :fill="stops.mid" stroke="rgba(255,255,255,0.25)" stroke-width="1" />

      <!-- headlight blade + DRL -->
      <g filter="url(#sc-glow)">
        <path d="M 986 246 L 1092 276" fill="none" stroke="#e6f4ff" stroke-width="5" stroke-linecap="round" />
        <path d="M 1016 270 L 1070 284" fill="none" stroke="#bfe0ff" stroke-width="2.6" stroke-linecap="round" opacity="0.9" />
      </g>
      <!-- tail blade -->
      <g filter="url(#sc-glow-red)">
        <path d="M 76 256 L 174 238" fill="none" stroke="#ff2a3a" stroke-width="5" stroke-linecap="round" />
        <path d="M 84 244 L 84 258" fill="none" stroke="#ff2a3a" stroke-width="3" stroke-linecap="round" />
      </g>

      <!-- wheels -->
      <g v-for="cx in [330, 870]" :key="cx" :transform="`translate(${cx} 300)`">
        <circle r="62" fill="#0e1014" stroke="#1d2127" stroke-width="3" />
        <circle r="45" fill="url(#sc-rim)" />
        <circle r="45" fill="none" stroke="#2a2f37" stroke-width="2" />
        <path d="M -22 -25 A 34 34 0 0 1 -8 -33" fill="none" :stroke="caliperHex" stroke-width="8" stroke-linecap="round" />
        <template v-if="wheel === 'aero'">
          <circle r="43" fill="#b6bec8" />
          <path v-for="(d, i) in slotPaths" :key="i" :d="d" fill="#0f1216" opacity="0.92" />
          <circle r="12" fill="#22262c" stroke="#9aa3ad" stroke-width="2" />
        </template>
        <template v-else>
          <line
            v-for="(s, i) in spokes"
            :key="i"
            :x1="s.x1" :y1="s.y1" :x2="s.x2" :y2="s.y2"
            stroke="#dfe5ec"
            :stroke-width="s.w || 3.4"
            stroke-linecap="round"
          />
          <circle v-if="wheel === 'track'" r="10" :fill="caliperHex" stroke="#1a1d22" stroke-width="2" />
          <circle v-else r="11" fill="#22262c" stroke="#9aa3ad" stroke-width="2" />
        </template>
      </g>
    </svg>
  </div>
</template>
