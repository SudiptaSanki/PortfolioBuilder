<script>
  import { onMount } from 'svelte';
  import { DeskStage } from '../lib/stage.js';
  import { fontsReady } from '../lib/util.js';
  import { PERSON, CALIBRES } from '../data/portfolio.js';
  import Chrome from './Chrome.svelte';
  import CalibreSheet from './CalibreSheet.svelte';
  import CraftPanel from './CraftPanel.svelte';
  import LedgerSheet from './LedgerSheet.svelte';
  import ServicePanel from './ServicePanel.svelte';
  import CalibreDialog from './CalibreDialog.svelte';
  import GuideDialog from './GuideDialog.svelte';

  let { onFail } = $props();

  let canvasEl = $state(null);
  let calibreHostEl = $state(null);
  let ledgerHostEl = $state(null);
  let stage = null;
  let ready = $state(false);

  let view = $state('desk');
  let calibre = $state(0);
  let lamp = $state('day');
  let hover = $state(null);
  let overlayReady = $state(false);
  let reduced = $state(false);
  let portrait = $state(false);

  let calOpen = $state(false);
  let calIdx = $state(0);
  let guideOpen = $state(false);
  let toast = $state(null);
  let toastTimer = null;
  let coarse = $state(false);
  let narrow = $state(false);
  let short = $state(false);
  let narrowMq = null;

  const dialogOpen = $derived(calOpen || guideOpen);

  function showToast(msg) {
    toast = { msg, id: Date.now() };
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast = null; }, 3200);
  }

  function openCalibre(i) {
    const n = CALIBRES.length;
    calIdx = ((i % n) + n) % n;
    calOpen = true;
  }

  function selectCalibre(i) {
    const n = CALIBRES.length;
    const idx = ((i % n) + n) % n;
    calIdx = idx;
    if (stage) stage.setCalibre(idx, { silent: true });
  }

  function onCalibreChange(i) {
    calIdx = i;
    if (stage) stage.setCalibre(i, { silent: true });
  }

  function onShortcut(key) {
    if (!stage) return;
    if (key === 'calibres') stage.go(view === 'calibre' ? 'desk' : 'calibre');
    else if (key === 'craft') stage.go(view === 'craft' ? 'desk' : 'craft');
    else if (key === 'ledger') stage.go(view === 'ledger' ? 'desk' : 'ledger');
    else if (key === 'service') stage.go(view === 'service' ? 'desk' : 'service');
  }

  function onBack() {
    if (stage) stage.back();
  }

  function onLamp() {
    if (stage) stage.toggleLamp();
  }

  function computeNarrow() {
    narrow = (narrowMq && narrowMq.matches) || window.innerWidth / window.innerHeight < 0.82;
    short = window.innerHeight < 470;
  }

  onMount(() => {
    let disposed = false;
    coarse = window.matchMedia('(pointer: coarse)').matches;
    narrowMq = window.matchMedia('(max-width: 760px)');
    narrowMq.addEventListener('change', computeNarrow);
    window.addEventListener('resize', computeNarrow);
    computeNarrow();

    (async () => {
      try {
        await fontsReady();
        if (disposed) return;
        const st = new DeskStage(canvasEl, {
          onChange: (snap) => {
            view = snap.view;
            calibre = snap.calibre;
            lamp = snap.lamp;
            hover = snap.hover;
            overlayReady = snap.overlayReady;
            reduced = snap.reduced;
            portrait = snap.portrait;
          },
        });
        st.onOpenCalibre = (i) => openCalibre(i);
        st.onToast = (msg) => showToast(msg);
        st.onCalibre = (idx) => {
          calibre = idx;
          showToast(`Calibre ${CALIBRES[idx].n} · ${CALIBRES[idx].model}`);
        };
        st.onLamp = (mode) =>
          showToast(
            mode === 'warm'
              ? 'Bench lamp · warm loupe spotlight'
              : 'Bench lamp · crisp daylight',
          );
        stage = st;
        await st.init();
        if (disposed || stage !== st) {
          st.dispose();
          return;
        }
        st.attachOverlay({ calibreEl: calibreHostEl, ledgerEl: ledgerHostEl });
        st.emit(true);
        window.__desk = {
          stage: st,
          get: () => st.debug(),
          movement: () => st.screenOfMovement(),
          gear: () => st.screenOfGear(),
          inspect: () => st.screenOfInspect(),
          lamp: () => st.screenOfLamp(),
          tools: () => st.screenOfTools(),
          ledger: () => st.screenOfLedger(),
          envelope: () => st.screenOfEnvelope(),
          openCalibre,
          selectCalibre,
          closeCalibre: () => { calOpen = false; },
          go: (v) => st.go(v),
          toggleLamp: () => st.toggleLamp(),
          stepCalibre: (d) => st.stepCalibre(d),
        };
        ready = true;
      } catch (err) {
        console.warn(
          'Desk stage unavailable — showing the text fallback:',
          err && err.message ? err.message : err,
        );
        if (!disposed && onFail) onFail();
      }
    })();

    return () => {
      disposed = true;
      clearTimeout(toastTimer);
      if (narrowMq) narrowMq.removeEventListener('change', computeNarrow);
      window.removeEventListener('resize', computeNarrow);
      const st = stage;
      stage = null;
      if (st) st.dispose();
    };
  });
