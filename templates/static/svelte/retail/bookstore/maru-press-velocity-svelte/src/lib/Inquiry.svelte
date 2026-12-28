<script>
  import { tick } from 'svelte';
  import { Check, Copy, Mail } from 'lucide-svelte';
  import { BOOKS } from '../data/books.js';
  import { INQUIRY_KINDS, SITE, TRADE } from '../data/site.js';
  import { reveal } from './motion.js';

  let { preset = { nonce: 0 } } = $props();

  let name = $state('');
  let email = $state('');
  let kind = $state(INQUIRY_KINDS[0]);
  let title = $state('');
  let message = $state('');
  let errors = $state({});
  let sending = $state(false);
  let sent = $state(null);
  let copied = $state(0);
  let confirmEl = $state();
  let copyTimer = 0;

  // "Order inquiry" from a colophon sheet: pre-select the title and kind, bring
  // the form back if a confirmation was showing.
  $effect(() => {
    const p = preset;
    if (p && p.nonce > 0) {
      if (p.bookId) title = p.bookId;
      if (p.kind) kind = p.kind;
      sent = null;
      errors = {};
      copied = 0;
    }
  });

  const titleLabel = (id) => BOOKS.find((b) => b.id === id)?.title || 'Any title';

  function clearError(key) {
    if (!errors[key]) return;
    const next = { ...errors };
    delete next[key];
    errors = next;
  }

  function validate() {
    const next = {};
    if (!name.trim()) next.name = 'Please tell us your name.';
    const em = email.trim();
    if (!em) next.email = 'We need an email address to reply.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) next.email = 'That email address does not look right.';
    if (!message.trim()) next.message = 'Tell us what you need, even in a line or two.';
    else if (message.trim().length < 10) next.message = 'Tell us a little more so we can send the right answer.';
    errors = next;
    return Object.keys(next).length === 0;
  }

  function makeCode() {
    let n;
    try {
      const buf = new Uint32Array(1);
      crypto.getRandomValues(buf);
      n = buf[0];
    } catch {
      n = Math.floor(Math.random() * 1e9);
    }
    return `MP-26-${1000 + (n % 9000)}`;
  }

  function buildBody(code) {
    const book = BOOKS.find((b) => b.id === title);
    const subject = `Inquiry ${code}, ${kind}${book ? `, ${book.title}` : ''}`;
    const body = [
      `Reference: ${code}`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Inquiry: ${kind}`,
      `Title: ${book ? `${book.title} (${book.isbn})` : 'Any title'}`,
      '',
      'Message:',
      message.trim()
    ].join('\n');
    const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const draft = `To: ${SITE.email}\nSubject: ${subject}\n\n${body}`;
    return { subject, body, mailto, draft };
  }

  async function submit(ev) {
    ev?.preventDefault?.();
    if (sending) return;
    if (!validate()) {
      const key = ['name', 'email', 'message'].find((k) => errors[k]);
      if (key) requestAnimationFrame(() => document.getElementById(`inq-${key}`)?.focus());
      return;
    }
    sending = true;
    await new Promise((r) => setTimeout(r, 320));
    const code = makeCode();
    const { mailto, draft } = buildBody(code);
    sent = {
      code,
      mailto,
      draft,
      to: SITE.email,
      name: name.trim(),
      email: email.trim(),
      kind,
      title,
      message: message.trim()
    };
    sending = false;
    copied = 0;
    await tick();
    confirmEl?.focus();
  }

  async function copyDraft() {
    if (!sent) return;
    const text = sent.draft;
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        ta.remove();
      } catch {
        ok = false;
      }
    }
    copied = ok ? 1 : 2;
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => (copied = 0), 2800);
  }

  function reset() {
    sent = null;
    copied = 0;
    name = '';
    email = '';
    kind = INQUIRY_KINDS[0];
    title = '';
    message = '';
    errors = {};
    tick().then(() => document.getElementById('inq-name')?.focus());
  }
</script>

<section class="section inquire" id="inquire" aria-labelledby="inquire-title">
  <div class="wrap inquire__grid">
    <div class="inquire__left">
      <h2 id="inquire-title" class="sec-title">{TRADE.heading}</h2>
      <p class="inquire__intro">{TRADE.intro}</p>
      <ul class="trade" role="list">
        {#each TRADE.points as point (point.label)}
          <li>
            <span class="t-label">{point.label}</span>
            <span class="t-value">{point.value}</span>
          </li>
        {/each}
      </ul>
    </div>

    <div class="inquire__card" {@attach reveal({ delay: 60 })}>
      {#if sent}
        <div class="confirm" role="status" aria-live="polite">
          <span class="confirm__badge" aria-hidden="true"><Check size={20} strokeWidth={1.75} /></span>
          <h3 class="confirm__title" tabindex="-1" bind:this={confirmEl}>Inquiry noted</h3>
          <p class="confirm__code">Reference <strong class="mono">{sent.code}</strong></p>
          <p class="confirm__text">
            We have prepared an email draft to <span class="mono">{sent.to}</span> with the details below.
            Open it in your mail app, or copy it and send from wherever you write.
          </p>

          <dl class="confirm__summary">
            <div><dt>From</dt><dd>{sent.name}, {sent.email}</dd></div>
            <div><dt>Inquiry</dt><dd>{sent.kind}</dd></div>
            <div><dt>Title</dt><dd>{titleLabel(sent.title)}</dd></div>
            <div><dt>Message</dt><dd>{sent.message}</dd></div>
          </dl>

          <div class="confirm__actions">
            <a class="btn btn--solid" href={sent.mailto}>
              <Mail size={16} strokeWidth={1.5} />
              Open mail draft
            </a>
            <button type="button" class="btn btn--ghost" onclick={copyDraft}>
              {#if copied === 1}
                <Check size={16} strokeWidth={1.5} />
                Email draft copied
              {:else}
                <Copy size={16} strokeWidth={1.5} />
                Copy email
              {/if}
            </button>
          </div>

          {#if copied === 2}
            <p class="confirm__hint">Copying was blocked by the browser. Open “Show the draft” and select the text instead.</p>
          {/if}

          <details class="confirm__details">
            <summary>Show the draft</summary>
            <pre class="confirm__draft mono" aria-label="Email draft">{sent.draft}</pre>
          </details>

          <button type="button" class="confirm__again" onclick={reset}>Send another inquiry</button>
        </div>
      {:else}
        <form class="form" onsubmit={submit} novalidate>
          <div class="form__row">
            <div class={["field", !!errors.name && "has-error"]}>
              <label for="inq-name">Name</label>
              <input
                id="inq-name"
                name="name"
                type="text"
                autocomplete="name"
                placeholder="Your name"
                bind:value={name}
                aria-invalid={errors.name ? 'true' : undefined}
                aria-describedby={errors.name ? 'err-name' : undefined}
                oninput={() => clearError('name')}
              />
              {#if errors.name}<p class="field__err" id="err-name">{errors.name}</p>{/if}
            </div>
            <div class={["field", !!errors.email && "has-error"]}>
              <label for="inq-email">Email</label>
              <input
                id="inq-email"
                name="email"
                type="email"
                autocomplete="email"
                placeholder="you@example.com"
                bind:value={email}
                aria-invalid={errors.email ? 'true' : undefined}
                aria-describedby={errors.email ? 'err-email' : undefined}
                oninput={() => clearError('email')}
              />
              {#if errors.email}<p class="field__err" id="err-email">{errors.email}</p>{/if}
            </div>
          </div>

          <div class="form__row">
            <div class="field">
              <label for="inq-kind">Inquiry</label>
              <select id="inq-kind" name="kind" bind:value={kind}>
                {#each INQUIRY_KINDS as k (k)}
                  <option value={k}>{k}</option>
                {/each}
              </select>
            </div>
            <div class="field">
              <label for="inq-title">Title</label>
              <select id="inq-title" name="title" bind:value={title}>
                <option value="">Any title</option>
                {#each BOOKS as b (b.id)}
                  <option value={b.id}>{b.title}</option>
                {/each}
              </select>
            </div>
          </div>

          <div class={["field", !!errors.message && "has-error"]}>
            <label for="inq-message">Message</label>
            <textarea
              id="inq-message"
              name="message"
              rows="4"
              placeholder="A few lines about what you need"
              bind:value={message}
              aria-invalid={errors.message ? 'true' : undefined}
              aria-describedby={errors.message ? 'err-message' : undefined}
              oninput={() => clearError('message')}
            ></textarea>
            {#if errors.message}<p class="field__err" id="err-message">{errors.message}</p>{/if}
          </div>

          <div class="form__actions">
            <button type="submit" class="btn btn--solid" disabled={sending} aria-busy={sending}>
              <Mail size={16} strokeWidth={1.5} />
              {sending ? 'Preparing draft…' : 'Send inquiry'}
            </button>
            <p class="form__note">Demo form: nothing is sent. We prepare an email draft you can send yourself.</p>
          </div>
        </form>
      {/if}
    </div>
  </div>
</section>
