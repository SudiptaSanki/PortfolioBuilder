<script setup>
// #contact — Inline inquiry form directly on the page, plus studio details.
// Same validation contract as v1: empty submit shows a role="alert" summary and
// inline errors and moves focus to the first invalid field; an invalid email
// stays flagged while typing and clears as soon as it becomes valid; a valid
// submit produces a role="status" receipt with an MV-26-#### reference and a
// prefilled mailto: draft. Demo only: nothing is stored or sent.
import { ref, reactive, computed, nextTick } from 'vue'
import { ChevronDown } from 'lucide-vue-next'
import { CONTACT, SITE } from '../data/site.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const form = reactive({
  name: '',
  email: '',
  type: CONTACT.types[0],
  timeline: CONTACT.timelines[1],
  message: '',
})
const errors = ref({})
const attempted = ref(false)
const receipt = ref(null)
const receiptRef = ref(null)
const formRef = ref(null)

function onSwapEntered() {
  if (receipt.value) {
    if (receiptRef.value) receiptRef.value.focus({ preventScroll: true })
  } else if (formRef.value) {
    const input = formRef.value.querySelector('#cf-name')
    if (input) input.focus({ preventScroll: true })
  }
}

const errorCount = computed(() => Object.keys(errors.value).length)
const messageCount = computed(() => form.message.length)

function fieldError(key) {
  if (key === 'name') return form.name.trim().length < 2 ? 'Please tell us your name.' : ''
  if (key === 'email') return !EMAIL_RE.test(form.email.trim()) ? 'Please enter a valid email address.' : ''
  if (key === 'message') {
    if (form.message.trim().length < 10) return 'A sentence or two about the project helps. Ten characters minimum.'
  }
  return ''
}

function validateField(key) {
  const msg = fieldError(key)
  const next = { ...errors.value }
  if (msg) next[key] = msg
  else delete next[key]
  errors.value = next
}

function onInput(key) {
  if (attempted.value || errors.value[key]) validateField(key)
}

function makeRef() {
  const yy = String(new Date().getFullYear()).slice(-2)
  const digits = String(Math.floor(1000 + Math.random() * 9000))
  return `MV-${yy}-${digits}`
}

function onSubmit() {
  attempted.value = true
  errors.value = {}
  ;['name', 'email', 'message'].forEach(validateField)
  if (errorCount.value > 0) {
    nextTick(() => {
      const first = formRef.value && formRef.value.querySelector('[aria-invalid="true"]')
      if (first) first.focus({ preventScroll: false })
    })
    return
  }
  const ref = makeRef()
  const subject = `Project inquiry: ${form.type}, ${form.name.trim()}`
  const lines = [
    `Name: ${form.name.trim()}`,
    `Email: ${form.email.trim()}`,
    `Type of work: ${form.type}`,
    `Timeline: ${form.timeline}`,
    `Reference: ${ref}`,
    '',
    form.message.trim(),
  ]
  const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
  const first = form.name.trim().split(/\s+/)[0]
  receipt.value = { ref, mailto, name: first, type: form.type }
}

function resetForm() {
  form.name = ''
  form.email = ''
  form.type = CONTACT.types[0]
  form.timeline = CONTACT.timelines[1]
  form.message = ''
  errors.value = {}
  attempted.value = false
  receipt.value = null
}

if (typeof window !== 'undefined') {
  window.__mv = window.__mv || {}
  window.__mv.contact = {
    getState: () => ({
      attempted: attempted.value,
      errors: { ...errors.value },
      receipt: receipt.value ? { ...receipt.value } : null,
      messageCount: messageCount.value,
    }),
  }
}
</script>

