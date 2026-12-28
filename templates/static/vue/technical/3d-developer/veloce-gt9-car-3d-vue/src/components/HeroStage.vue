<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { createVeloceShowroom } from '../three/veloce.js'
import StaticCoupe from './StaticCoupe.vue'

const props = defineProps({
  paint: { type: String, default: 'titanium' },
  look: { type: String, default: 'showroom' },
  initial: { type: Object, required: true },
})
const emit = defineEmits(['state', 'fallback'])

const stageEl = ref(null)
const canvasEl = ref(null)
const fallback = ref(false)
const live = ref(false)
let api = null

onMounted(async () => {
  const params = new URLSearchParams(window.location.search)
  const forcedOff = params.has('no3d') || params.get('3d') === '0'
  if (forcedOff) {
    fallback.value = true
    emit('fallback')
    return
  }
  try {
    if (document.fonts && document.fonts.ready) await document.fonts.ready
  } catch (e) { /* noop */ }

  const reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  try {
    api = createVeloceShowroom({
      canvas: canvasEl.value,
      stageEl: stageEl.value,
      reducedMotion: reduced,
      initial: {
        effects: { ...props.initial.effects },
        paint: props.initial.paint,
        look: props.initial.look,
        headlights: props.initial.headlights,
        wind: props.initial.wind,
        camera: props.initial.camera,
      },
      onState: (s) => emit('state', s),
    })
  } catch (e) {
    api = null
  }
  if (!api) {
    fallback.value = true
    emit('fallback')
    return
  }
  live.value = true
  window.__veloce = api
  window.__veloceReady = true
})

onBeforeUnmount(() => {
  if (api) {
    try { api.dispose() } catch (e) { /* noop */ }
  }
  window.__veloce = null
  window.__veloceReady = false
})

function setEffect(key, on) { if (api) api.setEffect(key, on) }
function setPaint(id) { if (api) api.setPaint(id) }
function setLook(id) { if (api) api.setLook(id) }
function setHeadlights(on) { if (api) api.setHeadlights(on) }
function setWind(on) { if (api) api.setWind(on) }
function setCamera(id) { if (api) api.setCamera(id) }

defineExpose({ live, setEffect, setPaint, setLook, setHeadlights, setWind, setCamera })
</script>

<template>
  <div ref="stageEl" class="stage">
    <canvas
      ref="canvasEl"
      class="stage__canvas"
      :class="{ 'is-hidden': fallback }"
      role="img"
      aria-label="Interactive 3D model of the Veloce GT-9 concept coupe. Drag to orbit, scroll or pinch to zoom, and switch views with the buttons above."
    ></canvas>
    <StaticCoupe v-if="fallback" :paint="paint" :look="look" />
    <p v-if="fallback" class="stage__note">
      Static preview — WebGL is unavailable here. Paint finishes and look presets below stay live.
    </p>
  </div>
</template>
