<script setup>
import { ref, reactive, computed, watch, onMounted } from 'vue'
import { X, Check, CalendarDays, Users, Clock } from 'lucide-vue-next'
import { ui, closeBooking } from '../lib/ui.js'
import { BRAND, BOOKING_TIMES, BOOKING_PARTIES } from '../data/site.js'
import { registerDebug } from '../lib/debug.js'

const dialogEl = ref(null)
const today = ref('')
const form = reactive({ name: '', email: '', date: '', time: '11:30', party: '2', notes: '' })
const errors = ref({})
const booking = ref(null)

function localToday() {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

const mailtoHref = computed(() => {
  const b = booking.value
  if (!b) return ''
  const subject = `Tasting booking ${b.ref} for ${b.dateLabel} at ${b.time}`
  const lines = [
    `Reference: ${b.ref}`,
    `Name: ${b.name}`,
    `Email: ${b.email}`,
    `Date: ${b.dateLabel} (${b.dateISO})`,
    `Seating: ${b.time}`,
    `Seats: ${b.party}`,
    `Notes: ${b.notes || 'none'}`,
    '',
    'This draft was prepared by the Kuroha Roasters demo booking sheet.',
  ]
  return `mailto:${BRAND.bookings}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
})

onMounted(() => {
  today.value = localToday()
  if (!form.date) form.date = today.value
  registerDebug('booking', () => ({
    bookingOpen: dialogEl.value?.open ?? false,
    bookingRef: booking.value?.ref ?? null,
    mailto: mailtoHref.value,
  }))
})

function reset() {
  Object.assign(form, { name: '', email: '', date: today.value, time: '11:30', party: '2', notes: '' })
  errors.value = {}
  booking.value = null
}

// Open / close the native <dialog> in sync with the shared reactive state.
watch(
  () => ui.bookingOpen,
  (want) => {
    const el = dialogEl.value
    if (!el) return
    if (want && !el.open) {
      if (booking.value || Object.keys(errors.value).length) reset()
      el.showModal()
      // showModal() focuses the close button first; move focus to Name once the
      // form branch has painted (twice, so dialog autofocus cannot win the race).
      const focusName = () => {
        if (!booking.value) el.querySelector('#bkg-name')?.focus()
      }
      requestAnimationFrame(() => {
        focusName()
        setTimeout(focusName, 70)
      })
    } else if (!want && el.open) {
      el.close()
    }
  }
)

function handleClose() {
  if (ui.bookingOpen) closeBooking()
}

function validate() {
  const e = {}
  if (form.name.trim().length < 2) e.name = 'Please tell us who the tasting is for.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    e.email = 'We need a valid email to send the booking through.'
  }
  if (!form.date) e.date = 'Pick a date.'
  else if (today.value && form.date < today.value) e.date = 'That date has passed. Pick today or later.'
  if (!BOOKING_TIMES.includes(form.time)) e.time = 'Choose a seating time.'
  if (!BOOKING_PARTIES.includes(String(form.party))) e.party = 'Choose between one and six seats.'
  return e
}

function submit(ev) {
  ev?.preventDefault()
  const e = validate()
  errors.value = e
  const first = ['date', 'time', 'party', 'name', 'email'].find((k) => e[k])
  if (first) {
    dialogEl.value?.querySelector(`#bkg-${first}`)?.focus()
    return
  }
  const refCode = 'KH-' + String(1000 + Math.floor(Math.random() * 9000))
  const [yy, mm, dd] = form.date.split('-').map(Number)
  const dateObj = new Date(yy, mm - 1, dd)
  const label = dateObj.toLocaleDateString('en-AU', { weekday: 'long', day: 'numeric', month: 'long' })
  booking.value = {
    ref: refCode,
    name: form.name.trim(),
    email: form.email.trim(),
    dateLabel: label,
    dateISO: form.date,
    time: form.time,
    party: String(form.party),
    notes: form.notes.trim(),
  }
}

function onDialogClick(ev) {
  if (ev.target === dialogEl.value) closeBooking()
}
</script>

<template>
  <dialog
    ref="dialogEl"
    class="booking"
    aria-labelledby="bkg-title"
    @close="handleClose"
    @click="onDialogClick"
  >
    <div class="booking__inner">
      <button class="icon-btn booking__x" type="button" aria-label="Close tasting form" @click="closeBooking">
        <X :size="20" :stroke-width="1.75" />
      </button>

      <div v-if="booking" class="booking__done" data-testid="booking-success">
        <span class="booking__check" aria-hidden="true"><Check :size="22" :stroke-width="1.75" /></span>
        <h2 id="bkg-title" class="booking__title">Your tasting is booked</h2>
        <p class="booking__sub">
          Reference <strong class="booking__ref">{{ booking.ref }}</strong>
        </p>

        <dl class="booking__summary">
          <div>
            <dt><CalendarDays :size="15" :stroke-width="1.75" /> Date</dt>
            <dd>{{ booking.dateLabel }}</dd>
          </div>
          <div>
            <dt><Clock :size="15" :stroke-width="1.75" /> Seating</dt>
            <dd>{{ booking.time }}</dd>
          </div>
          <div>
            <dt><Users :size="15" :stroke-width="1.75" /> Seats</dt>
            <dd>{{ booking.party }} {{ booking.party === '1' ? 'seat' : 'seats' }}</dd>
          </div>
        </dl>

        <p class="booking__note">
          We would email {{ booking.email }} to confirm for {{ booking.name }}. This is a demo form, so no message is
          sent and no seat is held.
        </p>

        <a class="btn btn--copper btn--wide" data-testid="booking-mailto" :href="mailtoHref">Open the email draft</a>
        <button class="btn btn--ghost btn--wide" type="button" @click="closeBooking">Back to the roastery</button>
      </div>

      <form v-else class="booking__form" novalidate @submit="submit">
        <header class="booking__head">
          <p class="booking__jp" lang="ja">黒羽焙煎所</p>
          <h2 id="bkg-title" class="booking__title">Book a tasting</h2>
          <p class="booking__sub">Nine seats, four seatings a day. This is a demo form, so no booking is sent.</p>
        </header>

        <div class="field-row">
          <div class="field">
            <label for="bkg-date">Date</label>
            <input
              id="bkg-date"
              v-model="form.date"
              name="date"
              type="date"
              :min="today || undefined"
              :aria-invalid="errors.date ? 'true' : undefined"
              :aria-describedby="errors.date ? 'bkg-date-err' : undefined"
            />
            <p v-if="errors.date" id="bkg-date-err" class="field__err">{{ errors.date }}</p>
          </div>

          <div class="field">
            <label for="bkg-time">Seating</label>
            <select
              id="bkg-time"
              v-model="form.time"
              name="time"
              :aria-invalid="errors.time ? 'true' : undefined"
              :aria-describedby="errors.time ? 'bkg-time-err' : undefined"
            >
              <option v-for="t in BOOKING_TIMES" :key="t" :value="t">{{ t }}</option>
            </select>
            <p v-if="errors.time" id="bkg-time-err" class="field__err">{{ errors.time }}</p>
          </div>

          <div class="field field--seats">
            <label for="bkg-party">Seats</label>
            <select
              id="bkg-party"
              v-model="form.party"
              name="party"
              :aria-invalid="errors.party ? 'true' : undefined"
              :aria-describedby="errors.party ? 'bkg-party-err' : undefined"
            >
              <option v-for="p in BOOKING_PARTIES" :key="p" :value="p">{{ p }}</option>
            </select>
            <p v-if="errors.party" id="bkg-party-err" class="field__err">{{ errors.party }}</p>
          </div>
        </div>

        <div class="field">
          <label for="bkg-name">Name</label>
          <input
            id="bkg-name"
            v-model="form.name"
            name="name"
            type="text"
            autocomplete="name"
            placeholder="Who is the tasting for?"
            :aria-invalid="errors.name ? 'true' : undefined"
            :aria-describedby="errors.name ? 'bkg-name-err' : undefined"
          />
          <p v-if="errors.name" id="bkg-name-err" class="field__err">{{ errors.name }}</p>
        </div>

        <div class="field">
          <label for="bkg-email">Email</label>
          <input
            id="bkg-email"
            v-model="form.email"
            name="email"
            type="email"
            autocomplete="email"
            placeholder="you@example.com"
            :aria-invalid="errors.email ? 'true' : undefined"
            :aria-describedby="errors.email ? 'bkg-email-err' : undefined"
          />
          <p v-if="errors.email" id="bkg-email-err" class="field__err">{{ errors.email }}</p>
        </div>

        <div class="field">
          <label for="bkg-notes">Notes <span class="field__opt">optional</span></label>
          <textarea
            id="bkg-notes"
            v-model="form.notes"
            name="notes"
            rows="2"
            placeholder="Allergies, a birthday, a quiet corner…"
          ></textarea>
        </div>

        <button class="btn btn--copper btn--wide" type="submit">Request a tasting</button>
        <p class="booking__fine">{{ BRAND.address[0] }}, {{ BRAND.address[1] }}</p>
      </form>
    </div>
  </dialog>
</template>
