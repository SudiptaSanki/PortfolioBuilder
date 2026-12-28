<script setup>
import { reactive, ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { Check, Copy, Mail } from 'lucide-vue-next'
import {
  BRAND, CITIES, TIME_SLOTS, buildList, buildTotal, buildSentence, fmtUsd,
} from '../data/showroom'

const props = defineProps({ build: { type: Object, required: true } })

const form = reactive({ name: '', email: '', city: '', date: '', slot: TIME_SLOTS[0], notes: '' })
const errors = reactive({ name: '', email: '', city: '', date: '', notes: '' })
const touched = reactive({ name: false, email: false, city: false, date: false, notes: false })
const result = ref(null)
const copied = ref(false)
const liveMsg = ref('')
const nameEl = ref(null)
const emailEl = ref(null)
const cityEl = ref(null)
const dateEl = ref(null)
const notesEl = ref(null)
const successEl = ref(null)
let copyTimer = null

const minDate = ref('')
const maxDate = ref('')

function iso(d) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}
onMounted(() => {
  const today = new Date()
  today.setHours(12, 0, 0, 0)
  minDate.value = iso(today)
  const later = new Date(today)
  later.setDate(later.getDate() + 180)
  maxDate.value = iso(later)
})

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function formatDate(value) {
  if (!value) return ''
  const [y, m, d] = value.split('-').map(Number)
  const dt = new Date(y, m - 1, d, 12)
  return dt.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
}

function validate(field) {
  if (field === 'name') {
    const v = form.name.trim()
    errors.name = !v ? 'Please tell us your name.' : v.length < 2 ? 'That name looks a little short.' : ''
  } else if (field === 'email') {
    const v = form.email.trim()
    errors.email = !v ? 'We need an email to confirm the booking.' : !EMAIL_RE.test(v) ? 'That email doesn’t look right yet.' : ''
  } else if (field === 'city') {
    errors.city = !form.city ? 'Choose the city you would like to drive in.' : !CITIES.includes(form.city) ? 'Choose a city from the list.' : ''
  } else if (field === 'date') {
    const v = form.date
    if (!v) errors.date = 'Pick a date for your drive.'
    else if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) errors.date = 'Use the date picker to choose a day.'
    else if (minDate.value && v < minDate.value) errors.date = 'Choose a date from today onwards.'
    else if (maxDate.value && v > maxDate.value) errors.date = 'Bookings open six months ahead — pick an earlier date.'
    else errors.date = ''
  } else if (field === 'notes') {
    errors.notes = form.notes.length > 300 ? 'Please keep notes under 300 characters.' : ''
  }
  return !errors[field]
}
function touch(field) {
  touched[field] = true
  validate(field)
}

function onSubmit() {
  touched.name = touched.email = touched.city = touched.date = touched.notes = true
  const okAll = [validate('name'), validate('email'), validate('city'), validate('date'), validate('notes')].every(Boolean)
  if (!okAll) {
    nextTick(() => {
      if (errors.name && nameEl.value) nameEl.value.focus()
      else if (errors.email && emailEl.value) emailEl.value.focus()
      else if (errors.city && cityEl.value) cityEl.value.focus()
      else if (errors.date && dateEl.value) dateEl.value.focus()
      else if (errors.notes && notesEl.value) notesEl.value.focus()
    })
    return
  }
  const n = 1000 + Math.floor(Math.random() * 9000)
  const refCode = `VG2-26-${n}`
  const b = buildList(props.build)
  result.value = {
    ref: refCode,
    name: form.name.trim(),
    email: form.email.trim(),
    city: form.city,
    dateISO: form.date,
    dateText: formatDate(form.date),
    slot: form.slot,
    notes: form.notes.trim(),
    build: {
      paint: b.paint.name, wheel: `${b.wheel.name} ${b.wheel.size}`, caliper: b.caliper.name, interior: b.interior.name,
    },
    total: buildTotal(props.build),
  }
  copied.value = false
  liveMsg.value = `Request received. Reference ${refCode}.`
  nextTick(() => { if (successEl.value) successEl.value.focus({ preventScroll: true }) })
}

