<script setup>
import { ArrowUp } from 'lucide-vue-next'
import { NAV_LINKS, CONTACT_EMAIL } from '../data/catalog.js'
</script>

<template>
  <footer class="site-footer">
    <div class="wrap">
      <div class="site-footer__top-row">
        <div class="site-footer__brand">
          <a href="#top" class="site-footer__wordmark">Sola Coco</a>
          <p class="site-footer__line">Cold-pressed green coconut water, canned the morning it’s picked.</p>
        </div>

        <nav class="site-footer__nav" aria-label="Footer">
          <a v-for="link in NAV_LINKS" :key="link.href" :href="link.href">{{ link.label }}</a>
        </nav>

        <div class="site-footer__contact">
          <a :href="`mailto:${CONTACT_EMAIL}`" class="site-footer__mail">{{ CONTACT_EMAIL }}</a>
          <p class="site-footer__reply">Replies within one working day.</p>
        </div>
      </div>

      <div class="site-footer__bottom">
        <p class="site-footer__fine">
          © 2026 Sola Coco. A fictional cold-press brand — every name, price and stockist here is demo content.
        </p>
        <a href="#top" class="site-footer__top">
          Back to top
          <ArrowUp :size="15" :stroke-width="2" aria-hidden="true" />
        </a>
      </div>
    </div>
  </footer>
</template>
