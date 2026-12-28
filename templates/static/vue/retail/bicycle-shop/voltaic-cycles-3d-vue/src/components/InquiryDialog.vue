<script setup>
// Test-Ride & Dealer Inquiry — native <dialog> with client-side validation,
// inline errors, an error summary alert, character counter, success state with
// reference VC-26-#### and a clear "demo only" notice.
import { ref, reactive, computed, watch, nextTick } from 'vue'
import { EDITIONS, INQUIRY_TYPES } from '../data/platform.js'

const props = defineProps({
  open: { type: Boolean, default: false },
  prefill: { type: Object, default: () => ({}) },
})
const emit = defineEmits(['update:open'])

const dialogEl = ref(null)
const closeBtn = ref(null)
const nameEl = ref(null)
const summaryEl = ref(null)
const sent = ref(false)
const attempted = ref(false)
const refCode = ref('')

const form = reactive({
  name: '',
  email: '',
  city: '',
  type: 'test-ride',
  edition: '',
  slot: '',
  message: '',
})
const errors = reactive({})

const errorCount = computed(() => Object.keys(errors).length)
const minDate = (() => {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d.toISOString().slice(0, 10)
})()
const maxDate = (() => {
  const d = new Date()
  d.setDate(d.getDate() + 180)
  return d.toISOString().slice(0, 10)
})()

const placeholder = computed(() => {
  if (form.type === 'studio') return 'Platform, target launch, pack or drive constraints…'
  if (form.type === 'dealer') return 'Shop location, volumes, demo fleet interest…'
  if (form.type === 'fleet') return 'Fleet size, daily distance, cargo needs…'
  return 'Preferred hub, height, anything we should know…'
})

const typeLabel = computed(() => INQUIRY_TYPES.find((t) => t.id === form.type)?.label || form.type)
const editionLabel = computed(() => EDITIONS.find((e) => e.id === form.edition)?.name || 'Not specified')

function syncModalClass() {
  const anyOpen = !!document.querySelector('dialog[open]')
  document.documentElement.classList.toggle('modal-open', anyOpen)
}

function clearError(key) {
  if (errors[key]) delete errors[key]
}

function clearAllErrors() {
  Object.keys(errors).forEach((k) => delete errors[k])
}

function applyPrefill() {
  const p = props.prefill || {}
  form.name = ''
  form.email = ''
  form.city = ''
  form.type = INQUIRY_TYPES.some((t) => t.id === p.type) ? p.type : 'test-ride'
  form.edition = p.edition && EDITIONS.some((e) => e.id === p.edition) ? p.edition : ''
  form.slot = ''
  form.message = typeof p.message === 'string' ? p.message.slice(0, 600) : ''
  clearAllErrors()
  attempted.value = false
  sent.value = false
  refCode.value = ''
}

function openDialog() {
  const d = dialogEl.value
  if (!d) return
  applyPrefill()
  if (!d.open) {
    try {
      d.showModal()
    } catch (_) {
      d.setAttribute('open', '')
    }
  }
  document.documentElement.classList.add('modal-open')
  nextTick(() => nameEl.value?.focus({ preventScroll: true }))
}

function closeDialog() {
  const d = dialogEl.value
  if (!d) return
  if (d.open) {
    if (typeof d.close === 'function') d.close()
    else d.removeAttribute('open')
  }
  emit('update:open', false)
  setTimeout(syncModalClass, 30)
}

function onNativeClose() {
  if (props.open) emit('update:open', false)
  setTimeout(syncModalClass, 30)
}

function onBackdrop(e) {
  if (e.target === dialogEl.value) closeDialog()
}

function onTypeChange() {
  clearError('type')
  clearError('edition')
}

function validate() {
  clearAllErrors()
  if (form.name.trim().length < 2) errors.name = 'Please enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
    errors.email = 'Enter a valid email address, e.g. name@studio.com.'
  }
  if (form.city.trim().length < 2) errors.city = 'Tell us your city so we can match a test-ride hub.'
  if (!INQUIRY_TYPES.some((t) => t.id === form.type)) errors.type = 'Choose an inquiry type.'
  if (form.type === 'test-ride' && !form.edition) errors.edition = 'Choose an edition for your test ride.'
  if (form.message.length > 600) errors.message = 'Keep the message under 600 characters.'
  return errorCount.value === 0
}

