<script setup>
import { ref } from 'vue'
import CardArt from './CardArt.vue'
import { categoryClass } from '../data/releases'

const props = defineProps({
  release: { type: Object, required: true },
})
defineEmits(['open'])

const el = ref(null)

// Tactile hover tilt + shine, driven by CSS custom properties so the stage's
// spring transform (written by ZipStage) keeps working untouched. Only fires
// once a card has settled into the desktop grid and only for mouse pointers —
// touch devices get the plain :active press state instead.
function onPointerMove(e) {
  if (e.pointerType && e.pointerType !== 'mouse') return
  const node = el.value
  if (!node || !node.parentElement || !node.parentElement.classList.contains('is-ready')) return
  const r = node.getBoundingClientRect()
  const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2)
  const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2)
  node.style.setProperty('--ry', (Math.max(-1, Math.min(1, dx)) * 7).toFixed(2) + 'deg')
  node.style.setProperty('--rx', (Math.max(-1, Math.min(1, -dy)) * 6).toFixed(2) + 'deg')
  node.style.setProperty('--mx', (50 + dx * 38).toFixed(1) + '%')
  node.style.setProperty('--my', (50 + dy * 38).toFixed(1) + '%')
}

function resetTilt() {
  const node = el.value
  if (!node) return
  node.style.setProperty('--ry', '0deg')
  node.style.setProperty('--rx', '0deg')
  node.style.setProperty('--mx', '50%')
  node.style.setProperty('--my', '50%')
}
</script>

<template>
  <button
    ref="el"
    type="button"
    class="mcard"
    :class="[`mcard--${release.id}`, categoryClass(release.category)]"
    :data-release="release.n"
    :aria-label="`Open case study — ${release.title}, ${release.month} 2026, ${release.category}`"
    @pointermove="onPointerMove"
    @pointerleave="resetTilt"
    @blur="resetTilt"
    @click="$emit('open')"
  >
    <span class="mcard__art">
      <CardArt :name="release.art" />
    </span>
    <span class="mcard__body">
      <span class="mcard__meta">
        <span class="mcard__month">{{ release.monthShort }}</span>
        <span class="mcard__cat"><i aria-hidden="true"></i>{{ release.category }}</span>
      </span>
      <span class="mcard__title">{{ release.title }}</span>
    </span>
    <span class="mcard__shine" aria-hidden="true"></span>
  </button>
</template>
