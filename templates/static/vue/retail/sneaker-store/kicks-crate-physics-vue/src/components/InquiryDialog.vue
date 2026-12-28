<script setup>
// Working native <dialog>: Pop-Up Booking / Stockist Inquiry.
// Validation, error summary, success receipt with a KC-26-#### reference,
// reset, Escape / backdrop / × close — all client-side demo.
import { ref, reactive, computed, watch, nextTick, onBeforeUnmount } from 'vue'
import { ITEMS } from '../data/merch.js'

const props = defineProps({
  open: { type: Boolean, default: false },
  prefill: { type: Object, default: () => ({}) },
  bag: { type: Array, default: () => [] },
})
const emit = defineEmits(['update:open', 'sent', 'remove-bag'])

const TYPES = [
  { id: 'host', label: 'HOST A POP-UP', hint: 'You have a space or a city and want a K&C stop in it.' },
  { id: 'stockist', label: 'STOCKIST ORDER', hint: 'Sample pack, first stock order or a reorder for your shop.' },
  { id: 'collab', label: 'COLLAB / PRESS', hint: 'A brand, print, music or press project with the collective.' },
  { id: 'bag', label: 'BAG INQUIRY', hint: 'Hold the pieces in my bag or send me a payment link.' },
]

const dlg = ref(null)
const step = ref('form')
const nameInput = ref(null)
const form = reactive({ type: 'host', name: '', email: '', city: '', space: '', date: '', message: '' })
const errors = reactive({})
const refNumber = ref('')
const receipt = ref(null)

const bagItems = computed(() => ITEMS.filter((it) => props.bag.includes(it.id)))

const typeHint = computed(() => TYPES.find((t) => t.id === form.type)?.hint || '')

const spaceLabel = computed(() => {
  if (form.type === 'host') return 'VENUE / SPACE *'
  if (form.type === 'stockist') return 'SHOP / STORE *'
  if (form.type === 'collab') return 'BRAND / PROJECT'
  return 'STORE / ORDER REF'
})

const spaceRequired = computed(() => form.type === 'host' || form.type === 'stockist')

const errorList = computed(() => Object.values(errors).filter(Boolean))

function isoDate(d) {
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}
const dateMin = computed(() => {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return isoDate(d)
})

function clearErr(field) {
  if (errors[field]) delete errors[field]
}

function clearErrors() {
  for (const k of Object.keys(errors)) delete errors[k]
}

function resetForm(keepType = false) {
  clearErrors()
  step.value = 'form'
  const p = props.prefill || {}
  const bagDefault = props.bag.length ? 'bag' : 'host'
  const wanted = p.type || bagDefault
  form.type = TYPES.some((t) => t.id === wanted) ? wanted : bagDefault
  form.name = p.name || ''
  form.email = p.email || ''
  form.city = p.city || ''
  form.space = p.space || ''
  form.date = ''
  form.message = p.message || ''
  if (!keepType) receipt.value = null
}

function openDialog() {
  resetForm()
  const el = dlg.value
  if (el && !el.open) {
    if (typeof el.showModal === 'function') el.showModal()
    else el.setAttribute('open', '')
  }
  document.documentElement.classList.add('dialog-open')
  nextTick(() => nameInput.value?.focus())
}

function close() {
  emit('update:open', false)
  const el = dlg.value
  if (el && el.open) el.close()
  document.documentElement.classList.remove('dialog-open')
}

function onNativeClose() {
  document.documentElement.classList.remove('dialog-open')
  // The native 'close' event can arrive a frame late; if the dialog has
  // already been reopened (showModal) in the meantime, ignore the stale event.
  const el = dlg.value
  if (el && el.open) {
    document.documentElement.classList.add('dialog-open')
    return
  }
  if (props.open) emit('update:open', false)
}

function onCancel(e) {
  e.preventDefault()
  close()
}

function onBackdrop(e) {
  if (e.target === dlg.value) close()
}

watch(
  () => props.open,
  (open) => {
    if (open) openDialog()
    else close()
  }
)

