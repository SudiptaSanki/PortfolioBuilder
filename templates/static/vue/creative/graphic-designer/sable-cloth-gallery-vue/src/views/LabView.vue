<script setup>
import ClothLab from '../components/ClothLab.vue'

const GUIDE = [
  {
    title: 'Cloth tension',
    body: 'High tension pulls the weave flat, so the halftone dots land exactly on the thread they were aimed at. Below about 40 N/cm the cloth sags, the screen sticks on the off-contact, and the ink edge smears.',
  },
  {
    title: 'Mesh count',
    body: 'A 48 mesh screen lets a lot of ink through — good for block-like coverage, coarse dots. A 305 mesh holds the ink back and lays a fine, photographic ruling. Finer mesh means less deposit per pull.',
  },
  {
    title: 'Ink & pressure',
    body: 'Thin ink flows easily and floods under heavy pressure; thick ink holds its shape but starves if the screen is too fine. Watch the deposit reading: under 4 g/m² starves, over 15 g/m² floods.',
  },
]
</script>

<template>
  <div class="view view--lab">
    <header class="page-head">
      <div class="page-head-in">
        <p class="eyebrow eyebrow--light">Cloth Tension &amp; Ink Screen Lab</p>
        <h1 class="page-title">Set the cloth, the mesh, the pull</h1>
        <p class="page-lede">
          This is the studio’s 4-colour station as a live simulation. Move the five sliders, pick an ink, then pull the squeegee across the weave. The readouts and the halftone change as you work — nothing here is sent anywhere.
        </p>
      </div>
    </header>

    <section class="lab-section" aria-label="Cloth tension and ink screen lab">
      <div class="lab-section-in">
        <ClothLab />
      </div>
    </section>

    <section class="lab-guide" aria-labelledby="guide-title">
      <div class="lab-guide-in">
        <h2 id="guide-title" class="lab-guide-title">How to read the lab</h2>
        <ul class="lab-guide-list">
          <li v-for="g in GUIDE" :key="g.title" class="lab-guide-item">
            <h3 class="lab-guide-h">{{ g.title }}</h3>
            <p class="lab-guide-p">{{ g.body }}</p>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>
