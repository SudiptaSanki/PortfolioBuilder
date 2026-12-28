<script>
  import { onMount } from 'svelte';
  import { X, Check, ArrowRight, CalendarDays, Users, Clock } from 'lucide-svelte';
  import { ui, closeReserve } from './ui.svelte.js';
  import { BRAND, BOOKING_TIMES, BOOKING_PARTIES } from '../data/site.js';

  let dialogEl = $state(null);
  let dialogOpen = $state(false);
  let today = $state('');
  let form = $state({ name: '', email: '', date: '', time: '19:00', party: '2', notes: '' });
  let errors = $state({});
  let booking = $state(null);

  onMount(() => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    today = `${y}-${m}-${day}`;
    if (!form.date) form.date = today;
  });

  function reset() {
    form = { name: '', email: '', date: today, time: '19:00', party: '2', notes: '' };
    errors = {};
    booking = null;
  }

  // Open / close the native <dialog> in sync with the shared rune state.
  $effect(() => {
    const el = dialogEl;
    const want = ui.reserveOpen;
    if (!el) return;
    if (want && !el.open) {
      if (booking || Object.keys(errors).length) reset();
      el.showModal();
      dialogOpen = true;
      requestAnimationFrame(() => {
        if (!booking) el.querySelector('#rsv-name')?.focus();
      });
    } else if (!want && el.open) {
      el.close();
    }
  });

  function handleClose() {
    dialogOpen = false;
    if (ui.reserveOpen) closeReserve();
  }

  function validate() {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Please tell us who the seat is for.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'We need a valid email to confirm the seat.';
    if (!form.date) e.date = 'Pick a date.';
    else if (today && form.date < today) e.date = 'That date has passed — pick today or later.';
    if (!BOOKING_TIMES.includes(form.time)) e.time = 'Choose a seating time.';
    if (!BOOKING_PARTIES.includes(String(form.party))) e.party = 'Choose a party size between 1 and 6.';
    return e;
  }

  function submit(ev) {
    ev?.preventDefault();
    const e = validate();
    errors = e;
    const first = Object.keys(e)[0];
    if (first) {
      dialogEl?.querySelector(`#rsv-${first}`)?.focus();
      return;
    }
    const ref = 'KR-' + String(1000 + Math.floor(Math.random() * 9000));
    const [yy, mm, dd] = form.date.split('-').map(Number);
    const dateObj = new Date(yy, mm - 1, dd);
    const label = dateObj.toLocaleDateString('en-AU', { weekday: 'long', day: 'numeric', month: 'long' });
    booking = {
      ref,
      name: form.name.trim(),
      email: form.email.trim(),
      dateLabel: label,
      time: form.time,
      party: form.party,
      notes: form.notes.trim(),
    };
  }

  function onDialogClick(ev) {
    if (ev.target === dialogEl) closeReserve();
  }
</script>

<dialog
  class="reserve"
  bind:this={dialogEl}
  aria-labelledby="reserve-title"
  onclose={handleClose}
  onclick={onDialogClick}
