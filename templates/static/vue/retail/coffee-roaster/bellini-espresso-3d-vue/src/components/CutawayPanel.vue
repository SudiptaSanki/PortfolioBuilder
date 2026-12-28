<script setup>
import { computed } from 'vue'
import { Scissors, Eye } from 'lucide-vue-next'
import { CUTAWAY_PARTS } from '../data/espresso'

const props = defineProps({
  open: { type: Boolean, default: false },
  compact: { type: Boolean, default: false },
  fallback: { type: Boolean, default: false },
})
const emit = defineEmits(['toggle'])

const buttonLabel = computed(() => {
  if (props.open) return 'Close the cutaway'
  return props.compact && !props.fallback ? 'Open the cutaway on the stage' : 'Open the cutaway'
})
</script>

<template>
  <section id="cutaway" class="sheet cut-panel" :class="{ 'is-open': open }" aria-labelledby="cutaway-title">
    <header class="config__head">
      <p class="config__kicker">Exploded cutaway</p>
      <h2 id="cutaway-title">What the case hides.</h2>
      <p class="config__lede">
        Two copper boilers, a PID brain and a silent rotary pump, packed into a 320 mm case. Open it up and the
        machine comes apart a piece at a time.
      </p>
    </header>

    <button
      type="button"
      class="btn cut-toggle"
      :class="open ? 'btn--brass' : 'btn--ghost'"
      :aria-pressed="open"
      data-cutaway-toggle
      @click="emit('toggle')"
    >
      <component :is="open ? Eye : Scissors" :size="17" :stroke-width="1.9" aria-hidden="true" />
      {{ buttonLabel }}
    </button>
    <p v-if="compact && !fallback && !open" class="cut-panel__hint">On a phone the stage scrolls away, so the button takes you back up to it.</p>

    <ul class="cut-parts">
      <li v-for="p in CUTAWAY_PARTS" :key="p.id" class="cut-part" :data-part="p.id">
        <div class="cut-part__head">
          <h3>{{ p.name }}</h3>
          <span class="cut-part__spec">{{ p.spec }}</span>
        </div>
        <p>{{ p.text }}</p>
      </li>
    </ul>

    <p class="fine fine--tight">
      The drawing is built from geometry and shaders in the browser — no model files. Every part you see lifting
      away is a real part of the scene, not a picture.
    </p>
  </section>
</template>
