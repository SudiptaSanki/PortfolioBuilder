import { useCallback, useEffect, useRef, useState } from 'react';

const PROJECT_TYPES = [
  'Steel frame',
  'Concrete core & slabs',
  'Civil infrastructure',
  'Curtain wall / facade',
  'Full design & build'
];

const BUDGETS = ['Not disclosed', 'Under £2 m', '£2 m – £10 m', '£10 m – £40 m', '£40 m +'];

const EMPTY_FORM = {
  name: '',
  company: '',
  email: '',
  phone: '',
  type: PROJECT_TYPES[0],
  site: '',
  date: '',
  budget: BUDGETS[0],
  notes: ''
};

function makeRef() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = 'KS-';
  for (let i = 0; i < 5; i += 1) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

function validate(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = 'Enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Enter a valid work email.';
  }
  if (form.phone.trim() && !/^[+()\-\s\d]{7,20}$/.test(form.phone.trim())) {
    errors.phone = 'Enter a valid phone number, or leave it blank.';
  }
  if (!form.type) errors.type = 'Choose a project type.';
  if (form.site.trim().length < 3) errors.site = 'Enter the site city or postcode.';
  if (!form.date) {
    errors.date = 'Choose a required start date.';
  } else {
    const chosen = new Date(`${form.date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const min = new Date(today);
    min.setDate(min.getDate() + 14);
    if (Number.isNaN(chosen.getTime())) {
      errors.date = 'Enter a valid date.';
    } else if (chosen < min) {
      errors.date = 'Site mobilisation needs at least 14 days’ notice from today.';
    } else if (chosen.getDay() === 0) {
      errors.date = 'Site mobilisation does not run on Sundays.';
    }
  }
  return errors;
}

export default function BidDialog({ open, onClose }) {
  const dialogRef = useRef(null);
  const nameRef = useRef(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open) {
      if (!dlg.open) {
        dlg.showModal();
        if (receipt) {
          setReceipt(null);
          setErrors({});
          setForm(EMPTY_FORM);
        }
        window.setTimeout(() => nameRef.current?.focus(), 40);
      }
    } else if (dlg.open) {
      dlg.close();
    }
  }, [open, receipt]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return undefined;
    const onNativeClose = () => {
      if (open) onClose();
    };
    dlg.addEventListener('close', onNativeClose);
    return () => dlg.removeEventListener('close', onNativeClose);
  }, [open, onClose]);

  const setField = useCallback((key) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((errs) => {
      if (!errs[key]) return errs;
      const next = { ...errs };
      delete next[key];
      return next;
    });
  }, []);

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      const first = Object.keys(errs)[0];
      const el = dialogRef.current?.querySelector(`[name="${first}"]`);
      if (el && el.focus) el.focus();
      return;
    }
    setReceipt({ ref: makeRef(), ...form });
  };

  const submitAnother = () => {
    setReceipt(null);
    setErrors({});
    setForm(EMPTY_FORM);
    window.setTimeout(() => nameRef.current?.focus(), 40);
  };

  const onBackdrop = (e) => {
    if (e.target === dialogRef.current) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="bid-dialog"
      aria-labelledby="bid-title"
      onClick={onBackdrop}
      data-bid-dialog
    >
      <div className="bid-inner">
        <header className="bid-header">
          <div>
            <p className="eyebrow mono">STRUCTURAL BID · KESTREL</p>
            <h2 id="bid-title" className="bid-title">
              {receipt ? 'Bid request logged.' : 'Request a structural bid.'}
            </h2>
          </div>
          <button
            type="button"
            className="bid-close"
            onClick={onClose}
            aria-label="Close bid dialog"
            data-bid-close
          >
            ✕
          </button>
        </header>

        {receipt ? (
          <div className="bid-receipt" role="status" aria-live="polite">
            <p className="receipt-label mono">CONFIRMATION REFERENCE</p>
            <p className="receipt-ref mono" data-receipt-ref>
              {receipt.ref}
            </p>
            <p className="receipt-body">
              Thanks {receipt.name.split(' ')[0]} — your enquiry is with the pre-construction desk.
              Keep the reference above for any follow-up.
            </p>
            <dl className="receipt-grid mono">
              <div>
                <dt>PROJECT TYPE</dt>
                <dd>{receipt.type}</dd>
              </div>
              <div>
                <dt>SITE</dt>
                <dd>{receipt.site}</dd>
              </div>
              <div>
                <dt>REQUIRED START</dt>
                <dd>{receipt.date}</dd>
              </div>
              <div>
                <dt>BUDGET</dt>
                <dd>{receipt.budget}</dd>
              </div>
            </dl>
            <div className="receipt-actions">
              <button type="button" className="btn btn-amber" onClick={onClose} data-bid-done>
                Close
              </button>
              <button type="button" className="btn btn-ghost-dark" onClick={submitAnother} data-submit-another>
                Submit another
              </button>
            </div>
          </div>
        ) : (
          <form className="bid-form" onSubmit={onSubmit} noValidate data-bid-form>
            <p className="bid-intro">
              Tell us about the site and the frame. Dates under 14 days out and Sundays are
              rejected — site mobilisation needs a clear week of notice.
            </p>

            <div className="bid-grid">
              <div className={`field ${errors.name ? 'has-error' : ''}`}>
                <label htmlFor="bid-name" className="field-label mono">
                  FULL NAME *
                </label>
                <input
                  ref={nameRef}
                  id="bid-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={setField('name')}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'err-name' : undefined}
                />
                {errors.name && (
                  <p className="field-error mono" id="err-name" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="bid-company" className="field-label mono">
                  COMPANY
                </label>
                <input
                  id="bid-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={form.company}
                  onChange={setField('company')}
                />
              </div>

              <div className={`field ${errors.email ? 'has-error' : ''}`}>
                <label htmlFor="bid-email" className="field-label mono">
                  WORK EMAIL *
                </label>
                <input
                  id="bid-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={setField('email')}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'err-email' : undefined}
                />
                {errors.email && (
                  <p className="field-error mono" id="err-email" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className={`field ${errors.phone ? 'has-error' : ''}`}>
                <label htmlFor="bid-phone" className="field-label mono">
                  PHONE
                </label>
                <input
                  id="bid-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={setField('phone')}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'err-phone' : undefined}
                />
                {errors.phone && (
                  <p className="field-error mono" id="err-phone" role="alert">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div className={`field ${errors.type ? 'has-error' : ''}`}>
                <label htmlFor="bid-type" className="field-label mono">
                  PROJECT TYPE *
                </label>
                <select id="bid-type" name="type" value={form.type} onChange={setField('type')}>
                  {PROJECT_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className={`field ${errors.site ? 'has-error' : ''}`}>
                <label htmlFor="bid-site" className="field-label mono">
                  SITE CITY / POSTCODE *
                </label>
                <input
                  id="bid-site"
                  name="site"
                  type="text"
                  value={form.site}
                  onChange={setField('site')}
                  aria-invalid={Boolean(errors.site)}
                  aria-describedby={errors.site ? 'err-site' : undefined}
                />
                {errors.site && (
                  <p className="field-error mono" id="err-site" role="alert">
                    {errors.site}
                  </p>
                )}
              </div>

              <div className={`field ${errors.date ? 'has-error' : ''}`}>
                <label htmlFor="bid-date" className="field-label mono">
                  REQUIRED START DATE *
                </label>
                <input
                  id="bid-date"
                  name="date"
                  type="date"
                  value={form.date}
                  onChange={setField('date')}
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby={errors.date ? 'err-date bid-date-hint' : 'bid-date-hint'}
                />
                <p className="field-hint mono" id="bid-date-hint">
                  14 days’ notice · weekdays &amp; Saturdays only
                </p>
                {errors.date && (
                  <p className="field-error mono" id="err-date" role="alert">
                    {errors.date}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="bid-budget" className="field-label mono">
                  BUDGET RANGE
                </label>
                <select id="bid-budget" name="budget" value={form.budget} onChange={setField('budget')}>
                  {BUDGETS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field field-full">
                <label htmlFor="bid-notes" className="field-label mono">
                  SITE NOTES
                </label>
                <textarea
                  id="bid-notes"
                  name="notes"
                  rows="3"
                  value={form.notes}
                  onChange={setField('notes')}
                  placeholder="Plot size, access constraints, crane radius, programme…"
                />
              </div>
            </div>

            <div className="bid-actions">
              <button type="submit" className="btn btn-amber" data-bid-submit>
                Submit bid request →
              </button>
              <button type="button" className="btn btn-ghost-dark" onClick={onClose}>
                Cancel
              </button>
              <span className="bid-small mono">REF FORMAT KS-XXXXX · ENQUIRY IS A DEMO</span>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
