<script setup>
import { useOptics } from '../composables/useOptics'
import { playTick } from '../composables/useAudio'

const { rgb, halftone, toggleRgb, toggleHalftone } = useOptics()

function onRgb() {
  toggleRgb()
  playTick(0.7)
}
function onHalf() {
  toggleHalftone()
  playTick(0.7)
}
</script>

<template>
  <div class="optics" role="group" aria-label="Print optics">
    <span class="optics-label">Optics</span>
    <button
      type="button"
      class="optics-btn"
      :class="{ 'is-on': rgb }"
      :aria-pressed="rgb"
      data-toggle-rgb
      @click="onRgb"
    >
      <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
        <circle cx="12" cy="12" r="7" fill="none" stroke="#ff2d55" stroke-width="1.8" transform="translate(-2.4 0)" />
        <circle cx="12" cy="12" r="7" fill="none" stroke="#22d3ee" stroke-width="1.8" transform="translate(2.4 0)" />
        <circle cx="12" cy="12" r="2.4" fill="currentColor" />
      </svg>
      <span class="optics-name">RGB channel split</span>
      <b class="optics-state">{{ rgb ? 'On' : 'Off' }}</b>
    </button>
    <button
      type="button"
      class="optics-btn"
      :class="{ 'is-on': halftone }"
      :aria-pressed="halftone"
      data-toggle-halftone
      @click="onHalf"
    >
      <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
        <g fill="currentColor">
          <circle cx="5" cy="5" r="1.7" /><circle cx="12" cy="5" r="1.7" /><circle cx="19" cy="5" r="1.7" />
          <circle cx="5" cy="12" r="1.7" /><circle cx="12" cy="12" r="2.4" /><circle cx="19" cy="12" r="1.7" />
          <circle cx="5" cy="19" r="1.7" /><circle cx="12" cy="19" r="1.7" /><circle cx="19" cy="19" r="1.7" />
        </g>
      </svg>
      <span class="optics-name">Halftone hover</span>
      <b class="optics-state">{{ halftone ? 'On' : 'Off' }}</b>
    </button>
  </div>
</template>
