<script setup>
import { reactive, ref, computed, nextTick } from 'vue';
import { X, Copy, Check, FileText, ArrowUpRight, RotateCcw } from 'lucide-vue-next';
import { PERSON, RATES, BOOKING_TYPES, BOOKING_BUDGETS } from '../data/portfolio.js';
import { copyText } from '../lib/util.js';

const emit = defineEmits(['close', 'tearsheet', 'toast']);

const form = reactive({ name: '', email: '', project: '', budget: '', dates: '', message: '' });
const errors = reactive({ name: '', email: '', project: '', message: '' });
const receipt = ref(null);
const copied = ref(false);
const receiptEl = ref(null);
const copiedTimer = ref(null);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate() {
  errors.name = form.name.trim().length >= 2 ? '' : 'Please add your name.';
  errors.email = EMAIL_RE.test(form.email.trim()) ? '' : 'A valid email, so I can reply.';
  errors.project = form.project ? '' : 'Choose the kind of work.';
  errors.message = form.message.trim().length >= 12 ? '' : 'A line or two about the shoot helps.';
  return !errors.name && !errors.email && !errors.project && !errors.message;
}

function makeRef(name, email, project) {
  const s = `${name}|${email}|${project}|${Date.now()}`;
  let h = 5381;
  for (let i = 0; i < s.length; i += 1) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return `${PERSON.refPrefix}${1000 + (h % 9000)}`;
}

function briefText(r) {
  const lines = [
    `Booking reference: ${r.id}`,
    `Name: ${r.name}`,
    `Email: ${r.email}`,
    `Project: ${r.project}`,
    r.budget ? `Budget: ${r.budget}` : null,
    r.dates ? `Dates: ${r.dates}` : null,
    '',
    r.message,
    '',
    '— sent from the light-table desk',
  ].filter((l) => l !== null);
  return lines.join('\n');
}

const mailtoHref = computed(() => {
  if (!receipt.value) return '#';
  const subject = `Booking ${receipt.value.id} — ${receipt.value.project}`;
  return `mailto:${PERSON.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(briefText(receipt.value))}`;
});

async function onSubmit() {
  if (!validate()) {
    const first = errors.name ? 'f-name' : errors.email ? 'f-email' : errors.project ? 'f-project' : 'f-message';
    const el = document.getElementById(first);
    if (el) el.focus();
    return;
  }
  receipt.value = {
    id: makeRef(form.name.trim(), form.email.trim(), form.project),
    name: form.name.trim(),
    email: form.email.trim(),
    project: form.project,
    budget: form.budget,
    dates: form.dates.trim(),
    message: form.message.trim(),
  };
  await nextTick();
  if (receiptEl.value) receiptEl.value.focus({ preventScroll: false });
}

function reset() {
  receipt.value = null;
  form.name = '';
  form.email = '';
  form.project = '';
  form.budget = '';
  form.dates = '';
  form.message = '';
  Object.keys(errors).forEach((k) => { errors[k] = ''; });
}

async function onCopyEmail() {
  const ok = await copyText(PERSON.email);
  copied.value = ok;
  clearTimeout(copiedTimer.value);
  copiedTimer.value = setTimeout(() => { copied.value = false; }, 2200);
  emit('toast', ok ? `Copied ${PERSON.email}` : `Copy blocked — it is ${PERSON.email}`);
}

async function onCopyBrief() {
  if (!receipt.value) return;
  const ok = await copyText(briefText(receipt.value));
  emit('toast', ok ? `Copied brief ${receipt.value.id}` : 'Copy blocked in this browser');
}
</script>

