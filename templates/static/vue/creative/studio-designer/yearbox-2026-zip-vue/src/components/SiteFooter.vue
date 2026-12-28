<script setup>
import { site } from '../data/site'
</script>

<template>
  <footer class="site-foot">
    <div class="wrap">
      <div class="site-foot__line">
        <span class="site-foot__brand">
          <svg viewBox="0 0 32 32" width="20" height="20" aria-hidden="true" focusable="false">
            <rect x="2" y="2" width="28" height="28" rx="9" fill="#3F37C9" />
            <rect x="7" y="9" width="18" height="14" rx="4.5" fill="#FFFFFF" fill-opacity=".93" />
            <rect x="7" y="9" width="18" height="6" rx="3" fill="#6C5CE7" />
            <circle cx="22" cy="15.6" r="2.4" fill="#7FE0C8" />
          </svg>
          {{ site.studio }}
        </span>
        <span>© 2026 · Yearbox, unzipped</span>
        <span class="site-foot__links">
          <a href="#summary">Summary</a>
          <a href="#index">Index</a>
          <a href="#book">Book 2027</a>
          <a href="#unzip">Back to top ↑</a>
        </span>
      </div>
      <p class="site-foot__colophon">
        Fictional demo studio &amp; sample content · Vue 3.5 + Vite · Self-hosted Gabarito, Instrument Sans &amp; Geist Mono · Zero trackers, zero cookies
      </p>
    </div>
  </footer>
</template>
