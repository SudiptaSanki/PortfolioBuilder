'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { BRAND, INQUIRY_TYPES } from '../lib/data.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isoDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function prettyDate(str) {
  if (!str) return 'Flexible';
  const d = new Date(`${str}T00:00:00`);
  if (Number.isNaN(d.getTime())) return str;
  return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

const EMPTY = { name: '', email: '', org: '', type: 'Keynote', date: '', audience: '', message: '' };

/* Speaking & Collaboration Inquiry <dialog> — validated request form with a confirmation
   state. Static demo: nothing is sent; the prepared inquiry is stored in this browser only. */
export default function InquiryDialog({ open, preset, onClose }) {
  const dialogRef = useRef(null);
  const nameRef = useRef(null);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const limits = useMemo(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const maxDate = new Date(today.getTime() + 540 * 86400000);
    return { min: isoDate(today), max: isoDate(maxDate) };
  }, [open]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) {
      setSubmitted(null);
      setErrors({});
      const type = preset?.type && INQUIRY_TYPES.includes(preset.type) ? preset.type : 'Keynote';
      const ctx = preset?.context ? `I’d like to ask about ${preset.context}. ` : '';
      setForm({ ...EMPTY, type, message: ctx });
      d.showModal();
      window.setTimeout(() => {
        d.scrollTop = 0;
        nameRef.current?.focus({ preventScroll: true });
      }, 40);
    }
    if (!open && d.open) d.close();
  }, [open, preset]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return undefined;
    const onNativeClose = () => {
      if (open) onClose();
    };
    d.addEventListener('close', onNativeClose);
    return () => d.removeEventListener('close', onNativeClose);
  }, [open, onClose]);

  const set = (k) => (e) => {
    const v = e.target.value;
    setForm((prev) => ({ ...prev, [k]: v }));
    setErrors((prev) => (prev[k] ? { ...prev, [k]: undefined } : prev));
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name (2 or more characters).';
    if (!EMAIL_RE.test(form.email.trim())) next.email = 'Enter a valid email, e.g. name@venue.org.';
    if (!INQUIRY_TYPES.includes(form.type)) next.type = 'Choose an inquiry type.';
    if (form.date) {
      if (form.date < limits.min) next.date = 'Pick a date from today onward.';
      else if (form.date > limits.max) next.date = 'Pick a date within the next 18 months.';
    }
    if (form.audience && (Number.isNaN(Number(form.audience)) || Number(form.audience) < 1)) {
      next.audience = 'Audience size should be a positive number (or leave it blank).';
    }
    if (form.message.trim().length < 12) next.message = 'Tell me a little more (at least 12 characters).';
    return next;
  };

  const submit = (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) {
      dialogRef.current?.querySelector(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }
    const code = Math.random().toString(36).slice(2, 8).toUpperCase();
    const record = {
      ref: `HO-${code}`,
      name: form.name.trim(),
      email: form.email.trim(),
      org: form.org.trim(),
      type: form.type,
      date: form.date,
      audience: form.audience.trim(),
      message: form.message.trim(),
      preparedAt: new Date().toISOString(),
    };
    try {
      const prev = JSON.parse(window.localStorage.getItem('helio.inquiries') || '[]');
      const list = Array.isArray(prev) ? prev : [];
      list.push(record);
      window.localStorage.setItem('helio.inquiries', JSON.stringify(list.slice(-10)));
    } catch { /* storage can be blocked in private mode */ }
    setSubmitted(record);
    if (dialogRef.current) dialogRef.current.dataset.submitted = '1';
    window.setTimeout(() => {
      dialogRef.current?.querySelector('[data-testid="inq-close"]')?.focus({ preventScroll: true });
    }, 40);
  };

  const again = () => {
    if (dialogRef.current) dialogRef.current.dataset.submitted = '0';
    setSubmitted(null);
    setErrors({});
    window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 30);
  };

  const errKeys = Object.keys(errors).filter((k) => errors[k]);

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby="inquiry-title"
      data-testid="inquiry-dialog"
      data-submitted={submitted ? '1' : '0'}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="modal__inner">
        {!submitted ? (
          <>
            <header className="modal__head">
              <div>
                <p className="kicker"><span>✦</span> Speaking &amp; collaboration inquiry</p>
                <h2 className="modal__title" id="inquiry-title">Let’s plan a night under the dome.</h2>
              </div>
              <button type="button" className="modal__close" data-testid="inquiry-close" onClick={onClose} aria-label="Close inquiry form">
                ✕
              </button>
            </header>

            <form className="inquiry-form" data-testid="inquiry-form" onSubmit={submit} noValidate>
              {errKeys.length > 0 && (
                <div className="form-alert" role="alert" data-testid="inq-errors">
                  Please check {errKeys.length === 1 ? 'one field' : `${errKeys.length} fields`} below.
                </div>
              )}

              <div className="field-grid">
                <label className="field">
                  <span className="field__label">Name <i>*</i></span>
                  <input
                    ref={nameRef}
                    name="name"
                    data-testid="inq-name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={set('name')}
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                    placeholder="Who is writing?"
                  />
                  {errors.name && <span className="field__err" id="err-name">{errors.name}</span>}
                </label>

                <label className="field">
                  <span className="field__label">Email <i>*</i></span>
                  <input
                    name="email"
                    data-testid="inq-email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={set('email')}
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                    placeholder="name@venue.org"
                  />
                  {errors.email && <span className="field__err" id="err-email">{errors.email}</span>}
                </label>

                <label className="field">
                  <span className="field__label">Organisation / venue</span>
                  <input
                    name="org"
                    data-testid="inq-org"
                    type="text"
                    autoComplete="organization"
                    value={form.org}
                    onChange={set('org')}
                    placeholder="Planetarium, school, festival…"
                  />
                </label>

                <label className="field">
                  <span className="field__label">Enquiry type <i>*</i></span>
                  <select name="type" data-testid="inq-type" value={form.type} onChange={set('type')}>
                    {INQUIRY_TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                  {errors.type && <span className="field__err" id="err-type">{errors.type}</span>}
                </label>

                <label className="field">
                  <span className="field__label">Preferred date</span>
                  <input
                    name="date"
                    data-testid="inq-date"
                    type="date"
                    min={limits.min}
                    max={limits.max}
                    value={form.date}
                    onChange={set('date')}
                    aria-invalid={errors.date ? 'true' : 'false'}
                    aria-describedby={errors.date ? 'err-date' : undefined}
                  />
                  {errors.date && <span className="field__err" id="err-date">{errors.date}</span>}
                </label>

                <label className="field">
                  <span className="field__label">Audience size</span>
                  <input
                    name="audience"
                    data-testid="inq-audience"
                    type="number"
                    min="1"
                    inputMode="numeric"
                    value={form.audience}
                    onChange={set('audience')}
                    aria-invalid={errors.audience ? 'true' : 'false'}
                    aria-describedby={errors.audience ? 'err-audience' : undefined}
                    placeholder="e.g. 180"
                  />
                  {errors.audience && <span className="field__err" id="err-audience">{errors.audience}</span>}
                </label>
              </div>

              <label className="field field--full">
                <span className="field__label">Message <i>*</i></span>
                <textarea
                  name="message"
                  data-testid="inq-message"
                  rows={4}
                  value={form.message}
                  onChange={set('message')}
                  aria-invalid={errors.message ? 'true' : 'false'}
                  aria-describedby={errors.message ? 'err-message' : undefined}
                  placeholder="What is the occasion, the room, and what would you like the audience to leave thinking about?"
                />
                {errors.message && <span className="field__err" id="err-message">{errors.message}</span>}
              </label>

              <div className="modal__actions">
                <button type="submit" className="btn btn--primary" data-testid="inq-submit">
                  Send inquiry <span aria-hidden="true">↗</span>
                </button>
                <p className="modal__fine">
                  Demo form: nothing is transmitted or emailed. Your inquiry is prepared and saved in
                  this browser only. Real contact: <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                </p>
              </div>
            </form>
          </>
        ) : (
          <div className="inq-success" data-testid="inq-success" data-ref={submitted.ref}>
            <p className="kicker"><span>✦</span> Inquiry prepared · {submitted.ref}</p>
            <h2 className="modal__title" id="inquiry-title">Thank you, {submitted.name.split(' ')[0]}.</h2>
            <p className="inq-success__lede">
              Your inquiry is ready. This demo does not send email, so nothing left your browser —
              in a live site this is where the confirmation would reach Dr. Herrera’s inbox.
            </p>
            <dl className="inq-summary">
              <div><dt>Reference</dt><dd data-testid="inq-ref">{submitted.ref}</dd></div>
              <div><dt>Type</dt><dd>{submitted.type}</dd></div>
              <div><dt>Preferred date</dt><dd>{prettyDate(submitted.date)}</dd></div>
              <div><dt>Audience</dt><dd>{submitted.audience ? `${submitted.audience} people` : 'Not specified'}</dd></div>
              <div><dt>From</dt><dd>{submitted.name}{submitted.org ? ` — ${submitted.org}` : ''} · {submitted.email}</dd></div>
              <div><dt>Message</dt><dd>{submitted.message}</dd></div>
            </dl>
            <div className="modal__actions">
              <button type="button" className="btn btn--ink" data-testid="inq-again" onClick={again}>
                Edit request
              </button>
              <button type="button" className="btn btn--primary" data-testid="inq-close" onClick={onClose}>
                Done <span aria-hidden="true">✓</span>
              </button>
            </div>
            <p className="modal__fine">Saved to this browser only · reference {submitted.ref}</p>
          </div>
        )}
      </div>
    </dialog>
  );
}
