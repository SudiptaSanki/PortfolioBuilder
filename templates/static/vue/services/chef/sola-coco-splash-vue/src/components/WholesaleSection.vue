<script setup>
import { reactive, ref, computed, watch, nextTick } from 'vue'
import { Check, Copy, Mail } from 'lucide-vue-next'
import {
  CONTACT_EMAIL,
  BUYER_TYPES,
  ORDER_FLAVORS,
  ORDER_PACKS,
  FLAVOR_BY_ID,
} from '../data/catalog.js'

const props = defineProps({
  flavor: { type: String, default: 'raw' },
  preset: { type: Object, default: () => ({ pack: '', flavor: '', buyer: '', nonce: 0 }) },
})

const form = reactive({
  name: '',
  email: '',
  buyer: '',
  flavor: props.flavor in FLAVOR_BY_ID ? props.flavor : 'raw',
  pack: '',
  notes: '',
})
const errors = reactive({ name: '', email: '', buyer: '', flavor: '', pack: '', notes: '' })
const submitted = ref(false)
const confirmation = ref(null)
const copied = ref(false)
const copyMessage = ref('')
const flavorTouched = ref(false)
const confirmTitle = ref(null)
let copyTimer = null

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function labelOf(list, value) {
  const hit = list.find((x) => x.value === value)
  return hit ? hit.label : ''
}

function check(field) {
  const v = (form[field] || '').trim()
  switch (field) {
    case 'name':
      if (!v) return 'Tell us who to ask for.'
      if (v.length < 2) return 'That name looks a little short.'
      return ''
    case 'email':
      if (!v) return 'We need an email address to send the quote to.'
      if (!EMAIL_RE.test(v)) return 'That email doesn’t look right — check for a typo.'
      return ''
    case 'buyer':
      return v ? '' : 'Choose who you’re buying for.'
    case 'flavor':
      return v ? '' : 'Pick a flavor, or a mixed case.'
    case 'pack':
      return v ? '' : 'Pick a pack size.'
    case 'notes':
      return v.length > 500 ? 'Keep notes under 500 characters.' : ''
    default:
      return ''
  }
}

function validateField(field) {
  errors[field] = check(field)
  return !errors[field]
}

function revalidate(field) {
  if (submitted.value && errors[field]) validateField(field)
}

// Blur only flags a field the visitor has actually filled (or after a submit
// attempt), so tabbing past empty fields never throws up an error or nudges
// the layout under the pointer.
function blurField(field) {
  if (submitted.value || (form[field] || '').trim()) validateField(field)
}

const FIELD_ORDER = ['name', 'email', 'buyer', 'flavor', 'pack', 'notes']
const FIELD_IDS = { name: 'wf-name', email: 'wf-email', buyer: 'wf-buyer', flavor: 'wf-flavor', pack: 'wf-pack', notes: 'wf-notes' }

function onSubmit() {
  submitted.value = true
  let firstBad = ''
  for (const f of FIELD_ORDER) {
    const ok = validateField(f)
    if (!ok && !firstBad) firstBad = f
  }
  if (firstBad) {
    const el = document.getElementById(FIELD_IDS[firstBad])
    if (el) el.focus()
    return
  }
  const digits = String(Math.floor(1000 + Math.random() * 9000))
  confirmation.value = {
    ref: `SC-26-${digits}`,
    name: form.name.trim(),
    email: form.email.trim(),
    buyerLabel: labelOf(BUYER_TYPES, form.buyer),
    flavorLabel: labelOf(ORDER_FLAVORS, form.flavor),
    packLabel: labelOf(ORDER_PACKS, form.pack),
    notes: form.notes.trim(),
  }
  copied.value = false
  copyMessage.value = ''
  nextTick(() => {
    if (confirmTitle.value) confirmTitle.value.focus({ preventScroll: true })
  })
}

function draftText() {
  const c = confirmation.value
  if (!c) return ''
  const lines = [
    'Hello Sola Coco,',
    '',
    `Reference: ${c.ref}`,
    `Name: ${c.name}`,
    `Email: ${c.email}`,
    `Buying as: ${c.buyerLabel}`,
    `Flavor: ${c.flavorLabel}`,
    `Pack: ${c.packLabel}`,
  ]
  if (c.notes) lines.push(`Notes: ${c.notes}`)
  lines.push('', 'Please confirm pricing and a chilled delivery slot.', '', c.name)
  return lines.join('\n')
}

