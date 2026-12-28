<script setup>
import { STUDIO_FACTS } from '../data/pieces.js'

const emit = defineEmits(['commission'])
</script>

<template>
  <section id="studio" class="studio section" aria-labelledby="studio-title">
    <div class="wrap studio__grid">
      <div class="studio__copy" v-reveal>
        <p class="eyebrow"><span class="eyebrow__rule"></span>04 — Studio</p>
        <h2 id="studio-title" class="section-title">Hana Sato</h2>
        <p class="studio__lead">She makes tea bowls and cups in a small studio in Shigaraki, Shiga Prefecture.</p>
        <p>Every piece is thrown from local stoneware, glazed in batches of no more than twenty, and fired in a wood-burning anagama kiln she shares with three neighbours. The rest of the year goes to wedging clay, tending the drying shelves and testing glaze recipes on tiles.</p>
        <p>Studio visits are by appointment on Thursday afternoons. Tea is always on.</p>
        <button class="text-link" type="button" data-cta="studio-commission" @click="emit('commission', {})">
          Start a commission <span class="arrow" aria-hidden="true">→</span>
        </button>
      </div>

      <aside class="studio__side" v-reveal="120" aria-label="Studio facts">
        <dl class="facts">
          <div v-for="[k, v] in STUDIO_FACTS" :key="k">
            <dt>{{ k }}</dt>
            <dd>{{ v }}</dd>
          </div>
        </dl>

        <svg class="studio__vessel" viewBox="0 0 320 232" fill="none" aria-hidden="true">
          <path d="M36 86 C48 152 94 188 160 188 C226 188 272 152 284 86" stroke="currentColor" stroke-opacity=".5" stroke-width="1" />
          <path d="M36 86 C70 72 122 66 160 66 C198 66 250 72 284 86" stroke="currentColor" stroke-opacity=".5" stroke-width="1" />
          <path d="M118 188 L124 204 C128 212 192 212 196 204 L202 188" stroke="currentColor" stroke-opacity=".5" stroke-width="1" />
          <path d="M142 204 L146 212 L174 212 L178 204" stroke="currentColor" stroke-opacity=".35" stroke-width="1" />
          <path d="M58 86 C82 98 128 104 160 104 C192 104 238 98 262 86" stroke="#B85A44" stroke-width="1" />
          <path d="M160 44 C150 32 170 22 160 8" stroke="currentColor" stroke-opacity=".35" stroke-width="1" />
          <path d="M190 54 C182 44 198 36 190 24" stroke="#B85A44" stroke-opacity=".8" stroke-width="1" />
        </svg>
      </aside>
    </div>
  </section>
</template>
