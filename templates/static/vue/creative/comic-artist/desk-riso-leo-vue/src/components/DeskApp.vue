<script setup>
import { ref, reactive, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { DeskStage } from '../lib/stage.js';
import { fontsReady } from '../lib/util.js';
import { PERSON, PLATES, DRUMS } from '../data/riso.js';
import Chrome from './Chrome.vue';
import InkDock from './InkDock.vue';
import PressPanel from './PressPanel.vue';
import ZineSpread from './ZineSpread.vue';
import OrderPanel from './OrderPanel.vue';
import DossierDialog from './DossierDialog.vue';
import PriceListDialog from './PriceListDialog.vue';

const emit = defineEmits(['fail']);

const canvasRef = ref(null);
const dockReady = ref(false);
const zineHostRef = ref(null);
const stageRef = ref(null);

const state = reactive({
  view: 'desk',
  light: 'day',
  plateIndex: 0,
  layers: { pink: true, blue: true, yellow: true },
  misreg: 2,
  hover: null,
  overlayReady: false,
  reduced: false,
  portrait: false,
});
const ready = ref(false);
const dossierOpen = ref(false);
const dossierIndex = ref(0);
const priceOpen = ref(false);
const toast = ref(null);
const toastTimer = ref(null);
const coarse = ref(false);
const narrow = ref(false);
const short = ref(false);
let narrowMq = null;

const dialogOpen = computed(() => dossierOpen.value || priceOpen.value);
const current = computed(() => PLATES[state.plateIndex] || PLATES[0]);

function showToast(msg) {
  toast.value = { msg, id: Date.now() };
  clearTimeout(toastTimer.value);
  toastTimer.value = setTimeout(() => { toast.value = null; }, 3200);
}

function openDossier(i) {
  const n = PLATES.length;
  dossierIndex.value = ((i % n) + n) % n;
  dossierOpen.value = true;
  if (stageRef.value) stageRef.value.setPlate(dossierIndex.value, { flip: false, emitNow: true });
}

function onDossierChange(i) {
  dossierIndex.value = i;
  if (stageRef.value) stageRef.value.setPlate(i, { flip: false, emitNow: true });
}

function onLayer(i) {
  const st = stageRef.value;
  if (!st) return;
  const on = st.toggleLayer(i);
  const left = ['pink', 'blue', 'yellow'].filter((k) => st.state.layers[k]).length;
  showToast(on ? `${DRUMS[i].short} drum on — ${left} inks on this pass` : `${DRUMS[i].short} drum off — ${left} inks on this pass`);
}

function onMisreg(v) {
  const st = stageRef.value;
  if (st) st.setMisreg(v);
}

function onShortcut(key) {
  const st = stageRef.value;
  if (!st) return;
  if (key === 'prints') {
    openDossier(state.plateIndex);
  } else if (key === 'press') {
    st.go(state.view === 'press' ? 'desk' : 'press');
  } else if (key === 'zines') {
    st.go(state.view === 'zines' ? 'desk' : 'zines');
  } else if (key === 'order') {
    st.go(state.view === 'order' ? 'desk' : 'order');
  } else if (key === 'ink') {
    st.toggleLight();
  }
}

function onBack() {
  if (stageRef.value) stageRef.value.back();
}

function computeNarrow() {
  narrow.value = (narrowMq && narrowMq.matches) || window.innerWidth / window.innerHeight < 0.82;
  short.value = window.innerHeight < 470;
}

onMounted(async () => {
  coarse.value = window.matchMedia('(pointer: coarse)').matches;
  narrowMq = window.matchMedia('(max-width: 760px)');
  narrowMq.addEventListener('change', computeNarrow);
  window.addEventListener('resize', computeNarrow);
  computeNarrow();

  try {
    await fontsReady();
    const stage = new DeskStage(canvasRef.value, { onChange: (snap) => Object.assign(state, snap) });
    stage.onOpenDossier = (i) => openDossier(i);
    stage.onToast = (msg) => showToast(msg);
    stage.onLight = (mode) => showToast(mode === 'neon' ? 'Blacklight proofing — fluorescent inks up' : 'Studio daylight');
    stageRef.value = stage;
    await stage.init();
    if (!stageRef.value) {
      stage.dispose();
      return;
    }
    stage.attachOverlay(zineHostRef.value);
    stage.emit(true);
    ready.value = true;
    await nextTick();
    stage.attachDock(document.querySelector('[data-ink-dock]'));
    stage.onDockPlaced = () => { dockReady.value = true; };
    window.__desk = {
      stage,
      get: () => stage.debug(),
      print: () => stage.screenOfPrint(),
      tab: (i) => stage.screenOfTab(i),
      drum: (i) => stage.screenOfDrum(i),
      inkSwitch: () => stage.screenOfSwitch(),
      press: () => stage.screenOfPress(),
      zines: () => stage.screenOfZines(),
      order: () => stage.screenOfOrder(),
      printBox: () => stage.printBox(),
      openDossier,
      closeDossier: () => { dossierOpen.value = false; },
      openPrice: () => { priceOpen.value = true; },
      go: (v) => stage.go(v),
      back: () => stage.back(),
      toggleLight: () => stage.toggleLight(),
      setPlate: (i) => stage.setPlate(i, { flip: true, source: 'api' }),
      stepPlate: (d) => stage.stepPlate(d),
      toggleLayer: (i) => stage.toggleLayer(i),
      setLayer: (k, on) => stage.setLayer(k, on),
      setMisreg: (v) => stage.setMisreg(v),
    };
  } catch (err) {
    console.warn('Studio stage unavailable — showing the print fallback:', err && err.message ? err.message : err);
    emit('fail');
  }
});

onBeforeUnmount(() => {
  clearTimeout(toastTimer.value);
  if (narrowMq) narrowMq.removeEventListener('change', computeNarrow);
  window.removeEventListener('resize', computeNarrow);
  const st = stageRef.value;
  stageRef.value = null;
  if (st) st.dispose();
});

watch(
  () => state.view,
  (v) => {
    if (v !== 'desk' && dossierOpen.value) dossierOpen.value = false;
  },
);
</script>

<template>
  <div class="desk-app" :data-ready="ready ? '1' : '0'" :data-view="state.view" :data-light="state.light">
    <canvas
      ref="canvasRef"
      class="desk-canvas"
      role="img"
      aria-label="Interactive top-down 3D risograph studio desk: a glowing registration lightbox holding a layered print stack of six comic plates, three ink drums, an ink drum switch, a squeegee, ink roller and dip pens, a stapled zine rack and a stamped order slip. A text version follows for screen readers."
    />

    <div class="neon-vignette" :class="{ 'is-on': state.light === 'neon' }" aria-hidden="true" />

    <!-- zine spread projected over the open zine -->
    <div
      ref="zineHostRef"
      class="zine-host"
      :class="{ 'is-on': state.view === 'zines' && state.overlayReady }"
      :inert="!(state.view === 'zines' && state.overlayReady) || undefined"
    >
      <ZineSpread v-if="ready" @price="priceOpen = true" />
    </div>

    <PressPanel v-if="ready && state.view === 'press'" @close="onBack" />
    <OrderPanel v-if="ready && state.view === 'order'" @close="onBack" @price="priceOpen = true" @toast="showToast" />

    <InkDock
      v-if="ready"
      :class="{ 'is-off': state.view !== 'desk' || dialogOpen, 'is-placed': dockReady }"
      :inert="state.view !== 'desk' || dialogOpen || undefined"
      :layers="state.layers"
      :misreg="state.misreg"
      :light="state.light"
      :coarse="coarse"
      @layer="onLayer"
      @misreg="onMisreg"
    />

    <Chrome
      :state="state"
      :coarse="coarse"
      :narrow="narrow || short"
      :short="short"
      :dialog-open="dialogOpen"
      :toast="toast"
      @shortcut="onShortcut"
      @back="onBack"
    />

    <DossierDialog
      :open="dossierOpen"
      :index="dossierIndex"
      :layers="state.layers"
      :misreg="state.misreg"
      :light="state.light"
      @close="dossierOpen = false"
      @change="onDossierChange"
    />
    <PriceListDialog :open="priceOpen" @close="priceOpen = false" />

    <!-- semantic outline for assistive tech; the full styled fallback renders when WebGL is off -->
    <div class="sr-only" data-sr-summary>
      <h1>{{ PERSON.name }} — {{ PERSON.role }}</h1>
      <p>{{ PERSON.shortBio }}</p>
      <p>{{ PERSON.studio }} · {{ PERSON.email }}</p>
      <h2>Six plates on the lightbox</h2>
      <ul>
        <li v-for="p in PLATES" :key="p.id">
          {{ p.n }} — {{ p.title }}. {{ p.gsm }} gsm {{ p.paper }}, {{ p.size }}, {{ p.run }}, {{ p.binding }}. Ink layers — Pink: {{ p.layers.pink }}; Blue: {{ p.layers.blue }}; Yellow: {{ p.layers.yellow }}. {{ p.story }} {{ p.note }}
        </li>
      </ul>
      <p>Use the Prints, Press, Zines and Order buttons, the Ink button (or the I key) to switch between daylight and blacklight proofing, the ink dock to toggle the pink, blue and yellow drums and drag the misregistration drift, arrow keys or the mouse wheel over the lightbox to change plate, and click the print to open its Edition Dossier.</p>
    </div>
  </div>
</template>
