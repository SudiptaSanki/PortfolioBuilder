<script setup>
// The 3D estate stage: mounts the Three.js engine, syncs it with the store and
// renders the quiet overlay (room caption, lantern hint, hover tag). Falls back
// to StaticHall when WebGL is unavailable or ?no3d is set.
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { createRavenswood } from '../three/engine.js'
import { ROOMS, CLUES } from '../data/estate.js'
import { store } from '../store.js'
import StaticHall from './StaticHall.vue'
import { Flame, MoonStar, ChevronDown, MousePointer2 } from 'lucide-vue-next'

const stageEl = ref(null)
const canvasEl = ref(null)
let api = null

const activeRoom = computed(() => ROOMS[store.activeRoom] || ROOMS[0])
const hoverClue = computed(() => (store.hover ? CLUES.find((c) => c.id === store.hover) : null))
const tagStyle = computed(() => {
  if (!store.hoverPt) return {}
  return { transform: `translate(${Math.round(store.hoverPt.x)}px, ${Math.round(store.hoverPt.y)}px)` }
})
const isTouch = ref(false)

function handleState(s) {
  if (s.type === 'state') {
    store.activeRoom = s.room
    store.moving = s.moving
    store.ctxLost = s.ctxLost
    store.ready = s.ready
    if (s.moving === false) store.activeRoom = s.room
  } else if (s.type === 'hover') {
    store.hover = s.id
    store.hoverPt = s.pt
  } else if (s.type === 'open-clue') {
    store.openClue(s.id)
  }
}

onMounted(async () => {
  isTouch.value = window.matchMedia && window.matchMedia('(pointer: coarse)').matches
  const params = new URLSearchParams(window.location.search)
  const forcedOff = params.has('no3d') || params.get('3d') === '0'
  if (forcedOff) {
    store.fallback = true
    store.activeRoom = store.room
    window.__ravenswoodFallback = true
    window.__ravenswoodReady = false
    return
  }
  try {
    if (document.fonts && document.fonts.ready) await document.fonts.ready
  } catch (e) { /* noop */ }
  const reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  try {
    api = await createRavenswood({
      canvas: canvasEl.value,
      stageEl: stageEl.value,
      reducedMotion: reduced,
      initial: { room: store.room, mode: store.mode },
      onState: handleState,
    })
  } catch (e) {
    api = null
  }
  if (!api) {
    store.fallback = true
    store.activeRoom = store.room
    window.__ravenswoodFallback = true
    window.__ravenswoodReady = false
    return
  }
  window.__ravenswood = api
  window.__ravenswoodError = null
})

onBeforeUnmount(() => {
  if (api) { try { api.dispose() } catch (e) { /* noop */ } }
  window.__ravenswood = null
  window.__ravenswoodReady = false
})

watch(() => store.room, (i) => {
  if (api) api.setRoom(i)
  else store.activeRoom = i
})
watch(() => store.mode, (m) => {
  if (api) api.setMode(m)
})
watch(() => store.fallback, (v) => { if (v) store.activeRoom = store.room })
</script>

<template>
  <section id="top" ref="stageEl" class="stage" :class="[`mode--${store.mode}`, { 'is-fallback': store.fallback }]" aria-label="Interactive 3D estate hall">
    <canvas
      v-show="!store.fallback"
      ref="canvasEl"
      class="stage__canvas"
      role="img"
      :aria-label="`Interactive 3D view of ${activeRoom.proper}. Move the pointer to carry the lantern light and select a glowing brass piece to read its ledger note. Use the room buttons in the header to walk through Foyer, Library, Conservatory and Study.`"
    ></canvas>

    <StaticHall v-if="store.fallback" />

    <!-- context-loss veil -->
    <transition name="veil">
      <div v-if="store.ctxLost && !store.fallback" class="stage__veil">
        <span class="stage__veil-dot" aria-hidden="true"></span>
        Restoring the light in the hall…
      </div>
    </transition>

    <!-- hover tag following the brass artifact under the pointer -->
    <div v-if="hoverClue && !store.fallback && !isTouch" class="stage__tag" :style="tagStyle" aria-hidden="true">
      <span class="stage__tag-dot"></span>
      <span class="stage__tag-name">{{ hoverClue.name }}</span>
      <span class="stage__tag-act">Open ledger note</span>
    </div>

    <!-- quiet room caption -->
    <div class="stage__caption">
      <div class="stage__cap-stack">
        <transition name="cap">
          <div :key="activeRoom.id" class="stage__cap-inner">
            <p class="stage__numeral">{{ activeRoom.numeral }} <span aria-hidden="true">—</span> {{ activeRoom.label }}</p>
            <h1 class="stage__title">{{ activeRoom.proper }}</h1>
            <p class="stage__blurb">{{ activeRoom.blurb }}</p>
          </div>
        </transition>
      </div>
      <a class="stage__scroll" href="#dossiers">
        Read the archival dossiers
        <ChevronDown :size="15" :stroke-width="1.75" aria-hidden="true" />
      </a>
    </div>

    <!-- one-line interaction hint -->
    <p v-if="!store.fallback" class="stage__hint">
      <MousePointer2 :size="13" :stroke-width="1.75" aria-hidden="true" />
      <span v-if="isTouch">Drag to carry the lantern · tap a glowing brass piece for its ledger note</span>
      <span v-else>Move the pointer to carry the lantern · select a glowing brass piece for its ledger note</span>
    </p>

    <!-- accessible shortcut for keyboard users: opens the active room's ledger notes -->
    <div class="stage__kbd" v-if="!store.fallback && !store.ready" aria-hidden="true"></div>
    <transition name="veil">
      <div v-if="!store.ready && !store.fallback && !store.ctxLost" class="stage__veil stage__veil--load">
        <span class="stage__veil-dot" aria-hidden="true"></span>
        Lighting the sconces…
      </div>
    </transition>
  </section>
</template>
