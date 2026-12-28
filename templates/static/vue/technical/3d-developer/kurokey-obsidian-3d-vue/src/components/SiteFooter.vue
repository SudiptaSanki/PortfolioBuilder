<script setup>
import { NAV_LINKS, STUDIO_EMAIL } from '../data/catalog.js'
</script>

<template>
  <footer class="site-footer">
    <div class="wrap site-footer__main">
      <div class="site-footer__brand">
        <a href="#top" class="wordmark" aria-label="KuroKey Studio — back to top">
          <svg class="wordmark__mark" viewBox="0 0 28 28" aria-hidden="true">
            <rect x="1.25" y="1.25" width="25.5" height="25.5" rx="7" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.55" />
            <rect x="8" y="8" width="12" height="12" rx="3" fill="currentColor" />
          </svg>
          <span class="wordmark__text">KuroKey</span>
        </a>
        <p class="site-footer__line">Machined aluminum and smoked-glass boards, made in small runs in Portland, Oregon.</p>
      </div>

      <nav class="site-footer__nav" aria-label="Footer">
        <a v-for="link in NAV_LINKS" :key="link.href" :href="link.href">{{ link.label }}</a>
      </nav>

      <div class="site-footer__contact">
        <a :href="`mailto:${STUDIO_EMAIL}`" class="site-footer__mail">{{ STUDIO_EMAIL }}</a>
        <p>We reply within two working days.</p>
      </div>
    </div>

    <div class="wrap site-footer__bottom">
      <p>© 2026 KuroKey Studio. A fictional workshop — demo content only.</p>
      <a href="#top" class="site-footer__top">Back to top</a>
    </div>
  </footer>
</template>
