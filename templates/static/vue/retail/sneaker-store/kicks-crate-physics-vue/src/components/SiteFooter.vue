<script setup>
// Clean two-line footer.
const LINKS = [
  { id: 'floor', label: 'DROP FLOOR' },
  { id: 'pop-ups', label: 'POP-UPS' },
  { id: 'lookbook', label: 'LOOKBOOK' },
  { id: 'wholesale', label: 'WHOLESALE' },
]

function jump(e, id) {
  e.preventDefault()
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    return
  }
  document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}
</script>

<template>
  <footer class="site-footer">
    <div class="site-footer__line1">
      <span class="site-footer__mark" aria-hidden="true">K&amp;C</span>
      <span class="site-footer__copy">© 2026 KICKS &amp; CRATE — STREETWEAR &amp; POP-UP COLLECTIVE</span>
      <nav class="site-footer__links" aria-label="Footer">
        <a v-for="l in LINKS" :key="l.id" :href="'#' + l.id" @click="jump($event, l.id)">{{ l.label }}</a>
        <a href="mailto:hello@kicksandcrate.example">EMAIL</a>
        <a href="#floor" @click="jump($event, 'top')">BACK TO TOP ↑</a>
      </nav>
    </div>
    <div class="site-footer__line2">
      <span>Fictional demo · Business / Streetwear &amp; Pop-Up Collective portfolio template · Vue 3.5 + matter-js · Self-hosted WOFF2 · Zero trackers · No CDN</span>
    </div>
  </footer>
</template>
