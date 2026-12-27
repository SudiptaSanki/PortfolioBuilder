<script setup>
import { ROUTES } from '../composables/useRoute'
import { useAudio } from '../composables/useAudio'

const { enabled, toggle } = useAudio()
</script>

<template>
  <footer class="site-foot">
    <div class="shell foot-grid">
      <div class="foot-brand">
        <p class="foot-logo display">SATO<span aria-hidden="true">·</span>OCEAN</p>
        <p class="foot-role">Prof. Kenji Sato — Chair of Marine Biology &amp; Coral Reef Ecology</p>
        <p class="foot-addr">
          Kuroshio Institute of Ocean Science (KIOS)<br />
          Onna Reef Station, Room 2-14 · Okinawa, Japan<br />
          <span class="mono">STATION HOURS · MON–FRI 08:30–17:30</span>
        </p>
      </div>

      <nav class="foot-nav" aria-label="Footer">
        <p class="foot-k mono">VIEWS</p>
        <a v-for="r in ROUTES" :key="r.id" :href="r.hash">{{ r.num }} — {{ r.label }}</a>
      </nav>

      <div class="foot-notes">
        <p class="foot-k mono">FIELD ETHICS</p>
        <p>
          No-contact reef diving. Reef-safe sun protection only. All photographs are free-licence
          Pexels stock, pinned with <span class="mono">&amp;fm=jpg</span>; the brass compass cut-out
          is derived from Pexels 14436285 with <span class="mono">rembg</span>.
        </p>
        <button class="btn btn-sm btn-ghost" type="button" @click="toggle">
          {{ enabled ? 'Hydrophone on — turn off' : 'Turn hydrophone ambience on' }}
        </button>
      </div>
    </div>

    <div class="shell foot-base">
      <p class="mono">© 2026 KUROSHIO INSTITUTE OF OCEAN SCIENCE · FICTIONAL ACADEMIC TEMPLATE</p>
      <p class="mono">VUE 3 · VITE · 4-PLANE 3D STAGE · REMBG CUT-OUT · SELF-HOSTED WOFF2</p>
    </div>
  </footer>
</template>
