<script setup>
import { EMAIL, FACTS } from '../data/estate.js'
import { ArrowUp } from 'lucide-vue-next'
function top() {
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
}
</script>

<template>
  <footer class="footer">
    <div class="wrap">
      <div class="footer__grid">
        <div class="footer__brand">
          <p class="footer__name">Ravenswood<span>.</span></p>
          <p class="footer__blurb">A fictional estate and conservation archive kept open as a portfolio template — four rooms, six records, one long night.</p>
        </div>
        <nav class="footer__col" aria-label="Archive sections">
          <p class="footer__h">Archive</p>
          <a href="#dossiers">Archival dossiers</a>
          <a href="#chronology">Chronology</a>
          <a href="#visit">Private tours</a>
        </nav>
        <div class="footer__col">
          <p class="footer__h">Archive office</p>
          <a :href="`mailto:${EMAIL}`">{{ EMAIL }}</a>
          <p>{{ FACTS.address }}</p>
          <p>Tours Thursday – Sunday, 18:30 &amp; 20:00</p>
        </div>
      </div>
      <div class="footer__base">
        <p>© {{ FACTS.year }} {{ FACTS.trust }}. A fictional estate — every record, date and name is demo content written for this template.</p>
        <button type="button" class="footer__top" @click="top">
          Back to the hall
          <ArrowUp :size="15" :stroke-width="1.75" aria-hidden="true" />
        </button>
      </div>
    </div>
  </footer>
</template>
