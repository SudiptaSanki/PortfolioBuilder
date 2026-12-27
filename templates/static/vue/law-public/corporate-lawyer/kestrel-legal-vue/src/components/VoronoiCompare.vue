<script setup>
import { computed, ref } from 'vue'
import { buildVoronoi } from '../lib/voronoi'
import { PHOTOS } from '../data/photos'
import { useAudio } from '../composables/useAudio'

const { playTick } = useAudio()

// 40 deterministic Voronoi cells (8 × 5, seed 20261218) on a 1000 × 620 sheet.
const tess = buildVoronoi({ cols: 8, rows: 5, seed: 20261218, W: 1000, H: 620 })
const cells = tess.cells
const sharedEdges = tess.sharedEdges

const seam = ref(50) // seam position in % of the sheet (8–92)

const owners = computed(() => cells.map((c) => (c.cx < (seam.value / 100) * tess.W ? 'open' : 'excl')))
const openCells = computed(() => cells.filter((_, i) => owners.value[i] === 'open'))
const exclCells = computed(() => cells.filter((_, i) => owners.value[i] === 'excl'))
const seamEdges = computed(() => sharedEdges.filter((e) => owners.value[e.c1] !== owners.value[e.c2]))
const openPct = computed(() => Math.round((openCells.value.length / cells.length) * 100))
const exclPct = computed(() => 100 - openPct.value)

function setSeam(v) {
  seam.value = Math.max(8, Math.min(92, v))
  playTick(0.55)
}
</script>

<template>
  <div class="compare" data-compare>
    <div class="compare-stage">
      <svg
        viewBox="0 0 1000 620"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Open-licence code workshop on the left and a sealed contract in a typewriter on the right, split by a moving Voronoi crack seam"
      >
        <defs>
          <clipPath id="open-clip">
            <polygon v-for="c in openCells" :key="c.index" :points="c.points" data-open-cell />
          </clipPath>
        </defs>

        <!-- Base: exclusive grant contract -->
        <image
          :href="PHOTOS.compareExclusive"
          x="0"
          y="0"
          width="1000"
          height="620"
          preserveAspectRatio="xMidYMid slice"
        />
        <rect x="0" y="0" width="1000" height="620" class="tint tint-excl" />
        <!-- Left of the crack seam: open licence cells -->
        <g clip-path="url(#open-clip)">
          <image
            :href="PHOTOS.compareOpen"
            x="0"
            y="0"
            width="1000"
            height="620"
            preserveAspectRatio="xMidYMid slice"
          />
          <rect x="0" y="0" width="1000" height="620" class="tint tint-open" />
        </g>

        <!-- The crack seam follows real shared Voronoi cell edges.
             Two stacked strokes make a soft glow without an SVG filter (feDropShadow
             over a full-sheet group stalls software rasterisation in headless Chromium). -->
        <g class="seam-glow" aria-hidden="true">
          <line
            v-for="(e, i) in seamEdges"
            :key="'g' + i"
            :x1="e.a.x.toFixed(1)"
            :y1="e.a.y.toFixed(1)"
            :x2="e.b.x.toFixed(1)"
            :y2="e.b.y.toFixed(1)"
          />
        </g>
        <g class="seam-lines">
          <line
            v-for="(e, i) in seamEdges"
            :key="i"
            :x1="e.a.x.toFixed(1)"
            :y1="e.a.y.toFixed(1)"
            :x2="e.b.x.toFixed(1)"
            :y2="e.b.y.toFixed(1)"
            data-seam-edge
          />
        </g>
      </svg>

      <span class="cmp-tag open" :class="{ dim: !openCells.length }">
        <b>OPEN LICENCE</b>
        <em>open source &amp; commons</em>
      </span>
      <span class="cmp-tag excl" :class="{ dim: !exclCells.length }">
        <b>EXCLUSIVE GRANT</b>
        <em>rights ring-fenced by contract</em>
      </span>
      <span class="cmp-corner mono" aria-hidden="true">40 cells · seed 20261218 · 1000 × 620</span>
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
          aria-label="Crack-seam position between open licence and exclusive grant"
          data-seam-range
        />
        <span class="cmp-val mono" aria-hidden="true">{{ seam }}%</span>
      </div>
      <div class="cmp-presets" role="group" aria-label="Seam presets">
        <button type="button" class="cmp-chip" data-seam="22" @click="setSeam(22)">Lean open</button>
        <button type="button" class="cmp-chip" data-seam="50" @click="setSeam(50)">Midline</button>
        <button type="button" class="cmp-chip" data-seam="78" @click="setSeam(78)">Lean exclusive</button>
        <button type="button" class="cmp-chip cmp-reset" data-seam-reset @click="setSeam(50)">Reset seam</button>
      </div>
      <p class="cmp-readout" aria-live="polite" data-seam-readout>
        <span class="swatch open" aria-hidden="true"></span>Open licence <b>{{ openPct }}%</b>
        ({{ openCells.length }} cells)
        <span class="sep" aria-hidden="true">/</span>
        <span class="swatch excl" aria-hidden="true"></span>Exclusive grant <b>{{ exclPct }}%</b>
        ({{ exclCells.length }} cells)
        <span class="sep" aria-hidden="true">/</span>
        Seam <b>{{ seamEdges.length }}</b> edges
      </p>
    </div>
  </div>
</template>
