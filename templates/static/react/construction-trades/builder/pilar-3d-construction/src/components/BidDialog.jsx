import { useEffect, useRef, useState } from 'react';

const PROJECT_TYPES = [
  'Steel frame',
  'Concrete core & slabs',
  'Civil infrastructure',
  'Facade & envelope',
  'Full design & build',
  'Not sure yet'
];

const BUDGETS = [
  'Under $1M',
  '$1M – $5M',
  '$5M – $15M',
  '$15M – $50M',
  '$50M+',
  'To be discussed'
];

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

const EMPTY = {
  name: '',
  company: '',
  email: '',
  phone: '',
  projectType: '',
  location: '',
  startDate: '',
  budget: '',
  notes: ''
};

function isoDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function minStartDate() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 14);
  return d;
}

function makeReference() {
  let out = '';
  for (let i = 0; i < 5; i += 1) {
    out += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  }
  return `PL-${out}`;
}

export default function BidDialog({ open, onClose }) {
  const dialogRef = useRef(null);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [receipt, setReceipt] = useState(null);

  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !wasOpenRef.current) {
      if (receipt) {
        setReceipt(null);
        setForm(EMPTY);
        setErrors({});
      }
      if (!dlg.open) {
        if (typeof dlg.showModal === 'function') dlg.showModal();
        else dlg.setAttribute('open', '');
      }
      const first = dlg.querySelector('input[name="name"]');
      if (first) window.setTimeout(() => first.focus(), 40);
    } else if (!open && dlg.open) {
      if (typeof dlg.close === 'function') dlg.close();
      else dlg.removeAttribute('open');
    }
    wasOpenRef.current = open;
  }, [open, receipt]);

  const close = () => {
    const dlg = dialogRef.current;
    if (dlg && dlg.open) {
      if (typeof dlg.close === 'function') dlg.close();
      else dlg.removeAttribute('open');
    }
    onClose();
  };

  const update = (field) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) {
      setErrors((er) => {
        const next = { ...er };
        delete next[field];
        return next;
      });
    }
  };

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = 'Tell us who we are replying to.';
    if (!form.email.trim()) err.email = 'A work email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) err.email = 'Check the email address — it does not look complete.';
    if (form.phone.trim() && !/^[+()\-.\s\d]{7,24}$/.test(form.phone.trim())) err.phone = 'Use digits, spaces, + or brackets only.';
    if (!form.projectType) err.projectType = 'Choose the closest scope.';
    if (!form.location.trim()) err.location = 'Add the site city or postcode.';
    if (!form.startDate) {
      err.startDate = 'Choose a required start date.';
    } else {
      const chosen = new Date(`${form.startDate}T00:00:00`);
      const min = minStartDate();
      if (Number.isNaN(chosen.getTime())) err.startDate = 'Enter a valid date.';
      else if (chosen < min) err.startDate = `Allow at least 14 days for mobilisation — earliest ${isoDate(min)}.`;
      else if (chosen.getDay() === 0) err.startDate = 'Sundays are not mobilisation days — pick Monday to Saturday.';
    }
    return err;
  };

  const submit = (e) => {
    e.preventDefault();
    const err = validate();
    setErrors(err);
    const keys = Object.keys(err);
    if (keys.length) {
      const dlg = dialogRef.current;
      const firstBad = dlg && dlg.querySelector(`[name="${keys[0]}"]`);
      if (firstBad) firstBad.focus();
      return;
    }
    const ref = makeReference();
    setReceipt({
      ref,
      name: form.name.trim(),
      email: form.email.trim(),
      projectType: form.projectType,
      location: form.location.trim(),
      startDate: form.startDate,
      budget: form.budget
    });
  };

  const submitAnother = () => {
    setReceipt(null);
    setForm(EMPTY);
    setErrors({});
    const dlg = dialogRef.current;
    if (dlg) {
      const first = dlg.querySelector('input[name="name"]');
      if (first) window.setTimeout(() => first.focus(), 40);
    }
  };

  const onDialogClick = (e) => {
    if (e.target === dialogRef.current) close();
  };

  const minDate = isoDate(minStartDate());

  return (
    <dialog
      ref={dialogRef}
      class="bid-dialog"
      aria-labelledby="bid-title"
      onClick={onDialogClick}
      onClose={() => {
        if (open) onClose();
      }}
      onCancel={() => {
        if (open) onClose();
      }}
    >
      {receipt ? (
        <div class="bid-receipt">
          <div class="bid-receipt-top">
            <span class="bid-receipt-kicker">
              <i class="hud-dot hud-dot--amber" />
              BID REQUEST LOGGED
            </span>
            <button type="button" class="dialog-x" aria-label="Close bid request" onClick={close}>
              ✕
            </button>
          </div>
          <div class="bid-receipt-check" aria-hidden="true">
            ✓
          </div>
          <h2 id="bid-title">Thanks, {receipt.name.split(' ')[0]}.</h2>
          <p class="bid-receipt-ref">
            REFERENCE <b data-bid-ref>{receipt.ref}</b>
          </p>
          <div class="bid-receipt-grid">
            <div>
              <span>SCOPE</span>
              <b>{receipt.projectType}</b>
            </div>
            <div>
              <span>SITE</span>
              <b>{receipt.location}</b>
            </div>
            <div>
              <span>REQUIRED START</span>
              <b>{receipt.startDate}</b>
            </div>
            <div>
              <span>BUDGET</span>
              <b>{receipt.budget || 'To be discussed'}</b>
            </div>
          </div>
          <p class="bid-receipt-note">
            A structural engineer will reply to <b>{receipt.email}</b> within one working day to
            confirm scope, a site visit window and the engineer&apos;s check.
          </p>
          <div class="bid-receipt-actions">
            <button type="button" class="btn btn--ghost" onClick={submitAnother}>
              Submit another
            </button>
            <button type="button" class="btn btn--amber" onClick={close}>
              Close
            </button>
          </div>
        </div>
      ) : (
        <form class="bid-form" onSubmit={submit} noValidate>
          <div class="bid-top">
            <div>
              <span class="bid-kicker">
                <i class="hud-dot hud-dot--amber" />
                PROJECT ENQUIRY / BID
              </span>
              <h2 id="bid-title">Start a bid.</h2>
              <p>
                Tell us what needs to hold. We reply within one working day with the next step and a
                named structural engineer.
              </p>
            </div>
            <button type="button" class="dialog-x" aria-label="Close bid request" onClick={close}>
              ✕
            </button>
          </div>

          <div class="bid-grid">
            <label class={`field ${errors.name ? 'has-error' : ''}`}>
              <span>
                Full name <i>*</i>
              </span>
              <input
                type="text"
                name="name"
                autoComplete="name"
                value={form.name}
                onChange={update('name')}
                aria-invalid={!!errors.name}
                placeholder="Alex Morgan"
              />
              {errors.name && <em role="alert">{errors.name}</em>}
            </label>

            <label class="field">
              <span>Company / practice</span>
              <input
                type="text"
                name="company"
                autoComplete="organization"
                value={form.company}
                onChange={update('company')}
                placeholder="Studio or developer"
              />
            </label>

            <label class={`field ${errors.email ? 'has-error' : ''}`}>
              <span>
                Work email <i>*</i>
              </span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                value={form.email}
                onChange={update('email')}
                aria-invalid={!!errors.email}
                placeholder="alex@company.com"
              />
              {errors.email && <em role="alert">{errors.email}</em>}
            </label>

            <label class={`field ${errors.phone ? 'has-error' : ''}`}>
              <span>Phone (optional)</span>
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                value={form.phone}
                onChange={update('phone')}
                aria-invalid={!!errors.phone}
                placeholder="+1 555 010 0198"
              />
              {errors.phone && <em role="alert">{errors.phone}</em>}
            </label>

            <label class={`field ${errors.projectType ? 'has-error' : ''}`}>
              <span>
                Project type <i>*</i>
              </span>
              <select name="projectType" value={form.projectType} onChange={update('projectType')} aria-invalid={!!errors.projectType}>
                <option value="">Select scope…</option>
                {PROJECT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              {errors.projectType && <em role="alert">{errors.projectType}</em>}
            </label>

            <label class={`field ${errors.location ? 'has-error' : ''}`}>
              <span>
                Site city / postcode <i>*</i>
              </span>
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={update('location')}
                aria-invalid={!!errors.location}
                placeholder="Docklands, 3008"
              />
              {errors.location && <em role="alert">{errors.location}</em>}
            </label>

            <label class={`field ${errors.startDate ? 'has-error' : ''}`}>
              <span>
                Required start date <i>*</i>
              </span>
              <input
                type="date"
                name="startDate"
                min={minDate}
                value={form.startDate}
                onChange={update('startDate')}
                aria-invalid={!!errors.startDate}
              />
              {errors.startDate ? (
                <em role="alert">{errors.startDate}</em>
              ) : (
                <small>Earliest {minDate} · Monday–Saturday</small>
              )}
            </label>

            <label class="field">
              <span>Budget range</span>
              <select name="budget" value={form.budget} onChange={update('budget')}>
                <option value="">Select…</option>
                {BUDGETS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </label>

            <label class="field field--full">
              <span>Site notes (optional)</span>
              <textarea
                name="notes"
                rows="3"
                value={form.notes}
                onChange={update('notes')}
                placeholder="Storeys, span, site constraints, crane access, programme…"
              />
            </label>
          </div>

          <div class="bid-foot">
            <p>Indicative enquiry only — nothing is booked or charged until scope is agreed.</p>
            <div class="bid-actions">
              <button type="button" class="btn btn--ghost" onClick={close}>
                Cancel
              </button>
              <button type="submit" class="btn btn--amber">
                Send bid request
              </button>
            </div>
          </div>
        </form>
      )}
    </dialog>
  );
}