<template>
  <section id="contact" class="section contact-section" data-section="contact" aria-labelledby="contact-title">
    <div class="section-inner">
      <div class="contact-grid">
        <div class="contact-info" data-reveal>
          <h2 id="contact-title" class="contact-title">{{ CONTACT.heading }}</h2>
          <p class="contact-intro">{{ CONTACT.intro }}</p>

          <dl class="contact-details">
            <div class="contact-row">
              <dt>Email</dt>
              <dd><a :href="`mailto:${SITE.email}`">{{ SITE.email }}</a></dd>
            </div>
            <div class="contact-row">
              <dt>Telephone</dt>
              <dd><a :href="SITE.phoneHref" class="tabular">{{ SITE.phone }}</a></dd>
            </div>
            <div class="contact-row">
              <dt>Studio</dt>
              <dd>
                <address>
                  <span v-for="line in SITE.address.lines" :key="line">{{ line }}</span>
                </address>
              </dd>
            </div>
            <div class="contact-row">
              <dt>Hours</dt>
              <dd>{{ SITE.hours }}</dd>
            </div>
          </dl>

          <p class="contact-demo">{{ CONTACT.demoNote }}</p>
        </div>

        <div class="contact-panel" data-reveal>
          <Transition name="swap" mode="out-in" @after-enter="onSwapEntered">
            <form
              v-if="!receipt"
              key="form"
              ref="formRef"
              class="contact-form"
              novalidate
              aria-label="Project inquiry"
              @submit.prevent="onSubmit"
            >
              <div v-if="attempted && errorCount > 0" class="form-alert" role="alert">
                Please check the {{ errorCount === 1 ? 'highlighted field' : `${errorCount} highlighted fields` }} before
                sending.
              </div>

              <div class="field">
                <label for="cf-name">Name</label>
                <input
                  id="cf-name"
                  v-model="form.name"
                  type="text"
                  name="name"
                  autocomplete="name"
                  placeholder="Your name"
                  :aria-invalid="!!errors.name"
                  :aria-describedby="errors.name ? 'cf-name-err' : undefined"
                  @input="onInput('name')"
                />
                <p v-if="errors.name" id="cf-name-err" class="field-err">{{ errors.name }}</p>
              </div>

              <div class="field">
                <label for="cf-email">Email</label>
                <input
                  id="cf-email"
                  v-model="form.email"
                  type="email"
                  name="email"
                  inputmode="email"
                  autocomplete="email"
                  placeholder="you@studio.example"
                  :aria-invalid="!!errors.email"
                  :aria-describedby="errors.email ? 'cf-email-err' : undefined"
                  @input="onInput('email')"
                />
                <p v-if="errors.email" id="cf-email-err" class="field-err">{{ errors.email }}</p>
              </div>

              <div class="field-row">
                <div class="field">
                  <label for="cf-type">Type of work</label>
                  <div class="select-wrap">
                    <select id="cf-type" v-model="form.type" name="type">
                      <option v-for="t in CONTACT.types" :key="t" :value="t">{{ t }}</option>
                    </select>
                    <ChevronDown :size="15" :stroke-width="1.5" aria-hidden="true" />
                  </div>
                </div>
                <div class="field">
                  <label for="cf-timeline">Timeline</label>
                  <div class="select-wrap">
                    <select id="cf-timeline" v-model="form.timeline" name="timeline">
                      <option v-for="t in CONTACT.timelines" :key="t" :value="t">{{ t }}</option>
                    </select>
                    <ChevronDown :size="15" :stroke-width="1.5" aria-hidden="true" />
                  </div>
                </div>
              </div>

              <div class="field">
                <label for="cf-message">
                  <span>Project note</span>
                  <span class="field-count tabular">{{ messageCount }} / 600</span>
                </label>
                <textarea
                  id="cf-message"
                  v-model="form.message"
                  name="message"
                  rows="4"
                  maxlength="600"
                  placeholder="What are you making, and when do you need the images?"
                  :aria-invalid="!!errors.message"
                  :aria-describedby="errors.message ? 'cf-message-err' : undefined"
                  @input="onInput('message')"
                ></textarea>
                <p v-if="errors.message" id="cf-message-err" class="field-err">{{ errors.message }}</p>
              </div>

              <div class="form-actions">
                <button type="submit" class="btn-primary">Prepare inquiry</button>
                <p class="form-demo">
                  Demo form. Nothing is stored or sent. The next step opens a ready-to-send draft in your own mail
                  app.
                </p>
              </div>
            </form>

            <div v-else key="receipt" ref="receiptRef" class="contact-receipt" role="status" aria-live="polite" tabindex="-1">
              <p class="receipt-kicker">Inquiry ready</p>
              <h3 class="receipt-title">Thank you, {{ receipt.name }}.</h3>
              <p class="receipt-text">
                Your note for a {{ receipt.type.toLowerCase() }} project is referenced as
                <span class="receipt-ref tabular">{{ receipt.ref }}</span>. Nothing has been sent yet. Open the draft in
                your mail app to finish, or write another below.
              </p>
              <div class="receipt-actions">
                <a class="btn-primary" :href="receipt.mailto">Open mail draft</a>
                <button type="button" class="btn-ghost" @click="resetForm">Write another</button>
              </div>
              <p class="form-demo">
                Demo receipt. The studio address uses the reserved <code>.example</code> domain, so no real inbox is
                contacted.
              </p>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>
