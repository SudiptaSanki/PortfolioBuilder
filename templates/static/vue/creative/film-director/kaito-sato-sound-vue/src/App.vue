<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import Preloader from './components/Preloader.vue'
import FreqCursor from './components/FreqCursor.vue'
import SiteDock from './components/SiteDock.vue'
import HeroStage from './components/HeroStage.vue'
import MixerConsole from './components/MixerConsole.vue'
import ReelScroller from './components/ReelScroller.vue'
import CueSheet from './components/CueSheet.vue'
import CueDialog from './components/CueDialog.vue'
import LicensingTiers from './components/LicensingTiers.vue'
import StudioStory from './components/StudioStory.vue'
import BookingBand from './components/BookingBand.vue'
import BookingDialog from './components/BookingDialog.vue'
import SiteFooter from './components/SiteFooter.vue'
import { audio, destroyEngine } from './audio/engine.js'

const reduceInitial =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const showPreloader = ref(!reduceInitial)

const cueDialog = ref(null)
const bookingDialog = ref(null)

function openCue(cue, triggerEl) {
  cueDialog.value?.show(cue, triggerEl)
}

function openBooking(payload = {}) {
  bookingDialog.value?.show(payload)
}

function requestBriefFromCue(cue) {
  const map = { Film: 'Indie Film', Commercial: 'Commercial', Game: 'Game Audio' }
  bookingDialog.value?.show({
    projectType: map[cue.category] || 'Other',
    sourceCue: `${cue.id} — ${cue.title}`,
  })
}

let io = null
let mo = null
let sweepRaf = 0

function sweepReveals() {
  for (const el of document.querySelectorAll('.reveal:not(.is-in)')) {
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
function observeReveals(root = document) {
  if (!io) return
  root.querySelectorAll('.reveal:not(.is-in)').forEach((el) => io.observe(el))
}

onMounted(() => {
  if (reduceInitial) {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-in'))
    return
  }
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-in'))
    return
  }
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        }
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
  )
  observeReveals()
  window.addEventListener('scroll', queueSweep, { passive: true })
  window.addEventListener('resize', queueSweep, { passive: true })
  requestAnimationFrame(sweepReveals)
  // Filtered lists (cue rows, gear) mount new `.reveal` elements after load.
  if ('MutationObserver' in window) {
    mo = new MutationObserver((muts) => {
      for (const m of muts) {
        for (const node of m.addedNodes) {
          if (node.nodeType !== 1) continue
          if (node.classList?.contains('reveal')) io.observe(node)
          else if (node.querySelectorAll) observeReveals(node)
        }
      }
      queueSweep()
    })
    mo.observe(document.body, { childList: true, subtree: true })
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', queueSweep)
  window.removeEventListener('resize', queueSweep)
  if (sweepRaf) cancelAnimationFrame(sweepRaf)
  if (io) io.disconnect()
  if (mo) mo.disconnect()
  destroyEngine()
})
</script>

<template>
  <div
    class="app"
    :data-audio-state="audio.enabled ? 'on' : audio.created ? 'idle' : 'off'"
    :data-audio-created="audio.created ? 'true' : 'false'"
  >
    <Preloader v-if="showPreloader" @done="showPreloader = false" />
    <FreqCursor />
    <SiteDock @book="openBooking()" />

    <main id="main">
      <HeroStage />
      <MixerConsole />
      <ReelScroller />
      <CueSheet @open-cue="openCue" />
      <LicensingTiers @book="openBooking" />
      <StudioStory />
      <BookingBand @book="openBooking()" />
    </main>

    <SiteFooter @book="openBooking()" />

    <CueDialog ref="cueDialog" @request-brief="requestBriefFromCue" />
    <BookingDialog ref="bookingDialog" />
  </div>
</template>
