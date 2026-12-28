<script setup>
import { ref, computed, watch } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroStage from './components/HeroStage.vue'
import FilmographyIndex from './components/FilmographyIndex.vue'
import FestivalLedger from './components/FestivalLedger.vue'
import ScreeningKit from './components/ScreeningKit.vue'
import SiteFooter from './components/SiteFooter.vue'
import IndexSheet from './components/IndexSheet.vue'
import FilmDossier from './components/FilmDossier.vue'
import InquiryDialog from './components/InquiryDialog.vue'
import FocusReticle from './components/FocusReticle.vue'
import { films } from './data/content.js'

const indexOpen = ref(false)
const dossierOpen = ref(false)
const filmIndex = ref(0)
const inquiryOpen = ref(false)

const anyOpen = computed(() => indexOpen.value || dossierOpen.value || inquiryOpen.value)
watch(anyOpen, (v) => {
  document.documentElement.classList.toggle('modal-open', v)
})

function scrollToId(id) {
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}

function openFilm(i) {
  filmIndex.value = i
  dossierOpen.value = true
}
function onIndexSection(id) {
  indexOpen.value = false
  setTimeout(() => scrollToId(id), 60)
}
function onIndexFilm(i) {
  indexOpen.value = false
  setTimeout(() => openFilm(i), 60)
}
function onIndexInquiry() {
  indexOpen.value = false
  setTimeout(() => (inquiryOpen.value = true), 60)
}
</script>

<template>
  <div class="site">
    <SiteHeader @open-index="indexOpen = true" />

    <main id="main">
      <HeroStage @to-films="scrollToId('films')" />
      <FilmographyIndex @open="openFilm" />
      <FestivalLedger />
      <ScreeningKit @inquiry="inquiryOpen = true" />
    </main>

    <SiteFooter @inquiry="inquiryOpen = true" />

    <IndexSheet
      :open="indexOpen"
      @update:open="indexOpen = $event"
      @to-section="onIndexSection"
      @open-film="onIndexFilm"
      @inquiry="onIndexInquiry"
    />
    <FilmDossier
      :open="dossierOpen"
      :index="filmIndex"
      :total="films.length"
      @update:open="dossierOpen = $event"
      @navigate="filmIndex = $event"
    />
    <InquiryDialog :open="inquiryOpen" @update:open="inquiryOpen = $event" />
    <FocusReticle />
  </div>
</template>
