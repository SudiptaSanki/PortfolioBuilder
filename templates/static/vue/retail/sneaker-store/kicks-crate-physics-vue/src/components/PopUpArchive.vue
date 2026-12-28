<script setup>
// 02 · Pop-Up Archive — next stop feature + six past stops with real numbers.
import { NEXT_STOP, ARCHIVE } from '../data/merch.js'
const emit = defineEmits(['open-inquiry', 'open-item'])
</script>

<template>
  <section id="pop-ups" class="sec sec--popups" aria-labelledby="popups-title">
    <div class="sec__wrap">
      <header class="sec__head" v-reveal>
        <p class="eyebrow"><span>02</span> POP-UP ARCHIVE</p>
        <h2 id="popups-title" class="sec__title">SIX NIGHTS.<br /><em>11,580</em> THROUGH THE DOOR.</h2>
        <p class="sec__lede">
          One night per stop. We take a dead space, roll the shutter up at six, print live, and hand the keys back by morning.
        </p>
      </header>

      <article class="next" aria-label="Next stop: Lisbon, 13 February 2027" v-reveal>
        <div class="next__main">
          <p class="next__code"><span class="pulse-dot" aria-hidden="true"></span> NEXT STOP · 07</p>
          <p class="next__city">LISBON</p>
          <p class="next__venue">{{ NEXT_STOP.venue }} — {{ NEXT_STOP.address }}</p>
          <p class="next__when">{{ NEXT_STOP.dateLabel }} · {{ NEXT_STOP.time }} · {{ NEXT_STOP.entry }}</p>
          <p class="next__facts">28 stalls · live screenprint 19:00–21:00 · 1,200 cap · 240 stubs left</p>
          <div class="next__cta">
            <button type="button" class="btn btn--ink" @click="emit('open-item', 'ticket-stub')">RSVP FOR THE STUB →</button>
            <button
              type="button"
              class="btn btn--outline"
              @click="emit('open-inquiry', { type: 'host', message: 'Hi Kicks & Crate — I have a space and want to host a stop. ' })"
            >
              HOST STOP 08
            </button>
          </div>
        </div>

        <div class="next__poster" aria-hidden="true">
          <span class="next__num">07</span>
          <svg class="next__ring" viewBox="0 0 140 140" focusable="false">
            <defs>
              <path id="nstop-path" d="M70,70 m-54,0 a54,54 0 1,1 108,0 a54,54 0 1,1 -108,0" />
            </defs>
            <text>
              <textPath href="#nstop-path" startOffset="0">NEXT STOP · LISBON · 13 FEB 2027 · NEXT STOP · LISBON · 13 FEB 2027 · </textPath>
            </text>
          </svg>
          <p class="next__note">{{ NEXT_STOP.note }}</p>
        </div>
      </article>

      <ol class="archive" aria-label="Six past pop-ups" v-reveal>
        <li class="archive__head" aria-hidden="true">
          <span>STOP</span><span>CITY</span><span>VENUE</span><span>DATE</span><span>DOOR</span><span>NOTE</span>
        </li>
        <li v-for="s in ARCHIVE" :key="s.code" class="archive__row">
          <span class="archive__code">{{ s.code }}</span>
          <span class="archive__city">{{ s.city }}</span>
          <span class="archive__venue">{{ s.venue }}</span>
          <span class="archive__date">{{ s.dateLabel }}</span>
          <span class="archive__gate">{{ s.attendance }}</span>
          <span class="archive__tag">{{ s.tag }}</span>
        </li>
      </ol>
    </div>
  </section>
</template>
