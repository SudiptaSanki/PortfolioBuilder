<script>
  import { tick } from 'svelte';
  import { X, Copy, Check, FileText, ArrowUpRight, RotateCcw } from 'lucide-svelte';
  import { PERSON, RATES, BOOKING_TYPES, BOOKING_BUDGETS } from '../data/portfolio.js';
  import { copyText } from '../lib/util.js';

  let { onClose, onGearlist, onToast } = $props();

  let form = $state({ name: '', email: '', project: '', budget: '', dates: '', message: '' });
  let errors = $state({ name: '', email: '', project: '', message: '' });
  let receipt = $state(null);
  let copied = $state(false);
  let receiptEl = $state(null);
  let copiedTimer = null;

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function validate() {
    errors.name = form.name.trim().length >= 2 ? '' : 'Please add your name.';
    errors.email = EMAIL_RE.test(form.email.trim()) ? '' : 'A valid email, so I can reply.';
    errors.project = form.project ? '' : 'Choose the kind of session.';
    errors.message = form.message.trim().length >= 12 ? '' : 'A line or two about the music helps.';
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
      `Session reference: ${r.id}`,
      `Name: ${r.name}`,
      `Email: ${r.email}`,
      `Session: ${r.project}`,
      r.budget ? `Budget: ${r.budget}` : null,
      r.dates ? `Dates: ${r.dates}` : null,
      '',
      r.message,
      '',
      '— sent from the console desk',
    ].filter((l) => l !== null);
    return lines.join('\n');
  }

  const mailtoHref = $derived.by(() => {
    if (!receipt) return '#';
    const subject = `Session ${receipt.id} — ${receipt.project}`;
    return `mailto:${PERSON.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(briefText(receipt))}`;
  });

  async function onSubmit() {
    if (!validate()) {
      const first = errors.name ? 'f-name' : errors.email ? 'f-email' : errors.project ? 'f-project' : 'f-message';
      const el = document.getElementById(first);
      if (el) el.focus();
      return;
    }
    receipt = {
      id: makeRef(form.name.trim(), form.email.trim(), form.project),
      name: form.name.trim(),
      email: form.email.trim(),
      project: form.project,
      budget: form.budget,
      dates: form.dates.trim(),
      message: form.message.trim(),
    };
    await tick();
    if (receiptEl) receiptEl.focus({ preventScroll: false });
  }

  function reset() {
    receipt = null;
    form.name = '';
    form.email = '';
    form.project = '';
    form.budget = '';
    form.dates = '';
    form.message = '';
    errors.name = '';
    errors.email = '';
    errors.project = '';
    errors.message = '';
  }

  async function onCopyEmail() {
    const ok = await copyText(PERSON.email);
    copied = ok;
    clearTimeout(copiedTimer);
    copiedTimer = setTimeout(() => { copied = false; }, 2200);
    if (onToast) onToast(ok ? `Copied ${PERSON.email}` : `Copy blocked — it is ${PERSON.email}`);
  }

  async function onCopyBrief() {
    if (!receipt) return;
    const ok = await copyText(briefText(receipt));
    if (onToast) onToast(ok ? `Copied brief ${receipt.id}` : 'Copy blocked in this browser');
  }
</script>

