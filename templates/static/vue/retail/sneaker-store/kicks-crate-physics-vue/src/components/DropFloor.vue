<script setup>
// The live drop floor — full-screen, no chrome. Fourteen hand-drawn merch
// objects with matter-js physics own the viewport. One tiny bottom strip:
// ZERO-G · SHAKE · RESET. Tap (or Enter on a focused object) opens its spec.
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { ITEMS } from '../data/merch.js'
import { createFloor } from '../physics/floor.js'
import MerchArt from './MerchArt.vue'

defineProps({
  drawerId: { type: String, default: null },
})
const emit = defineEmits(['ready', 'open-item', 'hover', 'drag'])

const stageEl = ref(null)
const gravityOn = ref(true)
const shakeCount = ref(0)
const resetCount = ref(0)
const jolt = ref(false)
const hoverId = ref(null)

let api = null
let joltTimer = 0

const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function triggerJolt() {
  jolt.value = true
  clearTimeout(joltTimer)
  joltTimer = setTimeout(() => (jolt.value = false), 430)
}

function toggleGravity() {
  gravityOn.value = api.toggleGravity()
  return gravityOn.value
}
function setGravity(on) {
  api.setGravity(on)
  gravityOn.value = on
  return gravityOn.value
}
function doShake() {
  api.shake()
  shakeCount.value++
}
function doReset() {
  api.drop()
  resetCount.value++
  if (!gravityOn.value) setGravity(true)
}
function openItem(id) {
  emit('open-item', id)
}

onMounted(() => {
  api = createFloor({
    stage: stageEl.value,
    items: ITEMS,
    reducedMotion: reduced(),
    onActivate: (id) => emit('open-item', id),
    onHover: (id) => {
      hoverId.value = id
      emit('hover', id)
    },
    onShake: triggerJolt,
    onDrag: (dragging, id) => emit('drag', { dragging, id }),
  })
  api.start()
  emit('ready', api)
})

onBeforeUnmount(() => {
  clearTimeout(joltTimer)
  api?.destroy()
})

defineExpose({
  toggleGravity,
  setGravity,
  shake: doShake,
  reset: doReset,
  reshuffle: doReset,
  setFilter: (id) => api?.setFilter(id),
  drop: () => {
    if (!api) return 0
    return api.drop()
  },
  getSummary: () => (api ? api.getSummary() : null),
  getBodies: () => (api ? api.getBodies() : []),
  hitAt: (x, y) => (api ? api.hitTest({ x, y }, false)?.item?.id || null : null),
  getState: () => ({
    gravityOn: gravityOn.value,
    shakeCount: shakeCount.value,
    resetCount: resetCount.value,
    hoverId: hoverId.value,
  }),
})
</script>

<template>
  <section id="floor" class="floor" aria-label="Kicks & Crate drop floor">
    <div class="floor__stage-wrap">
      <div
        ref="stageEl"
        class="stage"
        :class="{ 'is-jolt': jolt, 'is-over': !!hoverId }"
        role="group"
        aria-roledescription="physics playground"
        aria-label="Live drop floor: fourteen merch objects with real physics. Drag an object to throw it, or click or press Enter on an object to open its drop spec."
      >
        <div class="stage__decal" aria-hidden="true"><span>KICKS &amp; CRATE</span></div>

        <div
          v-for="item in ITEMS"
          :key="item.id"
          class="merch"
          :class="{ 'is-current': drawerId === item.id }"
          :data-merch="item.id"
          :data-category="item.category"
          role="button"
          tabindex="0"
          :aria-label="`${item.name} — ${item.spec.edition}. Open drop spec.`"
          :aria-pressed="drawerId === item.id ? 'true' : 'false'"
          @keydown.enter.prevent="openItem(item.id)"
          @keydown.space.prevent="openItem(item.id)"
        >
          <MerchArt :kind="item.id" />
        </div>
      </div>
      <div class="stage__kerb" aria-hidden="true"></div>
    </div>

    <div class="floor__strip" role="toolbar" aria-label="Drop floor controls">
      <button
        id="floor-zerog"
        type="button"
        class="strip-btn"
        :class="{ 'is-on': !gravityOn }"
        :aria-pressed="!gravityOn"
        @click="toggleGravity"
      >
        ZERO-G
      </button>
      <span class="strip-sep" aria-hidden="true"></span>
      <button id="floor-shake" type="button" class="strip-btn" @click="doShake">SHAKE</button>
      <span class="strip-sep" aria-hidden="true"></span>
      <button id="floor-reset" type="button" class="strip-btn" @click="doReset">RESET</button>
    </div>
  </section>
</template>
