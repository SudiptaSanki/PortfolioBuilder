<script setup>
import { reactive, ref, computed, nextTick, onBeforeUnmount } from 'vue'
import { Mail, Copy, Check, ArrowUpRight, AlertCircle } from 'lucide-vue-next'
import { site } from '../data/site'

const emit = defineEmits(['sound'])

const form = reactive({
  name: '',
  email: '',
  type: '',
  window: '',
  budget: '',
  message: '',
})
const errors = reactive({})
const alertEl = ref(null)
const receiptEl = ref(null)
const receipt = ref(null)
const copied = ref(false)
const shaking = ref(false)
let copyTimer = 0
let shakeTimer = 0

const FIELDS = ['name', 'email', 'type', 'window', 'message']

function validate() {
  const e = {}
  if (form.name.trim().length < 2) e.name = 'Please tell us your name (at least 2 characters).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) e.email = 'That email address looks incomplete — check for a typo.'
  if (!form.type) e.type = 'Pick the kind of project.'
  if (!form.window) e.window = 'Choose a start window.'
  if (form.message.trim().length < 12) e.message = 'Tell us a sentence or two about the project (at least 12 characters).'
  return e
}

const errorList = computed(() => FIELDS.filter((k) => errors[k]).map((k) => errors[k]))

function clearErr(key) {
  if (errors[key]) delete errors[key]
}

function onSubmit() {
  const e = validate()
  for (const k of Object.keys(errors)) delete errors[k]
  Object.assign(errors, e)
  if (Object.keys(e).length) {
    emit('sound', 'error')
    shaking.value = false
    void alertEl.value
    shaking.value = true
    clearTimeout(shakeTimer)
    shakeTimer = setTimeout(() => {
      shaking.value = false
    }, 460)
    nextTick(() => {
      const first = FIELDS.find((k) => e[k])
      const node = document.getElementById('inq-' + first)
      if (node) node.focus()
    })
    return
  }
  const code = 'YB-26-' + String(Math.floor(1000 + Math.random() * 9000))
  receipt.value = {
    code,
    name: form.name.trim(),
    email: form.email.trim(),
    type: form.type,
    window: form.window,
    budget: form.budget || 'Not specified yet',
    message: form.message.trim(),
    date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
  }
  emit('sound', 'success')
  nextTick(() => {
    if (receiptEl.value) receiptEl.value.focus()
  })
}

const mailtoHref = computed(() => {
  const r = receipt.value
  if (!r) return '#'
  const subject = `2027 project inquiry — ${r.code} — ${r.name}`
  const body = [
    'Hi Lumen Desk,',
    '',
    `Receipt: ${r.code}`,
    `Name: ${r.name}`,
    `Email: ${r.email}`,
    `Project: ${r.type}`,
    `Start window: ${r.window}`,
    `Budget: ${r.budget}`,
    '',
    r.message,
    '',
    'Thanks,',
    r.name,
  ].join('\n')
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
})

async function copyEmail() {
  let ok = false
  try {
    await navigator.clipboard.writeText(site.email)
    ok = true
  } catch (err) {
    ok = false
  }
  if (!ok) {
    try {
      const ta = document.createElement('textarea')
      ta.value = site.email
      ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'
      ta.style.top = '-100px'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      ok = document.execCommand('copy')
      ta.remove()
    } catch (err) {
      ok = false
    }
  }
  copied.value = true
  emit('sound', 'click')
  clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    copied.value = false
  }, 2200)
}

function sendAnother() {
  receipt.value = null
  form.name = ''
  form.email = ''
  form.type = ''
  form.window = ''
  form.budget = ''
  form.message = ''
  for (const k of Object.keys(errors)) delete errors[k]
  emit('sound', 'click')
  nextTick(() => {
    const node = document.getElementById('inq-name')
    if (node) node.focus()
  })
}

onBeforeUnmount(() => {
  clearTimeout(copyTimer)
  clearTimeout(shakeTimer)
})
</script>

