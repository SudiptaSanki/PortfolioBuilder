<script setup>
import { computed, watch, onMounted } from 'vue'
import { useRoute } from './composables/useRoute'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import InquiryDialog from './components/InquiryDialog.vue'
import GalleryView from './views/GalleryView.vue'
import EditionsView from './views/EditionsView.vue'
import LabView from './views/LabView.vue'
import StudioView from './views/StudioView.vue'

const { view, route } = useRoute()

const VIEWS = {
  gallery: GalleryView,
  editions: EditionsView,
  lab: LabView,
  studio: StudioView,
}

const current = computed(() => VIEWS[view.value] || GalleryView)

const SUFFIX = ' · Sable & Cloth — Poster & Textile Printmaking Studio'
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
  <!-- Inline channel-isolation filters used by the RGB channel split toggle.
       Referenced from CSS as filter: url(#rgb-r) / url(#rgb-c). -->
  <svg class="svg-defs" aria-hidden="true" focusable="false" width="0" height="0">
    <defs>
      <filter id="rgb-r" color-interpolation-filters="sRGB">
        <feColorMatrix type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
      </filter>
      <filter id="rgb-c" color-interpolation-filters="sRGB">
        <feColorMatrix type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" />
      </filter>
    </defs>
  </svg>

  <SiteHeader :view="view" />
  <main id="main" tabindex="-1">
    <component :is="current" :key="view" />
  </main>
  <SiteFooter />
  <InquiryDialog />
</template>

<style>
main:focus {
  outline: none;
}
.svg-defs {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
}
</style>
