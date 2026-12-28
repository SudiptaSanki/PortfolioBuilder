<script setup>
// Private tour inquiry: inline validation → reference RW-26-#### → mailto draft
// → copy email → reset. No network calls; the email draft opens the visitor's
// own mail client addressed to archive@ravenswood.example.
import { ref, reactive, computed, nextTick } from 'vue'
import { TOUR, EMAIL, FACTS } from '../data/estate.js'
import { CalendarDays, Check, Copy, Mail, RotateCcw, Clock, Users, MapPin, Wallet } from 'lucide-vue-next'

const form = reactive({ name: '', email: '', route: '', date: '', time: TOUR.times ? TOUR.times[0] : '18:30', party: '2', notes: '' })
const touched = reactive({})
const errors = reactive({})
const submitted = ref(false)
const sending = ref(false)
const receipt = ref(null) // { ref, summary, mailto }
const copied = ref(false)
const liveMsg = ref('')
const formEl = ref(null)
const dateEl = ref(null)
const doneEl = ref(null)

const TIMES = ['18:30', '20:00']
const PARTY = ['1', '2', '3', '4', '5', '6', '7', '8']

function localISO(d) {
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}
const today = new Date()
const minDate = localISO(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1))

const datePretty = computed(() => {
  if (!form.date) return ''
  const d = new Date(form.date + 'T12:00:00')
  if (Number.isNaN(d.getTime())) return form.date
  return new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }).format(d)
})
const notesLeft = computed(() => 300 - form.notes.length)

function validate(field) {
  const v = String(form[field] ?? '').trim()
  let msg = ''
  if (field === 'name') {
    if (!v) msg = 'Please tell us who is visiting.'
    else if (v.length < 2) msg = 'Names need at least two characters.'
  } else if (field === 'email') {
    if (!v) msg = 'We need an email address to confirm the date.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = 'That email address doesn’t look complete.'
  } else if (field === 'route') {
    if (!TOUR.routes.includes(v)) msg = 'Choose the route you would like to walk.'
  } else if (field === 'date') {
    if (!v) msg = 'Choose a date for your visit.'
    else if (v < minDate) msg = 'Tours are booked from tomorrow onwards — pick a later date.'
  } else if (field === 'time') {
    if (!TIMES.includes(v)) msg = 'Choose an evening time.'
  } else if (field === 'notes') {
    if (form.notes.length > 300) msg = 'Please keep notes under 300 characters.'
  }
  errors[field] = msg
  return !msg
}
function onBlur(field) { touched[field] = true; validate(field) }
function onInput(field) { if (touched[field] || errors[field]) validate(field) }

function makeRef() {
  let n = 0
  if (window.crypto && window.crypto.getRandomValues) {
    const a = new Uint32Array(1)
    window.crypto.getRandomValues(a)
    n = a[0] % 9000
  } else {
    n = Math.floor(Math.random() * 9000)
  }
  return `RW-26-${String(1000 + n).padStart(4, '0')}`
}

