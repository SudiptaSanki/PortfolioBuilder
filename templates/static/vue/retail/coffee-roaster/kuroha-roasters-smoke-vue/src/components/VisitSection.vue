<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { MapPin, Phone, Mail, Clock } from 'lucide-vue-next'
import { BRAND, HOURS, getOpenStatus, clock } from '../data/site.js'
import { openBooking } from '../lib/ui.js'
import { registerDebug } from '../lib/debug.js'

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const dayIndex = (h) => DAY_NAMES.indexOf(h.day)

const now = ref(new Date())
const status = computed(() => getOpenStatus(now.value))
let timer = 0
let unreg = null

onMounted(() => {
  timer = setInterval(() => {
    now.value = new Date()
  }, 30000)
  unreg = registerDebug('visit', () => ({
    status: status.value.state,
    statusText: status.value.text,
    statusWeekday: status.value.dayName,
    open: status.value.open,
  }))
})

onBeforeUnmount(() => {
  clearInterval(timer)
  if (unreg) unreg()
})
</script>

<template>
  <section id="visit" class="section visit" aria-labelledby="visit-title">
    <div class="wrap">
      <div class="visit__grid">
        <div class="visit__info" v-reveal>
          <h2 id="visit-title" class="section__title">Come by the bar</h2>
          <p class="section__lede">
            Nine seats at a copper-topped bar and four tastings a day. Walk in whenever a stool is free.
          </p>

          <div class="visit__addr">
            <span class="visit__icon"><MapPin :size="20" :stroke-width="1.75" /></span>
            <div>
              <p class="visit__lines">{{ BRAND.address[0] }}<br />{{ BRAND.address[1] }}</p>
              <p class="visit__demo">Demo address. Kuroha is a fictional roastery template.</p>
            </div>
          </div>

          <figure class="visit__map">
            <svg
              viewBox="0 0 460 230"
              role="img"
              aria-label="Stylised demo map: the roastery sits on Wattle Lane in Fitzroy."
            >
              <g class="map__blocks">
                <rect x="104" y="18" width="122" height="60" rx="2" />
                <rect x="250" y="18" width="104" height="60" rx="2" />
                <rect x="378" y="18" width="72" height="60" rx="2" />
                <rect x="104" y="142" width="122" height="72" rx="2" />
                <rect x="250" y="142" width="104" height="72" rx="2" />
                <rect x="378" y="142" width="72" height="72" rx="2" />
                <rect x="14" y="142" width="66" height="72" rx="2" />
                <rect x="14" y="18" width="66" height="60" rx="2" />
              </g>
              <g class="map__streets">
                <path d="M0 108 H460" class="map__lane" />
                <path d="M0 92 H460" />
                <path d="M0 126 H460" />
                <path d="M88 0 V230" />
                <path d="M238 0 V230" />
                <path d="M366 0 V230" />
              </g>
              <g class="map__pin">
                <circle cx="238" cy="108" r="19" class="map__pulse" />
                <circle cx="238" cy="108" r="9" class="map__ring" />
                <circle cx="238" cy="108" r="4.5" class="map__dot" />
              </g>
              <text x="250" y="88" class="map__label">Wattle Lane</text>
              <text x="16" y="214" class="map__label map__label--faint">Fitzroy, demo map</text>
            </svg>
            <figcaption>Two doors from the corner of Brunswick Street. Look for the copper kettle in the window.</figcaption>
          </figure>

          <dl class="visit__contact">
            <div>
              <dt><Phone :size="15" :stroke-width="1.75" /> Phone</dt>
              <dd><a href="tel:0355500182">{{ BRAND.phone }}</a></dd>
            </div>
            <div>
              <dt><Mail :size="15" :stroke-width="1.75" /> Email</dt>
              <dd><a href="mailto:bar@kuroha.example">{{ BRAND.email }}</a></dd>
            </div>
          </dl>
        </div>

        <div class="visit__hours" v-reveal="130">
          <h3 class="visit__sub"><Clock :size="18" :stroke-width="1.75" /> Hours</h3>

          <p class="visit__status" :data-state="status.state">
            <span class="visit__dot" aria-hidden="true"></span>{{ status.text }}
          </p>

          <table class="hours">
            <caption class="sr-only">Opening hours</caption>
            <tbody>
              <tr
                v-for="h in HOURS"
                :key="h.day"
                :class="['hours__row', dayIndex(h) === status.weekday && 'is-today']"
              >
                <th scope="row">
                  {{ h.day }}
                  <span v-if="dayIndex(h) === status.weekday" class="hours__today">Today</span>
                </th>
                <td><span class="hours__time">{{ clock(h.open) }} to {{ clock(h.close) }}</span></td>
              </tr>
            </tbody>
          </table>

          <button class="btn btn--copper btn--wide" type="button" v-magnet="[0.2, 5]" @click="openBooking">
            Book a tasting
          </button>
          <p class="visit__fine">
            Tastings run about forty minutes and include four coffees. We hold seats for ten minutes past the booking
            time.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
