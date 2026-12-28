<script setup>
import { ROUTES } from '../composables/useRoute'
import { STUDIO } from '../data/site'
import { useAudio } from '../composables/useAudio'
import { openInquiry } from '../composables/useInquiry'

const { enabled, toggle } = useAudio()
</script>

<template>
  <footer class="site-foot">
    <div class="foot-in">
      <div class="foot-brand">
        <a class="foot-mark" href="#/">SABLE &amp; CLOTH</a>
        <p class="foot-line">
          Poster &amp; textile printmaking studio in Hudson, New York. Screen, letterpress, block and dye — pulled by hand in editions.
        </p>
      </div>

      <nav class="foot-col" aria-label="Footer">
        <span class="foot-head">Browse</span>
        <a v-for="r in ROUTES" :key="r.id" :href="r.hash" class="foot-link">{{ r.label }}</a>
        <button type="button" class="foot-link foot-btn" @click="openInquiry('general')">Start an inquiry</button>
      </nav>

      <div class="foot-col">
        <span class="foot-head">Visit</span>
        <p class="foot-p">
          {{ STUDIO.address[0] }}<br />{{ STUDIO.address[1] }}
        </p>
        <p class="foot-p">{{ STUDIO.hours }}</p>
        <p class="foot-p foot-mono">{{ STUDIO.email }}</p>
      </div>

      <div class="foot-col">
        <span class="foot-head">Sound</span>
        <p class="foot-p">The press floor has a sound — roller rumble and the squeegee. It stays off until you ask for it.</p>
        <button
          type="button"
          class="foot-sound"
          :class="{ 'is-on': enabled }"
          :aria-pressed="enabled"
          data-sound-toggle-foot
          @click="toggle"
        >
          Press sound — <b>{{ enabled ? 'on' : 'off' }}</b>
        </button>
      </div>
    </div>

    <div class="foot-base">
      <span>© 2026 Sable &amp; Cloth. A fictional studio built as a template.</span>
      <span>Photography: Pexels, free licence. Type: Anton · Switzer · Commit Mono.</span>
    </div>
  </footer>
</template>