async function submit() {
  const fields = ['name', 'email', 'route', 'date', 'time', 'notes']
  fields.forEach((f) => { touched[f] = true })
  let firstBad = null
  for (const f of fields) {
    const ok = validate(f)
    if (!ok && !firstBad) firstBad = f
  }
  if (firstBad) {
    await nextTick()
    const wrap = formEl.value && formEl.value.querySelector(`[data-field="${firstBad}"]`)
    const focusable = wrap && (wrap.matches('input,select,textarea,button') ? wrap : wrap.querySelector('input,select,textarea,button'))
    if (focusable) focusable.focus()
    liveMsg.value = 'Please correct the highlighted fields.'
    return
  }
  sending.value = true
  const refCode = makeRef()
  const summary = [
    { label: 'Visitor', value: form.name.trim() },
    { label: 'Email', value: form.email.trim() },
    { label: 'Route', value: form.route },
    { label: 'Date', value: datePretty.value },
    { label: 'Time', value: form.time },
    { label: 'Party', value: `${form.party} ${form.party === '1' ? 'visitor' : 'visitors'}` },
  ]
  if (form.notes.trim()) summary.push({ label: 'Notes', value: form.notes.trim() })
  const bodyLines = [
    `Reference: ${refCode}`,
    '',
    `Name: ${form.name.trim()}`,
    `Email: ${form.email.trim()}`,
    `Route: ${form.route}`,
    `Date: ${datePretty.value}`,
    `Time: ${form.time}`,
    `Party size: ${form.party}`,
    form.notes.trim() ? `Notes: ${form.notes.trim()}` : '',
    '',
    'Sent from the Ravenswood Estate tour request page.',
  ].filter((l, i, arr) => l !== '' || arr[i - 1] !== '')
  const subject = `Private tour request — ${refCode}`
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`
  // brief deliberate pause so the button state is visible and double submits are ignored
  await new Promise((r) => setTimeout(r, 260))
  receipt.value = { ref: refCode, summary, mailto, subject }
  sending.value = false
  copied.value = false
  liveMsg.value = `Request recorded with reference ${refCode}.`
  await nextTick()
  if (doneEl.value) doneEl.value.focus()
}

async function copyEmail() {
  const text = EMAIL
  let ok = false
  try {
    if (navigator.clipboard && window.isSecureContext !== false) {
      await navigator.clipboard.writeText(text)
      ok = true
    }
  } catch (e) { ok = false }
  if (!ok) {
    try {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'
      ta.style.left = '-9999px'
      document.body.appendChild(ta)
      ta.select()
      ok = document.execCommand('copy')
      document.body.removeChild(ta)
    } catch (e) { ok = false }
  }
  copied.value = ok
  liveMsg.value = ok ? `Email address ${EMAIL} copied to clipboard.` : `Copy failed — the address is ${EMAIL}.`
  if (ok) setTimeout(() => { copied.value = false }, 2400)
}

function reset() {
  Object.assign(form, { name: '', email: '', route: '', date: '', time: '18:30', party: '2', notes: '' })
  Object.keys(touched).forEach((k) => { touched[k] = false })
  Object.keys(errors).forEach((k) => { errors[k] = '' })
  receipt.value = null
  copied.value = false
  submitted.value = false
  liveMsg.value = 'Form cleared for a new request.'
  nextTick(() => {
    const first = formEl.value && formEl.value.querySelector('input,select,textarea')
    if (first) first.focus()
  })
}

const facts = TOUR.facts
const factIcons = [Clock, Users, Clock, MapPin, Wallet]
</script>

<template>
  <section id="visit" class="section visit" aria-labelledby="visit-title">
    <div class="wrap">
      <div class="visit__grid">
        <div class="visit__intro reveal">
          <p class="section__kicker">Private tours</p>
          <h2 id="visit-title" class="section__title">Walk the enfilade <em>after dark</em></h2>
          <p class="visit__lead">{{ TOUR.intro }}</p>
          <dl class="facts">
            <div v-for="(f, i) in facts" :key="f.label" class="facts__row">
              <dt>
                <component :is="factIcons[i]" :size="15" :stroke-width="1.75" aria-hidden="true" />
                {{ f.label }}
              </dt>
              <dd>{{ f.value }}</dd>
            </div>
          </dl>
          <p class="visit__mail">
            Prefer to write directly?
            <a :href="`mailto:${EMAIL}`">{{ EMAIL }}</a>
          </p>
          <p class="visit__reply">{{ TOUR.reply }}</p>
        </div>

        <div class="visit__card reveal">
          <!-- form -->
          <form v-if="!receipt" ref="formEl" class="tour-form" novalidate @submit.prevent="submit">
            <h3 class="tour-form__title">Request a private tour</h3>
            <p class="tour-form__note">Fields marked <span aria-hidden="true">*</span><span class="sr-only">with an asterisk</span> are required.</p>

            <div class="field" :class="{ 'has-error': errors.name }">
              <label for="f-name">Name <span aria-hidden="true">*</span></label>
              <input id="f-name" v-model="form.name" data-field="name" type="text" name="name" autocomplete="name" placeholder="e.g. Eleanor Whitfield" :aria-invalid="!!errors.name" :aria-describedby="errors.name ? 'e-name' : undefined" @blur="onBlur('name')" @input="onInput('name')" />
              <p v-if="errors.name" id="e-name" class="field__error" role="alert">{{ errors.name }}</p>
            </div>

            <div class="field" :class="{ 'has-error': errors.email }">
              <label for="f-email">Email <span aria-hidden="true">*</span></label>
              <input id="f-email" v-model="form.email" data-field="email" type="email" name="email" autocomplete="email" inputmode="email" placeholder="you@example.com" :aria-invalid="!!errors.email" :aria-describedby="errors.email ? 'e-email' : undefined" @blur="onBlur('email')" @input="onInput('email')" />
              <p v-if="errors.email" id="e-email" class="field__error" role="alert">{{ errors.email }}</p>
            </div>

            <div class="field" :class="{ 'has-error': errors.route }">
              <label for="f-route">Route <span aria-hidden="true">*</span></label>
              <select id="f-route" v-model="form.route" data-field="route" name="route" :aria-invalid="!!errors.route" :aria-describedby="errors.route ? 'e-route' : undefined" @blur="onBlur('route')" @change="onInput('route')">
                <option value="" disabled>Choose a route</option>
                <option v-for="r in TOUR.routes" :key="r" :value="r">{{ r }}</option>
              </select>
              <p v-if="errors.route" id="e-route" class="field__error" role="alert">{{ errors.route }}</p>
            </div>

            <div class="field-row">
              <div class="field" :class="{ 'has-error': errors.date }">
                <label for="f-date">Date <span aria-hidden="true">*</span></label>
                <input id="f-date" ref="dateEl" v-model="form.date" data-field="date" type="date" name="date" :min="minDate" :aria-invalid="!!errors.date" :aria-describedby="errors.date ? 'e-date' : undefined" @blur="onBlur('date')" @change="onInput('date')" />
                <p v-if="errors.date" id="e-date" class="field__error" role="alert">{{ errors.date }}</p>
              </div>
              <div class="field" :class="{ 'has-error': errors.time }">
                <label for="f-time">Evening <span aria-hidden="true">*</span></label>
                <select id="f-time" v-model="form.time" data-field="time" name="time" :aria-invalid="!!errors.time" @change="onInput('time')">
                  <option v-for="t in TIMES" :key="t" :value="t">{{ t }}</option>
                </select>
              </div>
              <div class="field" :class="{ 'has-error': errors.party }">
                <label for="f-party">Party</label>
                <select id="f-party" v-model="form.party" data-field="party" name="party">
                  <option v-for="p in PARTY" :key="p" :value="p">{{ p }} {{ p === '1' ? 'visitor' : 'visitors' }}</option>
                </select>
              </div>
            </div>

            <div class="field" :class="{ 'has-error': errors.notes }">
              <label for="f-notes">Anything we should know? <span class="field__opt">Optional</span></label>
              <textarea id="f-notes" v-model="form.notes" data-field="notes" name="notes" rows="3" maxlength="300" placeholder="Access needs, a particular ledger volume, a room you most want to see…" :aria-invalid="!!errors.notes" :aria-describedby="'h-notes' + (errors.notes ? ' e-notes' : '')" @blur="onBlur('notes')" @input="onInput('notes')"></textarea>
              <div class="field__meta">
                <p v-if="errors.notes" id="e-notes" class="field__error" role="alert">{{ errors.notes }}</p>
                <p id="h-notes" class="field__count" :class="{ 'is-low': notesLeft < 40 }">{{ notesLeft }} characters left</p>
              </div>
            </div>

            <button type="submit" class="btn btn--solid btn--wide" :disabled="sending">
              <CalendarDays :size="17" :stroke-width="1.75" aria-hidden="true" />
              {{ sending ? 'Recording request…' : 'Request the tour' }}
            </button>
            <p class="tour-form__fine">This template creates a reference and an email draft on this device — nothing is sent automatically.</p>
          </form>

          <!-- success receipt -->
          <div v-else class="receipt" role="status" aria-live="polite">
            <div class="receipt__badge" aria-hidden="true"><Check :size="22" :stroke-width="2" /></div>
            <p class="receipt__kicker">Tour request recorded</p>
            <h3 class="receipt__title">Reference <span class="receipt__ref">{{ receipt.ref }}</span></h3>
            <p class="receipt__lead">Keep this reference for your records. Send the prepared email draft to the archive office and we will confirm the date within two working days.</p>
            <dl class="receipt__summary">
              <div v-for="s in receipt.summary" :key="s.label">
                <dt>{{ s.label }}</dt>
                <dd>{{ s.value }}</dd>
              </div>
            </dl>
            <div class="receipt__actions">
              <a class="btn btn--solid" :href="receipt.mailto">
                <Mail :size="16" :stroke-width="1.75" aria-hidden="true" />
                Open email draft
              </a>
              <button type="button" class="btn btn--ghost" @click="copyEmail">
                <component :is="copied ? Check : Copy" :size="16" :stroke-width="1.75" aria-hidden="true" />
                {{ copied ? 'Email copied' : 'Copy ' + EMAIL }}
              </button>
              <button type="button" class="btn btn--text" @click="reset">
                <RotateCcw :size="15" :stroke-width="1.75" aria-hidden="true" />
                Start another request
              </button>
            </div>
            <p class="receipt__fine">Draft subject: “{{ receipt.subject }}” — addressed to {{ EMAIL }}.</p>
          </div>
          <p class="sr-only" role="status" aria-live="polite">{{ liveMsg }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
