<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import ZipStage from './components/ZipStage.vue'
import YearSummary from './components/YearSummary.vue'
import DirectoryIndex from './components/DirectoryIndex.vue'
import BookingSection from './components/BookingSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import CaseDialog from './components/CaseDialog.vue'
import { useReducedMotion } from './composables/useReducedMotion'
import { useSound } from './composables/useSound'
import { releases } from './data/releases'

const reduced = useReducedMotion()
const { soundOn, setSound, play } = useSound()

const stageRef = ref(null)
const dialogIndex = ref(-1)

function openRelease(i) {
  dialogIndex.value = i
}

function closeDialog() {
  dialogIndex.value = -1
}

function onSound(name) {
  play(name)
}

// Small inspection API used by the verification harness (and handy for remixing):
//   __yearbox.stage()        → { p, unpacked, layout, ready, touring, spot, ... }
//   __yearbox.scrollToP(0.8) → jump the pin to any unzip progress (0..1)
//   __yearbox.openRelease(i) → open the i-th case-study sheet (0-based)
window.__yearbox = null

onMounted(() => {
  window.__yearbox = {
    version: '1.0.0',
    releases: releases.map((r) => r.title),
    stage: () => (stageRef.value ? stageRef.value.getState() : null),
    scrollToP: (v) => stageRef.value && stageRef.value.scrollToP(v),
    scrollForP: (v) => (stageRef.value ? stageRef.value.scrollForP(v) : 0),
    openRelease,
    closeDialog,
    dialogIndex: () => dialogIndex.value,
    soundOn: () => soundOn.value,
  }
})

onBeforeUnmount(() => {
  window.__yearbox = null
})
</script>

<template>
  <div class="bg" aria-hidden="true"></div>
  <SiteHeader :sound-on="soundOn" @toggle-sound="setSound(!soundOn)" />

  <main id="main">
    <ZipStage ref="stageRef" :reduced="reduced" :sound="soundOn" @open="openRelease" @sound="onSound" />
    <YearSummary />
    <DirectoryIndex @open="openRelease" @sound="onSound" />
    <BookingSection @sound="onSound" />
  </main>

  <SiteFooter />

  <CaseDialog :index="dialogIndex" @close="closeDialog" @change="openRelease" @sound="onSound" />
</template>
