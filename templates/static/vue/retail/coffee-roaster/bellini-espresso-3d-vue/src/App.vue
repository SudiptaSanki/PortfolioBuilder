<script setup>
import { reactive, ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { SlidersHorizontal, Menu, X, Scissors } from 'lucide-vue-next'
import { DEFAULT_STATE, DEFAULT_BUILD, buildList } from './data/espresso'
import HeroStage from './components/HeroStage.vue'
import Configurator from './components/Configurator.vue'
import CutawayPanel from './components/CutawayPanel.vue'
import SpecsSection from './components/SpecsSection.vue'
import JournalSection from './components/JournalSection.vue'
import DealerSection from './components/DealerSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import StudioDrawer from './components/StudioDrawer.vue'

const NAV = [
  { id: 'configure', label: 'Configure' },
  { id: 'cutaway', label: 'Cutaway' },
  { id: 'specs', label: 'Specs' },
  { id: 'journal', label: 'Journal' },
  { id: 'dealer', label: 'Dealer' },
]

const build = reactive({ ...DEFAULT_BUILD })
const state = reactive({
  effects: { ...DEFAULT_STATE.effects },
  look: DEFAULT_STATE.look,
  needles: DEFAULT_STATE.needles,
  workLight: DEFAULT_STATE.workLight,
  camera: DEFAULT_STATE.camera,
})
const initial = computed(() => ({
  effects: { ...state.effects },
  finish: build.finish,
  wood: build.wood,
  trim: build.trim,
  supply: build.supply,
  look: state.look,
  needles: state.needles,
  workLight: state.workLight,
  camera: state.camera,
}))

const fallback = ref(false)
const compact = ref(false)
const studioOpen = ref(false)
const studioFocusKey = ref(null)
const menuOpen = ref(false)
const scrolled = ref(false)
const act = ref('hero') // 'hero' | 'config' | 'cutaway' (desktop sticky stage)
const cutawayManual = ref(null) // null → follow the scroll act, true / false → explicit
const showroomEl = ref(null)
const stage = ref(null)
const studioBtn = ref(null)
const menuBtn = ref(null)
let desktopMq = null
let compactMq = null

const cutawayOn = computed(() => (cutawayManual.value !== null ? cutawayManual.value : act.value === 'cutaway'))
const panelOpen = computed(() => act.value !== 'hero')
// on phones the hero copy would sit on top of the exploded view — hide it while the cutaway is open
const heroHidden = computed(() => panelOpen.value || (cutawayOn.value && compact.value))
const sel = computed(() => buildList(build))
const finishDot = computed(() => {
  const hex = sel.value.finish.hex
  return { background: `radial-gradient(circle at 32% 28%, ${hex} 0%, ${hex} 46%, #10141a 118%)`, borderColor: hex }
})
const stageTag = computed(() => {
  const b = sel.value
  if (act.value === 'cutaway' && cutawayOn.value) return { text: 'Cutaway · five parts', dot: false }
  if (act.value === 'cutaway') return { text: `${b.finish.name} · cutaway closed`, dot: true }
  return { text: `${b.finish.name} · ${b.wood.name} · ${b.trim.name}`, dot: true }
})

function applyEngineState(s) {
  if (!s) return
  if (s.effects) Object.assign(state.effects, s.effects)
  if (s.look !== undefined) state.look = s.look
  if (s.needles !== undefined) state.needles = s.needles
  if (s.workLight !== undefined) state.workLight = s.workLight
  if (s.camera !== undefined) state.camera = s.camera
}

function onFallback() {
  fallback.value = true
  state.camera = null
}

/* ---------------- build setters (3D + SVG fallback share one path) ---------------- */
function setBuildFinish(id) {
  build.finish = id
  if (stage.value && stage.value.live) stage.value.setFinish(id)
}
function setBuildWood(id) {
  build.wood = id
  if (stage.value && stage.value.live) stage.value.setWood(id)
}
function setBuildTrim(id) {
  build.trim = id
  if (stage.value && stage.value.live) stage.value.setTrim(id)
}
function setBuildSupply(id) {
  build.supply = id
  if (stage.value && stage.value.live) stage.value.setSupply(id)
}

/* ---------------- studio + camera + effects ---------------- */
function setEffect(key, on) {
  if (stage.value && stage.value.live) stage.value.setEffect(key, on)
  else state.effects[key] = on
}
function setLook(id) {
  if (stage.value && stage.value.live) stage.value.setLook(id)
  else state.look = id
}
function toggleNeedles() {
  const next = !state.needles
  if (stage.value && stage.value.live) stage.value.setNeedles(next)
  else state.needles = next
}
function toggleWorkLight() {
  const next = !state.workLight
  if (stage.value && stage.value.live) stage.value.setWorkLight(next)
  else state.workLight = next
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

/* ---------------- cutaway toggle ---------------- */
function prefersReduced() {
  return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
}
let stageSeen = false
function toggleCutaway() {
  const next = !cutawayOn.value
  if (compact.value || fallback.value) {
    cutawayManual.value = next
    if (next) {
      // the stage is not pinned on phones — bring it back into view so the cutaway is seen
      stageSeen = false
      window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' })
    }
  } else {
    cutawayManual.value = next
  }
}
function closeCutawayMobile() {
  cutawayManual.value = false
  stageSeen = false
  const el = document.getElementById('cutaway')
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 56
    window.scrollTo({ top, behavior: prefersReduced() ? 'auto' : 'smooth' })
  }
}

/* ---------------- mobile menu ---------------- */
function toggleMenu() {
  menuOpen.value = !menuOpen.value
  if (menuOpen.value) studioOpen.value = false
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
  if (e.key === 'Escape') {
    if (menuOpen.value) closeMenu(true)
    else if (studioOpen.value) closeStudio()
  }
}

/* ---------------- scroll: header state + desktop sticky acts ---------------- */
let lastAct = 'hero'
function onScroll() {
  const y = window.scrollY || window.pageYOffset || 0
  scrolled.value = y > 24
  const el = showroomEl.value
  if (!el) return
  if (desktopMq && desktopMq.matches && !fallback.value) {
    const rel = y - el.offsetTop
    let next = 'hero'
    if (rel > 18) next = 'config'
    const cutEl = document.getElementById('cutaway')
    if (cutEl) {
      const cr = cutEl.getBoundingClientRect()
      if (cr.top < window.innerHeight * 0.52) next = 'cutaway'
    }
    if (next !== lastAct) {
      lastAct = next
      act.value = next
      cutawayManual.value = null
      stageSeen = false
    }
  } else {
    // phones / tablets: no pinned sheet, the cutaway is toggled by hand
    if (lastAct !== 'hero') {
      lastAct = 'hero'
      act.value = 'hero'
      cutawayManual.value = null
      stageSeen = false
    }
    if (compact.value && cutawayManual.value === true) {
      // only cancel once the stage has actually been reached and the reader scrolls on
      if (y < window.innerHeight * 0.65) stageSeen = true
      else if (stageSeen) { cutawayManual.value = false; stageSeen = false }
    }
  }
}

function scrollTop(e) {
  if (e) e.preventDefault()
  window.scrollTo({ top: 0, behavior: 'auto' })
  if (window.history && window.history.replaceState) window.history.replaceState(null, '', window.location.pathname + window.location.search)
  if (compact.value) { cutawayManual.value = null; stageSeen = false }
}

watch(panelOpen, (open) => {
  if (stage.value && stage.value.live) stage.value.setPanel(open)
})
watch(cutawayOn, (on) => {
  if (stage.value && stage.value.live) stage.value.setCutaway(on)
})
watch(fallback, (fb) => {
  if (fb && stage.value && stage.value.live) stage.value.setPanel(false)
})

function onMqChange() {
  compact.value = !!(compactMq && compactMq.matches)
  onScroll()
}

onMounted(() => {
  desktopMq = window.matchMedia('(min-width: 921px)')
  compactMq = window.matchMedia('(max-width: 920px)')
  compact.value = compactMq.matches
  window.addEventListener('scroll', onScroll, { passive: true })
  if (desktopMq.addEventListener) desktopMq.addEventListener('change', onMqChange)
  else desktopMq.addListener(onMqChange)
  if (compactMq.addEventListener) compactMq.addEventListener('change', onMqChange)
  else compactMq.addListener(onMqChange)
  window.addEventListener('keydown', onKeydown)
  document.addEventListener('pointerdown', onDocPointerDown)
  onScroll()
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  if (desktopMq && desktopMq.removeEventListener) desktopMq.removeEventListener('change', onMqChange)
  else if (desktopMq && desktopMq.removeListener) desktopMq.removeListener(onMqChange)
  if (compactMq && compactMq.removeEventListener) compactMq.removeEventListener('change', onMqChange)
  else if (compactMq && compactMq.removeListener) compactMq.removeListener(onMqChange)
  window.removeEventListener('keydown', onKeydown)
  document.removeEventListener('pointerdown', onDocPointerDown)
})

function onStageReady() {
  if (stage.value && stage.value.live) {
    stage.value.setPanel(panelOpen.value)
    stage.value.setCutaway(cutawayOn.value)
  }
}
</script>

<template>
  <div id="top" class="page" :class="{ 'is-fallback': fallback, 'is-compact': compact }">
    <header class="topbar" :class="{ 'topbar--scrolled': scrolled || menuOpen || studioOpen }">
      <h1 class="wordmark">
        <a href="#top" aria-label="Bellini Brass — back to top" @click="scrollTop">Bellini <em>Brass</em></a>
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
        :class="{ 'is-config': panelOpen, 'is-cutaway': act === 'cutaway' && cutawayOn }"
        aria-label="Bellini Brass configurator stage"
      >
        <div class="showroom__sticky">
          <HeroStage
            ref="stage"
            :build="build"
            :look="state.look"
            :cutaway="cutawayOn"
            :initial="initial"
            @state="applyEngineState"
            @fallback="onFallback"
            @ready="onStageReady"
          />
          <div class="hero-ui" :class="{ 'is-hidden': heroHidden }" :inert="heroHidden" :aria-hidden="heroHidden">
            <div class="hero__copy">
              <p class="hero__title">Built like an <em>instrument.</em></p>
              <p class="hero__line">A dual-boiler espresso machine in steel, brass and oiled wood, built to order in Milan.</p>
              <a class="btn btn--brass hero__cta" href="#configure" data-cta="configure">Configure yours</a>
            </div>
          </div>

          <Transition name="tag">
            <div v-if="panelOpen" class="stage-tag" aria-hidden="true">
              <span v-if="stageTag.dot" class="stage-tag__dot" :style="finishDot"></span>
              <Scissors v-else :size="14" :stroke-width="1.9" />
              <span class="stage-tag__name">{{ stageTag.text }}</span>
            </div>
          </Transition>

          <Transition name="tag">
            <div v-if="cutawayOn && compact && !fallback" class="cutaway-bar">
              <span class="cutaway-bar__txt">Cutaway open — brew boiler, steam boiler, PID, rotary pump</span>
              <button type="button" class="cutaway-bar__btn" @click="closeCutawayMobile">Close</button>
            </div>
          </Transition>
        </div>

        <div class="showroom__scroll">
          <Configurator
            :build="build"
            @finish="setBuildFinish"
            @wood="setBuildWood"
            @trim="setBuildTrim"
            @supply="setBuildSupply"
          />
          <CutawayPanel
            :open="cutawayOn"
            :compact="compact"
            :fallback="fallback"
            @toggle="toggleCutaway"
          />
        </div>
      </section>

      <SpecsSection :build="build" @supply="setBuildSupply" />
      <JournalSection />
      <DealerSection :build="build" />
    </main>

    <SiteFooter @top="scrollTop" />

    <StudioDrawer
      :open="studioOpen"
      :effects="state.effects"
      :look="state.look"
      :camera="state.camera"
      :needles="state.needles"
      :work-light="state.workLight"
      :focus-key="studioFocusKey"
      @close="closeStudio"
      @effect="setEffect"
      @look="setLook"
      @camera="setCamera"
      @needles="toggleNeedles"
      @work-light="toggleWorkLight"
    />
  </div>
</template>