</script>

<div
  class="desk-app"
  data-ready={ready ? '1' : '0'}
  data-view={view}
  data-calibre={calibre}
  data-lamp={lamp}
>
  <canvas
    bind:this={canvasEl}
    class="desk-canvas"
    aria-label="Interactive top-down 3D watchmaker's bench on a green rubber mat: a disassembled mechanical movement in a brass movement holder at the centre with a live balance wheel, gears and sweeping blued-steel hands; a bench worklamp at top-left; a brass loupe and precision screwdrivers at top-right; an oxblood leather service ledger at bottom-left; and a stamped service envelope at bottom-right. A text version follows for screen readers."
  ></canvas>

  <!-- warm spill from the worklamp when the loupe spotlight is on -->
  <div class="lamp-vignette {lamp === 'warm' ? 'is-on' : ''}" aria-hidden="true"></div>

  <!-- calibre index projected beside the movement -->
  <div
    bind:this={calibreHostEl}
    class="calibre-host {view === 'calibre' && overlayReady ? 'is-on' : ''}"
    inert={!(view === 'calibre' && overlayReady)}
  >
    {#if ready}
      <CalibreSheet narrow={narrow || short} activeIndex={calibre} onOpen={(i) => { selectCalibre(i); openCalibre(i); }} />
    {/if}
  </div>

  <!-- ledger sheet projected beside the open ledger -->
  <div
    bind:this={ledgerHostEl}
    class="ledger-host {view === 'ledger' && overlayReady ? 'is-on' : ''}"
    inert={!(view === 'ledger' && overlayReady)}
  >
    {#if ready}
      <LedgerSheet narrow={narrow || short} />
    {/if}
  </div>

  {#if ready && view === 'craft'}
    <CraftPanel onClose={onBack} />
  {/if}
  {#if ready && view === 'service'}
    <ServicePanel onClose={onBack} onGuide={() => (guideOpen = true)} onToast={showToast} />
  {/if}

  <Chrome
    {view}
    {lamp}
    {coarse}
    narrow={narrow || short}
    {dialogOpen}
    {toast}
    onShortcut={onShortcut}
    onBack={onBack}
    onLamp={onLamp}
  />

  {#if ready}
    <CalibreDialog open={calOpen} index={calIdx} onClose={() => (calOpen = false)} onChange={onCalibreChange} />
    <GuideDialog open={guideOpen} onClose={() => (guideOpen = false)} />
  {/if}

  <!-- semantic outline for assistive tech; the full styled fallback renders when WebGL is off -->
  <div class="sr-only" data-sr-summary>
    <h1>{PERSON.name} — {PERSON.role}</h1>
    <p>{PERSON.shortBio}</p>
    <p>{PERSON.studio} · {PERSON.email}</p>
    <h2>Six commissioned calibres on the movement holder</h2>
    <ul>
      {#each CALIBRES as c (c.id)}
        <li>{c.n} — {c.model}, {c.calibre}. {c.type}, {c.jewels} jewels, {c.beat}, {c.power} power reserve, {c.caseSize}, {c.year}. {c.note}</li>
      {/each}
    </ul>
    <p>
      Use the Calibres, Craft, Ledger, Service and Lamp buttons to open each view and switch the bench lamp.
      Click the movement to cycle calibres, the gears or the Inspect plaque to open the calibre dossier, the lamp
      to switch daylight and the warm loupe spotlight, the loupe and screwdrivers for the craft notes, the ledger
      for the restoration log and archive, and the envelope for a commission request.
    </p>
  </div>
</div>
