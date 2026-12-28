<script setup>
// Connected footer: jump-back section links, studio email and socials, back to top.
import { SITE } from '../data/site.js'

const year = new Date().getFullYear()
const links = [
  { id: 'work', label: 'Work' },
  { id: 'index', label: 'Index' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
]
</script>

<template>
  <footer class="site-foot" aria-label="Site footer">
    <div class="foot-inner">
      <div class="foot-brand">
        <a class="foot-word" href="#top">Maison Varel</a>
        <p class="foot-line">Art direction and still-life photography, Antwerp.</p>
      </div>

      <nav class="foot-nav" aria-label="Back to sections">
        <a v-for="l in links" :key="l.id" class="foot-link" :href="`#${l.id}`">{{ l.label }}</a>
        <a class="foot-link foot-top" href="#top">Back to top</a>
      </nav>

      <div class="foot-contact">
        <a class="foot-link" :href="`mailto:${SITE.email}`">{{ SITE.email }}</a>
        <p class="foot-socials">
          <a
            v-for="s in SITE.socials"
            :key="s.label"
            class="foot-link"
            :href="s.href"
            target="_blank"
            rel="noopener noreferrer"
            >{{ s.label }}</a
          >
        </p>
      </div>
    </div>

    <div class="foot-base">
      <p class="foot-copy">© <span class="tabular">{{ year }}</span> Maison Varel</p>
      <p class="foot-sub">Antwerp, Belgium</p>
      <p class="foot-sub">Sample portfolio. Studio details are demo data.</p>
    </div>
  </footer>
</template>
