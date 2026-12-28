<script setup>
import { reactive, ref, watch, nextTick, onBeforeUnmount } from 'vue'
import { PAINTS, PAINT_BY_ID, BRAND } from '../data/showroom'

const props = defineProps({ paint: { type: String, default: 'titanium' } })

const form = reactive({ name: '', email: '', finish: props.paint, notes: '' })
const errors = reactive({ name: '', email: '', notes: '' })
const touched = reactive({ name: false, email: false, notes: false })
const result = ref(null)
const copied = ref(false)
const liveMsg = ref('')
const nameEl = ref(null)
const emailEl = ref(null)
const notesEl = ref(null)
let copyTimer = null

watch(() => props.paint, (p) => {
  if (!result.value) form.finish = p
})

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(field) {
  if (field === 'name') {
    const v = form.name.trim()
    errors.name = !v ? 'Please tell us your name.' : v.length < 2 ? 'That name looks a little short.' : ''
  } else if (field === 'email') {
    const v = form.email.trim()
    errors.email = !v ? 'We need an email to reply.' : !EMAIL_RE.test(v) ? 'That email doesn’t look right yet.' : ''
  } else if (field === 'notes') {
    errors.notes = form.notes.length > 400 ? 'Please keep notes under 400 characters.' : ''
  }
  return !errors[field]
}
function touch(field) {
  touched[field] = true
  validate(field)
}

function onSubmit() {
  touched.name = touched.email = true
  const okAll = [validate('name'), validate('email'), validate('notes')].every(Boolean)
  if (!okAll) {
    nextTick(() => {
      if (errors.name && nameEl.value) nameEl.value.focus()
      else if (errors.email && emailEl.value) emailEl.value.focus()
      else if (errors.notes && notesEl.value) notesEl.value.focus()
    })
    return
  }
  const n = 1000 + Math.floor(Math.random() * 9000)
  const refCode = `VG-26-${n}`
  const p = PAINT_BY_ID[form.finish] || PAINTS[0]
  result.value = {
    ref: refCode,
    name: form.name.trim(),
    email: form.email.trim(),
    finishId: p.id,
    finishName: p.name,
    caliper: p.caliperName,
    notes: form.notes.trim(),
  }
  copied.value = false
  liveMsg.value = `Request received. Reference ${refCode}.`
  nextTick(() => {
    const el = document.querySelector('.inquiry__success')
    if (el) el.focus({ preventScroll: true })
  })
}

function reset() {
  result.value = null
  copied.value = false
  liveMsg.value = ''
  form.finish = props.paint
  errors.name = errors.email = errors.notes = ''
  touched.name = touched.email = false
  nextTick(() => { if (nameEl.value) nameEl.value.focus() })
}