<template>
  <aside class="panel booking-panel" role="region" aria-label="Booking and rates" data-panel="booking">
    <button type="button" class="panel-close panel-close--ink" aria-label="Close booking and rates" @click="emit('close')">
      <X :size="18" :stroke-width="2" aria-hidden="true" />
    </button>

    <template v-if="!receipt">
      <header class="panel-head">
        <p class="panel-meta panel-meta--ink">Booking &amp; rates · 2026</p>
        <h2 class="panel-title panel-title--ink">Reserve a day</h2>
        <p class="panel-lede panel-lede--ink">{{ PERSON.availability }} Replies within two working days.</p>
      </header>

      <div class="panel-scroll panel-scroll--ink">
        <ul class="rate-list" aria-label="Rates">
          <li v-for="r in RATES" :key="r.name" class="rate-row">
            <div class="rate-top">
              <span class="rate-name">{{ r.name }}</span>
              <span class="rate-price">{{ r.price }}</span>
            </div>
            <p class="rate-note">{{ r.note }}</p>
          </li>
        </ul>

        <div class="booking-actions">
          <button type="button" class="ink-btn" data-copy-email @click="onCopyEmail">
            <component :is="copied ? Check : Copy" :size="15" :stroke-width="2" aria-hidden="true" />
            {{ copied ? 'Copied' : 'Copy email' }}
          </button>
          <button type="button" class="ink-btn" data-open-tearsheet @click="emit('tearsheet')">
            <FileText :size="15" :stroke-width="1.9" aria-hidden="true" />
            Tearsheet CV
          </button>
        </div>
        <p class="booking-email">{{ PERSON.email }}</p>

        <form class="booking-form" novalidate data-booking-form @submit.prevent="onSubmit">
          <h3 class="form-title">Tell me about the work</h3>

          <div class="field">
            <label for="f-name">Name</label>
            <input
              id="f-name"
              v-model="form.name"
              type="text"
              name="name"
              autocomplete="name"
              placeholder="Camille’s next client"
              :aria-invalid="!!errors.name"
              :aria-describedby="errors.name ? 'e-name' : undefined"
              @input="errors.name = ''"
            />
            <p v-if="errors.name" id="e-name" class="field-err" role="alert" data-err="name">{{ errors.name }}</p>
          </div>

          <div class="field">
            <label for="f-email">Email</label>
            <input
              id="f-email"
              v-model="form.email"
              type="email"
              name="email"
              autocomplete="email"
              placeholder="you@studio.example"
              :aria-invalid="!!errors.email"
              :aria-describedby="errors.email ? 'e-email' : undefined"
              @input="errors.email = ''"
            />
            <p v-if="errors.email" id="e-email" class="field-err" role="alert" data-err="email">{{ errors.email }}</p>
          </div>

          <div class="field-row">
            <div class="field">
              <label for="f-project">Project</label>
              <select
                id="f-project"
                v-model="form.project"
                name="project"
                :aria-invalid="!!errors.project"
                :aria-describedby="errors.project ? 'e-project' : undefined"
                @change="errors.project = ''"
              >
                <option value="" disabled>Choose one</option>
                <option v-for="t in BOOKING_TYPES" :key="t" :value="t">{{ t }}</option>
              </select>
              <p v-if="errors.project" id="e-project" class="field-err" role="alert" data-err="project">{{ errors.project }}</p>
            </div>
            <div class="field">
              <label for="f-budget">Budget</label>
              <select id="f-budget" v-model="form.budget" name="budget">
                <option value="">Not sure yet</option>
                <option v-for="b in BOOKING_BUDGETS" :key="b" :value="b">{{ b }}</option>
              </select>
            </div>
          </div>

          <div class="field">
            <label for="f-dates">Dates or window</label>
            <input id="f-dates" v-model="form.dates" type="text" name="dates" placeholder="e.g. second week of February, two days" />
          </div>

          <div class="field">
            <label for="f-message">Brief</label>
            <textarea
              id="f-message"
              v-model="form.message"
              name="message"
              rows="3"
              placeholder="What are we photographing, where, and what will it be used for?"
              :aria-invalid="!!errors.message"
              :aria-describedby="errors.message ? 'e-message' : undefined"
              @input="errors.message = ''"
            />
            <p v-if="errors.message" id="e-message" class="field-err" role="alert" data-err="message">{{ errors.message }}</p>
          </div>

          <button type="submit" class="submit-btn" data-submit>Request the booking</button>
          <p class="form-legal">Nothing is sent from this desk — you get a reference and an email draft to send yourself.</p>
        </form>
      </div>
    </template>

    <div v-else ref="receiptEl" class="receipt" tabindex="-1" role="status" aria-live="polite" data-receipt>
      <p class="panel-meta panel-meta--ink">Booking reference</p>
      <p class="receipt-id" data-receipt-id>{{ receipt.id }}</p>
      <h2 class="panel-title panel-title--ink receipt-title">Saved to the desk</h2>
      <p class="panel-lede panel-lede--ink">Write it down, or open the email draft — everything below is already in it.</p>
      <dl class="receipt-list">
        <div><dt>Name</dt><dd>{{ receipt.name }}</dd></div>
        <div><dt>Email</dt><dd>{{ receipt.email }}</dd></div>
        <div><dt>Project</dt><dd>{{ receipt.project }}</dd></div>
        <div v-if="receipt.budget"><dt>Budget</dt><dd>{{ receipt.budget }}</dd></div>
        <div v-if="receipt.dates"><dt>Dates</dt><dd>{{ receipt.dates }}</dd></div>
        <div><dt>Brief</dt><dd>{{ receipt.message }}</dd></div>
      </dl>
      <div class="receipt-actions">
        <a class="submit-btn submit-btn--link" :href="mailtoHref" data-mailto>
          Open email draft
          <ArrowUpRight :size="16" :stroke-width="2.1" aria-hidden="true" />
        </a>
        <button type="button" class="ink-btn" data-copy-brief @click="onCopyBrief">
          <Copy :size="15" :stroke-width="1.9" aria-hidden="true" />
          Copy brief
        </button>
        <button type="button" class="ink-btn" data-write-another @click="reset">
          <RotateCcw :size="15" :stroke-width="1.9" aria-hidden="true" />
          Write another
        </button>
      </div>
    </div>
  </aside>
</template>
