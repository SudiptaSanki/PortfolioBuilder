<script setup>
import { Check } from 'lucide-vue-next'
import { PROMISES, TIMELINE } from '../data/catalog.js'
</script>

<template>
  <section id="sourcing" class="section sourcing" aria-labelledby="sourcing-title">
    <div class="wrap">
      <header class="section-head section-head--dark reveal">
        <div>
          <h2 id="sourcing-title" class="section-title">Pressed the morning it’s picked.</h2>
          <p class="section-lede">
            Veppal Grove is a small family farm on the Konkan coast. We buy their whole green crop each season and
            press it the same day it comes down from the palms — one grove, one press, one morning.
          </p>
        </div>
      </header>

      <div class="sourcing__grid">
        <div class="sourcing__story reveal">
          <p>
            The growers cut only green, nine-month nuts: the ones with water still sweet and clear. They come up the
            coast road in the cool part of the morning and go straight into the press, where the flesh is shredded and
            cold-pressed without a kettle in sight.
          </p>
          <p>
            What comes out is the coconut water and nothing else, held at tank temperature until it is sealed. No
            concentrate to rebuild, no sugar to round off the edges, no heat to stretch the shelf life.
          </p>

          <ul class="promise-list">
            <li v-for="p in PROMISES" :key="p.title" class="promise-list__item">
              <span class="promise-list__icon" aria-hidden="true">
                <Check :size="15" :stroke-width="2.4" />
              </span>
              <div>
                <h3 class="promise-list__title">{{ p.title }}</h3>
                <p class="promise-list__text">{{ p.text }}</p>
              </div>
            </li>
          </ul>
        </div>

        <figure class="sourcing__figure reveal">
          <svg class="coconut-art" viewBox="0 0 360 380" role="img" aria-label="Illustration of a halved green coconut with droplets falling from it">
            <defs>
              <radialGradient id="sc-water" cx="0.42" cy="0.36" r="0.72">
                <stop offset="0" stop-color="#BDF2FF" />
                <stop offset="0.55" stop-color="#33BEEE" />
                <stop offset="1" stop-color="#006E9F" />
              </radialGradient>
              <radialGradient id="sc-husk" cx="0.4" cy="0.32" r="0.8">
                <stop offset="0" stop-color="#7FD98A" stop-opacity="0.34" />
                <stop offset="1" stop-color="#00506B" stop-opacity="0.12" />
              </radialGradient>
              <linearGradient id="sc-flesh" x1="0" y1="0" x2="0.4" y2="1">
                <stop offset="0" stop-color="#F7FCFF" />
                <stop offset="1" stop-color="#CDEFFB" />
              </linearGradient>
              <path id="sc-drop" d="M0 0 C 6 8 11 13 11 19 A 11 11 0 0 1 -11 19 C -11 13 -6 8 0 0 Z" />
              <path id="sc-spark" d="M0 -9 L 2.2 -2.2 L 9 0 L 2.2 2.2 L 0 9 L -2.2 2.2 L -9 0 L -2.2 -2.2 Z" />
            </defs>

            <!-- soft halo -->
            <circle cx="180" cy="176" r="156" fill="#0A4E69" fill-opacity="0.55" />
            <circle cx="180" cy="176" r="156" fill="none" stroke="#C7F464" stroke-opacity="0.55" stroke-width="1.5" stroke-dasharray="2 9" stroke-linecap="round" />

            <!-- halved coconut -->
            <circle cx="180" cy="168" r="112" fill="url(#sc-husk)" stroke="#C7F464" stroke-width="2.4" />
            <circle cx="180" cy="168" r="92" fill="url(#sc-flesh)" fill-opacity="0.92" />
            <circle cx="180" cy="168" r="92" fill="none" stroke="#00A8E8" stroke-opacity="0.35" stroke-width="1.5" />
            <ellipse cx="180" cy="168" rx="66" ry="58" fill="url(#sc-water)" />
            <ellipse cx="180" cy="168" rx="66" ry="58" fill="none" stroke="#F7FCFF" stroke-opacity="0.65" stroke-width="1.5" />
            <path d="M143 148 C 152 130 172 119 194 119" fill="none" stroke="#F7FCFF" stroke-opacity="0.85" stroke-width="4" stroke-linecap="round" />
            <circle cx="210" cy="190" r="5" fill="#F7FCFF" fill-opacity="0.5" />
            <circle cx="163" cy="196" r="3" fill="#F7FCFF" fill-opacity="0.4" />

            <!-- droplets -->
            <use href="#sc-drop" x="0" y="0" transform="translate(150 296) scale(1.02)" fill="#00A8E8" />
            <use href="#sc-drop" x="0" y="0" transform="translate(186 312) scale(0.74)" fill="#C7F464" />
            <use href="#sc-drop" x="0" y="0" transform="translate(216 292) scale(0.56)" fill="#7FE0FF" />

            <!-- sparkles -->
            <use href="#sc-spark" x="0" y="0" transform="translate(74 96) scale(1.2)" fill="#C7F464" />
            <use href="#sc-spark" x="0" y="0" transform="translate(298 124) scale(0.9)" fill="#F7FCFF" />
            <use href="#sc-spark" x="0" y="0" transform="translate(288 268) scale(0.7)" fill="#7FE0FF" />
          </svg>
          <figcaption>A green coconut, cracked at the press. Every can starts here.</figcaption>
        </figure>
      </div>

      <div class="timeline">
        <h3 class="sourcing__subhead reveal">One morning, palm to can</h3>
        <ol class="timeline__list reveal">
          <li v-for="step in TIMELINE" :key="step.time" class="timeline__step">
            <span class="timeline__time">{{ step.time }}</span>
            <h4 class="timeline__title">{{ step.title }}</h4>
            <p class="timeline__text">{{ step.text }}</p>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
