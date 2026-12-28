<script setup>
import { reactive, ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { SlidersHorizontal, Menu, X } from 'lucide-vue-next'
import { DEFAULT_STATE, DEFAULT_BUILD, CAMERA_PILLS, HINTS, buildList } from './data/showroom'
import HeroStage from './components/HeroStage.vue'
import Configurator from './components/Configurator.vue'
import SpecsSection from './components/SpecsSection.vue'
import RangePlanner from './components/RangePlanner.vue'
import OwnerJournal from './components/OwnerJournal.vue'
import TestDriveSection from './components/TestDriveSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import StudioDrawer from './components/StudioDrawer.vue'

const NAV = [
  { id: 'configure', label: 'Configure' },
  { id: 'specs', label: 'Specs' },
  { id: 'range', label: 'Range' },
  { id: 'journal', label: 'Journal' },
  { id: 'test-drive', label: 'Test Drive' },
]

const build = reactive({ ...DEFAULT_BUILD })
const state = reactive({
  effects: { ...DEFAULT_STATE.effects },
  look: DEFAULT_STATE.look,
  headlights: DEFAULT_STATE.headlights,
  wind: DEFAULT_STATE.wind,
  camera: DEFAULT_STATE.camera,
})
const initial = computed(() => ({
  effects: { ...state.effects },
  paint: build.paint,
  wheelStyle: build.wheel,
  caliper: build.caliper,
  interior: build.interior,
  look: state.look,
  headlights: state.headlights,
  wind: state.wind,
  camera: state.camera,
}))

const fallback = ref(false)
const studioOpen = ref(false)
const studioFocusKey = ref(null)
const menuOpen = ref(false)
const scrolled = ref(false)
const configActive = ref(false)
const stage = ref(null)
const studioBtn = ref(null)
const menuBtn = ref(null)
const showroomEl = ref(null)
let desktopMq = null

const sel = computed(() => buildList(build))
const paintDot = computed(() => {
  const hex = sel.value.paint.hex
  return { background: `radial-gradient(circle at 32% 28%, ${hex} 0%, ${hex} 46%, #0c0e12 120%)`, borderColor: hex }
})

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

/* ---------------- build setters (3D + fallback share one path) ---------------- */
function setBuildPaint(id) {
  build.paint = id
  if (stage.value && stage.value.live) stage.value.setPaint(id)
}
function setBuildWheel(id) {
  build.wheel = id
  if (stage.value && stage.value.live) stage.value.setWheelStyle(id)
}
function setBuildCaliper(id) {
  build.caliper = id
  if (stage.value && stage.value.live) stage.value.setCaliper(id)
}
function setBuildInterior(id) {
  build.interior = id
  if (stage.value && stage.value.live) stage.value.setInterior(id)
}

/* ---------------- studio + camera + effects ---------------- */
function setEffect(key, on) {
  if (stage.value && stage.value.live) stage.value.setEffect(key, on)
  else state.effects[key] = on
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

function toggleStudio() {
  if (studioOpen.value) closeStudio()
  else openStudio(null)
}
function openStudio(focusKey = null) {
  studioFocusKey.value = focusKey
  studioOpen.value = true
  menuOpen.value = false
}
function closeStudio() {
  studioOpen.value = false
  studioFocusKey.value = null
  nextTick(() => {
    if (studioBtn.value) studioBtn.value.focus({ preventScroll: true })
  })
}

/* ---------------- mobile menu ---------------- */
function toggleMenu() {
  menuOpen.value = !menuOpen.value
}
function closeMenu(refocus = false) {
  if (!menuOpen.value) return
  menuOpen.value = false
  if (refocus) nextTick(() => { if (menuBtn.value) menuBtn.value.focus({ preventScroll: true }) })
}
function onDocPointerDown(e) {
  if (!menuOpen.value) return
  const t = e.target
  if (t && t.closest && (t.closest('#mobile-menu') || t.closest('.menu-btn'))) return
  menuOpen.value = false
}
function onKeydown(e) {
  if (e.key === 'Escape' && menuOpen.value) closeMenu(true)
}

/* ---------------- scroll: header state + desktop sticky configurator ---------------- */
function onScroll() {
  const y = window.scrollY || window.pageYOffset || 0
  scrolled.value = y > 24
  const el = showroomEl.value
  if (el && desktopMq && desktopMq.matches && !fallback.value) {
    const rel = y - el.offsetTop
    if (!configActive.value && rel > 18) configActive.value = true
    else if (configActive.value && rel <= 6) configActive.value = false
  } else if (configActive.value) {
    configActive.value = false
  }
}

function scrollTop(e) {
  if (e) e.preventDefault()
  window.scrollTo({ top: 0, behavior: 'auto' })
  if (window.history && window.history.replaceState) window.history.replaceState(null, '', window.location.pathname + window.location.search)
}

onMounted(() => {
  desktopMq = window.matchMedia('(min-width: 921px)')
  window.addEventListener('scroll', onScroll, { passive: true })
  if (desktopMq.addEventListener) desktopMq.addEventListener('change', onScroll)
  else desktopMq.addListener(onScroll)
  window.addEventListener('keydown', onKeydown)
  document.addEventListener('pointerdown', onDocPointerDown)
  onScroll()
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  if (desktopMq && desktopMq.removeEventListener) desktopMq.removeEventListener('change', onScroll)
  else if (desktopMq && desktopMq.removeListener) desktopMq.removeListener(onScroll)
  window.removeEventListener('keydown', onKeydown)
  document.removeEventListener('pointerdown', onDocPointerDown)
})
</script>

<template>
  <div id="top" class="page" :class="{ 'is-fallback': fallback }">
    <header class="topbar" :class="{ 'topbar--scrolled': scrolled || menuOpen || studioOpen }">
      <h1 class="wordmark">
        <a href="#top" aria-label="Veloce GT-9 — back to top" @click="scrollTop">Veloce <span>GT-9</span></a>
      </h1>
      <nav class="topnav" aria-label="Primary">
        <a v-for="l in NAV" :key="l.id" :href="`#${l.id}`" class="topnav__link">{{ l.label }}</a>
      </nav>
      <div class="topbar__actions">
        <button
          ref="studioBtn"
          type="button"
          class="studio-btn"
          :class="{ 'is-on': studioOpen }"
          :aria-expanded="studioOpen"
          aria-controls="studio-drawer"
          aria-label="Studio display settings"
          @click="toggleStudio"
        >
          <SlidersHorizontal :size="15" :stroke-width="1.9" aria-hidden="true" />
          <span class="studio-btn__label">Studio</span>
        </button>
        <button
          ref="menuBtn"
          type="button"
          class="menu-btn"
          :class="{ 'is-on': menuOpen }"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          @click="toggleMenu"
        >
          <component :is="menuOpen ? X : Menu" :size="20" :stroke-width="1.9" aria-hidden="true" />
        </button>
      </div>
    </header>

    <Transition name="menu">
      <nav v-show="menuOpen" id="mobile-menu" class="mobile-menu" aria-label="Sections">
        <a v-for="l in NAV" :key="l.id" :href="`#${l.id}`" class="mobile-menu__link" @click="closeMenu()">{{ l.label }}</a>
      </nav>
    </Transition>

    <main>
      <section
        id="showroom"
        ref="showroomEl"
        class="showroom"
        :class="{ 'is-config': configActive }"
        aria-label="Veloce GT-9 showroom"
      >
        <div class="showroom__sticky">
          <HeroStage
            ref="stage"
            :build="build"
            :look="state.look"
            :initial="initial"
            @state="applyEngineState"
            @fallback="onFallback"
          />
          <div class="hero-ui" :class="{ 'is-hidden': configActive }" :inert="configActive" :aria-hidden="configActive">
            <div class="hero__meta">
              <p class="hero__price">From $142,000</p>
              <p class="hero__sub">2026 GT-9 electric grand tourer</p>
            </div>
            <div class="hero__dock">
              <div class="cam-pills" role="group" aria-label="Camera view">
                <button
                  v-for="c in CAMERA_PILLS"
                  :key="c.id"
                  type="button"
                  class="cam-pill"
                  :class="{ 'is-on': state.camera === c.id }"
                  :aria-pressed="state.camera === c.id"
                  :aria-label="c.aria"
                  :disabled="fallback"
                  @click="setCamera(c.id)"
                >{{ c.label }}</button>
              </div>
              <p class="hero__hint" aria-hidden="true">
                <span class="hero__hint--mouse">{{ HINTS.mouse }}</span>
                <span class="hero__hint--touch">{{ HINTS.touch }}</span>
              </p>
            </div>
          </div>
          <Transition name="tag">
            <div v-if="configActive" class="stage-tag" aria-hidden="true">
              <span class="stage-tag__dot" :style="paintDot"></span>
              <span class="stage-tag__name">{{ sel.paint.name }}, {{ sel.wheel.name }} {{ sel.wheel.size }}</span>
            </div>
          </Transition>
        </div>
        <div class="showroom__scroll">
          <Configurator
            :build="build"
            @paint="setBuildPaint"
            @wheel="setBuildWheel"
            @caliper="setBuildCaliper"
            @interior="setBuildInterior"
          />
        </div>
      </section>

      <SpecsSection :build="build" />
      <RangePlanner :build="build" @wheel="setBuildWheel" />
      <OwnerJournal />
      <TestDriveSection :build="build" />
    </main>

    <SiteFooter @top="scrollTop" />

    <StudioDrawer
      :open="studioOpen"
      :effects="state.effects"
      :look="state.look"
      :headlights="state.headlights"
      :wind="state.wind"
      :focus-key="studioFocusKey"
      @close="closeStudio"
      @effect="setEffect"
      @look="setLook"
      @headlights="toggleHeadlights"
      @wind="toggleWind"
    />
  </div>
</template>