function validate() {
  clearErrors()
  if (form.name.trim().length < 2) errors.name = 'Add your name (2+ characters).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errors.email = 'That email does not look right.'
  if (form.city.trim().length < 2) errors.city = 'Which city is this for?'
  if (spaceRequired.value && form.space.trim().length < 2) {
    errors.space = form.type === 'host' ? 'Name the venue or space.' : 'Name the shop or store.'
  }
  if (form.type === 'host' && form.date && form.date < dateMin.value) {
    errors.date = 'Pick a date from tomorrow onward.'
  }
  if (form.message.trim().length < 10) errors.message = 'Tell us a little more (10+ characters).'
  return errorList.value.length === 0
}

async function submit() {
  if (!validate()) {
    await nextTick()
    const first = ['name', 'email', 'city', 'space', 'date', 'message'].find((f) => errors[f])
    if (first) document.getElementById('inq-' + first)?.focus()
    return
  }
  const n = 1000 + Math.floor(Math.random() * 9000)
  refNumber.value = 'KC-26-' + n
  receipt.value = {
    type: TYPES.find((t) => t.id === form.type)?.label || form.type,
    name: form.name.trim(),
    email: form.email.trim(),
    city: form.city.trim(),
    space: form.space.trim(),
    date: form.date,
    message: form.message.trim(),
    items: bagItems.value.map((it) => `${it.name} · ${it.spec.price}`),
  }
  step.value = 'done'
  emit('sent', { ref: refNumber.value, ...receipt.value })
  await nextTick()
  dlg.value?.querySelector('.inq__done .btn')?.focus()
}

onBeforeUnmount(() => {
  document.documentElement.classList.remove('dialog-open')
})
</script>

