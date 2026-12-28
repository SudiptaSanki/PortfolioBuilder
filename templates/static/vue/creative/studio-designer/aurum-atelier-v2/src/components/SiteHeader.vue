<script setup>
import { studio } from '../data/collection.js'
</script>

<template>
  <header class="site-head">
    <a class="brand" href="#top" aria-label="Aurum Atelier, Silver and Sapphire Jewellery Studio — back to top">
      <span class="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" width="32" height="32" fill="none">
          <circle cx="15" cy="18" r="9.2" stroke="currentColor" stroke-width="2.2" />
          <path d="M20.6 10.4 25.8 5.2M22.4 5.2h3.6v3.6" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" />
          <path d="M11.2 18.2 15 13.6l3.8 4.6-3.8 4.4z" stroke="currentColor" stroke-width="1.5" />
        </svg>
      </span>
      <span class="brand-text">
        <span class="brand-name">Aurum Atelier</span>
        <span class="brand-sub">Silver &amp; Sapphire</span>
      </span>
    </a>

    <nav class="head-nav" aria-label="Primary">
      <a class="head-link" href="#plates">Plates</a>
      <a
        class="status-pill"
        :href="`mailto:${studio.email}`"
        :aria-label="`Atelier open for ${studio.status} commissions — email ${studio.email}`"
      >
        <i class="status-dot" aria-hidden="true"></i>
        <span class="pill-long">{{ studio.status }}</span>
        <span class="pill-short">{{ studio.statusShort }}</span>
      </a>
    </nav>
  </header>
</template>
