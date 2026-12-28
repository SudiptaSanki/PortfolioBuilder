<script setup>
import { studio } from '../data/archive.js'
</script>

<template>
  <header class="site-head">
    <a class="brand" href="#top" aria-label="Maren Holt, Ceramic Archive — back to top">
      <span class="brand-mark" aria-hidden="true">MH</span>
      <span class="brand-text">
        <span class="brand-name">Maren Holt</span>
        <span class="brand-sub">Ceramic Archive</span>
      </span>
    </a>

    <nav class="head-nav" aria-label="Primary">
      <a class="head-link" href="#archive">Plates</a>
      <a class="status-pill" :href="`mailto:${studio.email}`" :aria-label="`Studio open for ${studio.status} commissions — email ${studio.email}`">
        <i class="status-dot" aria-hidden="true"></i>
        <span class="pill-long">{{ studio.status }}</span>
        <span class="pill-short">{{ studio.statusShort }}</span>
      </a>
    </nav>
  </header>
</template>
