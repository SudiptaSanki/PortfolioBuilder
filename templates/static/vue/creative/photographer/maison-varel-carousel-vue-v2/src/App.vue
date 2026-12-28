<script setup>
// Maison Varel v2 — full-scroll portfolio shell.
// One connected page: sticky header with scroll-spy (#work hero carousel →
// #index ledger → #about story → #services commissions → #contact inquiry) and
// a native <dialog> case study deep-linked at #/work/{slug}.
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroCarousel from './components/HeroCarousel.vue'
import SelectedWorks from './components/SelectedWorks.vue'
import StudioStory from './components/StudioStory.vue'
import ServicesProcess from './components/ServicesProcess.vue'
import ContactSection from './components/ContactSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import CaseDialog from './components/CaseDialog.vue'
import IntroCurtain from './components/IntroCurtain.vue'
import { useReducedMotion } from './composables/useReducedMotion.js'
import { useScrollSpy } from './composables/useScrollSpy.js'
import { useReveal } from './composables/useReveal.js'
import { PLATES, plateBySlug, plateIndexBySlug } from './data/plates.js'

const SECTION_IDS = ['work', 'index', 'about', 'services', 'contact']
const CASE_RE = /^#\/work\/([a-z0-9-]+)\/?$/

const reduced = useReducedMotion()
const ready = ref(false)
const introMounted = ref(true)
const activeIndex = ref(0)
const sheetSlug = ref(null)
const sheetContext = ref('work')
const appRef = ref(null)

const { active: activeSection, requestMeasure } = useScrollSpy(SECTION_IDS, {
  offset: () => {
    const h = document.querySelector('.site-head')
    return h ? h.offsetHeight : 78
  },
})
useReveal(appRef)

const sheetPlate = computed(() => (sheetSlug.value ? plateBySlug(sheetSlug.value) : null))
const heroActive = computed(() => ready.value && activeSection.value === 'work' && !sheetSlug.value)
const DEFAULT_TITLE = 'Maison Varel — Art Direction & Still-Life Photography'

function backHash() {
  const cur = activeSection.value
  return cur && cur !== 'work' ? `#${cur}` : ''
}

function openCase(slug, context = 'work') {
  if (!plateBySlug(slug)) return
  sheetContext.value = context
  sheetSlug.value = slug
  try {
    history.replaceState(null, '', `${window.location.pathname}${window.location.search}#/work/${slug}`)
  } catch {
    /* hash still works without history access */
  }
}

function closeCase() {
  if (!sheetSlug.value) return
  sheetSlug.value = null
  sheetContext.value = 'work'
  try {
    history.replaceState(null, '', `${window.location.pathname}${window.location.search}${backHash()}`)
  } catch {
    /* ignore */
  }
}

function stepCase(dir) {
  if (!sheetSlug.value) return
  const i = plateIndexBySlug(sheetSlug.value)
  if (i < 0) return
  const nextPlate = PLATES[(i + dir + PLATES.length) % PLATES.length]
  sheetSlug.value = nextPlate.slug
  try {
    history.replaceState(null, '', `${window.location.pathname}${window.location.search}#/work/${nextPlate.slug}`)
  } catch {
    /* ignore */
  }
}

function syncFromLocation() {
  const hash = window.location.hash || ''
  const m = hash.match(CASE_RE)
  if (m) {
    const plate = plateBySlug(m[1])
    if (plate) {
      if (sheetSlug.value !== plate.slug) sheetSlug.value = plate.slug
      if (!sheetContext.value) sheetContext.value = 'work'
    } else {
      try {
        history.replaceState(null, '', `${window.location.pathname}${window.location.search}${backHash()}`)
      } catch {
        /* ignore */
      }
      sheetSlug.value = null
    }
    return
  }
  if (sheetSlug.value) sheetSlug.value = null
}

watch(sheetPlate, (p) => {
  document.title = p ? `${p.title} — Maison Varel` : DEFAULT_TITLE
})

onMounted(async () => {
  window.addEventListener('hashchange', syncFromLocation)
  window.addEventListener('popstate', syncFromLocation)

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
  const fonts =
    document.fonts && document.fonts.load
      ? Promise.all([
          document.fonts.load('400 16px "Instrument Serif"'),
          document.fonts.load('italic 400 16px "Instrument Serif"'),
          document.fonts.load('400 16px Switzer'),
          document.fonts.load('500 16px Switzer'),
          document.fonts.load('600 16px Switzer'),
        ])
          .then(() => (document.fonts.ready ? document.fonts.ready : null))
          .catch(() => {})
      : Promise.resolve()
  await Promise.race([Promise.all([fonts, ...decoded]), new Promise((r) => setTimeout(r, 2400))])
  const elapsed = performance.now() - t0
  if (!reduced.value && elapsed < 640) {
    await new Promise((r) => setTimeout(r, 640 - elapsed))
  }
  ready.value = true
  // Deep link (#/work/{slug}) opens the case study once the intro is done.
  syncFromLocation()
  window.setTimeout(
    () => {
      introMounted.value = false
    },
    reduced.value ? 30 : 540
  )
  window.setTimeout(requestMeasure, 80)
})

// Debug / verification surface — read-mostly, used by the Playwright harness.
// Defined synchronously during setup so it exists before the intro finishes.
if (typeof window !== 'undefined') {
  window.__mv = Object.assign(window.__mv || {}, {
    getState: () => ({
      ready: ready.value,
      intro: introMounted.value,
      reduced: reduced.value,
      activeSection: activeSection.value,
      activeIndex: activeIndex.value,
      activeSlug: PLATES[activeIndex.value] ? PLATES[activeIndex.value].slug : null,
      plateCount: PLATES.length,
      sheetSlug: sheetSlug.value,
      sheetContext: sheetContext.value,
      hash: window.location.hash,
      scrollY: Math.round(window.scrollY || 0),
      docHeight: document.documentElement.scrollHeight,
      viewportH: window.innerHeight,
      sections: SECTION_IDS.map((id) => {
        const el = document.getElementById(id)
        return el ? { id, top: Math.round(el.getBoundingClientRect().top + window.scrollY), height: Math.round(el.offsetHeight) } : null
      }),
    }),
    openCase,
    closeCase,
    stepCase,
    navigate: (hash) => {
      if (!hash) return
      if (window.location.hash !== hash) window.location.hash = hash
    },
    scrollToSection: (id) => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView()
    },
  })
}

onUnmounted(() => {
  window.removeEventListener('hashchange', syncFromLocation)
  window.removeEventListener('popstate', syncFromLocation)
})
</script>

<template>
  <div id="top" ref="appRef" class="app-shell">
    <a class="skip-link" href="#index">Skip to selected works</a>

    <SiteHeader :active="activeSection" />

    <main class="site-main">
      <HeroCarousel
        :active="heroActive"
        :ready="ready"
        :reduced="reduced"
        @change="activeIndex = $event"
        @open="(slug) => openCase(slug, 'work')"
      />
      <SelectedWorks @open="(slug, ctx) => openCase(slug, ctx || 'index')" />
      <StudioStory @open="(slug, ctx) => openCase(slug, ctx || 'about')" />
      <ServicesProcess />
      <ContactSection />
    </main>

    <SiteFooter />

    <CaseDialog :plate="sheetPlate" :context="sheetContext" :reduced="reduced" @close="closeCase" @step="stepCase" />

    <IntroCurtain v-if="introMounted" :done="ready" :reduced="reduced" />
  </div>
</template>