>
  <div class="reserve__inner">
    <button class="icon-btn reserve__x" type="button" aria-label="Close reservation form" onclick={closeReserve}>
      <X size={20} strokeWidth={1.75} />
    </button>

    {#if booking}
      <div class="reserve__done" data-testid="reserve-success">
        <span class="reserve__check" aria-hidden="true"><Check size={22} strokeWidth={1.75} /></span>
        <h2 id="reserve-title" class="reserve__title">Your seat is held.</h2>
        <p class="reserve__sub">Reference <strong class="reserve__ref">{booking.ref}</strong></p>

        <dl class="reserve__summary">
          <div>
            <dt><CalendarDays size={15} strokeWidth={1.75} /> Date</dt>
            <dd>{booking.dateLabel}</dd>
          </div>
          <div>
            <dt><Clock size={15} strokeWidth={1.75} /> Seating</dt>
            <dd>{booking.time}</dd>
          </div>
          <div>
            <dt><Users size={15} strokeWidth={1.75} /> Seats</dt>
            <dd>{booking.party} {booking.party === '1' ? 'seat' : 'seats'}</dd>
          </div>
        </dl>

        <p class="reserve__note">
          We’ll email {booking.email} to confirm, {booking.name}. Demo form — no message is actually sent and no
          table is reserved.
        </p>
        <button class="btn btn--shu btn--wide" type="button" onclick={closeReserve}>
          Back to the counter
          <ArrowRight size={17} strokeWidth={1.75} />
        </button>
      </div>
    {:else}
      <form class="reserve__form" novalidate onsubmit={submit}>
        <header class="reserve__head">
          <p class="reserve__jp" lang="ja">席のご予約</p>
          <h2 id="reserve-title" class="reserve__title">Reserve a seat</h2>
          <p class="reserve__sub">Eight seats, three seatings a night. Demo form — no booking is sent.</p>
        </header>

        <div class="field">
          <label for="rsv-name">Name</label>
          <input
            id="rsv-name"
            name="name"
            type="text"
            autocomplete="name"
            placeholder="Who is the seat for?"
            bind:value={form.name}
            aria-invalid={errors.name ? 'true' : undefined}
            aria-describedby={errors.name ? 'rsv-name-err' : undefined}
          />
          {#if errors.name}<p class="field__err" id="rsv-name-err">{errors.name}</p>{/if}
        </div>

        <div class="field">
          <label for="rsv-email">Email</label>
          <input
            id="rsv-email"
            name="email"
            type="email"
            autocomplete="email"
            placeholder="you@example.com"
            bind:value={form.email}
            aria-invalid={errors.email ? 'true' : undefined}
            aria-describedby={errors.email ? 'rsv-email-err' : undefined}
          />
          {#if errors.email}<p class="field__err" id="rsv-email-err">{errors.email}</p>{/if}
        </div>

        <div class="field-row">
          <div class="field">
            <label for="rsv-date">Date</label>
            <input
              id="rsv-date"
              name="date"
              type="date"
              min={today || undefined}
              bind:value={form.date}
              aria-invalid={errors.date ? 'true' : undefined}
              aria-describedby={errors.date ? 'rsv-date-err' : undefined}
            />
            {#if errors.date}<p class="field__err" id="rsv-date-err">{errors.date}</p>{/if}
          </div>

          <div class="field">
            <label for="rsv-time">Seating</label>
            <select
              id="rsv-time"
              name="time"
              bind:value={form.time}
              aria-invalid={errors.time ? 'true' : undefined}
              aria-describedby={errors.time ? 'rsv-time-err' : undefined}
            >
              {#each BOOKING_TIMES as t}
                <option value={t}>{t}</option>
              {/each}
            </select>
            {#if errors.time}<p class="field__err" id="rsv-time-err">{errors.time}</p>{/if}
          </div>

          <div class="field field--seats">
            <label for="rsv-party">Seats</label>
            <select
              id="rsv-party"
              name="party"
              bind:value={form.party}
              aria-invalid={errors.party ? 'true' : undefined}
              aria-describedby={errors.party ? 'rsv-party-err' : undefined}
            >
              {#each BOOKING_PARTIES as p}
                <option value={p}>{p}</option>
              {/each}
            </select>
            {#if errors.party}<p class="field__err" id="rsv-party-err">{errors.party}</p>{/if}
          </div>
        </div>

        <div class="field">
          <label for="rsv-notes">Notes <span class="field__opt">optional</span></label>
          <textarea
            id="rsv-notes"
            name="notes"
            rows="2"
            placeholder="Allergies, a birthday, a quiet corner…"
            bind:value={form.notes}
          ></textarea>
        </div>

        <button class="btn btn--shu btn--wide" type="submit">
          Request a seat
          <ArrowRight size={17} strokeWidth={1.75} />
        </button>
        <p class="reserve__fine">{BRAND.address[0]}, {BRAND.address[1]}</p>
      </form>
    {/if}
  </div>
</dialog>
