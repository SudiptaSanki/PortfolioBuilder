<script setup>
import { NAV_LINKS, SITE } from '../data/content.js'

defineEmits(['book'])

function backTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
}
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__row footer__row--top">
        <a href="#hero" class="footer__brand" aria-label="Kaito Sato — back to top">
          <svg class="footer__mark" viewBox="0 0 36 36" aria-hidden="true">
            <circle cx="18" cy="18" r="16.5" fill="none" stroke="currentColor" stroke-opacity=".28" />
            <path d="M5 18c3.2-10 5.8-10 9 0s5.8 10 9 0 5.6-10 8 0" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" />
            <circle cx="18" cy="18" r="2.6" fill="#22D3EE" />
          </svg>
          <span>KAITO SATO</span>
        </a>
        <nav class="footer__nav" aria-label="Footer">
          <a v-for="l in NAV_LINKS" :key="l.id" :href="'#' + l.id">{{ l.label }}</a>
          <button type="button" class="footer__book" @click="$emit('book')">Book</button>
        </nav>
        <div class="footer__contact">
          <a :href="`mailto:${SITE.email}`">{{ SITE.email }}</a>
          <button type="button" class="footer__top" aria-label="Back to top" @click="backTop">
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 16V5M5 9l5-5 5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </button>
        </div>
      </div>
      <div class="footer__row footer__row--bottom">
        <span>© 2026 Kaito Sato — fictional portfolio template. All credits, cues and fees are samples.</span>
        <span>{{ SITE.locations }} · Vue 3 · Three.js · Web Audio · No autoplay, no cookies</span>
      </div>
    </div>
  </footer>
</template>
