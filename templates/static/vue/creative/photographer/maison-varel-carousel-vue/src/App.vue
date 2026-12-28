<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import WorkStage from './components/WorkStage.vue'
import IndexView from './components/IndexView.vue'
import CaseStudySheet from './components/CaseStudySheet.vue'
import AboutSheet from './components/AboutSheet.vue'
import ContactSheet from './components/ContactSheet.vue'
import IntroCurtain from './components/IntroCurtain.vue'
import { useRoute } from './composables/useRoute.js'
import { useReducedMotion } from './composables/useReducedMotion.js'
import { PLATES, plateBySlug } from './data/plates.js'

const reduced = useReducedMotion()
const routeApi = useRoute()
const { route, navigate, targetFor, openSheet, closeSheet, stepSheet, closeOverlay, goBase } = routeApi

const ready = ref(false)
const introMounted = ref(true)
const activeIndex = ref(0)

const baseView = computed(() => (route.value.base === 'index' ? 'index' : 'work'))
const overlayOpen = computed(
  () => route.value.view === 'sheet' || route.value.view === 'about' || route.value.view === 'contact'
)
const sheetPlate = computed(() => (route.value.view === 'sheet' ? plateBySlug(route.value.sheet) : null))
const workActive = computed(() => ready.value && baseView.value === 'work' && !overlayOpen.value)
const indexActive = computed(() => ready.value && baseView.value === 'index' && !overlayOpen.value)
const workInert = computed(() => baseView.value !== 'work' || overlayOpen.value || !ready.value)
const indexInert = computed(() => overlayOpen.value || !ready.value)

function onOpen(slug) {
  openSheet(slug)
}

onMounted(async () => {
  const t0 = performance.now()
  const decoded = PLATES.map(
    (p) =>
      new Promise((resolve) => {
        const im = new Image()
        im.onload = () => {
          if (im.decode) {
            im.decode()
              .then(() => resolve(true))
              .catch(() => resolve(true))
          } else resolve(true)
        }
        im.onerror = () => resolve(false)
        im.src = p.image
      })
  )
  const fonts = document.fonts && document.fonts.ready ? document.fonts.ready.catch(() => {}) : Promise.resolve()
  await Promise.race([Promise.all([fonts, ...decoded]), new Promise((r) => setTimeout(r, 2400))])
  const elapsed = performance.now() - t0
  if (!reduced.value && elapsed < 640) {
    await new Promise((r) => setTimeout(r, 640 - elapsed))
  }
  ready.value = true
  window.setTimeout(
    () => {
      introMounted.value = false
    },
    reduced.value ? 30 : 540
  )
})

watch(
  () => route.value.view,
  (view) => {
    if (view !== 'sheet') document.title = 'Maison Varel — Art Direction & Still-Life Photography'
  }
)

// Debug / verification surface — read-mostly, used by the Playwright harness.
if (typeof window !== 'undefined') {
  window.__mv = Object.assign(window.__mv || {}, {
    getState: () => ({
      ready: ready.value,
      intro: introMounted.value,
      reduced: reduced.value,
      view: route.value.view,
      base: route.value.base,
      sheet: route.value.sheet,
      from: route.value.from,
      activeIndex: activeIndex.value,
      activeSlug: PLATES[activeIndex.value] ? PLATES[activeIndex.value].slug : null,
      plateCount: PLATES.length,
      hash: window.location.hash,
    }),
    openSheet: (slug) => openSheet(slug),
    closeSheet: () => closeSheet(),
    step: (dir) => stepSheet(dir),
    navigate: (hash) => navigate(hash),
    closeOverlay: () => closeOverlay(),
    goBase: () => goBase(),
  })
}
</script>

<template>
  <div class="app-shell" :data-view="route.view" :data-base="route.base">
    <WorkStage
      v-show="baseView === 'work'"
      :active="workActive"
      :ready="ready"
      :reduced="reduced"
      :inert="workInert"
      @change="activeIndex = $event"
      @open="onOpen"
    />

    <Transition name="view">
      <IndexView v-if="baseView === 'index'" :active="indexActive" :inert="indexInert" @open="onOpen" />
    </Transition>

    <Transition name="sheet">
      <CaseStudySheet v-if="sheetPlate" :plate="sheetPlate" :base="route.base" @close="closeSheet" @step="stepSheet" />
    </Transition>

    <Transition name="sheet">
      <AboutSheet
        v-if="route.view === 'about'"
        @close="closeOverlay"
        @contact="navigate(targetFor('contact'))"
      />
    </Transition>

    <Transition name="sheet">
      <ContactSheet v-if="route.view === 'contact'" @close="closeOverlay" />
    </Transition>

    <IntroCurtain v-if="introMounted" :done="ready" :reduced="reduced" />
  </div>
</template>
