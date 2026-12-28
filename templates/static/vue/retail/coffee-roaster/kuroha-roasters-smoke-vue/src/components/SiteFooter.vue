<script setup>
import { BRAND, NAV } from '../data/site.js'
</script>

<template>
  <footer class="site-footer">
    <div class="wrap site-footer__inner">
      <div class="site-footer__brand">
        <span class="site-footer__name">{{ BRAND.full }}</span>
        <span class="site-footer__jp" lang="ja">{{ BRAND.jp }}</span>
        <p class="site-footer__tag">
          <span class="site-footer__tag-jp" lang="ja">{{ BRAND.jp }}</span>
          <span class="site-footer__tag-en">Specialty coffee in Fitzroy since {{ BRAND.since }}</span>
        </p>
      </div>

      <nav class="site-footer__nav" aria-label="Footer">
        <a v-for="item in NAV" :key="item.href" :href="item.href">{{ item.label }}</a>
      </nav>

      <p class="site-footer__fine">
        Kuroha Roasters is a fictional roastery and demo template built with Vue 3.5, Vite and Three.js. Address,
        hours, prices and bookings are illustrative.
      </p>
    </div>
  </footer>
</template>
