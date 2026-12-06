/* Kestrel Press, specimens: the live type tester, the size waterfall and the
   kerning bench. */

const root = document.documentElement;
const familySelect = document.getElementById('family');
const cutSelect = document.getElementById('cut');
const sizeInput = document.getElementById('size');
const trackingInput = document.getElementById('tracking');
const leadingInput = document.getElementById('leading');
const sampleText = document.getElementById('sample-text');
const specimenText = document.querySelector('[data-specimen]');
const specimenStage = document.getElementById('specimen-stage');
const specCaption = document.querySelector('[data-spec-caption]');
const guidesInput = document.getElementById('guides');

const families = {
  grotesk: {
    name: 'Kestrel Grotesk',
    stack: '"Apfel Grotezk", sans-serif',
    cuts: [
      { label: 'Regular', weight: 400 },
      { label: 'Medium', weight: 500 },
      { label: 'Bold', weight: 700 },
    ],
  },
  siskin: {
    name: 'Siskin Variable',
    stack: '"Apfel Grotezk", sans-serif',
    cuts: [
      { label: 'Regular', weight: 400 },
      { label: 'Medium', weight: 500 },
    ],
  },
  quoin: {
    name: 'Quoin Display',
    stack: '"Apfel Grotezk", sans-serif',
    cuts: [
      { label: 'Bold', weight: 700 },
      { label: 'Black', weight: 900 },
    ],
  },
  mews: {
    name: 'Mews Poster',
    stack: '"Apfel Grotezk", sans-serif',
    cuts: [{ label: 'Black', weight: 900 }],
  },
  reglet: {
    name: 'Reglet Condensed',
    stack: '"Switzer", sans-serif',
    condensed: true,
    cuts: [
      { label: 'Regular', weight: 400 },
      { label: 'Medium', weight: 500 },
    ],
  },
  galley: {
    name: 'Galley Mono',
    stack: '"Commit Mono", monospace',
    cuts: [
      { label: 'Regular', weight: 400 },
      { label: 'Medium', weight: 500 },
    ],
  },
};

const state = {
  family: 'grotesk',
  weight: 400,
  cutLabel: 'Regular',
  size: window.innerWidth < 600 ? 40 : 64,
  tracking: 0,
  leading: 1.12,
  text: 'The quick brown fox jumps over the lazy dog',
};

function guardBench() {
  const benchStage = document.querySelector('.bench-stage');
  if (!benchStage) return;
  if (window.innerWidth > 960) {
    benchStage.classList.remove('is-tall');
    return;
  }
  const limit = window.innerHeight * 0.52;
  benchStage.classList.toggle('is-tall', benchStage.offsetHeight > limit);
}

function paintSpecimen() {
  const family = families[state.family];
  if (!family) return;
  root.style.setProperty('--spec-font', family.stack);
  root.style.setProperty('--spec-weight', String(state.weight));
  root.style.setProperty('--spec-size', `${state.size}px`);
  root.style.setProperty('--spec-tracking', `${(state.tracking / 1000).toFixed(4)}em`);
  root.style.setProperty('--spec-leading', String(state.leading));

  if (specimenText) {
    specimenText.textContent = state.text;
    specimenText.classList.toggle('is-condensed', Boolean(family.condensed));
  }
  if (specimenStage) {
    specimenStage.style.setProperty('--guide', `${Math.round(state.size * state.leading)}px`);
  }
  guardBench();
  if (specCaption) {
    specCaption.textContent = `${family.name} · ${state.cutLabel} · ${state.size} px · ${state.tracking}/1000 em · ${state.leading.toFixed(2)}`;
  }
  paintKernFont();
}

function buildCuts() {
  if (!cutSelect) return;
  const family = families[state.family];
  cutSelect.textContent = '';
  family.cuts.forEach((cut) => {
    const option = document.createElement('option');
    option.value = String(cut.weight);
    option.textContent = cut.label;
    cutSelect.appendChild(option);
  });
  const match = family.cuts.find((cut) => cut.weight === state.weight) || family.cuts[0];
  state.weight = match.weight;
  state.cutLabel = match.label;
  cutSelect.value = String(match.weight);
}