function mailtoHref() {
  const r = result.value
  if (!r) return '#'
  const subject = `Private viewing — ${r.ref}`
  const body = [
    `Reference: ${r.ref}`,
    `Name: ${r.name}`,
    `Email: ${r.email}`,
    `Preferred finish: ${r.finishName} (${r.caliper} calipers)`,
    r.notes ? `Notes: ${r.notes}` : '',
    '',
    'Please send me available viewing times for the Veloce GT-9.',
  ].filter((l, i) => l !== '' || i === 5).join('\n')
  return `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

async function copyEmail() {
  let ok = false
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(BRAND.email)
      ok = true
    }
  } catch (e) { /* fall through */ }
  if (!ok) {
    try {
      const ta = document.createElement('textarea')
      ta.value = BRAND.email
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
  liveMsg.value = ok ? `Email address copied: ${BRAND.email}` : `Copy failed — the address is ${BRAND.email}`
  if (copyTimer) clearTimeout(copyTimer)
  copyTimer = setTimeout(() => { copied.value = false }, 2400)
}
onBeforeUnmount(() => { if (copyTimer) clearTimeout(copyTimer) })
</script>

<template>
  <section id="inquiry" class="section" aria-labelledby="inquiry-title">
    <div class="wrap">
      <div class="inquiry">
        <div class="inquiry__intro">
          <p class="kicker">Private viewing</p>
          <h2 id="inquiry-title">Arrange a viewing.</h2>
          <p class="lede">
            The GT-9 is shown by appointment in a private studio. Tell us how to reach you and which finish you would
            like to see, and we will send a reference with available times.
          </p>
          <ul class="inquiry__notes">
            <li>Viewings run Tuesday to Saturday, 10:00–18:00 CET.</li>
            <li>A viewing takes about forty-five minutes; bring someone with you if you like.</li>
            <li>Prefer email? Write to <a :href="`mailto:${BRAND.email}`">{{ BRAND.email }}</a></li>
          </ul>
          <p class="fine">Veloce Automobili is fictional — this form is a working demo and sends nothing on its own.</p>
        </div>

        <div class="inquiry__panel">
          <form v-if="!result" class="inquiry__form" novalidate @submit.prevent="onSubmit">
            <div class="field">
              <label for="inq-name">Name</label>
              <input
                id="inq-name"
                ref="nameEl"
                v-model.trim="form.name"
                type="text"
                name="name"
                autocomplete="name"
                placeholder="Giulia Ferraro"
                :aria-invalid="!!errors.name"
                aria-describedby="inq-name-err"
                @blur="touch('name')"
              />
              <p v-if="errors.name" id="inq-name-err" class="field__err" role="alert">{{ errors.name }}</p>
            </div>
            <div class="field">
              <label for="inq-email">Email</label>
              <input
                id="inq-email"
                ref="emailEl"
                v-model.trim="form.email"
                type="email"
                name="email"
                autocomplete="email"
                placeholder="you@example.com"
                :aria-invalid="!!errors.email"
                aria-describedby="inq-email-err"
                @blur="touch('email')"
              />
              <p v-if="errors.email" id="inq-email-err" class="field__err" role="alert">{{ errors.email }}</p>
            </div>
            <div class="field">
              <label for="inq-finish">Finish you would like to see</label>
              <div class="select-wrap">
                <select id="inq-finish" v-model="form.finish" name="finish">
                  <option v-for="p in PAINTS" :key="p.id" :value="p.id">{{ p.name }} — {{ p.caliperName }} calipers</option>
                </select>
              </div>
            </div>
            <div class="field">
              <label for="inq-notes">Notes <span class="field__opt">optional</span></label>
              <textarea
                id="inq-notes"
                ref="notesEl"
                v-model="form.notes"
                name="notes"
                rows="3"
                placeholder="Preferred days, passenger count, anything we should have ready."
                :aria-invalid="!!errors.notes"
                aria-describedby="inq-notes-err inq-notes-count"
                @blur="touch('notes')"
              ></textarea>
              <p id="inq-notes-count" class="field__count">{{ form.notes.length }} / 400</p>
              <p v-if="errors.notes" id="inq-notes-err" class="field__err" role="alert">{{ errors.notes }}</p>
            </div>
            <button type="submit" class="btn btn--solid">Request a private viewing</button>
          </form>

          <div v-else class="inquiry__success" tabindex="-1">
            <p class="kicker">Request received</p>
            <p class="inquiry__ref" aria-label="Your reference">{{ result.ref }}</p>
            <p class="inquiry__success-line">
              Thank you, {{ result.name }}. Keep this reference handy — it goes in the subject line of your email draft.
            </p>
            <dl class="inquiry__summary">
              <div><dt>Name</dt><dd>{{ result.name }}</dd></div>
              <div><dt>Email</dt><dd>{{ result.email }}</dd></div>
              <div><dt>Finish</dt><dd>{{ result.finishName }} · {{ result.caliper }} calipers</dd></div>
              <div v-if="result.notes"><dt>Notes</dt><dd>{{ result.notes }}</dd></div>
            </dl>
            <div class="inquiry__actions">
              <a class="btn btn--solid" :href="mailtoHref()">Open email draft</a>
              <button type="button" class="btn btn--ghost" @click="copyEmail">{{ copied ? 'Copied' : 'Copy email' }}</button>
            </div>
            <p class="inquiry__addr">{{ BRAND.email }}</p>
            <button type="button" class="linklike" @click="reset">Start another request</button>
          </div>
          <p class="sr-only" role="status" aria-live="polite">{{ liveMsg }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