async function onSubmit() {
  attempted.value = true
  if (!validate()) {
    await nextTick()
    summaryEl.value?.focus({ preventScroll: true })
    return
  }
  refCode.value = `VC-26-${1000 + Math.floor(Math.random() * 9000)}`
  sent.value = true
  await nextTick()
  dialogEl.value?.querySelector('.inq__success h3')?.focus?.({ preventScroll: true })
}

function sendAnother() {
  const t = form.type
  applyPrefill()
  form.type = t
  attempted.value = false
  nextTick(() => nameEl.value?.focus({ preventScroll: true }))
}

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) nextTick(openDialog)
    else {
      const d = dialogEl.value
      if (d?.open) {
        if (typeof d.close === 'function') d.close()
        else d.removeAttribute('open')
      }
      setTimeout(syncModalClass, 30)
    }
  }
)
</script>

<template>
  <dialog
    ref="dialogEl"
    class="inq"
    aria-labelledby="inq-title"
    @click="onBackdrop"
    @cancel.prevent="closeDialog"
    @close="onNativeClose"
  >
    <div class="inq__inner">
      <header class="inq__head">
        <div>
          <p class="mono inq__kicker">TEST RIDE · DEALER · FLEET · STUDIO PROGRAMME</p>
          <h2 id="inq-title" class="inq__title">{{ sent ? 'Request logged.' : 'Book a test ride.' }}</h2>
        </div>
        <button ref="closeBtn" class="icon-btn inq__close" type="button" aria-label="Close inquiry form" @click="closeDialog">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M1 1l12 12M13 1 1 13" stroke="currentColor" stroke-width="1.6" />
          </svg>
        </button>
      </header>

      <!-- floating validation summary (absolute → Zero-CLS) -->
      <div v-if="!sent && attempted && errorCount" ref="summaryEl" class="inq__summary" role="alert" tabindex="-1">
        <strong>Fix {{ errorCount }} field{{ errorCount > 1 ? 's' : '' }} before sending.</strong>
        <ul>
          <li v-for="(msg, key) in errors" :key="key">{{ msg }}</li>
        </ul>
      </div>

      <!-- form -->
      <form v-if="!sent" class="inq__form" novalidate @submit.prevent="onSubmit">
        <div class="inq__grid">
          <div class="ifield">
            <label for="inq-name" class="mono">FULL NAME</label>
            <input
              id="inq-name"
              ref="nameEl"
              v-model="form.name"
              type="text"
              autocomplete="name"
              placeholder="Alex de Vries"
              :aria-invalid="!!errors.name"
              aria-describedby="inq-name-err"
              @input="clearError('name')"
            />
            <div class="ifield__errslot">
              <p v-if="errors.name" id="inq-name-err" class="ifield__err">{{ errors.name }}</p>
            </div>
          </div>

          <div class="ifield">
            <label for="inq-email" class="mono">EMAIL</label>
            <input
              id="inq-email"
              v-model="form.email"
              type="email"
              autocomplete="email"
              placeholder="alex@studio.com"
              :aria-invalid="!!errors.email"
              aria-describedby="inq-email-err"
              @input="clearError('email')"
            />
            <div class="ifield__errslot">
              <p v-if="errors.email" id="inq-email-err" class="ifield__err">{{ errors.email }}</p>
            </div>
          </div>

          <div class="ifield">
            <label for="inq-city" class="mono">CITY</label>
            <input
              id="inq-city"
              v-model="form.city"
              type="text"
              autocomplete="address-level2"
              placeholder="Rotterdam"
              :aria-invalid="!!errors.city"
              aria-describedby="inq-city-err"
              @input="clearError('city')"
            />
            <div class="ifield__errslot">
              <p v-if="errors.city" id="inq-city-err" class="ifield__err">{{ errors.city }}</p>
            </div>
          </div>

          <div class="ifield ifield--full">
            <span id="inq-type-label" class="mono ifield__legend">ENQUIRY TYPE</span>
            <div class="inq__types" role="radiogroup" aria-labelledby="inq-type-label">
              <label
                v-for="t in INQUIRY_TYPES"
                :key="t.id"
                class="itype"
                :class="{ 'is-on': form.type === t.id }"
                :data-type="t.id"
              >
                <input v-model="form.type" type="radio" name="inq-type" :value="t.id" @change="onTypeChange" />
                <span>{{ t.label }}</span>
              </label>
            </div>
          </div>

          <div v-if="form.type !== 'studio'" class="ifield">
            <label for="inq-edition" class="mono">EDITION</label>
            <select
              id="inq-edition"
              v-model="form.edition"
              :aria-invalid="!!errors.edition"
              aria-describedby="inq-edition-err"
              @change="clearError('edition')"
            >
              <option value="">Select edition</option>
              <option v-for="ed in EDITIONS" :key="ed.id" :value="ed.id">{{ ed.name }} — {{ ed.rangeLabel }}</option>
            </select>
            <div class="ifield__errslot">
              <p v-if="errors.edition" id="inq-edition-err" class="ifield__err">{{ errors.edition }}</p>
            </div>
          </div>

          <div v-if="form.type === 'test-ride' || form.type === 'dealer'" class="ifield">
            <label for="inq-slot" class="mono">PREFERRED DAY (OPTIONAL)</label>
            <input id="inq-slot" v-model="form.slot" type="date" :min="minDate" :max="maxDate" />
          </div>

          <div class="ifield ifield--full">
            <label for="inq-message" class="mono">{{ form.type === 'studio' ? 'PROGRAMME BRIEF (OPTIONAL)' : 'MESSAGE (OPTIONAL)' }}</label>
            <textarea
              id="inq-message"
              v-model="form.message"
              rows="3"
              maxlength="600"
              :placeholder="placeholder"
              :aria-invalid="!!errors.message"
              @input="clearError('message')"
            ></textarea>
            <div class="ifield__meta mono">
              <span v-if="errors.message" class="ifield__err">{{ errors.message }}</span>
              <span class="ifield__count">{{ form.message.length }} / 600</span>
            </div>
          </div>
        </div>

        <p class="inq__demo mono">DEMO FORM · NOTHING IS SENT OR STORED · IN A LIVE STUDIO WE REPLY WITHIN ONE WORKING DAY</p>

        <div class="inq__actions">
          <button class="btn btn--volt" type="submit" data-ctl="inq-submit">
            Send request <span class="btn__arr" aria-hidden="true">→</span>
          </button>
          <button class="btn btn--ghost" type="button" @click="closeDialog">Cancel</button>
        </div>
      </form>

      <!-- success -->
      <div v-else class="inq__success" data-success :data-ref="refCode">
        <div class="inq__check" aria-hidden="true">
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
            <circle cx="15" cy="15" r="13.5" stroke="#C6FF3D" stroke-width="1.8" />
            <path d="m8.5 15.5 4.4 4.5 8.8-9.5" stroke="#C6FF3D" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
        <h3 class="inq__success-title" tabindex="-1">Request received — demo only.</h3>
        <p class="inq__success-body">
          Nothing was sent or stored. In a live studio this note would land on the test-ride desk with reference
          <strong class="mono">{{ refCode }}</strong>.
        </p>
        <dl class="inq__receipt">
          <div><dt class="mono">REFERENCE</dt><dd class="mono">{{ refCode }}</dd></div>
          <div><dt class="mono">TYPE</dt><dd>{{ typeLabel }}</dd></div>
          <div v-if="form.type !== 'studio'"><dt class="mono">EDITION</dt><dd>{{ editionLabel }}</dd></div>
          <div><dt class="mono">NAME</dt><dd>{{ form.name.trim() }}</dd></div>
          <div><dt class="mono">EMAIL</dt><dd>{{ form.email.trim() }}</dd></div>
          <div><dt class="mono">CITY</dt><dd>{{ form.city.trim() }}</dd></div>
          <div v-if="form.slot"><dt class="mono">PREFERRED DAY</dt><dd class="mono">{{ form.slot }}</dd></div>
        </dl>
        <p v-if="form.message.trim()" class="inq__receipt-msg">“{{ form.message.trim() }}”</p>
        <div class="inq__actions">
          <button class="btn btn--volt" type="button" @click="closeDialog">Close</button>
          <button class="btn btn--ghost" type="button" data-ctl="inq-again" @click="sendAnother">Send another inquiry</button>
        </div>
      </div>
    </div>
  </dialog>
</template>