if (familySelect && specimenText) {
  familySelect.addEventListener('change', () => {
    const next = familySelect.value;
    if (!families[next]) return;
    state.family = next;
    state.weight = families[next].cuts[0].weight;
    buildCuts();
    paintSpecimen();
  });

  if (cutSelect) {
    cutSelect.addEventListener('change', () => {
      const weight = Number(cutSelect.value);
      const cut = families[state.family].cuts.find((item) => item.weight === weight);
      if (!cut) return;
      state.weight = cut.weight;
      state.cutLabel = cut.label;
      paintSpecimen();
    });
  }

  if (sizeInput) {
    sizeInput.addEventListener('input', () => {
      state.size = Number(sizeInput.value);
      const out = document.getElementById('size-out');
      if (out) out.textContent = `${state.size} px`;
      paintSpecimen();
    });
  }

  if (trackingInput) {
    trackingInput.addEventListener('input', () => {
      state.tracking = Number(trackingInput.value);
      const out = document.getElementById('tracking-out');
      if (out) out.textContent = `${state.tracking} /1000 em`;
      paintSpecimen();
    });
  }

  if (leadingInput) {
    leadingInput.addEventListener('input', () => {
      state.leading = Number(leadingInput.value) / 100;
      const out = document.getElementById('leading-out');
      if (out) out.textContent = state.leading.toFixed(2);
      paintSpecimen();
    });
  }

  if (sampleText) {
    sampleText.addEventListener('input', () => {
      state.text = sampleText.value || ' ';
      paintSpecimen();
    });
  }

  document.querySelectorAll('[data-sample]').forEach((button) => {
    button.addEventListener('click', () => {
      const kind = button.dataset.sample;
      let text = 'The quick brown fox jumps over the lazy dog';
      if (kind === 'alphabet') {
        text = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789 &£$€';
      }
      state.text = text;
      if (sampleText) sampleText.value = text;
      paintSpecimen();
    });
  });

  if (guidesInput && specimenStage) {
    guidesInput.addEventListener('change', () => {
      specimenStage.classList.toggle('has-guides', guidesInput.checked);
    });
  }

  buildCuts();
  if (sizeInput) {
    sizeInput.value = String(state.size);
    const sizeOut = document.getElementById('size-out');
    if (sizeOut) sizeOut.textContent = `${state.size} px`;
  }
  paintSpecimen();
  window.addEventListener('resize', guardBench);

  /* Open the tester on the family named by the URL hash. */
  const hash = window.location.hash.replace('#', '');
  const hashMap = {
    'kestrel-grotesk': 'grotesk',
    'siskin-variable': 'siskin',
    'quoin-display': 'quoin',
    'mews-poster': 'mews',
    'reglet-condensed': 'reglet',
    'galley-mono': 'galley',
  };
  const familyFromHash = hashMap[hash] || hash;
  if (familyFromHash && families[familyFromHash]) {
    state.family = familyFromHash;
    state.weight = families[familyFromHash].cuts[0].weight;
    if (familySelect) familySelect.value = familyFromHash;
    buildCuts();
    paintSpecimen();
  }
}
/* -------------------------------------------------------- kerning bench -- */
const kernDisplay = document.querySelector('[data-kern-display]');
const kernContext = document.querySelector('[data-kern-context]');
const kernSlider = document.getElementById('kern-slider');
const kernValue = document.querySelector('[data-kern-value]');
const kernButtons = Array.from(document.querySelectorAll('[data-pair]'));
const kernReset = document.querySelector('[data-kern-reset]');

const pairs = {
  AV: 'The gable reads AV at dusk.',
  To: 'To the last page, then back.',
  LY: 'LYON, set on the masthead.',
  'P.': 'P. G. Wodehouse, 1923.',
  Va: 'Vasa, a vaudeville turn.',
  Te: 'Tehran, ten to seven.',
  Wa: 'Waved through the last proof.',
  Yo: 'Yo, the proof is ready.',
};

let activePair = 'AV';
let kernValueNow = 0;

function paintKernFont() {
  const display = document.querySelector('[data-kern-display]');
  const context = document.querySelector('[data-kern-context]');
  if (!display) return;
  const family = families[state.family];
  display.style.fontFamily = family.stack;
  display.style.fontWeight = String(state.weight);
  const inline = context ? context.querySelector('.kern-inline') : null;
  if (inline) {
    inline.style.fontFamily = family.stack;
    inline.style.fontWeight = String(state.weight);
  }
}

function paintKern() {
  if (kernDisplay) kernDisplay.textContent = activePair;
  if (kernContext) {
    const sentence = pairs[activePair] || activePair;
    kernContext.innerHTML = sentence.replace(
      activePair,
      `<span class="kern-inline">${activePair}</span>`
    );
  }
  const em = `${(kernValueNow / 1000).toFixed(4)}em`;
  if (kernDisplay) kernDisplay.style.letterSpacing = em;
  const inline = kernContext ? kernContext.querySelector('.kern-inline') : null;
  if (inline) inline.style.letterSpacing = em;
  if (kernValue) kernValue.textContent = `${kernValueNow} /1000 em`;
  if (kernSlider) kernSlider.value = String(kernValueNow);
  paintKernFont();
}

if (kernDisplay && kernButtons.length) {
  kernButtons.forEach((button) => {
    button.addEventListener('click', () => {
      activePair = button.dataset.pair;
      kernButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      kernValueNow = 0;
      paintKern();
    });
  });

  if (kernSlider) {
    kernSlider.addEventListener('input', () => {
      kernValueNow = Number(kernSlider.value);
      paintKern();
    });
  }

  if (kernReset) {
    kernReset.addEventListener('click', () => {
      kernValueNow = 0;
      paintKern();
    });
  }

  paintKern();
}
