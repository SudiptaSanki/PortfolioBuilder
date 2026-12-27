<script setup>
import { computed } from 'vue'

const props = defineProps({
  line: { type: Object, required: true },
  scan: { type: Object, required: true },
  activeSyl: { type: Number, default: -1 },
  caesura: { type: Number, required: true },
  playing: { type: Boolean, default: false },
})

const n = computed(() => props.line.syllables.length)
const gridStyle = computed(() => ({
  gridTemplateColumns: `repeat(${n.value}, minmax(0, 1fr))`,
  '--n': n.value,
}))
const caeLeft = computed(() => `${(props.caesura / n.value) * 100}%`)
</script>

<template>
  <div class="scan-sheet" :class="{ 'is-playing': playing }" data-sheet>
    <div class="sheet-scroll">
      <div class="sheet-grid" :style="gridStyle">
        <!-- Marks row: ˘ unstressed · / stressed -->
        <span
          v-for="(s, i) in line.syllables"
          :key="`m${i}`"
          class="scan-mark"
          :class="{ st: s.s === 1, active: activeSyl === i }"
          aria-hidden="true"
        >{{ s.s === 1 ? '/' : '˘' }}</span>

        <!-- Syllables row -->
        <span
          v-for="(s, i) in line.syllables"
          :key="`s${i}`"
          class="scan-syl"
          :class="{ st: s.s === 1, active: activeSyl === i }"
        >{{ s.t }}</span>

        <!-- Caesura marker at the chosen gap -->
        <span class="cae-marker" :style="{ left: caeLeft }" aria-hidden="true"><i>‖</i></span>

        <!-- Feet row: brackets span their syllables -->
        <span
          v-for="f in scan.feet"
          :key="`f${f.index}`"
          class="scan-foot"
          :class="{ sub: f.complete && f.pattern !== line.basePattern, cat: !f.complete }"
          :style="{ gridColumn: `span ${f.len}` }"
        >{{ f.name }}</span>

        <!-- Cadence rail: stress height per syllable -->
        <span
          v-for="(s, i) in line.syllables"
          :key="`c${i}`"
          class="cad-cell"
          :class="{ active: activeSyl === i }"
          aria-hidden="true"
        ><i :style="{ height: (s.s === 1 ? 30 : 15) + 'px' }"></i></span>
      </div>
    </div>
  </div>
</template>
