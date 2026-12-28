<script setup>
// Six room-indexed archival records. Each card opens its <dialog> sheet.
import { DOSSIERS } from '../data/estate.js'
import { store } from '../store.js'
import FloorPlan from './FloorPlan.vue'
import { ArrowUpRight, BookOpen } from 'lucide-vue-next'

const spans = ['span-7', 'span-5', 'span-5', 'span-7', 'span-6', 'span-6']
function open(id) { store.openDossier(id) }
</script>

<template>
  <section id="dossiers" class="section dossiers" aria-labelledby="dossiers-title">
    <div class="wrap">
      <header class="section__head reveal">
        <div class="section__lead">
          <p class="section__kicker">Archival dossiers</p>
          <h2 id="dossiers-title" class="section__title">Six records from the <em>conservation archive</em></h2>
        </div>
        <p class="section__intro">
          Every room keeps its own file: what was built, what was lost, and what the Trust is doing to keep it standing. Open a record for its measured plan, provenance, works programme and materials.
        </p>
      </header>

      <div class="dossier-grid">
        <article
          v-for="(d, i) in DOSSIERS"
          :key="d.id"
          class="dossier reveal"
          :class="[spans[i], `tone--${d.status.tone}`]"
          :style="{ '--i': i }"
          @click="open(d.id)"
        >
          <div class="dossier__top">
            <span class="dossier__folio" aria-hidden="true">{{ d.folio }}</span>
            <span class="dossier__room">{{ d.roomLabel }}</span>
          </div>
          <div class="dossier__plan">
            <FloorPlan :plan="d.plan" variant="thumb" />
          </div>
          <div class="dossier__body">
            <h3 class="dossier__title">{{ d.title }}</h3>
            <p class="dossier__summary">{{ d.summary }}</p>
          </div>
          <div class="dossier__foot">
            <span class="status__chip" :class="`tone--${d.status.tone}`">
              <span class="status__dot" aria-hidden="true"></span>{{ d.status.label }}
            </span>
            <span class="dossier__swatches" aria-hidden="true">
              <span v-for="m in d.materials" :key="m.name" :style="{ background: m.hex }"></span>
            </span>
            <button type="button" class="dossier__open" :aria-label="`Open archival record: ${d.title}`" @click.stop="open(d.id)">
              <BookOpen :size="15" :stroke-width="1.75" aria-hidden="true" />
              Open record
              <ArrowUpRight :size="14" :stroke-width="1.75" aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
