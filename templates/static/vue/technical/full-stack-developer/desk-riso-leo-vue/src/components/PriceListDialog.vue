<script setup>
import { ref, watch, nextTick } from 'vue';
import { X, Printer } from 'lucide-vue-next';
import { PRICES, PERSON } from '../data/riso.js';

const props = defineProps({
  open: { type: Boolean, default: false },
});
const emit = defineEmits(['close']);

const dlg = ref(null);

watch(
  () => props.open,
  async (v) => {
    await nextTick();
    if (!dlg.value) return;
    if (v && !dlg.value.open) {
      dlg.value.showModal();
      dlg.value.querySelector('.price-close')?.focus();
    } else if (!v && dlg.value.open) {
      dlg.value.close();
    }
  },
);

function close() {
  if (dlg.value && dlg.value.open) dlg.value.close();
  emit('close');
}
function onDialogClose() {
  if (dlg.value && !dlg.value.open) emit('close');
}
function onBackdrop(e) {
  if (e.target === dlg.value) close();
}
function doPrint() {
  try { window.print(); } catch (e) { /* noop */ }
}
</script>

<template>
  <dialog ref="dlg" class="price-dialog" aria-labelledby="price-title" data-price-dialog @close="onDialogClose" @cancel="onDialogClose" @click="onBackdrop">
    <article v-if="open" class="price-sheet">
      <header class="price-head">
        <div>
          <p class="price-kicker">Vance Press · edition sheet</p>
          <h2 id="price-title" class="price-name">{{ PRICES.headline }}</h2>
          <p class="price-sub">{{ PRICES.sub }}</p>
          <p class="price-contact">{{ PRICES.contact }}</p>
        </div>
        <div class="price-tools">
          <button type="button" class="price-print" data-price-print @click="doPrint">
            <Printer :size="15" :stroke-width="1.9" aria-hidden="true" />
            Print
          </button>
          <button type="button" class="price-close" aria-label="Close edition price list" data-price-close @click="close">
            <X :size="18" :stroke-width="2" aria-hidden="true" />
          </button>
        </div>
      </header>

      <ul class="price-rows">
        <li v-for="(it, i) in PRICES.items" :key="it.name" class="price-row">
          <span class="price-no" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
          <span class="price-what">
            <span class="price-item">{{ it.name }}</span>
            <span class="price-note">{{ it.note }}</span>
          </span>
          <span class="price-tag">{{ it.price }}</span>
        </li>
      </ul>

      <section class="price-notes">
        <h3 class="price-label">Small print that is really quite large</h3>
        <ul>
          <li v-for="n in PRICES.notes" :key="n">{{ n }}</li>
        </ul>
      </section>

      <footer class="price-foot">
        <span>{{ PERSON.name }} — {{ PERSON.role }}</span>
        <span>{{ PERSON.studio }} · {{ PERSON.email }}</span>
      </footer>
    </article>
  </dialog>
</template>