<template>
  <dialog ref="dlg" class="inq" aria-labelledby="inq-title" @cancel="onCancel" @click="onBackdrop" @close="onNativeClose">
    <div class="inq__sheet">
      <header class="inq__bar">
        <span class="inq__tag">POP-UP BOOKING / STOCKIST INQUIRY</span>
        <button type="button" class="inq__close" aria-label="Close inquiry form" @click="close">
          <span aria-hidden="true">×</span>
        </button>
      </header>

      <!-- FORM STEP -->
      <div v-if="step === 'form'" class="inq__body">
        <h2 id="inq-title" class="inq__title">BOOK A POP-UP.<br />OR STOCK THE CRATE.</h2>
        <p class="inq__sub">{{ typeHint }}</p>

        <form class="inq__form" novalidate @submit.prevent="submit">
          <fieldset class="inq__types">
            <legend>WHAT IS THIS ABOUT?</legend>
            <div class="inq__pills">
              <label v-for="t in TYPES" :key="t.id" class="pill" :class="{ 'is-on': form.type === t.id }">
                <input v-model="form.type" class="sr-only" type="radio" name="inq-type" :value="t.id" />
                <span>{{ t.label }}</span>
              </label>
            </div>
          </fieldset>

          <div v-if="bagItems.length" class="inq__bag">
            <span class="inq__bag-label">IN YOUR BAG · {{ bagItems.length }}</span>
            <ul>
              <li v-for="it in bagItems" :key="it.id">
                <span>{{ it.name }} <i>{{ it.spec.price }}</i></span>
                <button type="button" class="inq__bag-x" :aria-label="`Remove ${it.name} from bag`" @click="emit('remove-bag', it.id)">×</button>
              </li>
            </ul>
          </div>

          <div class="inq__grid">
            <label class="field">
              <span>NAME *</span>
              <input
                id="inq-name"
                ref="nameInput"
                v-model="form.name"
                type="text"
                name="name"
                autocomplete="name"
                placeholder="Alex K."
                :aria-invalid="!!errors.name"
                :aria-describedby="errors.name ? 'err-name' : undefined"
                @input="clearErr('name')"
              />
              <em v-if="errors.name" id="err-name" class="field__err">{{ errors.name }}</em>
            </label>

            <label class="field">
              <span>EMAIL *</span>
              <input
                id="inq-email"
                v-model="form.email"
                type="email"
                name="email"
                autocomplete="email"
                placeholder="you@shop.example"
                :aria-invalid="!!errors.email"
                :aria-describedby="errors.email ? 'err-email' : undefined"
                @input="clearErr('email')"
              />
              <em v-if="errors.email" id="err-email" class="field__err">{{ errors.email }}</em>
            </label>

            <label class="field">
              <span>CITY *</span>
              <input
                id="inq-city"
                v-model="form.city"
                type="text"
                name="city"
                autocomplete="address-level2"
                placeholder="Lisbon"
                :aria-invalid="!!errors.city"
                :aria-describedby="errors.city ? 'err-city' : undefined"
                @input="clearErr('city')"
              />
              <em v-if="errors.city" id="err-city" class="field__err">{{ errors.city }}</em>
            </label>

            <label class="field">
              <span>{{ spaceLabel }}</span>
              <input
                id="inq-space"
                v-model="form.space"
                type="text"
                name="space"
                placeholder="Warehouse 2, Cais Annex"
                :aria-invalid="!!errors.space"
                :aria-describedby="errors.space ? 'err-space' : undefined"
                @input="clearErr('space')"
              />
              <em v-if="errors.space" id="err-space" class="field__err">{{ errors.space }}</em>
            </label>

            <label v-if="form.type === 'host'" class="field">
              <span>PREFERRED DATE (OPTIONAL)</span>
              <input
                id="inq-date"
                v-model="form.date"
                type="date"
                name="date"
                :min="dateMin"
                :aria-invalid="!!errors.date"
                :aria-describedby="errors.date ? 'err-date' : undefined"
                @input="clearErr('date')"
              />
              <em v-if="errors.date" id="err-date" class="field__err">{{ errors.date }}</em>
            </label>
          </div>

          <label class="field field--full">
            <span>MESSAGE *</span>
            <textarea
              id="inq-message"
              v-model="form.message"
              name="message"
              rows="4"
              maxlength="600"
              placeholder="Space size, dates, how many tables you can fit, or the stock list you have in mind."
              :aria-invalid="!!errors.message"
              :aria-describedby="errors.message ? 'err-message' : undefined"
              @input="clearErr('message')"
            ></textarea>
            <span class="field__count">{{ form.message.length }} / 600</span>
            <em v-if="errors.message" id="err-message" class="field__err">{{ errors.message }}</em>
          </label>

          <div v-if="errorList.length" class="inq__alert" role="alert">
            <strong>{{ errorList.length }} field{{ errorList.length === 1 ? '' : 's' }} need a look:</strong>
            <span>{{ errorList.join(' · ') }}</span>
            <ul class="sr-only">
              <li v-for="(e, i) in errorList" :key="i">{{ e }}</li>
            </ul>
          </div>

          <div class="inq__actions">
            <button type="submit" class="btn btn--acid">SEND INQUIRY →</button>
            <button type="button" class="btn btn--ghost" @click="close">CANCEL</button>
          </div>
          <p class="inq__note">Demo form — nothing is sent or stored. The reference number is generated on this device.</p>
        </form>
      </div>

      <!-- SUCCESS STEP -->
      <div v-else class="inq__done">
        <span class="inq__stamp">LOGGED · DEMO</span>
        <h2 class="inq__title">YOU'RE ON THE LIST.</h2>
        <p class="inq__sub">
          Reference <strong class="inq__ref">{{ refNumber }}</strong> — quote it at the table or when you reply.
        </p>
        <dl class="inq__receipt">
          <div><dt>TYPE</dt><dd>{{ receipt.type }}</dd></div>
          <div><dt>NAME</dt><dd>{{ receipt.name }}</dd></div>
          <div><dt>CITY</dt><dd>{{ receipt.city }}</dd></div>
          <div v-if="receipt.space"><dt>SPACE / SHOP</dt><dd>{{ receipt.space }}</dd></div>
          <div v-if="receipt.date"><dt>DATE</dt><dd>{{ receipt.date }}</dd></div>
          <div><dt>REPLY TO</dt><dd>{{ receipt.email }}</dd></div>
          <div v-if="receipt.items && receipt.items.length"><dt>BAG</dt><dd>{{ receipt.items.join(' · ') }}</dd></div>
        </dl>
        <div class="inq__actions">
          <button type="button" class="btn btn--acid" @click="resetForm(true)">SEND ANOTHER INQUIRY</button>
          <button type="button" class="btn btn--ghost" @click="close">CLOSE</button>
        </div>
        <p class="inq__note">Nothing was sent or stored — demo only. In production this posts to your form endpoint.</p>
      </div>
    </div>
  </dialog>
</template>
