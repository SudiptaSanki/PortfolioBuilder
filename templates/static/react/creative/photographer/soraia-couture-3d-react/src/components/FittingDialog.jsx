import { useEffect, useMemo, useRef, useState } from 'react';
import { FITTING_INTERESTS, FITTING_LOCATIONS, FITTING_SLOTS } from '../data/commissions';
import { setLock } from '../lib/scrollLock';

const todayISO = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

const BASE_FORM = {
  name: '',
  email: '',
  interest: 'Private Fitting',
  date: '',
  slot: '12:00',
  location: FITTING_LOCATIONS[0],
  notes: ''
};

export default function FittingDialog({ open, prefill, onClose, reduced }) {
  const dialogRef = useRef(null);
  const openRef = useRef(open);
  openRef.current = open;
  const [form, setForm] = useState(BASE_FORM);
  const [regarding, setRegarding] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [refCode, setRefCode] = useState('');
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(0);

  // Open / reset whenever the dialog is summoned.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return undefined;
    if (open) {
      const p = prefill || {};
      setForm({
        ...BASE_FORM,
        interest: FITTING_INTERESTS.includes(p.interest) ? p.interest : 'Private Fitting',
        notes: p.brief || ''
      });
      setRegarding(p.regarding || '');
      setErrors({});
      setSubmitted(false);
      setRefCode('');
      setCopied(false);
      if (!d.open) d.showModal();
      setLock('dialog-open', true);
      const t = setTimeout(() => {
        const first = d.querySelector('[data-field="name"]');
        if (first) first.focus({ preventScroll: true });
      }, 90);
      return () => clearTimeout(t);
    }
    if (d.open) d.close();
    setLock('dialog-open', false);
    return undefined;
  }, [open, prefill]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return undefined;
    const syncFromDom = () => {
      if (!d.open) {
        setLock('dialog-open', false);
        if (openRef.current) onClose();
      }
    };
    d.addEventListener('close', syncFromDom);
    // Also watch the [open] attribute so Escape / cancel paths can never leave the scroll lock behind.
    let mo = null;
    if (typeof MutationObserver !== 'undefined') {
      mo = new MutationObserver(() => {
        if (!d.open) syncFromDom();
      });
      mo.observe(d, { attributes: true, attributeFilter: ['open'] });
    }
    return () => {
      d.removeEventListener('close', syncFromDom);
      if (mo) mo.disconnect();
    };
  }, [onClose]);

  useEffect(
    () => () => {
      clearTimeout(copyTimer.current);
      setLock('dialog-open', false);
    },
    []
  );

  const setField = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Please add your name';
    if (!form.email.trim()) errs.email = 'Please add your email';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errs.email = 'That email address doesn’t look right';
    if (!form.date) errs.date = 'Choose a preferred date';
    else if (form.date < todayISO()) errs.date = 'Choose today or a later date';
    if (!form.slot) errs.slot = 'Choose a time slot';
    if (!form.location) errs.location = 'Choose a fitting room';
    return errs;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    const keys = Object.keys(errs);
    if (keys.length) {
      const firstEl = dialogRef.current && dialogRef.current.querySelector(`[data-field="${keys[0]}"]`);
      if (firstEl) firstEl.focus({ preventScroll: true });
      return;
    }
    const code = `SA-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setRefCode(code);
    setSubmitted(true);
    setCopied(false);
  };

  const summaryText = useMemo(
    () =>
      [
        `Soraia Atelier — fitting request ${refCode}`,
        `Name: ${form.name.trim()}`,
        `Email: ${form.email.trim()}`,
        `Request: ${form.interest}`,
        regarding ? `Regarding: ${regarding}` : '',
        `Preferred: ${form.date} at ${form.slot}`,
        `Where: ${form.location}`,
        form.notes.trim() ? `Notes: ${form.notes.trim()}` : ''
      ]
        .filter(Boolean)
        .join('\n'),
    [refCode, form, regarding]
  );

  const copyDetails = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(summaryText);
    } catch (err) {
      /* clipboard unavailable in headless — still confirm the copy intent */
    }
    setCopied(true);
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(false), 1800);
  };

  const requestClose = () => {
    const d = dialogRef.current;
    if (d && d.open) d.close();
    setLock('dialog-open', false);
    if (openRef.current) onClose();
  };

  const onBackdrop = (e) => {
    if (e.target === dialogRef.current) requestClose();
  };

  const fieldError = (key) =>
    errors[key] ? (
      <p className="field-error" data-error={key} id={`fitting-error-${key}`}>
        {errors[key]}
      </p>
    ) : null;

  return (
    <dialog
      ref={dialogRef}
      className="fitting-dialog"
      data-fitting-dialog
      aria-labelledby="fitting-dialog-title"
      onClick={onBackdrop}
    >
      <div className="fitting-card">
        <div className="fitting-head">
          <span className="mono-label">
            PRIVATE FITTING — APPOINTMENT REQUEST{reduced ? '' : ''}
          </span>
          <button
            type="button"
            className="dialog-close"
            onClick={requestClose}
            data-dialog-close
            data-cursor-label="CLOSE"
            aria-label="Close fitting request"
          >
            <span />
            <span />
          </button>
        </div>

        {!submitted ? (
          <form className="fitting-form" onSubmit={onSubmit} noValidate data-fitting-form>
            <div className="fitting-intro">
              <h2 id="fitting-dialog-title" className="fitting-title">
                Book a private fitting
              </h2>
              <p>
                Tell us who you are and when suits you. Soraia replies personally within two atelier days
                with cloth options and a confirmed slot.
              </p>
              {regarding && (
                <p className="fitting-regarding" data-regarding>
                  <span className="mono-label">REGARDING</span> {regarding}
                </p>
              )}
            </div>

            <div className="fitting-grid">
              <label className="field">
                <span className="field-label">Name *</span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setField('name', e.target.value)}
                  data-field="name"
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'fitting-error-name' : undefined}
                  placeholder="Your full name"
                  autoComplete="name"
                />
                {fieldError('name')}
              </label>

              <label className="field">
                <span className="field-label">Email *</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setField('email', e.target.value)}
                  data-field="email"
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'fitting-error-email' : undefined}
                  placeholder="you@studio.com"
                  autoComplete="email"
                />
                {fieldError('email')}
              </label>

              <label className="field">
                <span className="field-label">Request</span>
                <select
                  value={form.interest}
                  onChange={(e) => setField('interest', e.target.value)}
                  data-field="interest"
                >
                  {FITTING_INTERESTS.map((i) => (
                    <option key={i} value={i}>
                      {i}
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span className="field-label">Prefer a date *</span>
                <input
                  type="date"
                  value={form.date}
                  min={todayISO()}
                  onChange={(e) => setField('date', e.target.value)}
                  data-field="date"
                  aria-invalid={errors.date ? 'true' : 'false'}
                  aria-describedby={errors.date ? 'fitting-error-date' : undefined}
                />
                {fieldError('date')}
              </label>

              <label className="field">
                <span className="field-label">Time slot</span>
                <select
                  value={form.slot}
                  onChange={(e) => setField('slot', e.target.value)}
                  data-field="slot"
                >
                  {FITTING_SLOTS.map((s) => (
                    <option key={s} value={s}>
                      {s} WET · 45 min
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span className="field-label">Fitting room</span>
                <select
                  value={form.location}
                  onChange={(e) => setField('location', e.target.value)}
                  data-field="location"
                >
                  {FITTING_LOCATIONS.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </label>

              <label className="field field-wide">
                <span className="field-label">Occasion / brief</span>
                <textarea
                  rows="3"
                  value={form.notes}
                  onChange={(e) => setField('notes', e.target.value)}
                  data-field="notes"
                  placeholder="The occasion, the date, a look you already love…"
                />
              </label>
            </div>

            <div className="fitting-foot">
              <p className="fitting-note">
                No payment is taken here — the atelier confirms availability and scope first.
              </p>
              <div className="fitting-actions">
                <button type="button" className="btn btn-ghost" onClick={requestClose} data-cursor-label="BACK">
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-copper"
                  data-fitting-submit
                  data-magnetic
                  data-cursor-label="SEND"
                >
                  Request fitting <span aria-hidden="true">↗</span>
                </button>
              </div>
            </div>
          </form>
        ) : (
          <div className="fitting-success" data-fitting-success>
            <span className="mono-label">APPOINTMENT REQUESTED — {refCode}</span>
            <h2 id="fitting-dialog-title" className="fitting-title">
              Thank you, <em>{form.name.trim().split(/\s+/)[0]}.</em>
            </h2>
            <p className="fitting-success-lede">
              Your request has been noted for the atelier. Soraia will confirm your slot by email at{' '}
              <b>{form.email.trim()}</b> within two working days.
            </p>
            <dl className="fitting-summary">
              <div>
                <dt>Request</dt>
                <dd data-success="interest">{form.interest}</dd>
              </div>
              {regarding && (
                <div>
                  <dt>Regarding</dt>
                  <dd>{regarding}</dd>
                </div>
              )}
              <div>
                <dt>Preferred</dt>
                <dd data-success="date">
                  {form.date} · {form.slot}
                </dd>
              </div>
              <div>
                <dt>Where</dt>
                <dd data-success="location">{form.location}</dd>
              </div>
              {form.notes.trim() && (
                <div>
                  <dt>Brief</dt>
                  <dd>{form.notes.trim()}</dd>
                </div>
              )}
              <div>
                <dt>Reference</dt>
                <dd>
                  <span data-fitting-ref>{refCode}</span>
                </dd>
              </div>
            </dl>
            <div className="fitting-success-actions">
              <button type="button" className="btn btn-copper" onClick={copyDetails} data-copy-fitting>
                {copied ? 'COPIED ✓' : 'Copy details'}
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => {
                  setSubmitted(false);
                  setCopied(false);
                }}
                data-edit-fitting
              >
                Edit request
              </button>
              <button type="button" className="btn btn-ghost" onClick={requestClose} data-cursor-label="CLOSE">
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
