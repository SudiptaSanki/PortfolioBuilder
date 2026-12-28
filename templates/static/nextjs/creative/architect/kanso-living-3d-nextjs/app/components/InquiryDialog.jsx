'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BRAND, RESIDENCES } from '../lib/data.js';

function isoDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function prettyDate(str) {
  const d = new Date(`${str}T00:00:00`);
  if (Number.isNaN(d.getTime())) return str;
  return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* Private Viewing / Inquiry <dialog> — validated request form with a confirmation state. */
export default function InquiryDialog({ open, residence, onClose }) {
  const dialogRef = useRef(null);
  const firstFieldRef = useRef(null);
  const [form, setForm] = useState({ name: '', email: '', residence: '', date: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const limits = useMemo(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const tomorrow = new Date(today.getTime() + 86400000);
    const max = new Date(today.getTime() + 90 * 86400000);
    return { min: isoDate(tomorrow), max: isoDate(max) };
  }, [open]);

  // Open / close the native dialog in step with props.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) {
      setSubmitted(null);
      setErrors({});
      setForm((prev) => ({ ...prev, residence: residence?.code || '' }));
      d.showModal();
      window.setTimeout(() => {
        d.scrollTop = 0;
        firstFieldRef.current?.focus({ preventScroll: true });
      }, 30);
    }
    if (!open && d.open) d.close();
  }, [open, residence]);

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
    if (form.name.trim().length < 2) next.name = 'Please enter your name (2+ characters).';
    if (!EMAIL_RE.test(form.email.trim())) next.email = 'Enter a valid email, e.g. name@example.com.';
    if (!form.date) {
      next.date = 'Choose a preferred viewing date.';
    } else if (form.date < limits.min || form.date > limits.max) {
      next.date = 'Choose a date within the next 90 days.';
    } else {
      const d = new Date(`${form.date}T00:00:00`);
      if (d.getDay() === 0) next.date = 'Closed Sundays — pick Tuesday to Saturday.';
    }
    return next;
  };

  const submit = (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) {
      const firstKey = Object.keys(next)[0];
      dialogRef.current?.querySelector(`[name="${firstKey}"]`)?.focus();
      return;
    }
    const chosen = RESIDENCES.find((r) => r.code === form.residence);
    const code = chosen ? chosen.code.replace(/\D/g, '') : '00';
    const ref = `KL-${code}-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmitted({
      ref,
      name: form.name.trim(),
      email: form.email.trim(),
      residence: chosen ? `${chosen.code} — ${chosen.name}` : 'Not sure yet — advise me',
      date: form.date,
      message: form.message.trim(),
    });
  };

  const edit = useCallback(() => setSubmitted(null), []);

  return (
    <dialog
      ref={dialogRef}
      className="modal inquiry-modal"
      aria-labelledby="inquiry-title"
      data-testid="inquiry-dialog"
      onClick={(e) => { if (e.target === dialogRef.current) onClose(); }}
    >
      <div className="modal__inner">
        <header className="modal__head">
          <div>
            <p className="kicker"><span>05</span> Private viewing request</p>
            <h3 id="inquiry-title" className="modal__title">{submitted ? 'Request received.' : 'Meet the residence in person.'}</h3>
          </div>
          <button type="button" className="modal__close" onClick={onClose} aria-label="Close viewing request" data-testid="inquiry-close" data-hover data-cursor="ESC">✕</button>
        </header>

        {!submitted ? (
          <form className="inquiry-form" onSubmit={submit} noValidate data-testid="inquiry-form">
            <p className="inquiry-form__intro">
              Tell us which residence interests you and when you can visit. We reply within one working day, Tuesday to Saturday.
            </p>

            <div className="field-grid">
              <div className={`field${errors.name ? ' has-error' : ''}`}>
                <label htmlFor="inq-name">Full name</label>
                <input
                  ref={firstFieldRef}
                  id="inq-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={set('name')}
                  placeholder="e.g. Aiko Tanaka"
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'err-name' : undefined}
                  data-testid="inq-name"
                />
                {errors.name ? (
                  <p className="field__error" id="err-name" role="alert" data-testid="error-name">{errors.name}</p>
                ) : (
                  <p className="field__hint" aria-hidden="true">As it should appear on the viewing pass</p>
                )}
              </div>

              <div className={`field${errors.email ? ' has-error' : ''}`}>
                <label htmlFor="inq-email">Email</label>
                <input
                  id="inq-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={set('email')}
                  placeholder="name@example.com"
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'err-email' : undefined}
                  data-testid="inq-email"
                />
                {errors.email ? (
                  <p className="field__error" id="err-email" role="alert" data-testid="error-email">{errors.email}</p>
                ) : (
                  <p className="field__hint" aria-hidden="true">We reply within one working day</p>
                )}
              </div>

              <div className="field">
                <label htmlFor="inq-residence">Residence of interest</label>
                <select id="inq-residence" name="residence" value={form.residence} onChange={set('residence')} data-testid="inq-residence">
                  <option value="">Not sure yet — advise me</option>
                  {RESIDENCES.map((r) => (
                    <option key={r.code} value={r.code}>{r.code} — {r.name}, {r.place}</option>
                  ))}
                </select>
              </div>

              <div className={`field${errors.date ? ' has-error' : ''}`}>
                <label htmlFor="inq-date">Preferred viewing date</label>
                <input
                  id="inq-date"
                  name="date"
                  type="date"
                  value={form.date}
                  min={limits.min}
                  max={limits.max}
                  onChange={set('date')}
                  aria-invalid={errors.date ? 'true' : 'false'}
                  aria-describedby={errors.date ? 'err-date' : 'hint-date'}
                  data-testid="inq-date"
                />
                {errors.date ? (
                  <p className="field__error" id="err-date" role="alert" data-testid="error-date">{errors.date}</p>
                ) : (
                  <p className="field__hint" id="hint-date">Tue – Sat · within the next 90 days · 10:00 or 15:00</p>
                )}
              </div>
            </div>

            <div className="field">
              <label htmlFor="inq-message">Anything we should know? <small>optional</small></label>
              <textarea
                id="inq-message"
                name="message"
                rows={3}
                value={form.message}
                onChange={set('message')}
                placeholder="Timeline, family size, must-have finishes…"
                data-testid="inq-message"
              />
            </div>

            <div className="inquiry-form__foot">
              <p>Or call the studio directly: <a href={`tel:${BRAND.phone.replace(/\s/g, '')}`} data-hover data-cursor="CALL">{BRAND.phone}</a> · {BRAND.hours}</p>
              <div className="inquiry-form__actions">
                <button type="button" className="btn btn--ghost" onClick={onClose} data-hover>Cancel</button>
                <button type="submit" className="btn btn--amber" data-testid="inq-submit" data-hover data-cursor="SEND">Send request <span aria-hidden="true">↗</span></button>
              </div>
            </div>
          </form>
        ) : (
          <div className="inquiry-done" data-testid="inquiry-confirmation">
            <p className="inquiry-done__ref"><small>Reference</small><b data-testid="inquiry-ref">{submitted.ref}</b></p>
            <dl className="inquiry-done__rows">
              <div><dt>Name</dt><dd>{submitted.name}</dd></div>
              <div><dt>Email</dt><dd>{submitted.email}</dd></div>
              <div><dt>Residence</dt><dd>{submitted.residence}</dd></div>
              <div><dt>Preferred date</dt><dd>{prettyDate(submitted.date)}, 10:00 or 15:00</dd></div>
              {submitted.message && <div><dt>Notes</dt><dd>{submitted.message}</dd></div>}
            </dl>
            <p className="inquiry-done__note">
              A member of the studio will confirm your viewing slot by email within one working day. This is a demonstration form — no data leaves this page.
            </p>
            <div className="inquiry-form__actions">
              <button type="button" className="btn btn--ghost" onClick={edit} data-hover>Edit request</button>
              <button type="button" className="btn btn--amber" onClick={onClose} data-testid="inquiry-done" data-hover>Done</button>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