function reset() {
  result.value = null
  copied.value = false
  liveMsg.value = ''
  form.notes = ''
  errors.name = errors.email = errors.city = errors.date = errors.notes = ''
  touched.name = touched.email = touched.city = touched.date = touched.notes = false
  nextTick(() => { if (nameEl.value) nameEl.value.focus({ preventScroll: true }) })
}

const r = computed(() => result.value)

function summaryText() {
  const x = r.value
  if (!x) return ''
  return [
    `Test drive request — ${x.ref}`,
    `Name: ${x.name}`,
    `Email: ${x.email}`,
    `City: ${x.city}`,
    `Date: ${x.dateText}`,
    `Time: ${x.slot}`,
    `Build: ${x.build.paint} paint, ${x.build.wheel} wheels, ${x.build.caliper} calipers, ${x.build.interior}`,
    `Est. MSRP: ${fmtUsd(x.total)} USD`,
    x.notes ? `Notes: ${x.notes}` : '',
    '',
    'Please confirm the appointment or offer the nearest available slot.',
  ].filter((l, i, arr) => l !== '' || i === arr.length - 2).join('\n')
}

function mailtoHref() {
  const x = r.value
  if (!x) return '#'
  const subject = `Test drive request — ${x.ref}`
  return `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summaryText())}`
}

async function copySummary() {
  const text = summaryText()
  let ok = false
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text)
      ok = true
    }
  } catch (e) { /* fall through */ }
  if (!ok) {
    try {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      ok = document.execCommand('copy')
      document.body.removeChild(ta)
    } catch (e) { ok = false }
  }
  copied.value = ok
  liveMsg.value = ok ? 'Summary copied to the clipboard.' : 'Copy failed — select the text above to copy it by hand.'
  if (copyTimer) clearTimeout(copyTimer)
  copyTimer = setTimeout(() => { copied.value = false }, 2400)
}
onBeforeUnmount(() => { if (copyTimer) clearTimeout(copyTimer) })
</script>

