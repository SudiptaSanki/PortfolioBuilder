'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { INQUIRY, TALKS } from '../lib/data';
import { useModalDialog } from './useModalDialog';

const EMPTY = {
  name: '',
  email: '',
  org: '',
  event: '',
  date: '',
  format: '',
  city: '',
  budget: '',
  talk: '',
  message: '',
};

const ORDER = ['name', 'email', 'event', 'format', 'date', 'message'];

function validate(v) {
  const e = {};
  if (!v.name.trim() || v.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) {
    e.email = 'Enter a valid email address, like name@company.com.';
  }
  if (!v.event.trim() || v.event.trim().length < 2) e.event = 'Please name the event or company.';
  if (!v.format) e.format = 'Choose a format.';
  if (v.date) {
    const d = new Date(`${v.date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (Number.isNaN(d.getTime())) e.date = 'Use the date picker or YYYY-MM-DD.';
    else if (d < today) e.date = 'Pick a date from today onward.';
  }
  if (v.message.trim().length < 20) e.message = 'Tell us a little more, at least 20 characters.';
  return e;
}

export default function InquiryDialog({ inquiry, onClose }) {
  const open = !!inquiry;
  const preselectedTalk = inquiry?.talkId || '';
  const instanceKey = inquiry?.at || 0;
  const ref = useModalDialog(open, onClose);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);
  const [minDate, setMinDate] = useState('');
  const fieldRefs = useRef({});
  const firstFieldDone = useRef(false);

  useEffect(() => {
    const d = new Date();
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    setMinDate(iso);
  }, []);

  // Reset the whole form each time the dialog opens (fresh id or reopened).
  useEffect(() => {
    if (open) {
      setValues({ ...EMPTY, talk: preselectedTalk });
      setErrors({});
      setSent(null);
      firstFieldDone.current = false;
    }
  }, [open, preselectedTalk, instanceKey]);

  // Focus the name field once the dialog is on screen (native showModal focuses the close button first).
  useEffect(() => {
    if (!open) return undefined;
    const t = window.setTimeout(() => {
      if (!firstFieldDone.current && fieldRefs.current.name) {
        firstFieldDone.current = true;
        fieldRefs.current.name.focus();
      }
    }, 70);
    return () => window.clearTimeout(t);
  }, [open, instanceKey]);

  const set = (k) => (e) => {
    const val = e.target.value;
    setValues((v) => ({ ...v, [k]: val }));
    setErrors((prev) => {
      if (!prev[k]) return prev;
      const next = { ...prev };
      delete next[k];
      return next;
    });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    const firstKey = ORDER.find((k) => errs[k]);
    if (firstKey) {
      const el = fieldRefs.current[firstKey];
      if (el) el.focus();
      return;
    }
    setSent({
      name: values.name.trim(),
      email: values.email.trim(),
      event: values.event.trim(),
      format: values.format,
      talk: values.talk,
    });
  };

  const sentTalk = useMemo(() => TALKS.find((t) => t.id === sent?.talk) || null, [sent]);

  useEffect(() => {
    if (sent) {
      const t = window.setTimeout(() => document.getElementById('inquiry-title')?.focus?.(), 40);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [sent]);

  const bind = (k) => ({
    id: `inq-${k}`,
    name: k,
    value: values[k],
    onChange: set(k),
    ref: (el) => {
      fieldRefs.current[k] = el;
    },
    'aria-invalid': errors[k] ? 'true' : undefined,
    'aria-describedby': errors[k] ? `err-${k}` : undefined,
  });

  const fieldClass = (k) => `inq-field${errors[k] ? ' is-invalid' : ''}`;

  return (
    <dialog ref={ref} className="inquiry" data-testid="inquiry-dialog" aria-labelledby="inquiry-title">
      <div className="inquiry__scroll">
        <div className="sheet__top">
          <p className="sheet__eyebrow">{sent ? 'Inquiry sent' : 'Speaking inquiry'}</p>
          <button
            type="button"
            className="dialog-close"
            data-testid="inquiry-close"
            onClick={onClose}
            aria-label="Close speaking inquiry"
          >
            Close <span className="dialog-close__x" aria-hidden="true">×</span>
          </button>
        </div>

        {sent ? (
          <div className="inq-success" data-testid="inquiry-success" role="status">
            <h2 className="inq-success__title" id="inquiry-title" tabIndex={-1}>
              Inquiry received
            </h2>
            <p className="inq-success__text">
              Thanks, <strong>{sent.name}</strong>. Nadia&apos;s team will reply to <strong>{sent.email}</strong> within
              two business days about <strong>{sent.event}</strong>
              {sentTalk ? (
                <>
                  {' '}
                  and <strong>{sentTalk.title}</strong>
                </>
              ) : null}
              .
            </p>
            <p className="inq-success__demo">{INQUIRY.demoNote}</p>
            <div className="sheet__actions">
              <button type="button" className="btn btn--gold" data-testid="inquiry-done" onClick={onClose}>
                Back to the site
              </button>
            </div>
          </div>
        ) : (
          <>
            <h2 className="sheet__title" id="inquiry-title">
              Speaking inquiry
            </h2>
            <p className="inquiry__intro">{INQUIRY.note}</p>

            <form className="inq-form" noValidate onSubmit={onSubmit} data-testid="inquiry-form">
              <div className={fieldClass('name')}>
                <label className="inq-label" htmlFor="inq-name">
                  Full name <b aria-hidden="true">*</b>
                </label>
                <input
                  {...bind('name')}
                  className="inq-input"
                  type="text"
                  autoComplete="name"
                  placeholder="First and last name"
                  maxLength={120}
                  required
                />
                {errors.name ? (
                  <p className="inq-error" id="err-name" role="alert">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div className={fieldClass('email')}>
                <label className="inq-label" htmlFor="inq-email">
                  Email <b aria-hidden="true">*</b>
                </label>
                <input
                  {...bind('email')}
                  className="inq-input"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="name@company.com"
                  maxLength={160}
                  required
                />
                {errors.email ? (
                  <p className="inq-error" id="err-email" role="alert">
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div className={fieldClass('org')}>
                <label className="inq-label" htmlFor="inq-org">
                  Organisation
                </label>
                <input
                  {...bind('org')}
                  className="inq-input"
                  type="text"
                  autoComplete="organization"
                  placeholder="Company or team"
                  maxLength={160}
                />
              </div>

              <div className={fieldClass('event')}>
                <label className="inq-label" htmlFor="inq-event">
                  Event name <b aria-hidden="true">*</b>
                </label>
                <input
                  {...bind('event')}
                  className="inq-input"
                  type="text"
                  placeholder="Conference, offsite, launch"
                  maxLength={160}
                  required
                />
                {errors.event ? (
                  <p className="inq-error" id="err-event" role="alert">
                    {errors.event}
                  </p>
                ) : null}
              </div>

              <div className={fieldClass('format')}>
                <label className="inq-label" htmlFor="inq-format">
                  Format <b aria-hidden="true">*</b>
                </label>
                <select {...bind('format')} className="inq-select" required>
                  <option value="">Choose a format</option>
                  {INQUIRY.formats.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
                {errors.format ? (
                  <p className="inq-error" id="err-format" role="alert">
                    {errors.format}
                  </p>
                ) : null}
              </div>

              <div className={fieldClass('date')}>
                <label className="inq-label" htmlFor="inq-date">
                  Event date <span className="inq-optional">Optional</span>
                </label>
                <input {...bind('date')} className="inq-input" type="date" min={minDate || undefined} />
                {errors.date ? (
                  <p className="inq-error" id="err-date" role="alert">
                    {errors.date}
                  </p>
                ) : null}
              </div>

              <div className={fieldClass('city')}>
                <label className="inq-label" htmlFor="inq-city">
                  City or timezone
                </label>
                <input {...bind('city')} className="inq-input" type="text" placeholder="Amsterdam, CET" maxLength={120} />
              </div>

              <div className={fieldClass('budget')}>
                <label className="inq-label" htmlFor="inq-budget">
                  Budget range
                </label>
                <select {...bind('budget')} className="inq-select">
                  <option value="">Select a range</option>
                  {INQUIRY.budgets.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div className={`${fieldClass('talk')} inq-field--full`}>
                <label className="inq-label" htmlFor="inq-talk">
                  Talk of interest
                </label>
                <select {...bind('talk')} className="inq-select" data-testid="inquiry-talk-select">
                  <option value="">No preference yet</option>
                  {TALKS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title} ({t.format}, {t.minutes} min)
                    </option>
                  ))}
                </select>
              </div>

              <div className={`${fieldClass('message')} inq-field--full`}>
                <label className="inq-label" htmlFor="inq-message">
                  Message <b aria-hidden="true">*</b>
                </label>
                <textarea
                  {...bind('message')}
                  className="inq-textarea"
                  rows={3}
                  placeholder="Date, audience size, and what you want the room to walk away with."
                  maxLength={2000}
                  required
                />
                {errors.message ? (
                  <p className="inq-error" id="err-message" role="alert">
                    {errors.message}
                  </p>
                ) : (
                  <p className="inq-hint">{INQUIRY.messageHint}</p>
                )}
              </div>

              <div className="inq-actions">
                <button type="submit" className="btn btn--gold" data-testid="inquiry-submit">
                  Send inquiry
                </button>
                <button type="button" className="btn btn--text" data-testid="inquiry-cancel" onClick={onClose}>
                  Cancel
                </button>
                <p className="inq-demo">{INQUIRY.demoNote}</p>
              </div>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
