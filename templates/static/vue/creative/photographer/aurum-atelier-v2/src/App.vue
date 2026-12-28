<script setup>
import { ref } from 'vue'
import CompareHero from './components/CompareHero.vue'
import PlateGrid from './components/PlateGrid.vue'
import PlateDialog from './components/PlateDialog.vue'
import SiteFooter from './components/SiteFooter.vue'
import { plates } from './data/collection.js'

const activeIndex = ref(null)

function openPlate(i) {
  activeIndex.value = i
}
</script>

<template>
  <div id="top" class="app-shell">
    <a class="skip-link" href="#plates">Skip to the plates</a>
    <CompareHero />
    <main id="main">
      <PlateGrid @open="openPlate" />
    </main>
    <SiteFooter />
    <PlateDialog v-model:index="activeIndex" :plates="plates" />
  </div>
</template>
