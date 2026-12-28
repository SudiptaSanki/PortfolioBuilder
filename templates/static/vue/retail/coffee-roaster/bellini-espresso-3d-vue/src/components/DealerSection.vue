<script setup>
import { reactive, ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { Check, Copy, Mail } from 'lucide-vue-next'
import {
  BRAND, CITIES, TIME_SLOTS, ENQUIRY, buildList, buildTotal, buildSentence, fmtUsd,
} from '../data/espresso'

const props = defineProps({ build: { type: Object, required: true } })

const form = reactive({ name: '', email: '', city: '', date: '', slot: TIME_SLOTS[0], enquiry: ENQUIRY[0], notes: '' })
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
    errors.city = !form.city ? 'Choose the showroom you would like to visit.' : !CITIES.includes(form.city) ? 'Choose a city from the list.' : ''
  } else if (field === 'date') {
    const v = form.date
    if (!v) errors.date = 'Pick a date for your demo.'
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
  const refCode = `BB-26-${n}`
  const b = buildList(props.build)
  result.value = {
    ref: refCode,
    name: form.name.trim(),
    email: form.email.trim(),
    city: form.city,
    dateISO: form.date,
    dateText: formatDate(form.date),
    slot: form.slot,
    enquiry: form.enquiry,
    notes: form.notes.trim(),
    build: {
      finish: b.finish.name,
      wood: b.wood.name,
      trim: b.trim.name,
      supply: b.supply.name,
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
  form.name = ''
  form.email = ''
  form.city = ''
  form.date = ''
  form.slot = TIME_SLOTS[0]
  form.enquiry = ENQUIRY[0]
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
    `${x.enquiry} request — ${x.ref}`,
    `Name: ${x.name}`,
    `Email: ${x.email}`,
    `Showroom city: ${x.city}`,
    `Preferred date: ${x.dateText}`,
    `Time: ${x.slot}`,
    `Build: ${x.build.finish} body, ${x.build.wood} wood, ${x.build.trim} trim, ${x.build.supply}`,
    `Est. price: ${fmtUsd(x.total)} USD`,
    x.notes ? `Notes: ${x.notes}` : '',
    '',
    'Please confirm the appointment or send the dealer quote for this build.',
  ].filter((l, i, arr) => l !== '' || i === arr.length - 2).join('\n')
}

function mailtoHref() {
  const x = r.value
  if (!x) return '#'
  const subject = `${x.enquiry} request — ${x.ref}`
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
  <section id="dealer" class="section" aria-labelledby="dealer-title">
    <div class="wrap">
      <div class="td">
        <div class="td__intro">
          <p class="kicker">Dealer quote and bench demo</p>
          <h2 id="dealer-title">Try one on a real bench.</h2>
          <p class="lede">
            Tell us where and when, and a partner showroom will confirm a 45-minute demonstration. Your current
            build travels with the request, so the machine you try is the machine you priced.
          </p>
          <ul class="td__notes">
            <li>Demos run Tuesday to Saturday, 9:00–18:00 local time.</li>
            <li>Bring your own beans if you like, or pull a shot on the house blend.</li>
            <li>Dealer quotes for cafés come back within two working days.</li>
            <li>Prefer email? Write to <a :href="`mailto:${BRAND.email}`">{{ BRAND.email }}</a></li>
          </ul>
          <p class="fine">Bellini Brass is fictional — this form is a working demo and sends nothing on its own. The email button opens a draft in your mail app.</p>
        </div>

        <div class="td__panel">
          <form v-if="!result" class="td__form" novalidate @submit.prevent="onSubmit">
            <div class="field">
              <label for="dl-name">Full name</label>
              <input
                id="dl-name"
                ref="nameEl"
                v-model.trim="form.name"
                type="text"
                name="name"
                autocomplete="name"
                placeholder="Chiara Colombo"
                :aria-invalid="!!errors.name"
                aria-describedby="dl-name-err"
                @blur="touch('name')"
              />
              <p v-if="errors.name" id="dl-name-err" class="field__err" role="alert">{{ errors.name }}</p>
            </div>

            <div class="field">
              <label for="dl-email">Email</label>
              <input
                id="dl-email"
                ref="emailEl"
                v-model.trim="form.email"
                type="email"
                name="email"
                autocomplete="email"
                placeholder="you@example.com"
                :aria-invalid="!!errors.email"
                aria-describedby="dl-email-err"
                @blur="touch('email')"
              />
              <p v-if="errors.email" id="dl-email-err" class="field__err" role="alert">{{ errors.email }}</p>
            </div>

            <div class="field-row">
              <div class="field">
                <label for="dl-city">Showroom city</label>
                <div class="select-wrap">
                  <select
                    id="dl-city"
                    ref="cityEl"
                    v-model="form.city"
                    name="city"
                    :aria-invalid="!!errors.city"
                    aria-describedby="dl-city-err"
                    @blur="touch('city')"
                  >
                    <option value="" disabled>Select a city</option>
                    <option v-for="c in CITIES" :key="c" :value="c">{{ c }}</option>
                  </select>
                </div>
                <p v-if="errors.city" id="dl-city-err" class="field__err" role="alert">{{ errors.city }}</p>
              </div>

              <div class="field">
                <label for="dl-date">Preferred date</label>
                <input
                  id="dl-date"
                  ref="dateEl"
                  v-model="form.date"
                  type="date"
                  name="date"
                  :min="minDate"
                  :max="maxDate"
                  :aria-invalid="!!errors.date"
                  aria-describedby="dl-date-err"
                  @blur="touch('date')"
                />
                <p v-if="errors.date" id="dl-date-err" class="field__err" role="alert">{{ errors.date }}</p>
              </div>
            </div>

            <div class="field-row">
              <div class="field">
                <label for="dl-slot">Time of day</label>
                <div class="select-wrap">
                  <select id="dl-slot" v-model="form.slot" name="slot">
                    <option v-for="s in TIME_SLOTS" :key="s" :value="s">{{ s }}</option>
                  </select>
                </div>
              </div>
              <div class="field">
                <label for="dl-enquiry">What do you need?</label>
                <div class="select-wrap">
                  <select id="dl-enquiry" v-model="form.enquiry" name="enquiry">
                    <option v-for="e in ENQUIRY" :key="e" :value="e">{{ e }}</option>
                  </select>
                </div>
              </div>
            </div>

            <div class="field">
              <label for="dl-notes">Notes <span class="field__opt">optional</span></label>
              <textarea
                id="dl-notes"
                ref="notesEl"
                v-model="form.notes"
                name="notes"
                rows="3"
                placeholder="Anything we should have ready — the counter space, a grinder question, a café opening date."
                :aria-invalid="!!errors.notes"
                aria-describedby="dl-notes-err dl-notes-count"
                @blur="touch('notes')"
              ></textarea>
              <p id="dl-notes-count" class="field__count">{{ form.notes.length }} / 300</p>
              <p v-if="errors.notes" id="dl-notes-err" class="field__err" role="alert">{{ errors.notes }}</p>
            </div>

            <div class="td-build">
              <p class="td-build__label">Your build is attached</p>
              <p class="td-build__line" data-td-build>{{ buildSentence(build) }}</p>
              <p class="td-build__price">Est. price {{ fmtUsd(buildTotal(build)) }}</p>
            </div>

            <button type="submit" class="btn btn--brass td__submit" data-submit>Request a demo or quote</button>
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
              <div><dt>Enquiry</dt><dd>{{ result.enquiry }}</dd></div>
              <div><dt>Showroom</dt><dd>{{ result.city }}</dd></div>
              <div><dt>Date</dt><dd>{{ result.dateText }}, {{ result.slot.toLowerCase() }}</dd></div>
              <div><dt>Build</dt><dd data-ref-build>{{ result.build.finish }} body, {{ result.build.wood }} wood, {{ result.build.trim }} trim, {{ result.build.supply }}</dd></div>
              <div><dt>Est. price</dt><dd>{{ fmtUsd(result.total) }}</dd></div>
              <div v-if="result.notes"><dt>Notes</dt><dd>{{ result.notes }}</dd></div>
            </dl>
            <div class="td__actions">
              <a class="btn btn--brass" :href="mailtoHref()" data-mailto>
                <Mail :size="16" :stroke-width="1.9" aria-hidden="true" /> Open email draft
              </a>
              <button type="button" class="btn btn--ghost" data-copy-summary @click="copySummary">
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
