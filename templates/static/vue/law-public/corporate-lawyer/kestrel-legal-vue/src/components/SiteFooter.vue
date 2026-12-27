<script setup>
import { ROUTES } from '../composables/useRoute'
import { useAudio } from '../composables/useAudio'
import { usePrecedentsState } from '../composables/usePrecedentsState'
import { BENCHES } from '../data/benches'

const { playTick } = useAudio()
const { openCategory } = usePrecedentsState()

function openBench(id) {
  playTick(0.5)
  openCategory(id)
  if (window.location.hash === '#/precedents') {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  } else {
    window.location.hash = '#/precedents'
  }
}
</script>

<template>
  <footer class="site-foot">
    <div class="wrap foot-top">
      <div class="foot-brand">
        <span class="foot-mark" aria-hidden="true">
          <svg viewBox="0 0 44 44" width="36" height="36" fill="none">
            <rect x="1" y="1" width="42" height="42" stroke="currentColor" stroke-opacity=".28" />
            <path d="M22 9v26M13 14h18M14.5 14l-4.5 11h9zM29.5 14l-4.5 11h9zM16 35h12" stroke="#D97706" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="22" cy="10" r="2.1" fill="#DC2626" />
          </svg>
        </span>
        <div>
          <p class="foot-name">KESTREL <i>·</i> LAW</p>
          <p class="foot-tag">Boutique IP, media and technology law chambers. Counsel for the rights that move culture and technology.</p>
        </div>
      </div>

      <nav class="foot-col" aria-label="Footer views">
        <h2 class="foot-h">Views</h2>
        <ul>
          <li v-for="r in ROUTES" :key="r.id">
            <a :href="r.hash" class="foot-link" @click="playTick(0.5)">
              <span class="foot-num">{{ r.num }}</span>{{ r.label }}
            </a>
          </li>
        </ul>
      </nav>

      <div class="foot-col" aria-label="Footer benches">
        <h2 class="foot-h">Benches</h2>
        <ul>
          <li v-for="b in BENCHES" :key="b.id">
            <button type="button" class="foot-link foot-bench" :data-foot-bench="b.id" @click="openBench(b.id)">
              <span class="foot-num">{{ b.no }}</span>{{ b.name }}
            </button>
          </li>
        </ul>
      </div>

      <div class="foot-col">
        <h2 class="foot-h">Chambers</h2>
        <address class="foot-addr">
          14 Verulam Row<br />
          London EC4A 2AX
        </address>
        <p class="foot-meta">
          <span class="mono">T</span> +44 20 7946 0318<br />
          <span class="mono">E</span> chambers@kestrel.legal<br />
          Mon–Fri · 09:00–18:00
        </p>
      </div>
    </div>

    <div class="wrap foot-bottom">
      <p>© 2026 Kestrel Legal. A fictional chambers built as a design demonstration — nothing here is legal advice, and no lawyer–client relationship is created.</p>
      <p class="foot-credits">
        Photography: Pexels (free licence) · Type: Playfair Display, Spectral, Manrope, Space Mono (SIL OFL) · Vue 3 + Vite
      </p>
    </div>
  </footer>
</template>
