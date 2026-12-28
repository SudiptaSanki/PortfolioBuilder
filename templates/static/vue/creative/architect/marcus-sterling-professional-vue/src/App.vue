<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import Preloader from './components/Preloader.vue'
import SpotlightCursor from './components/SpotlightCursor.vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroStage from './components/HeroStage.vue'
import CredentialsSection from './components/CredentialsSection.vue'
import ServicesSection from './components/ServicesSection.vue'
import CommissionsSection from './components/CommissionsSection.vue'
import CommissionDialog from './components/CommissionDialog.vue'
import VoiceSection from './components/VoiceSection.vue'
import ClosingBand from './components/ClosingBand.vue'
import ConsultationDialog from './components/ConsultationDialog.vue'
import { COMMISSIONS } from './data/practice.js'

const reduceInitial =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const showPreloader = ref(!reduceInitial)
const consult = ref(null)
const sheet = ref(null)
let io = null

function openBooking(type = 'General enquiry') {
  consult.value?.show(type)
}

function openSheet(id) {
  const i = COMMISSIONS.findIndex((c) => c.id === id)
  if (i >= 0) sheet.value?.show(i)
}

let sweepRaf = 0
function sweepReveals() {
  for (const el of document.querySelectorAll('.reveal:not(.is-in), .curtain:not(.is-in)')) {
    const r = el.getBoundingClientRect()
    if (r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth) {
      el.classList.add('is-in')
    }
  }
}
function queueSweep() {
  if (sweepRaf) return
  sweepRaf = requestAnimationFrame(() => {
    sweepRaf = 0
    sweepReveals()
  })
}

onMounted(() => {
  const targets = document.querySelectorAll('.reveal, .curtain')
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-in'))
    return
  }
  window.addEventListener('scroll', queueSweep, { passive: true })
  window.addEventListener('resize', queueSweep, { passive: true })
  requestAnimationFrame(sweepReveals)
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        const want = e.target.__reveal || [e.target]
        for (const el of want) el.classList.add('is-in')
        io.unobserve(e.target)
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
  )
  // A clip-path element reports an empty intersection rect in Chromium, so a
  // `.curtain` is observed through its (unclipped) parent wrapper instead.
  targets.forEach((el) => {
    const host = el.classList.contains('curtain') && el.parentElement ? el.parentElement : el
    if (!host.__reveal) host.__reveal = []
    if (!host.__reveal.includes(el)) host.__reveal.push(el)
    io.observe(host)
  })
})

onBeforeUnmount(() => {
  io?.disconnect()
  if (sweepRaf) cancelAnimationFrame(sweepRaf)
  window.removeEventListener('scroll', queueSweep)
  window.removeEventListener('resize', queueSweep)
})
</script>

<template>
  <Preloader v-if="showPreloader" @done="showPreloader = false" />

  <a class="skip-link" href="#credentials">Skip to content</a>

  <SpotlightCursor />
  <SiteHeader @book="openBooking" />

  <main id="main">
    <HeroStage @book="openBooking" />
    <CredentialsSection />
    <ServicesSection @book="openBooking" />
    <CommissionsSection @open-sheet="openSheet" />
    <VoiceSection />
    <ClosingBand @book="openBooking" />
  </main>

  <CommissionDialog ref="sheet" />
  <ConsultationDialog ref="consult" />
</template>
