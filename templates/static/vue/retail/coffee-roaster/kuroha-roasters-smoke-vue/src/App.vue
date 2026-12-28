<script setup>
import { onMounted } from 'vue'
import ScrollRail from './components/ScrollRail.vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroStage from './components/HeroStage.vue'
import RoastAccordion from './components/RoastAccordion.vue'
import CraftCards from './components/CraftCards.vue'
import StorySection from './components/StorySection.vue'
import VisitSection from './components/VisitSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import BookingDialog from './components/BookingDialog.vue'

onMounted(() => {
  if (typeof window !== 'undefined') {
    if (!window.__kuroha) window.__kuroha = {}
    window.__kuroha.app = { mounted: true, version: '1.0.0', built: '2026-12-24' }
  }
})
</script>

<template>
  <a class="skip-link" href="#roasts">Skip to the roasts</a>

  <ScrollRail />
  <SiteHeader />

  <main id="main">
    <HeroStage />
    <RoastAccordion />
    <CraftCards />
    <StorySection />
    <VisitSection />
  </main>

  <SiteFooter />
  <BookingDialog />
</template>