const mailtoHref = computed(() => {
  const c = confirmation.value
  if (!c) return '#'
  const subject = `Sola Coco order ${c.ref} — ${c.packLabel}`
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(draftText())}`
})

async function copyEmail() {
  const text = draftText()
  let ok = false
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text)
      ok = true
    }
  } catch (err) {
    ok = false
  }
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
    } catch (err) {
      ok = false
    }
  }
  copied.value = ok
  copyMessage.value = ok ? 'Email draft copied to your clipboard.' : 'Copy was blocked — use the email draft button instead.'
  if (copyTimer) clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    copied.value = false
  }, 2600)
}

function reset() {
  confirmation.value = null
  submitted.value = false
  copied.value = false
  copyMessage.value = ''
  form.name = ''
  form.email = ''
  form.buyer = ''
  form.flavor = props.flavor in FLAVOR_BY_ID ? props.flavor : 'raw'
  form.pack = ''
  form.notes = ''
  flavorTouched.value = false
  for (const k of Object.keys(errors)) errors[k] = ''
  nextTick(() => {
    const el = document.getElementById('wf-name')
    if (el) el.focus()
  })
}

// Keep the form's flavor in step with the hero while the visitor has not picked one by hand.
watch(
  () => props.flavor,
  (id) => {
    if (!flavorTouched.value && !confirmation.value) form.flavor = id
  }
)

// Prefill from the Pack selector or the nutrition sheet's order button.
watch(
  () => props.preset.nonce,
  () => {
    const p = props.preset
    if (confirmation.value) return
    if (p.pack) {
      form.pack = p.pack
      errors.pack = ''
    }
    if (p.flavor) {
      form.flavor = p.flavor
      flavorTouched.value = false
      errors.flavor = ''
    }
    if (p.buyer) {
      form.buyer = p.buyer
      errors.buyer = ''
    }
    nextTick(() => {
      const el = document.getElementById('wf-name')
      if (el) el.focus({ preventScroll: true })
    })
  }
)
</script>

<template>
  <section id="wholesale" class="section wholesale" aria-labelledby="wholesale-title">
    <div class="wrap">
      <div class="wholesale__grid">
        <div class="wholesale__intro reveal">
          <h2 id="wholesale-title" class="section-title">Stock it, or just try it.</h2>
          <p class="section-lede">
            Cafés, studios, gyms and hotels get a free three-can sample before they commit. Home orders are welcome
            too — same form, same reply.
          </p>

          <ol class="wholesale__steps">
            <li class="wholesale__step">
              <span class="wholesale__step-num" aria-hidden="true">1</span>
              <div>
                <h3 class="wholesale__step-title">Send the form</h3>
                <p class="wholesale__step-text">Name, email and a rough idea of what you need. It takes under a minute.</p>
              </div>
            </li>
            <li class="wholesale__step">
              <span class="wholesale__step-num" aria-hidden="true">2</span>
              <div>
                <h3 class="wholesale__step-title">We reply within one working day</h3>
                <p class="wholesale__step-text">Pricing, case sizes and the next chilled delivery slot for your area.</p>
              </div>
            </li>
            <li class="wholesale__step">
              <span class="wholesale__step-num" aria-hidden="true">3</span>
              <div>
                <h3 class="wholesale__step-title">Try a three-can sample</h3>
                <p class="wholesale__step-text">Cafés and studios get one on the house before committing to a case.</p>
              </div>
            </li>
          </ol>

          <p class="wholesale__mail">
            <Mail :size="17" :stroke-width="1.8" aria-hidden="true" />
            Prefer email? <a :href="`mailto:${CONTACT_EMAIL}`" class="link-quiet">{{ CONTACT_EMAIL }}</a>
          </p>
        </div>

        <div class="wholesale__card reveal">
          <form v-if="!confirmation" class="cform" novalidate @submit.prevent="onSubmit">
            <div class="cform__head">
              <h3 class="cform__title">Sample or order inquiry</h3>
              <p class="cform__sub">No payment now. We reply by email with pricing and a delivery slot.</p>
            </div>

            <div class="field">
              <label class="field__label" for="wf-name">Name</label>
              <input
                id="wf-name"
                v-model="form.name"
                class="field__input"
                type="text"
                name="name"
                autocomplete="name"
                placeholder="Asha Menon"
                :aria-invalid="errors.name ? 'true' : undefined"
                :aria-describedby="errors.name ? 'wf-name-err' : undefined"
                @blur="blurField('name')"
                @input="revalidate('name')"
              />
              <p v-if="errors.name" id="wf-name-err" class="field__err" role="alert">{{ errors.name }}</p>
            </div>

            <div class="field">
              <label class="field__label" for="wf-email">Email</label>
              <input
                id="wf-email"
                v-model="form.email"
                class="field__input"
                type="email"
                name="email"
                autocomplete="email"
                inputmode="email"
                placeholder="asha@yourcafe.example"
                :aria-invalid="errors.email ? 'true' : undefined"
                :aria-describedby="errors.email ? 'wf-email-err' : undefined"
                @blur="blurField('email')"
                @input="revalidate('email')"
              />
              <p v-if="errors.email" id="wf-email-err" class="field__err" role="alert">{{ errors.email }}</p>
            </div>

            <div class="cform__row">
              <div class="field">
                <label class="field__label" for="wf-buyer">Buying as</label>
                <select
                  id="wf-buyer"
                  v-model="form.buyer"
                  class="field__input field__select"
                  name="buyer"
                  :aria-invalid="errors.buyer ? 'true' : undefined"
                  :aria-describedby="errors.buyer ? 'wf-buyer-err' : undefined"
                  @blur="blurField('buyer')"
                  @change="revalidate('buyer')"
                >
                  <option value="" disabled>Choose one</option>
                  <option v-for="b in BUYER_TYPES" :key="b.value" :value="b.value">{{ b.label }}</option>
                </select>
                <p v-if="errors.buyer" id="wf-buyer-err" class="field__err" role="alert">{{ errors.buyer }}</p>
              </div>

              <div class="field">
                <label class="field__label" for="wf-flavor">Flavor</label>
                <select
                  id="wf-flavor"
                  v-model="form.flavor"
                  class="field__input field__select"
                  name="flavor"
                  :aria-invalid="errors.flavor ? 'true' : undefined"
                  :aria-describedby="errors.flavor ? 'wf-flavor-err' : undefined"
                  @change="flavorTouched = true"
                >
                  <option v-for="f in ORDER_FLAVORS" :key="f.value" :value="f.value">{{ f.label }}</option>
                </select>
                <p v-if="errors.flavor" id="wf-flavor-err" class="field__err" role="alert">{{ errors.flavor }}</p>
              </div>
            </div>

            <div class="field">
              <label class="field__label" for="wf-pack">Pack</label>
              <select
                id="wf-pack"
                v-model="form.pack"
                class="field__input field__select"
                name="pack"
                :aria-invalid="errors.pack ? 'true' : undefined"
                :aria-describedby="errors.pack ? 'wf-pack-err' : undefined"
                @blur="blurField('pack')"
                @change="revalidate('pack')"
              >
                <option value="" disabled>Choose a pack</option>
                <option v-for="p in ORDER_PACKS" :key="p.value" :value="p.value">{{ p.label }}</option>
              </select>
              <p v-if="errors.pack" id="wf-pack-err" class="field__err" role="alert">{{ errors.pack }}</p>
            </div>

            <div class="field">
              <label class="field__label" for="wf-notes">Notes <span class="field__optional">(optional)</span></label>
              <textarea
                id="wf-notes"
                v-model="form.notes"
                class="field__input field__textarea"
                name="notes"
                rows="3"
                maxlength="500"
                placeholder="Chilled delivery for a 40-seat café in Bandra, twice a week."
                :aria-describedby="'wf-notes-hint'"
              ></textarea>
              <p id="wf-notes-hint" class="field__hint">{{ form.notes.length }} / 500</p>
            </div>

            <button type="submit" class="btn btn--primary cform__submit">Send inquiry</button>
          </form>

          <div v-else class="confirm">
            <div class="confirm__badge" aria-hidden="true">
              <Check :size="22" :stroke-width="2.4" />
            </div>
            <h3 ref="confirmTitle" class="confirm__title" tabindex="-1">Inquiry received</h3>
            <p class="confirm__lede">
              Thanks, {{ confirmation.name }}. Keep this reference — we’ll quote against it when we reply by email.
            </p>

            <p class="confirm__ref">
              <span class="confirm__ref-label">Reference</span>
              <strong class="confirm__ref-code" data-ref>{{ confirmation.ref }}</strong>
            </p>

            <dl class="confirm__summary">
              <div>
                <dt>Buying as</dt>
                <dd>{{ confirmation.buyerLabel }}</dd>
              </div>
              <div>
                <dt>Flavor</dt>
                <dd>{{ confirmation.flavorLabel }}</dd>
              </div>
              <div>
                <dt>Pack</dt>
                <dd>{{ confirmation.packLabel }}</dd>
              </div>
              <div>
                <dt>Reply to</dt>
                <dd>{{ confirmation.email }}</dd>
              </div>
              <div v-if="confirmation.notes">
                <dt>Notes</dt>
                <dd>{{ confirmation.notes }}</dd>
              </div>
            </dl>

            <div class="confirm__actions">
              <a class="btn btn--primary confirm__mail" :href="mailtoHref">
                <Mail :size="17" :stroke-width="1.9" aria-hidden="true" />
                Open email draft
              </a>
              <button type="button" class="btn btn--ghost confirm__copy" @click="copyEmail">
                <component :is="copied ? Check : Copy" :size="17" :stroke-width="1.9" aria-hidden="true" />
                {{ copied ? 'Copied' : 'Copy email' }}
              </button>
            </div>
            <p class="confirm__status" aria-live="polite">{{ copyMessage }}</p>

            <button type="button" class="link-quiet confirm__reset" @click="reset">Start another inquiry</button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