<aside class="panel booking-panel" role="region" aria-label="Book a session and rates" data-panel="booking">
  <button type="button" class="panel-close panel-close--ink" aria-label="Close booking and rates" onclick={onClose}>
    <X size={18} strokeWidth={2} aria-hidden="true" />
  </button>

  {#if !receipt}
    <header class="panel-head">
      <p class="panel-meta panel-meta--ink">Book a session · 2026</p>
      <h2 class="panel-title panel-title--ink">Reserve the room</h2>
      <p class="panel-lede panel-lede--ink">{PERSON.availability} Replies within two working days.</p>
    </header>

    <div class="panel-scroll panel-scroll--ink">
      <ul class="rate-list" aria-label="Rates">
        {#each RATES as r (r.name)}
          <li class="rate-row">
            <div class="rate-top">
              <span class="rate-name">{r.name}</span>
              <span class="rate-price">{r.price}</span>
            </div>
            <p class="rate-note">{r.note}</p>
          </li>
        {/each}
      </ul>

      <div class="booking-actions">
        <button type="button" class="ink-btn" data-copy-email onclick={onCopyEmail}>
          {#if copied}
            <Check size={15} strokeWidth={2} aria-hidden="true" />
            Copied
          {:else}
            <Copy size={15} strokeWidth={2} aria-hidden="true" />
            Copy email
          {/if}
        </button>
        <button type="button" class="ink-btn" data-open-gearlist onclick={() => onGearlist && onGearlist()}>
          <FileText size={15} strokeWidth={1.9} aria-hidden="true" />
          Gear list
        </button>
      </div>
      <p class="booking-email">{PERSON.email}</p>

      <form class="booking-form" novalidate data-booking-form onsubmit={(e) => { e.preventDefault(); onSubmit(); }}>
        <h3 class="form-title">Tell me about the record</h3>

        <div class="field">
          <label for="f-name">Name</label>
          <input
            id="f-name"
            type="text"
            name="name"
            autocomplete="name"
            placeholder="Kenzo’s next artist"
            bind:value={form.name}
            aria-invalid={errors.name ? 'true' : undefined}
            aria-describedby={errors.name ? 'e-name' : undefined}
            oninput={() => (errors.name = '')}
          />
          {#if errors.name}
            <p id="e-name" class="field-err" role="alert" data-err="name">{errors.name}</p>
          {/if}
        </div>

        <div class="field">
          <label for="f-email">Email</label>
          <input
            id="f-email"
            type="email"
            name="email"
            autocomplete="email"
            placeholder="you@label.example"
            bind:value={form.email}
            aria-invalid={errors.email ? 'true' : undefined}
            aria-describedby={errors.email ? 'e-email' : undefined}
            oninput={() => (errors.email = '')}
          />
          {#if errors.email}
            <p id="e-email" class="field-err" role="alert" data-err="email">{errors.email}</p>
          {/if}
        </div>

        <div class="field-row">
          <div class="field">
            <label for="f-project">Session</label>
            <select
              id="f-project"
              name="project"
              bind:value={form.project}
              aria-invalid={errors.project ? 'true' : undefined}
              aria-describedby={errors.project ? 'e-project' : undefined}
              onchange={() => (errors.project = '')}
            >
              <option value="" disabled>Choose one</option>
              {#each BOOKING_TYPES as t (t)}
                <option value={t}>{t}</option>
              {/each}
            </select>
            {#if errors.project}
              <p id="e-project" class="field-err" role="alert" data-err="project">{errors.project}</p>
            {/if}
          </div>
          <div class="field">
            <label for="f-budget">Budget</label>
            <select id="f-budget" name="budget" bind:value={form.budget}>
              <option value="">Not sure yet</option>
              {#each BOOKING_BUDGETS as b (b)}
                <option value={b}>{b}</option>
              {/each}
            </select>
          </div>
        </div>

        <div class="field">
          <label for="f-dates">Dates or window</label>
          <input
            id="f-dates"
            type="text"
            name="dates"
            placeholder="e.g. second week of February, one day"
            bind:value={form.dates}
          />
        </div>

        <div class="field">
          <label for="f-message">Brief</label>
          <textarea
            id="f-message"
            name="message"
            rows="3"
            placeholder="How many tracks, what format, and when does it need to be cut?"
            bind:value={form.message}
            aria-invalid={errors.message ? 'true' : undefined}
            aria-describedby={errors.message ? 'e-message' : undefined}
            oninput={() => (errors.message = '')}
          ></textarea>
          {#if errors.message}
            <p id="e-message" class="field-err" role="alert" data-err="message">{errors.message}</p>
          {/if}
        </div>

        <button type="submit" class="submit-btn" data-submit>Request the session</button>
        <p class="form-legal">Nothing is sent from this desk — you get a reference and an email draft to send yourself.</p>
      </form>
    </div>
  {:else}
    <div bind:this={receiptEl} class="receipt" tabindex="-1" role="status" aria-live="polite" data-receipt>
      <p class="panel-meta panel-meta--ink">Session reference</p>
      <p class="receipt-id" data-receipt-id>{receipt.id}</p>
      <h2 class="panel-title panel-title--ink receipt-title">Saved to the desk</h2>
      <p class="panel-lede panel-lede--ink">Write it down, or open the email draft — everything below is already in it.</p>
      <dl class="receipt-list">
        <div><dt>Name</dt><dd>{receipt.name}</dd></div>
        <div><dt>Email</dt><dd>{receipt.email}</dd></div>
        <div><dt>Session</dt><dd>{receipt.project}</dd></div>
        {#if receipt.budget}<div><dt>Budget</dt><dd>{receipt.budget}</dd></div>{/if}
        {#if receipt.dates}<div><dt>Dates</dt><dd>{receipt.dates}</dd></div>{/if}
        <div><dt>Brief</dt><dd>{receipt.message}</dd></div>
      </dl>
      <div class="receipt-actions">
        <a class="submit-btn submit-btn--link" href={mailtoHref} data-mailto>
          Open email draft
          <ArrowUpRight size={16} strokeWidth={2.1} aria-hidden="true" />
        </a>
        <button type="button" class="ink-btn" data-copy-brief onclick={onCopyBrief}>
          <Copy size={15} strokeWidth={1.9} aria-hidden="true" />
          Copy brief
        </button>
        <button type="button" class="ink-btn" data-write-another onclick={reset}>
          <RotateCcw size={15} strokeWidth={1.9} aria-hidden="true" />
          Write another
        </button>
      </div>
    </div>
  {/if}
</aside>
