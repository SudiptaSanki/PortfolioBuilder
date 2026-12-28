<script setup>
import { reactive, ref, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { SlidersHorizontal } from 'lucide-vue-next'
import { DEFAULT_STATE, CAMERA_PILLS, HINTS } from './data/showroom'
import HeroStage from './components/HeroStage.vue'
import FxDrawer from './components/FxDrawer.vue'
import DesignSection from './components/DesignSection.vue'
import FinishesSection from './components/FinishesSection.vue'
import EffectsSection from './components/EffectsSection.vue'
import InquirySection from './components/InquirySection.vue'
import SiteFooter from './components/SiteFooter.vue'

const state = reactive({
  effects: { ...DEFAULT_STATE.effects },
  paint: DEFAULT_STATE.paint,
  look: DEFAULT_STATE.look,
  headlights: DEFAULT_STATE.headlights,
  wind: DEFAULT_STATE.wind,
  camera: DEFAULT_STATE.camera,
})

const fxOpen = ref(false)
const fxFocusKey = ref(null)
const fallback = ref(false)
const scrolled = ref(false)
const stage = ref(null)
const fxBtn = ref(null)
const drawer = ref(null)

function applyEngineState(s) {
  if (!s) return
  if (s.effects) Object.assign(state.effects, s.effects)
  if (s.paint !== undefined) state.paint = s.paint
  if (s.look !== undefined) state.look = s.look
  if (s.headlights !== undefined) state.headlights = s.headlights
  if (s.wind !== undefined) state.wind = s.wind
  if (s.camera !== undefined) state.camera = s.camera
}

function onFallback() {
  fallback.value = true
  state.camera = null
}

function setEffect(key, on) {
  if (stage.value && stage.value.live) stage.value.setEffect(key, on)
  else state.effects[key] = on
}

function setPaint(id) {
  state.paint = id
  if (stage.value && stage.value.live) stage.value.setPaint(id)
}

function setLook(id) {
  if (stage.value && stage.value.live) stage.value.setLook(id)
  else {
    state.look = id
    state.wind = id === 'tunnel'
  }
}

function toggleHeadlights() {
  const next = !state.headlights
  if (stage.value && stage.value.live) stage.value.setHeadlights(next)
  else state.headlights = next
}

function toggleWind() {
  const next = !state.wind
  if (stage.value && stage.value.live) stage.value.setWind(next)
  else {
    state.wind = next
    if (next) state.look = 'tunnel'
    else if (state.look === 'tunnel') state.look = 'showroom'
  }
}

function setCamera(id) {
  if (fallback.value) return
  state.camera = id
  if (stage.value && stage.value.live) stage.value.setCamera(id)
}

function toggleFx() {
  if (fxOpen.value) closeFx()
  else openFx(null)
}

function openFx(focusKey = null) {
  fxFocusKey.value = focusKey
  fxOpen.value = true
  if (focusKey && window.scrollY > 0) window.scrollTo({ top: 0, behavior: 'instant' })
}

function closeFx() {
  fxOpen.value = false
  fxFocusKey.value = null
  nextTick(() => {
    if (fxBtn.value) fxBtn.value.focus({ preventScroll: true })
  })
}

function scrollTop(e) {
  if (e) e.preventDefault()
  window.scrollTo({ top: 0, behavior: 'auto' })
  if (window.history && window.history.replaceState) window.history.replaceState(null, '', window.location.pathname + window.location.search)
}

function onScroll() {
  scrolled.value = window.scrollY > 24
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <div id="top" class="page" :class="{ 'is-fallback': fallback }">
    <header class="topbar" :class="{ 'topbar--scrolled': scrolled }">
      <h1 class="wordmark">
        <a href="#top" aria-label="Veloce GT-9 — back to top" @click="scrollTop">Veloce <span>GT-9</span></a>
      </h1>
      <nav class="pills" aria-label="Camera views and effects">
        <button
          v-for="c in CAMERA_PILLS"
          :key="c.id"
          type="button"
          class="pill"
          :class="{ 'is-on': state.camera === c.id }"
          :aria-pressed="state.camera === c.id"
          :aria-label="c.aria"
          :disabled="fallback"
          @click="setCamera(c.id)"
        >{{ c.label }}</button>
        <button
          ref="fxBtn"
          type="button"
          class="pill pill--fx"
          :class="{ 'is-on': fxOpen }"
          :aria-expanded="fxOpen"
          aria-controls="fx-drawer"
          @click="toggleFx"
        ><SlidersHorizontal :size="13" :stroke-width="1.9" aria-hidden="true" /><span>FX</span></button>
      </nav>
    </header>

    <main>
      <section class="hero" aria-label="Veloce GT-9 3D showroom">
        <HeroStage
          ref="stage"
          :paint="state.paint"
          :look="state.look"
          :initial="state"
          @state="applyEngineState"
          @fallback="onFallback"
        />
        <p class="hero__hint" aria-hidden="true">
          <span class="hero__hint--mouse">{{ HINTS.mouse }}</span>
          <span class="hero__hint--touch">{{ HINTS.touch }}</span>
        </p>
      </section>

      <DesignSection />
      <FinishesSection :paint="state.paint" @select="setPaint" />
      <EffectsSection :effects="state.effects" @open="openFx" />
      <InquirySection :paint="state.paint" />
    </main>

    <SiteFooter @top="scrollTop" />

    <FxDrawer
      ref="drawer"
      :open="fxOpen"
      :effects="state.effects"
      :paint="state.paint"
      :look="state.look"
      :headlights="state.headlights"
      :wind="state.wind"
      :focus-key="fxFocusKey"
      @close="closeFx"
      @effect="setEffect"
      @paint="setPaint"
      @look="setLook"
      @headlights="toggleHeadlights"
      @wind="toggleWind"
    />
  </div>
</template>
