<script>
  import { tick } from 'svelte';
  import { X, Copy, Check, FileText, ArrowUpRight, RotateCcw } from 'lucide-svelte';
  import { PERSON, RATES, SERVICE_TYPES, SERVICE_BUDGETS } from '../data/portfolio.js';
  import { copyText } from '../lib/util.js';

  let { onClose, onGuide, onToast } = $props();

  let form = $state({ name: '', email: '', service: '', budget: '', dates: '', message: '' });
  let errors = $state({ name: '', email: '', service: '', message: '' });
  let receipt = $state(null);
  let copied = $state(false);
  let receiptEl = $state(null);
  let copiedTimer = null;

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function validate() {
    errors.name = form.name.trim().length >= 2 ? '' : 'Please add your name.';
    errors.email = EMAIL_RE.test(form.email.trim()) ? '' : 'A valid email, so I can reply.';
    errors.service = form.service ? '' : 'Choose the kind of work.';
    errors.message = form.message.trim().length >= 12 ? '' : 'A line or two about the piece helps.';
    return !errors.name && !errors.email && !errors.service && !errors.message;
  }

  function makeRef(name, email, service) {
    const s = `${name}|${email}|${service}|${Date.now()}`;
    let h = 5381;
    for (let i = 0; i < s.length; i += 1) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
    return `${PERSON.refPrefix}${1000 + (h % 9000)}`;
  }

  function briefText(r) {
    const lines = [
      `Commission reference: ${r.id}`,
      `Name: ${r.name}`,
      `Email: ${r.email}`,
      `Service: ${r.service}`,
      r.budget ? `Budget: ${r.budget}` : null,
      r.dates ? `Timing: ${r.dates}` : null,
      '',
      r.message,
      '',
      '— sent from the watchmaker’s bench',
    ].filter((l) => l !== null);
    return lines.join('\n');
  }

  const mailtoHref = $derived.by(() => {
    if (!receipt) return '#';
    const subject = `Commission ${receipt.id} — ${receipt.service}`;
    return `mailto:${PERSON.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(briefText(receipt))}`;
  });

  async function onSubmit() {
    if (!validate()) {
      const first = errors.name ? 'f-name' : errors.email ? 'f-email' : errors.service ? 'f-service' : 'f-message';
      const el = document.getElementById(first);
      if (el) el.focus();
      return;
    }
    receipt = {
      id: makeRef(form.name.trim(), form.email.trim(), form.service),
      name: form.name.trim(),
      email: form.email.trim(),
      service: form.service,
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
    form.service = '';
    form.budget = '';
    form.dates = '';
    form.message = '';
    errors.name = '';
    errors.email = '';
    errors.service = '';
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

<aside class="panel service-panel" role="region" aria-label="Commission and service request" data-panel="service">
  <button type="button" class="panel-close panel-close--ink" aria-label="Close commission and service request" onclick={onClose}>
    <X size={18} strokeWidth={2} aria-hidden="true" />
  </button>

  {#if !receipt}
    <header class="panel-head">
      <p class="panel-meta panel-meta--ink">Commission &amp; service · 2026</p>
      <h2 class="panel-title panel-title--ink">Bring a piece to the bench</h2>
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

      <div class="service-actions">
        <button type="button" class="ink-btn" data-copy-email onclick={onCopyEmail}>
          {#if copied}
            <Check size={15} strokeWidth={2} aria-hidden="true" />
            Copied
          {:else}
            <Copy size={15} strokeWidth={2} aria-hidden="true" />
            Copy email
          {/if}
        </button>
        <button type="button" class="ink-btn" data-open-guide onclick={() => onGuide && onGuide()}>
          <FileText size={15} strokeWidth={1.9} aria-hidden="true" />
          Price &amp; service guide
        </button>
      </div>
      <p class="service-email">{PERSON.email}</p>

      <form class="service-form" novalidate data-service-form onsubmit={(e) => { e.preventDefault(); onSubmit(); }}>
        <h3 class="form-title">Tell me about the piece</h3>

        <div class="field">
          <label for="f-name">Name</label>
          <input
            id="f-name"
            type="text"
            name="name"
            autocomplete="name"
            placeholder="The next owner at this bench"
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
            placeholder="you@example.ch"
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
            <label for="f-service">Service</label>
            <select
              id="f-service"
              name="service"
              bind:value={form.service}
              aria-invalid={errors.service ? 'true' : undefined}
              aria-describedby={errors.service ? 'e-service' : undefined}
              onchange={() => (errors.service = '')}
            >
              <option value="" disabled>Choose one</option>
              {#each SERVICE_TYPES as t (t)}
                <option value={t}>{t}</option>
              {/each}
            </select>
            {#if errors.service}
              <p id="e-service" class="field-err" role="alert" data-err="service">{errors.service}</p>
            {/if}
          </div>
          <div class="field">
            <label for="f-budget">Budget</label>
            <select id="f-budget" name="budget" bind:value={form.budget}>
              <option value="">Not sure yet</option>
              {#each SERVICE_BUDGETS as b (b)}
                <option value={b}>{b}</option>
              {/each}
            </select>
          </div>
        </div>

        <div class="field">
          <label for="f-dates">Timing or occasion</label>
          <input
            id="f-dates"
            type="text"
            name="dates"
            placeholder="e.g. by December, or no rush at all"
            bind:value={form.dates}
          />
        </div>

        <div class="field">
          <label for="f-message">The piece</label>
          <textarea
            id="f-message"
            name="message"
            rows="3"
            placeholder="Maker if known, age, what it does now and what you would like it to do."
            bind:value={form.message}
            aria-invalid={errors.message ? 'true' : undefined}
            aria-describedby={errors.message ? 'e-message' : undefined}
            oninput={() => (errors.message = '')}
          ></textarea>
          {#if errors.message}
            <p id="e-message" class="field-err" role="alert" data-err="message">{errors.message}</p>
          {/if}
        </div>

        <button type="submit" class="submit-btn" data-submit>Request the bench</button>
        <p class="form-legal">Nothing is sent from this desk — you get a reference and an email draft to send yourself.</p>
      </form>
    </div>
  {:else}
    <div bind:this={receiptEl} class="receipt" tabindex="-1" role="status" aria-live="polite" data-receipt>
      <p class="panel-meta panel-meta--ink">Commission reference</p>
      <p class="receipt-id" data-receipt-id>{receipt.id}</p>
      <h2 class="panel-title panel-title--ink receipt-title">Entered in the ledger</h2>
      <p class="panel-lede panel-lede--ink">Write it down, or open the email draft — everything below is already in it.</p>
      <dl class="receipt-list">
        <div><dt>Name</dt><dd>{receipt.name}</dd></div>
        <div><dt>Email</dt><dd>{receipt.email}</dd></div>
        <div><dt>Service</dt><dd>{receipt.service}</dd></div>
        {#if receipt.budget}<div><dt>Budget</dt><dd>{receipt.budget}</dd></div>{/if}
        {#if receipt.dates}<div><dt>Timing</dt><dd>{receipt.dates}</dd></div>{/if}
        <div><dt>Piece</dt><dd>{receipt.message}</dd></div>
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
