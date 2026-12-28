<script setup>
import { computed } from 'vue'
import { LAYOUTS } from '../data/catalog.js'

const props = defineProps({
  layoutKey: { type: String, required: true },
})

const PAD = 0.24
const GAP = 0.13
const ROW = 1.0 + GAP
const KEY_GAP = 0.1

const layout = computed(() => LAYOUTS[props.layoutKey])
const vbW = computed(() => layout.value.width + PAD * 2)
const vbH = computed(() => layout.value.rows.length * ROW - GAP + PAD * 2)

const rows = computed(() =>
  layout.value.rows.map((row, ri) => {
    let cum = 0
    const keys = []
    for (const [label, w] of row) {
      const x0 = PAD + cum
      cum += w
      if (label === null) continue
      keys.push({
        x: x0 + KEY_GAP / 2,
        y: PAD + ri * ROW + KEY_GAP / 2,
        w: w - KEY_GAP,
        h: 1.0 - KEY_GAP,
        label,
        show: (w >= 1.25 && label.length >= 2) || label === 'esc',
        accent: label === 'esc' || label === 'enter',
      })
    }
    return keys
  })
)
</script>

<template>
  <svg
    class="layout-svg"
    :viewBox="`0 0 ${vbW} ${vbH}`"
    role="img"
    :aria-label="`Top-view key layout drawing, ${layout.width} key units wide`"
  >
    <g v-for="(row, ri) in rows" :key="ri">
      <g v-for="(k, ki) in row" :key="ki">
        <rect
          :x="k.x"
          :y="k.y"
          :width="k.w"
          :height="k.h"
          rx="0.16"
          class="layout-svg__key"
          :class="{ 'is-accent': k.accent }"
        />
        <text v-if="k.show" :x="k.x + k.w / 2" :y="k.y + k.h / 2 + 0.085" text-anchor="middle" class="layout-svg__label">
          {{ k.label }}
        </text>
      </g>
    </g>
  </svg>
</template>
