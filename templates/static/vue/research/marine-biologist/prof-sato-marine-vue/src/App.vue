<script setup>
import { computed, watch, onMounted } from 'vue'
import { useRoute } from './composables/useRoute'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import StageView from './views/StageView.vue'
import CoursesView from './views/CoursesView.vue'
import LabView from './views/LabView.vue'
import VesselView from './views/VesselView.vue'

const { view, route } = useRoute()

const VIEWS = {
  stage: StageView,
  courses: CoursesView,
  lab: LabView,
  vessel: VesselView,
}

const current = computed(() => VIEWS[view.value] || StageView)

const SUFFIX = ' · Prof. Kenji Sato — Marine Biology & Coral Reef Ecology'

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