<template>
  <section id="test-drive" class="section" aria-labelledby="td-title">
    <div class="wrap">
      <div class="td">
        <div class="td__intro">
          <p class="kicker">Test drive and allocation</p>
          <h2 id="td-title">Drive one before you order.</h2>
          <p class="lede">
            Tell us where and when, and we will confirm a 45-minute drive with a product specialist. Your current build
            is attached automatically, so the car you drive is the car you configured.
          </p>
          <ul class="td__notes">
            <li>Drives run Tuesday to Saturday, 9:00–18:00 local time.</li>
            <li>Bring your licence; a co-driver is welcome.</li>
            <li>Prefer email? Write to <a :href="`mailto:${BRAND.email}`">{{ BRAND.email }}</a></li>
          </ul>
          <p class="fine">Veloce Automobili is fictional — this form is a working demo and sends nothing on its own. The email button opens a draft in your mail app.</p>
        </div>

        <div class="td__panel">
          <form v-if="!result" class="td__form" novalidate @submit.prevent="onSubmit">
            <div class="field">
              <label for="td-name">Full name</label>
              <input
                id="td-name"
                ref="nameEl"
                v-model.trim="form.name"
                type="text"
                name="name"
                autocomplete="name"
                placeholder="Giulia Ferraro"
                :aria-invalid="!!errors.name"
                aria-describedby="td-name-err"
                @blur="touch('name')"
              />
              <p v-if="errors.name" id="td-name-err" class="field__err" role="alert">{{ errors.name }}</p>
            </div>

            <div class="field">
              <label for="td-email">Email</label>
              <input
                id="td-email"
                ref="emailEl"
                v-model.trim="form.email"
                type="email"
                name="email"
                autocomplete="email"
                placeholder="you@example.com"
                :aria-invalid="!!errors.email"
                aria-describedby="td-email-err"
                @blur="touch('email')"
              />
              <p v-if="errors.email" id="td-email-err" class="field__err" role="alert">{{ errors.email }}</p>
            </div>

            <div class="field-row">
              <div class="field">
                <label for="td-city">City</label>
                <div class="select-wrap">
                  <select
                    id="td-city"
                    ref="cityEl"
                    v-model="form.city"
                    name="city"
                    :aria-invalid="!!errors.city"
                    aria-describedby="td-city-err"
                    @blur="touch('city')"
                  >
                    <option value="" disabled>Select a city</option>
                    <option v-for="c in CITIES" :key="c" :value="c">{{ c }}</option>
                  </select>
                </div>
                <p v-if="errors.city" id="td-city-err" class="field__err" role="alert">{{ errors.city }}</p>
              </div>

              <div class="field">
                <label for="td-date">Preferred date</label>
                <input
                  id="td-date"
                  ref="dateEl"
                  v-model="form.date"
                  type="date"
                  name="date"
                  :min="minDate"
                  :max="maxDate"
                  :aria-invalid="!!errors.date"
                  aria-describedby="td-date-err"
                  @blur="touch('date')"
                />
                <p v-if="errors.date" id="td-date-err" class="field__err" role="alert">{{ errors.date }}</p>
              </div>
            </div>

            <div class="field">
              <label for="td-slot">Time of day</label>
              <div class="select-wrap">
                <select id="td-slot" v-model="form.slot" name="slot">
                  <option v-for="s in TIME_SLOTS" :key="s" :value="s">{{ s }}</option>
                </select>
              </div>
            </div>

            <div class="field">
              <label for="td-notes">Notes <span class="field__opt">optional</span></label>
              <textarea
                id="td-notes"
                ref="notesEl"
                v-model="form.notes"
                name="notes"
                rows="3"
                placeholder="Anything we should have ready — a child seat, a trade-in to value, a preferred route."
                :aria-invalid="!!errors.notes"
                aria-describedby="td-notes-err td-notes-count"
                @blur="touch('notes')"
              ></textarea>
              <p id="td-notes-count" class="field__count">{{ form.notes.length }} / 300</p>
              <p v-if="errors.notes" id="td-notes-err" class="field__err" role="alert">{{ errors.notes }}</p>
            </div>

            <div class="td-build">
              <p class="td-build__label">Your build is attached</p>
              <p class="td-build__line" data-td-build>{{ buildSentence(build) }}</p>
              <p class="td-build__price">Est. MSRP {{ fmtUsd(buildTotal(build)) }}</p>
            </div>

            <button type="submit" class="btn btn--solid td__submit">Request a test drive</button>
          </form>

          <div v-else ref="successEl" class="td__success" tabindex="-1">
            <p class="kicker">Request received</p>
            <p class="td__ref" data-ref aria-label="Your reference">{{ result.ref }}</p>
            <p class="td__success-line">
              Thank you, {{ result.name }}. Keep this reference — it goes in the subject line of the email draft.
            </p>
            <dl class="td__summary">
              <div><dt>Name</dt><dd>{{ result.name }}</dd></div>
              <div><dt>Email</dt><dd>{{ result.email }}</dd></div>
              <div><dt>City</dt><dd>{{ result.city }}</dd></div>
              <div><dt>Date</dt><dd>{{ result.dateText }}, {{ result.slot.toLowerCase() }}</dd></div>
              <div><dt>Build</dt><dd data-ref-build>{{ result.build.paint }} paint, {{ result.build.wheel }} wheels, {{ result.build.caliper }} calipers, {{ result.build.interior }}</dd></div>
              <div><dt>Est. MSRP</dt><dd>{{ fmtUsd(result.total) }}</dd></div>
              <div v-if="result.notes"><dt>Notes</dt><dd>{{ result.notes }}</dd></div>
            </dl>
            <div class="td__actions">
              <a class="btn btn--solid" :href="mailtoHref()" data-mailto>
                <Mail :size="16" :stroke-width="1.9" aria-hidden="true" /> Open email draft
              </a>
              <button type="button" class="btn btn--ghost" @click="copySummary">
                <component :is="copied ? Check : Copy" :size="16" :stroke-width="1.9" aria-hidden="true" />
                {{ copied ? 'Copied' : 'Copy summary' }}
              </button>
            </div>
            <p class="td__addr">{{ BRAND.email }}</p>
            <button type="button" class="linklike linklike--btn" @click="reset">Start another request</button>
          </div>
          <p class="sr-only" role="status" aria-live="polite">{{ liveMsg }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
