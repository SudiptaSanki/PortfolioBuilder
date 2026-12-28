<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { createBelliniStage } from '../three/bellini.js'
import StaticMachine from './StaticMachine.vue'

const props = defineProps({
  build: { type: Object, required: true },
  look: { type: String, default: 'studio' },
  cutaway: { type: Boolean, default: false },
  initial: { type: Object, required: true },
})
const emit = defineEmits(['state', 'fallback', 'ready'])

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
    api = createBelliniStage({
      canvas: canvasEl.value,
      stageEl: stageEl.value,
      reducedMotion: reduced,
      initial: {
        effects: { ...props.initial.effects },
        finish: props.initial.finish,
        wood: props.initial.wood,
        trim: props.initial.trim,
        supply: props.initial.supply,
        look: props.initial.look,
        needles: props.initial.needles,
        workLight: props.initial.workLight,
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
  window.__bellini = api
  window.__belliniReady = true
  emit('ready')
})

onBeforeUnmount(() => {
  if (api) {
    try { api.dispose() } catch (e) { /* noop */ }
  }
  window.__bellini = null
  window.__belliniReady = false
})

function setEffect(key, on) { if (api) api.setEffect(key, on) }
function setFinish(id) { if (api) api.setFinish(id) }
function setWood(id) { if (api) api.setWood(id) }
function setTrim(id) { if (api) api.setTrim(id) }
function setSupply(id) { if (api) api.setSupply(id) }
function setLook(id) { if (api) api.setLook(id) }
function setNeedles(on) { if (api) api.setNeedles(on) }
function setWorkLight(on) { if (api) api.setWorkLight(on) }
function setCamera(id) { if (api) api.setCamera(id) }
function setPanel(open) { if (api) api.setPanel(open) }
function setCutaway(on) { if (api) api.setCutaway(on) }

defineExpose({
  live, setEffect, setFinish, setWood, setTrim, setSupply, setLook, setNeedles, setWorkLight,
  setCamera, setPanel, setCutaway,
})
</script>

<template>
  <div ref="stageEl" class="stage">
    <canvas
      ref="canvasEl"
      class="stage__canvas"
      :class="{ 'is-hidden': fallback }"
      role="img"
      aria-label="Interactive 3D model of the Bellini Brass dual-boiler espresso machine. Drag to orbit, scroll or pinch to zoom, and change finishes in the configurator below."
    ></canvas>
    <StaticMachine
      v-if="fallback"
      :finish="build.finish"
      :wood="build.wood"
      :trim="build.trim"
      :look="look"
      :cutaway="cutaway"
    />
    <p v-if="fallback" class="stage__note">
      Static drawing, because WebGL is unavailable here. Your build still updates the finish, wood, trim and every price below.
    </p>
  </div>
</template>
