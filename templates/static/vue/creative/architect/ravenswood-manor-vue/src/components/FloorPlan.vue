<script setup>
// Architectural floor-plan diagram of the estate (SVG, 1 unit ≈ 8 px).
// Six highlight variants: arrival / library / glasshouse / study / service / all.
import { computed } from 'vue'

const props = defineProps({
  plan: { type: Object, required: true },
  variant: { type: String, default: 'thumb' }, // 'thumb' | 'sheet'
})

const hi = computed(() => props.plan.highlight)

// room interiors (x, width) for the four-room enfilade
const X0 = 46
const U = 8 // px per metre
const HALF = 5.6 // half room spacing (14.8 / 2 ≈ 7.4 - 0.2 wall)
const rooms = [
  { key: 'arrival', x: X0, w: 107, label: 'Foyer' },
  { key: 'library', x: X0 + 118.4, w: 107, label: 'Library' },
  { key: 'glasshouse', x: X0 + 236.8, w: 107, label: 'Conservatory' },
  { key: 'study', x: X0 + 355.2, w: 107, label: 'Study' },
]
const top = 96
const depth = 84
const wing = { x: X0 + 118.4, y: 40, w: 118, h: 56 }
const all = computed(() => hi.value === 'all')
function on(key) { return all.value || hi.value === key }
</script>

<template>
  <svg
    class="plan"
    :class="`plan--${variant}`"
    viewBox="0 0 560 232"
    role="img"
    :aria-label="`Floor plan diagram — ${plan.caption}`"
  >
    <defs>
      <pattern id="hatch-service" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" stroke-width="1.2" opacity="0.55" />
      </pattern>
      <pattern id="hatch-amber" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
        <line x1="0" y1="0" x2="0" y2="6" stroke="#E89B4A" stroke-width="1.4" opacity="0.65" />
      </pattern>
    </defs>

    <!-- service wing -->
    <g class="plan__wing" :class="{ 'is-hi': on('service') }">
      <rect :x="wing.x" :y="wing.y" :width="wing.w" :height="wing.h" class="plan__wing-fill" />
      <rect :x="wing.x" :y="wing.y" :width="wing.w" :height="wing.h" fill="url(#hatch-service)" class="plan__hatch" />
      <rect :x="wing.x" :y="wing.y" :width="wing.w" :height="wing.h" fill="url(#hatch-amber)" v-if="on('service')" />
      <rect :x="wing.x + 4" :y="wing.y + 5" :width="86" :height="17" rx="4" class="plan__wing-tag" />
      <text :x="wing.x + 9" :y="wing.y + 17" class="plan__small">Service wing</text>
    </g>

    <!-- walls -->
    <rect :x="X0" :y="top" width="462" :height="depth" class="plan__wall" />
    <!-- partitions + arch openings -->
    <template v-for="(r, i) in rooms" :key="r.key">
      <rect v-if="on(r.key)" :x="r.x" :y="top" :width="r.w" :height="depth" class="plan__hi" />
      <rect v-if="on(r.key)" :x="r.x" :y="top" :width="r.w" :height="depth" fill="url(#hatch-amber)" opacity="0.5" />
      <text :x="r.x + r.w / 2" :y="top + depth + 19" text-anchor="middle" class="plan__room">{{ r.label }}</text>
      <text :x="r.x + 8" :y="top + 15" class="plan__tiny">{{ ['I', 'II', 'III', 'IV'][i] }}</text>
    </template>
    <!-- partitions with arch doorways -->
    <g class="plan__part">
      <line v-for="(px, i) in [X0 + 113.4, X0 + 231.8, X0 + 350.2]" :key="i" :x1="px" :y1="top" :x2="px" :y2="top + 33" />
      <line v-for="(px, i) in [X0 + 113.4, X0 + 231.8, X0 + 350.2]" :key="`b${i}`" :x1="px" :y1="top + 51" :x2="px" :y2="top + depth" />
      <path v-for="(px, i) in [X0 + 113.4, X0 + 231.8, X0 + 350.2]" :key="`a${i}`" :d="`M ${px} ${top + 51} A 9 9 0 0 1 ${px} ${top + 33}`" class="plan__arch" />
    </g>
    <!-- entrance & niche -->
    <path :d="`M ${X0 + 53.5} ${top + depth} l 0 11 m 0 -5 l -5 0 m 5 0 l 5 0`" class="plan__mark" />
    <!-- conservatory vault ribs -->
    <g class="plan__ribs">
      <path v-for="k in 5" :key="k" :d="`M ${rooms[2].x + 8 + (k - 1) * 22} ${top} q 8 -8 16 0`" />
    </g>
    <!-- glasshouse link into service yard -->
    <line :x1="wing.x + wing.w / 2" :y1="wing.y + wing.h" :x2="wing.x + wing.w / 2" :y2="top" class="plan__mark" stroke-dasharray="3 3" />

    <!-- disputed passage (study dossier) -->
    <g v-if="hi === 'study' || all">
      <line :x1="rooms[3].x + rooms[3].w" :y1="top + 42" :x2="rooms[3].x + rooms[3].w - 34" :y2="top + 42" stroke="#D8535A" stroke-width="1.6" stroke-dasharray="4 4" />
      <text :x="rooms[3].x + rooms[3].w - 82" :y="top + 34" class="plan__tiny" fill="#D8535A">passage? +9 ft</text>
    </g>

    <!-- compass + scale -->
    <g class="plan__compass" :transform="`translate(534 44)`">
      <circle r="14" />
      <path d="M0 -12 L4 2 L0 -1 L-4 2 Z" />
      <text y="-18" text-anchor="middle">N</text>
    </g>
    <g class="plan__scale" :transform="`translate(${X0} 226)`">
      <line x1="0" y1="0" x2="80" y2="0" />
      <line x1="0" y1="-3" x2="0" y2="3" />
      <line x1="40" y1="-3" x2="40" y2="3" />
      <line x1="80" y1="-3" x2="80" y2="3" />
      <text x="86" y="4" class="plan__tiny">10 m</text>
    </g>
  </svg>
</template>
