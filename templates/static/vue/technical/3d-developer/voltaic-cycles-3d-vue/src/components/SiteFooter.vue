<script setup>
// Clean two-line footer.
const links = [
  { id: 'top', label: 'Overview' },
  { id: 'editions', label: 'Editions' },
  { id: 'range', label: 'Range Lab' },
  { id: 'aero', label: 'Aero' },
  { id: 'studio', label: 'Studio' },
  { id: 'contact', label: 'Test Ride' },
]

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function go(id) {
  const el = document.getElementById(id)
  if (!el) return
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' })
    return
  }
  el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' })
}
</script>

<template>
  <footer class="footer">
    <div class="footer__line wrap">
      <a class="footer__brand" href="#top" aria-label="Voltaic Cycles — back to top" @click.prevent="go('top')">
        <span class="footer__mark" aria-hidden="true">V</span>
        <span>VOLTAIC CYCLES</span>
        <span class="mono footer__yr">© 2026</span>
      </a>
      <nav class="footer__nav" aria-label="Footer">
        <a v-for="l in links" :key="l.id" :href="`#${l.id}`" @click.prevent="go(l.id)">{{ l.label }}</a>
      </nav>
      <a class="footer__top" href="#top" @click.prevent="go('top')">Back to top ↑</a>
    </div>
    <div class="footer__colophon wrap">
      <span>
        Fictional studio and sample data · Business / Industrial Design portfolio template · Vue 3.5 + Three.js ·
        Self-hosted WOFF2 · No trackers
      </span>
    </div>
  </footer>
</template>
