<script setup>
import { NAV_LINKS, BRAND } from '../data/pieces.js'
const emit = defineEmits(['commission'])
</script>

<template>
  <footer class="site-footer" aria-label="Footer">
    <div class="wrap">
      <div class="footer-row">
        <a class="footer-mark" href="#top">{{ BRAND.name }}</a>
        <nav class="footer-nav" aria-label="Footer sections">
          <a v-for="l in NAV_LINKS" :key="l.id" :href="`#${l.id}`">{{ l.label }}</a>
          <button type="button" @click="emit('commission', {})">Commission</button>
        </nav>
        <a class="footer-top" href="#top">Back to top ↑</a>
      </div>
      <div class="footer-row footer-row--sub">
        <span>© 2026 Hana Sato · Fictional demo content</span>
        <span>Creator / Ceramicist &amp; Tea Ware portfolio template · Vue 3.5 + Three.js · Self-hosted WOFF2</span>
      </div>
    </div>
  </footer>
</template>
