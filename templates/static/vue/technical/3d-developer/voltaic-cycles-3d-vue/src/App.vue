<script setup>
import { ref, onMounted } from 'vue'
import Preloader from './components/Preloader.vue'
import VelocityCursor from './components/VelocityCursor.vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroStage from './components/HeroStage.vue'
import EditionsSection from './components/EditionsSection.vue'
import RangeSimulator from './components/RangeSimulator.vue'
import AeroValidation from './components/AeroValidation.vue'
import StudioSection from './components/StudioSection.vue'
import ClosingBand from './components/ClosingBand.vue'
import SiteFooter from './components/SiteFooter.vue'
import InquiryDialog from './components/InquiryDialog.vue'

const loading = ref(true)
const inquiryOpen = ref(false)
const inquiryPrefill = ref({ type: 'test-ride' })

function openInquiry(payload = {}) {
  inquiryPrefill.value = { ...payload }
  inquiryOpen.value = true
}

function onPreloaderDone() {
  loading.value = false
}

onMounted(() => {
  // Preloader is skipped entirely under prefers-reduced-motion.
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) loading.value = false
})
</script>

<template>
  <a class="skip-link" href="#editions">Skip to content</a>

  <Preloader v-if="loading" @done="onPreloaderDone" />
  <VelocityCursor />
  <SiteHeader />

  <main id="main">
    <HeroStage />
    <EditionsSection @test-ride="(p) => openInquiry({ type: 'test-ride', ...p })" />
    <RangeSimulator @inquiry="openInquiry" />
    <AeroValidation @inquiry="openInquiry" />
    <StudioSection @inquiry="openInquiry" />
    <ClosingBand @inquiry="openInquiry" />
  </main>

  <SiteFooter />

  <InquiryDialog v-model:open="inquiryOpen" :prefill="inquiryPrefill" />
</template>
