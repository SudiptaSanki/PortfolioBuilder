<template>
  <a class="skip-link" href="#work">Skip to selected work</a>

  <SiteHeader :zero-g="zeroG" @toggle-zero="toggleZero" />

  <main>
    <HeroStage
      ref="heroStage"
      :projects="PROJECTS"
      :zero-g="zeroG"
      :filter-indexes="filterIndexes"
      :reduced-motion="reducedMotion"
      @open="openCase"
    />

    <WorksSection
      :projects="PROJECTS"
      :active-filter="activeFilter"
      @filter="setFilter"
      @open="openCase"
    />

    <PracticeSection />

    <ContactSection />
  </main>

  <SiteFooter />

  <CaseDialog
    v-model:index="dialogIndex"
    :projects="PROJECTS"
    :reduced-motion="reducedMotion"
    @close="dialogIndex = -1"
  />
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroStage from './components/HeroStage.vue'
import WorksSection from './components/WorksSection.vue'
import PracticeSection from './components/PracticeSection.vue'
import ContactSection from './components/ContactSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import CaseDialog from './components/CaseDialog.vue'
import { PROJECTS, CATEGORIES } from './data/projects.js'
import { useReducedMotion } from './composables/useReducedMotion.js'

const reducedMotion = useReducedMotion()
const zeroG = ref(false)
const activeFilter = ref('All')
const dialogIndex = ref(-1)
const heroStage = ref(null)

const filterIndexes = computed(() => {
  if (activeFilter.value === 'All') return null
  return PROJECTS.map((p, i) => (p.category === activeFilter.value ? i : -1)).filter((i) => i >= 0)
})

function toggleZero() {
  zeroG.value = !zeroG.value
}

function setFilter(cat) {
  if (!CATEGORIES.includes(cat)) return
  activeFilter.value = cat
}

function openCase(index) {
  if (index < 0 || index >= PROJECTS.length) return
  dialogIndex.value = index
  heroStage.value?.focusPlate(index)
}

watch(zeroG, (v) => {
  if (typeof document === 'undefined') return
  document.documentElement.classList.toggle('is-zerog', v)
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', v ? '#11151B' : '#E8EDF2')
})

onMounted(() => {
  document.documentElement.classList.remove('is-zerog')
})
</script>
