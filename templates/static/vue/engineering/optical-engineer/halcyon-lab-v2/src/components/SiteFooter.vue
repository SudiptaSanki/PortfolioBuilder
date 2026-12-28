<script setup>
import { studio } from '../data/archive.js'

const year = 2026
</script>

<template>
  <footer class="site-footer">
    <p class="foot-line">
      <span class="foot-mark" aria-hidden="true"></span>
      <span>
        {{ studio.name }} — <span class="foot-long">{{ studio.discipline }} · </span
        ><span class="foot-place-long">{{ studio.place }}</span
        ><span class="foot-place-short">{{ studio.placeShort }}</span>
      </span>
    </p>
    <p class="foot-line foot-line--sub">
      <span>
        Studio enquiries <a :href="`mailto:${studio.email}`">{{ studio.email }}</a> · © {{ year
        }}<span class="foot-tail"> · Plates 01–06</span>
      </span>
    </p>
  </footer>
</template>
