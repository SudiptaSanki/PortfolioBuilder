<script setup>
import { studio } from '../data/archive.js'
</script>

<template>
  <header class="site-head">
    <a class="brand" href="#top" aria-label="Halcyon Lab, Optical Instruments — back to top">
      <span class="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 36 36" fill="none" focusable="false">
          <circle cx="18" cy="18" r="12.5" stroke="currentColor" stroke-width="1.6" />
          <circle cx="18" cy="18" r="6.2" stroke="currentColor" stroke-width="1.3" opacity="0.7" />
          <circle cx="18" cy="18" r="1.9" fill="currentColor" />
          <path d="M18 2.6v4.4M18 29v4.4M2.6 18H7M29 18h4.4" stroke="currentColor" stroke-width="1.4" />
        </svg>
      </span>
      <span class="brand-text">
        <span class="brand-name">Halcyon Lab</span>
        <span class="brand-sub">Optical Instruments</span>
      </span>
    </a>

    <nav class="head-nav" aria-label="Primary">
      <a class="head-link" href="#plates">Plates</a>
      <a
        class="status-pill"
        :href="`mailto:${studio.email}`"
        :aria-label="`${studio.status} — email ${studio.email}`"
      >
        <i class="status-dot" aria-hidden="true"></i>
        <span class="pill-long">{{ studio.status }}</span>
        <span class="pill-short">{{ studio.statusShort }}</span>
      </a>
    </nav>
  </header>
</template>
