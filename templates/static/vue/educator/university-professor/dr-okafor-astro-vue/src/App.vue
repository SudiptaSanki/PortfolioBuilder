<script setup>
import { computed, watch, onMounted } from 'vue'
import { useRoute } from './composables/useRoute'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import ObservatoryView from './views/ObservatoryView.vue'
import SeminarsView from './views/SeminarsView.vue'
import TransitLabView from './views/TransitLabView.vue'
import OfficeHoursView from './views/OfficeHoursView.vue'

const { view, route } = useRoute()

const VIEWS = {
  observatory: ObservatoryView,
  seminars: SeminarsView,
  'transit-lab': TransitLabView,
  'office-hours': OfficeHoursView,
}

const current = computed(() => VIEWS[view.value] || ObservatoryView)

const SUFFIX = ' · Dr. Amara Okafor — Astrobiology & Exoplanet Observatory'

function setTitle() {
  document.title = route.value.title + SUFFIX
}

watch(
  view,
  () => {
    setTitle()
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  },
  { flush: 'post' }
)

onMounted(setTitle)
</script>

<template>
  <a class="skip-link" href="#main">Skip to main content</a>
  <SiteHeader :view="view" />
  <main id="main" tabindex="-1">
    <component :is="current" :key="view" />
  </main>
  <SiteFooter />
</template>

<style>
main:focus {
  outline: none;
}
</style>
