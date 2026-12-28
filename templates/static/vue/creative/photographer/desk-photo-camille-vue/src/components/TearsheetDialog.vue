<script setup>
import { ref, watch, nextTick } from 'vue';
import { X, Printer } from 'lucide-vue-next';
import { CV, PERSON } from '../data/portfolio.js';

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
      dlg.value.querySelector('.cv-close')?.focus();
    } else if (!v && dlg.value.open) {
      dlg.value.close();
    }
  },
);

function close() {
  if (dlg.value && dlg.value.open) dlg.value.close();
  else emit('close');
}

function onBackdrop(e) {
  if (e.target === dlg.value) close();
}

function doPrint() {
  try { window.print(); } catch (e) { /* noop */ }
}
</script>

<template>
  <dialog ref="dlg" class="cv-dialog" aria-labelledby="cv-title" data-cv-dialog @close="emit('close')" @click="onBackdrop">
    <article v-if="open" class="cv-sheet">
      <header class="cv-head">
        <div>
          <h2 id="cv-title" class="cv-name">{{ CV.headline }}</h2>
          <p class="cv-sub">{{ CV.sub }}</p>
          <p class="cv-contact">{{ CV.contact }}</p>
        </div>
        <div class="cv-tools">
          <button type="button" class="cv-print" data-cv-print @click="doPrint">
            <Printer :size="15" :stroke-width="1.9" aria-hidden="true" />
            Print
          </button>
          <button type="button" class="cv-close" aria-label="Close tearsheet CV" data-cv-close @click="close">
            <X :size="18" :stroke-width="2" aria-hidden="true" />
          </button>
        </div>
      </header>

      <section class="cv-section">
        <h3 class="cv-label">practice</h3>
        <dl class="cv-rows">
          <div v-for="r in CV.rows" :key="r[0]">
            <dt>{{ r[0] }}</dt>
            <dd>{{ r[1] }}</dd>
          </div>
        </dl>
      </section>

      <div class="cv-cols">
        <section class="cv-section">
          <h3 class="cv-label">selected clients</h3>
          <ul class="cv-list">
            <li v-for="c in CV.clients" :key="c">{{ c }}</li>
          </ul>
        </section>
        <section class="cv-section">
          <h3 class="cv-label">solo exhibitions</h3>
          <ul class="cv-list">
            <li v-for="e in CV.exhibitions" :key="e">{{ e }}</li>
          </ul>
          <h3 class="cv-label cv-label--second">group</h3>
          <ul class="cv-list">
            <li v-for="e in CV.group" :key="e">{{ e }}</li>
          </ul>
        </section>
      </div>

      <section class="cv-section">
        <h3 class="cv-label">press</h3>
        <ul class="cv-list cv-list--press">
          <li v-for="p in CV.press" :key="p">{{ p }}</li>
        </ul>
      </section>

      <section class="cv-section">
        <h3 class="cv-label">teaching</h3>
        <ul class="cv-list">
          <li v-for="t in CV.teaching" :key="t">{{ t }}</li>
        </ul>
      </section>

      <footer class="cv-foot">
        <span>{{ PERSON.name }} — tearsheet CV</span>
        <span>{{ PERSON.email }}</span>
      </footer>
    </article>
  </dialog>
</template>
