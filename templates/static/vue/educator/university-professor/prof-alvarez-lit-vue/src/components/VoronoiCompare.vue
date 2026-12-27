<script setup>
import { computed, ref } from 'vue'
import { buildVoronoi } from '../lib/voronoi'
import { PHOTOS } from '../data/photos'
import { useAudio } from '../composables/useAudio'

const { playKey } = useAudio()

// 40 deterministic Voronoi cells (8 × 5, seed 20261218) on a 1000 × 620 sheet.
const tess = buildVoronoi({ cols: 8, rows: 5, seed: 20261218, W: 1000, H: 620 })
const cells = tess.cells
const sharedEdges = tess.sharedEdges

const seam = ref(50) // seam position in % of the sheet (8–92)

const owners = computed(() => cells.map((c) => (c.cx < (seam.value / 100) * tess.W ? 'ms' : 'print')))
const msCells = computed(() => cells.filter((_, i) => owners.value[i] === 'ms'))
const printCells = computed(() => cells.filter((_, i) => owners.value[i] === 'print'))
const seamEdges = computed(() =>
  sharedEdges.filter((e) => owners.value[e.c1] !== owners.value[e.c2])
)
const draftPct = computed(() => Math.round((msCells.value.length / cells.length) * 100))
const printPct = computed(() => 100 - draftPct.value)

function setSeam(v) {
  seam.value = Math.max(8, Math.min(92, v))
  playKey(0.55)
}
</script>

<template>
  <div class="compare" data-compare>
    <div class="compare-stage">
      <svg
        viewBox="0 0 1000 620"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Manuscript page on the left and printed book page on the right, split by a moving Voronoi crack seam"
      >
        <defs>
          <clipPath id="ms-clip">
            <polygon v-for="c in msCells" :key="c.index" :points="c.points" />
          </clipPath>
          <filter id="seam-glow" x="-12%" y="-12%" width="124%" height="124%">
            <feDropShadow dx="0" dy="0" stdDeviation="5" flood-color="#E11D48" flood-opacity="0.9" />
          </filter>
        </defs>

        <!-- Base: printed folio -->
        <image
          :href="PHOTOS.printPage"
          x="0"
          y="0"
          width="1000"
          height="620"
          preserveAspectRatio="xMidYMid slice"
        />
        <!-- Left of the crack seam: manuscript draft, clipped by Voronoi cells -->
        <g clip-path="url(#ms-clip)">
          <image
            :href="PHOTOS.manuscript"
            x="0"
            y="0"
            width="1000"
            height="620"
            preserveAspectRatio="xMidYMid slice"
          />
        </g>
        <!-- The crack seam follows real shared Voronoi cell edges -->
        <g class="seam-lines" filter="url(#seam-glow)">
          <line
            v-for="(e, i) in seamEdges"
            :key="i"
            :x1="e.a.x.toFixed(1)"
            :y1="e.a.y.toFixed(1)"
            :x2="e.b.x.toFixed(1)"
            :y2="e.b.y.toFixed(1)"
          />
        </g>
      </svg>

      <span class="cmp-tag ms" :class="{ dim: !msCells.length }">
        <b>MS.</b> Alvarez 14v — working draft, red ink
      </span>
      <span class="cmp-tag pr" :class="{ dim: !printCells.length }">
        <b>FOLIO 26</b> — printed &amp; set
      </span>
      <span class="cmp-corner" aria-hidden="true">40 cells · seed 20261218 · 1000 × 620</span>
    </div>

    <div class="compare-controls">
      <div class="cmp-slider-row">
        <label class="cmp-slider-label" for="seam-range">Crack-seam position</label>
        <input
          id="seam-range"
          v-model.number="seam"
          type="range"
          min="8"
          max="92"
          step="1"
          class="cmp-range"
          aria-label="Crack-seam position between manuscript and print"
          data-seam-range
        />
        <span class="cmp-val" aria-hidden="true">{{ seam }}%</span>
      </div>
      <div class="cmp-presets" role="group" aria-label="Seam presets">
        <button type="button" class="cmp-chip" data-seam="22" @click="setSeam(22)">Lean draft</button>
        <button type="button" class="cmp-chip" data-seam="50" @click="setSeam(50)">Midline</button>
        <button type="button" class="cmp-chip" data-seam="78" @click="setSeam(78)">Lean print</button>
        <button type="button" class="cmp-chip cmp-reset" data-seam-reset @click="setSeam(50)">Reset seam</button>
      </div>
      <p class="cmp-readout" aria-live="polite" data-seam-readout>
        <span class="swatch ms" aria-hidden="true"></span>Draft <b>{{ draftPct }}%</b> ({{ msCells.length }} cells)
        <span class="sep" aria-hidden="true">/</span>
        <span class="swatch pr" aria-hidden="true"></span>Print <b>{{ printPct }}%</b> ({{ printCells.length }} cells)
        <span class="sep" aria-hidden="true">/</span>
        Seam <b>{{ seamEdges.length }}</b> edges
      </p>
    </div>
  </div>
</template>