<template>
  <section id="book" class="book section">
    <div class="wrap book__grid">
      <header class="book__intro" v-reveal>
        <h2 class="section__h2">Book a 2027 slot.</h2>
        <p class="section__lede">
          We take three projects a quarter so each one gets the whole studio. Tell us what you are making and when it
          needs to exist — we'll reply with a straight answer, a rough plan and a price range.
        </p>

        <ul class="book__facts">
          <li>
            <span class="book__k">Next opening</span>
            <span class="book__v">Q1 2027 — two of three slots left</span>
          </li>
          <li>
            <span class="book__k">Reply window</span>
            <span class="book__v">{{ site.replyWindow }}</span>
          </li>
          <li>
            <span class="book__k">Studio inbox</span>
            <span class="book__v book__v--mail">
              <a :href="`mailto:${site.email}`" class="book__mail">{{ site.email }}</a>
              <button class="copymini" type="button" :class="{ 'is-copied': copied }" :aria-label="`Copy studio email ${site.email}`" @click="copyEmail">
                <component :is="copied ? Check : Copy" :size="14" :stroke-width="2" aria-hidden="true" />
                <span>{{ copied ? 'Copied' : 'Copy' }}</span>
              </button>
            </span>
          </li>
        </ul>

        <a class="book__jump" href="#index">
          <span>Not sure yet? Browse all twelve releases first</span>
          <ArrowUpRight :size="16" :stroke-width="2" aria-hidden="true" />
        </a>
      </header>

      <div class="book__panel" v-reveal="80">
        <!-- Success receipt -->
        <div v-if="receipt" ref="receiptEl" class="receipt" tabindex="-1" role="status" aria-live="polite">
          <p class="receipt__kicker">Inquiry draft ready</p>
          <p class="receipt__code">{{ receipt.code }}</p>
          <p class="receipt__date">Prepared for {{ receipt.name }} · {{ receipt.date }}</p>

          <dl class="receipt__rows">
            <div><dt>Name</dt><dd>{{ receipt.name }}</dd></div>
            <div><dt>Email</dt><dd>{{ receipt.email }}</dd></div>
            <div><dt>Project</dt><dd>{{ receipt.type }}</dd></div>
            <div><dt>Start window</dt><dd>{{ receipt.window }}</dd></div>
            <div><dt>Budget</dt><dd>{{ receipt.budget }}</dd></div>
          </dl>

          <p class="receipt__msg">{{ receipt.message }}</p>

          <div class="receipt__actions">
            <a class="btn btn--primary" :href="mailtoHref" data-testid="mailto" @click="emit('sound', 'click')">
              <Mail :size="16" :stroke-width="2" aria-hidden="true" />
              <span>Open email draft</span>
            </a>
            <button class="btn btn--ghost" type="button" :class="{ 'is-copied': copied }" data-testid="copy-email" @click="copyEmail">
              <component :is="copied ? Check : Copy" :size="16" :stroke-width="2" aria-hidden="true" />
              <span>{{ copied ? 'Email copied' : 'Copy studio email' }}</span>
            </button>
          </div>

          <p class="receipt__note">
            Nothing was sent or stored — this is a template, so your answers stay on the page. The receipt code is your
            reference, and “Open email draft” fills everything into your mail app.
          </p>

          <button class="linkbtn" type="button" @click="sendAnother">Send another inquiry</button>
        </div>

        <!-- Form -->
        <form v-else class="form" :class="{ 'is-shaking': shaking }" novalidate @submit.prevent="onSubmit">
          <div v-if="errorList.length" class="form__alert" role="alert">
            <AlertCircle :size="18" :stroke-width="2" aria-hidden="true" />
            <div>
              <strong>{{ errorList.length }} thing{{ errorList.length > 1 ? 's' : '' }} to fix before we can write the draft.</strong>
              <ul>
                <li v-for="m in errorList" :key="m">{{ m }}</li>
              </ul>
            </div>
          </div>

          <div class="form__row">
            <div class="field">
              <label for="inq-name">Your name</label>
              <input
                id="inq-name"
                v-model="form.name"
                type="text"
                name="name"
                autocomplete="name"
                placeholder="Mina Okafor"
                :aria-invalid="!!errors.name"
                :aria-describedby="errors.name ? 'err-name' : undefined"
                @input="clearErr('name')"
              />
              <p v-if="errors.name" id="err-name" class="field__err">{{ errors.name }}</p>
            </div>
            <div class="field">
              <label for="inq-email">Email</label>
              <input
                id="inq-email"
                v-model="form.email"
                type="email"
                name="email"
                autocomplete="email"
                placeholder="you@studio.com"
                :aria-invalid="!!errors.email"
                :aria-describedby="errors.email ? 'err-email' : undefined"
                @input="clearErr('email')"
              />
              <p v-if="errors.email" id="err-email" class="field__err">{{ errors.email }}</p>
            </div>
          </div>

          <div class="form__row">
            <div class="field">
              <label for="inq-type">What should we make?</label>
              <select
                id="inq-type"
                v-model="form.type"
                name="type"
                :aria-invalid="!!errors.type"
                :aria-describedby="errors.type ? 'err-type' : undefined"
                @change="clearErr('type')"
              >
                <option value="" disabled>Choose one…</option>
                <option v-for="t in site.inquiryTypes" :key="t" :value="t">{{ t }}</option>
              </select>
              <p v-if="errors.type" id="err-type" class="field__err">{{ errors.type }}</p>
            </div>
            <div class="field">
              <label for="inq-window">Start window</label>
              <select
                id="inq-window"
                v-model="form.window"
                name="window"
                :aria-invalid="!!errors.window"
                :aria-describedby="errors.window ? 'err-window' : undefined"
                @change="clearErr('window')"
              >
                <option value="" disabled>Choose one…</option>
                <option v-for="w in site.inquiryWindows" :key="w" :value="w">{{ w }}</option>
              </select>
              <p v-if="errors.window" id="err-window" class="field__err">{{ errors.window }}</p>
            </div>
          </div>

          <div class="field">
            <label for="inq-budget">Budget range <i>optional</i></label>
            <select id="inq-budget" v-model="form.budget" name="budget">
              <option value="">Not sure yet</option>
              <option v-for="b in site.inquiryBudgets" :key="b" :value="b">{{ b }}</option>
            </select>
          </div>

          <div class="field">
            <label for="inq-message">What are we making?</label>
            <textarea
              id="inq-message"
              v-model="form.message"
              name="message"
              rows="4"
              maxlength="600"
              placeholder="A booking app for a community darkroom, live before summer…"
              :aria-invalid="!!errors.message"
              :aria-describedby="errors.message ? 'err-message' : 'msg-count'"
              @input="clearErr('message')"
            ></textarea>
            <div class="field__foot">
              <p v-if="errors.message" id="err-message" class="field__err">{{ errors.message }}</p>
              <span v-else id="msg-count" class="field__hint">A sentence is plenty.</span>
              <span class="field__count" aria-hidden="true">{{ form.message.length }} / 600</span>
            </div>
          </div>

          <div class="form__submit">
            <button class="btn btn--primary form__send" type="submit">
              <Mail :size="16" :stroke-width="2" aria-hidden="true" />
              <span>Draft my inquiry</span>
            </button>
            <p class="form__fine">Creates a demo receipt on this page — no data leaves your browser.</p>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>
