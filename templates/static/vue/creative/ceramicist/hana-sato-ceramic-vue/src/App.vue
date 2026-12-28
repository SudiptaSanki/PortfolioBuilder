<script setup>
import { ref } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroStage from './components/HeroStage.vue'
import HeroSection from './components/HeroSection.vue'
import GlazeStudy from './components/GlazeStudy.vue'
import EditionIndex from './components/EditionIndex.vue'
import KilnCalendar from './components/KilnCalendar.vue'
import StudioNote from './components/StudioNote.vue'
import SiteFooter from './components/SiteFooter.vue'
import NavDrawer from './components/NavDrawer.vue'
import PieceDialog from './components/PieceDialog.vue'
import CommissionDialog from './components/CommissionDialog.vue'
import { pieceById } from './data/pieces.js'

const activeGlaze = ref('celadon')
const navOpen = ref(false)
const pieceOpen = ref(false)
const pieceId = ref(null)
const commissionOpen = ref(false)
const commissionPrefill = ref({})

function openPiece(id) {
  const p = pieceById(id)
  if (!p) return
  // Opening a piece sets the live vessel to its glaze, so the bowl above
  // always agrees with the record you are reading.
  if (activeGlaze.value !== p.glaze) activeGlaze.value = p.glaze
  pieceId.value = id
  pieceOpen.value = true
}

function openCommission(prefill = {}) {
  commissionPrefill.value = prefill || {}
  commissionOpen.value = true
}

function onNavCommission() {
  navOpen.value = false
  openCommission({})
}
</script>

<template>
  <a class="skip-link" href="#glaze">Skip to content</a>
  <div class="grain" aria-hidden="true"></div>

  <SiteHeader @open-nav="navOpen = true" />
  <HeroStage :glaze="activeGlaze" />

  <main id="main" class="page">
    <HeroSection />
    <GlazeStudy :model-value="activeGlaze" @select="activeGlaze = $event" />
    <EditionIndex @open-piece="openPiece" />
    <KilnCalendar @commission="openCommission" />
    <StudioNote @commission="openCommission" />
  </main>

  <SiteFooter @commission="openCommission" />

  <NavDrawer v-model:open="navOpen" @commission="onNavCommission" />
  <PieceDialog v-model:open="pieceOpen" :piece="pieceById(pieceId)" @commission="openCommission" />
  <CommissionDialog v-model:open="commissionOpen" :prefill="commissionPrefill" />
</template>
