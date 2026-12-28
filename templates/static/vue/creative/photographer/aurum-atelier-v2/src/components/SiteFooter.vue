<script setup>
import { studio } from '../data/collection.js'

const year = 2026
const pad = (n) => String(n).padStart(2, '0')
</script>

<template>
  <footer class="site-footer">
    <p class="foot-line">
      <span class="foot-mark" aria-hidden="true"></span>
      <span>
        {{ studio.name }} — <span class="foot-long">Silver &amp; Sapphire </span>Jewellery Studio · <span class="foot-place-long">{{ studio.place }}</span><span class="foot-place-short">Antwerp · Jaipur</span>
      </span>
    </p>
    <p class="foot-line foot-line--sub">
      <span>
        Studio enquiries <a :href="`mailto:${studio.email}`">{{ studio.email }}</a> · © {{ year }}<span class="foot-tail"> · Plates 01–06 · Photographs via Pexels</span>
      </span>
    </p>
  </footer>
</template>
