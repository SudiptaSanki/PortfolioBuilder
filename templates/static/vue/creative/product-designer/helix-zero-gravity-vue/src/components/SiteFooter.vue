<template>
  <footer class="site-footer">
    <div class="container site-footer__inner">
      <p class="site-footer__line">Helix 6, spatial product design collective.</p>
      <p class="site-footer__line site-footer__line--meta">
        © 2026 Helix 6. <a :href="`mailto:${STUDIO_EMAIL}`">{{ STUDIO_EMAIL }}</a>
      </p>
    </div>
  </footer>
</template>

<script setup>
import { STUDIO_EMAIL } from '../data/projects.js'
</script>
