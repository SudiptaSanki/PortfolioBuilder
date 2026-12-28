<script setup>
import { ROUTES } from '../composables/useRoute'
import { useAudio } from '../composables/useAudio'

const { enabled, toggle } = useAudio()
</script>

<template>
  <footer class="site-foot">
    <div class="shell foot-grid">
      <div class="foot-brand">
        <p class="foot-logo display">OKAFOR<span aria-hidden="true">·</span>EXO</p>
        <p class="foot-role">Dr. Amara Okafor — Chair of Astrobiology &amp; Exoplanet Science</p>
        <p class="foot-addr">
          Aurelia Ridge Observatory (ARO) · Station ARS-9<br />
          Ridge House, Room 2-04 · Atacama Desert · 2,920 m<br />
          <span class="mono">DOME HOURS · MON–FRI 16:00–02:00 · DARK NIGHTS 312 / YR</span>
        </p>
      </div>

      <nav class="foot-nav" aria-label="Footer">
        <p class="foot-k mono">VIEWS</p>
        <a v-for="r in ROUTES" :key="r.id" :href="r.hash">{{ r.num }} — {{ r.label }}</a>
      </nav>

      <div class="foot-notes">
        <p class="foot-k mono">PLATE NOTES</p>
        <p>
          Fictional academic template. All photographs are free-licence Pexels stock, pinned with
          <span class="mono">&amp;fm=jpg</span>; the meteorite cut-out is derived from Pexels 9541537
          with <span class="mono">rembg</span>. Fonts are self-hosted WOFF2, SIL OFL 1.1.
        </p>
        <button class="btn btn-sm btn-ghost" type="button" @click="toggle">
          {{ enabled ? 'Pulsar telemetry on — turn off' : 'Turn pulsar telemetry on' }}
        </button>
      </div>
    </div>

    <div class="shell foot-base">
      <p class="mono">© 2026 AURELIA RIDGE OBSERVATORY · FICTIONAL ACADEMIC TEMPLATE · TERM 1968–69</p>
      <p class="mono">VUE 3 · VITE · 4-PLANE 3D STAGE · REMBG CUT-OUT · SELF-HOSTED WOFF2</p>
    </div>
  </footer>
</template>
