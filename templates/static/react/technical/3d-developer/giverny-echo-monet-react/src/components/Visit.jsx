import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Mail, Copy, Check } from 'lucide-react';
import { BRAND, VISIT_FIELDS } from '../data/content.js';

const pad2 = (n) => String(n).padStart(2, '0');
const toISO = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const fromISO = (s) => {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
};
const prettyDate = (d) =>
  d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const prettyShort = (d) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });

const EMPTY_FORM = { name: '', email: '', type: 'Private viewing', date: '', guests: '2', note: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Visit() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [receipt, setReceipt] = useState(null);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('');
  const [submitAttempt, setSubmitAttempt] = useState(0);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const dateRef = useRef(null);
  const receiptTitleRef = useRef(null);
  const receiptRef = useRef(null);
  const copyTimer = useRef(0);
  const reduceRef = useRef(false);

  const dates = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const minDate = new Date(today);
    minDate.setDate(today.getDate() + 1);
    const maxDate = new Date(today);
    maxDate.setDate(today.getDate() + 120);
    // keep requests inside the centennial season while it is still running;
    // after the season the form stays usable for a rolling 120-day window
    const seasonEnd = new Date(2027, 2, 7);
    seasonEnd.setHours(0, 0, 0, 0);
    if (seasonEnd >= minDate && seasonEnd < maxDate) maxDate.setTime(seasonEnd.getTime());
    return { min: toISO(minDate), max: toISO(maxDate), minLabel: prettyShort(minDate), maxLabel: prettyShort(maxDate) };
  }, []);

  useEffect(() => {
    reduceRef.current =
      typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!receipt) return;
    const raf = requestAnimationFrame(() => {
      const card = receiptRef.current;
      const node = receiptTitleRef.current;
      if (card) card.scrollIntoView({ block: 'start', behavior: reduceRef.current ? 'auto' : 'smooth' });
      if (node) node.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(raf);
  }, [receipt]);

  const clearError = (key) => {
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const update = (key) => (ev) => {
    const value = ev.target.value;
    setForm((prev) => ({ ...prev, [key]: value }));
    clearError(key);
  };

  const validate = (values) => {
    const next = {};
    if (values.name.trim().length < 2) next.name = 'Please tell us your name.';
    if (!EMAIL_RE.test(values.email.trim())) next.email = 'Enter an email address the curatorial desk can reply to.';
    if (!values.type) next.type = 'Choose a kind of visit.';
    if (!values.date) {
      next.date = 'Choose a date for your visit.';
    } else if (!/^\d{4}-\d{2}-\d{2}$/.test(values.date) || values.date < dates.min || values.date > dates.max) {
      next.date = `Choose a date between ${dates.minLabel} and ${dates.maxLabel}.`;
    }
    if (!values.guests) next.guests = 'Choose how many guests are coming.';
    return next;
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    setSubmitAttempt((n) => n + 1);
    const found = validate(form);
    setErrors(found);
    const keys = Object.keys(found);
    if (keys.length) {
      setStatus('The form needs a little attention.');
      const first = ['name', 'email', 'date', 'guests'].find((k) => found[k]);
      const refs = { name: nameRef, email: emailRef, date: dateRef };
      refs[first]?.current?.focus();
      return;
    }

    const clean = {
      name: form.name.trim(),
      email: form.email.trim(),
      type: form.type,
      date: form.date,
      guests: form.guests,
      note: form.note.trim(),
    };
    const num = String((Date.now() + clean.name.length * 137 + clean.email.length * 29) % 10000).padStart(4, '0');
    const ref = `GE-26-${num}`;
    const readableDate = prettyDate(fromISO(clean.date));
    const subject = `${clean.type} request ${ref}, Giverny Echo`;
    const body = [
      'Hello curatorial desk,',
      '',
      `I would like to request a ${clean.type.toLowerCase()} at Giverny Echo.`,
      '',
      `Reference: ${ref}`,
      `Name: ${clean.name}`,
      `Email: ${clean.email}`,
      `Visit type: ${clean.type}`,
      `Preferred date: ${readableDate}`,
      `Guests: ${clean.guests}`,
      `Note: ${clean.note || 'None'}`,
      '',
      'Thank you.',
    ].join('\n');
    const mailto = `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setReceipt({ ...clean, ref, mailto, readableDate });
    setErrors({});
    setCopied(false);
    setStatus(`Request prepared with reference ${ref}. Nothing has been sent yet.`);
  };

  const copyEmail = async () => {
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(BRAND.email);
        ok = true;
      }
    } catch (e) {
      ok = false;
    }
    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = BRAND.email;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-100px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        ta.remove();
      } catch (e) {
        ok = false;
      }
    }
    setCopied(ok);
    setStatus(ok ? `Email address copied: ${BRAND.email}` : 'The address could not be copied automatically. You can select it below.');
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(false), 2800);
  };

  const resetForm = () => {
    setReceipt(null);
    setErrors({});
    setCopied(false);
    setStatus('');
    setForm(EMPTY_FORM);
    requestAnimationFrame(() => nameRef.current?.focus());
  };

  const errorCount = Object.keys(errors).length;
  const cta =
    form.type === 'Press preview'
      ? 'Request a press preview'
      : form.type === 'Group visit'
        ? 'Request a group visit'
        : 'Request a private viewing';

  return (
    <section id="visit" className="visit" aria-labelledby="visit-title">
      <div className="wrap visit-grid">
        <div className="visit-copy reveal">
          <h2 id="visit-title" className="section-title">
            Come before
            <br />
            <em>the doors open.</em>
          </h2>
          <p className="section-lede">
            Private viewings are held on Thursday mornings, when the galleries are quiet and the light studies
            are uncovered for the day. Tell us when you would like to visit and the curatorial desk will reply
            by email.
          </p>

          <dl className="info-list">
            <div className="info-row">
              <dt>Season</dt>
              <dd>{BRAND.season}</dd>
            </div>
            <div className="info-row">
              <dt>Hours</dt>
              <dd>{BRAND.hours}</dd>
            </div>
            <div className="info-row">
              <dt>Private mornings</dt>
              <dd>{BRAND.privateMornings}</dd>
            </div>
            <div className="info-row">
              <dt>Address</dt>
              <dd>{BRAND.address}</dd>
            </div>
            <div className="info-row">
              <dt>Curatorial desk</dt>
              <dd>
                <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="visit-card reveal">
          {!receipt ? (
            <form className="visit-form" onSubmit={onSubmit} noValidate aria-describedby={errorCount ? 'visit-error-summary' : undefined}>
              <h3 className="form-title">Request a visit</h3>
              {submitAttempt > 0 && errorCount > 0 && (
                <p className="form-error-summary" id="visit-error-summary" role="alert">
                  Please check {errorCount === 1 ? 'one field' : `${errorCount} fields`} below.
                </p>
              )}

              <div className="field-row">
                <div className="field">
                  <label htmlFor="visit-name">Your name</label>
                  <input
                    ref={nameRef}
                    id="visit-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Camille Laurent"
                    maxLength={80}
                    required
                    aria-required="true"
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'visit-name-error' : undefined}
                    value={form.name}
                    onChange={update('name')}
                  />
                  {errors.name && (
                    <p className="field-error" id="visit-name-error">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="visit-email">Email</label>
                  <input
                    ref={emailRef}
                    id="visit-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    maxLength={120}
                    required
                    aria-required="true"
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email ? 'visit-email-error' : undefined}
                    value={form.email}
                    onChange={update('email')}
                  />
                  {errors.email && (
                    <p className="field-error" id="visit-email-error">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <fieldset className="field visit-types" aria-describedby={errors.type ? 'visit-type-error' : undefined}>
                <legend>Visit type</legend>
                <div className="type-options">
                  {VISIT_FIELDS.types.map((type) => {
                    const id = `visit-type-${type.toLowerCase().replace(/\s+/g, '-')}`;
                    return (
                      <label key={type} className="type-option" htmlFor={id}>
                        <input
                          id={id}
                          type="radio"
                          name="visit-type"
                          value={type}
                          checked={form.type === type}
                          onChange={update('type')}
                        />
                        <span>{type}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.type && (
                  <p className="field-error" id="visit-type-error">
                    {errors.type}
                  </p>
                )}
              </fieldset>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="visit-date">Preferred date</label>
                  <input
                    ref={dateRef}
                    id="visit-date"
                    name="date"
                    type="date"
                    min={dates.min}
                    max={dates.max}
                    required
                    aria-required="true"
                    aria-invalid={errors.date ? 'true' : undefined}
                    aria-describedby={errors.date ? 'visit-date-error' : undefined}
                    value={form.date}
                    onChange={update('date')}
                  />
                  {errors.date && (
                    <p className="field-error" id="visit-date-error">
                      {errors.date}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="visit-guests">Guests</label>
                  <select
                    id="visit-guests"
                    name="guests"
                    required
                    aria-required="true"
                    aria-invalid={errors.guests ? 'true' : undefined}
                    aria-describedby={errors.guests ? 'visit-guests-error' : undefined}
                    value={form.guests}
                    onChange={update('guests')}
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={String(n)}>
                        {n} {n === 1 ? 'guest' : 'guests'}
                      </option>
                    ))}
                  </select>
                  {errors.guests && (
                    <p className="field-error" id="visit-guests-error">
                      {errors.guests}
                    </p>
                  )}
                </div>
              </div>

              <div className="field">
                <label htmlFor="visit-note">
                  Anything we should know <span className="optional">optional</span>
                </label>
                <textarea
                  id="visit-note"
                  name="note"
                  rows={3}
                  maxLength={400}
                  placeholder="Access needs, a particular hour, a room you would like to spend time in."
                  value={form.note}
                  onChange={update('note')}
                />
              </div>

              <button type="submit" className="btn btn-primary visit-submit">
                {cta}
              </button>
              <p className="form-note">
                This form prepares an email draft. Nothing is sent until you send it from your own mail app.
              </p>
            </form>
          ) : (
            <div className="receipt" aria-labelledby="receipt-title" ref={receiptRef}>
              <p className="receipt-kicker">Request prepared</p>
              <h3 className="receipt-title" id="receipt-title" tabIndex={-1} ref={receiptTitleRef}>
                Your visit is noted.
              </h3>
              <p className="receipt-ref" aria-label={`Reference ${receipt.ref}`}>
                {receipt.ref}
              </p>

              <dl className="receipt-summary">
                <div>
                  <dt>Visit</dt>
                  <dd>{receipt.type}</dd>
                </div>
                <div>
                  <dt>Preferred date</dt>
                  <dd>{receipt.readableDate}</dd>
                </div>
                <div>
                  <dt>Guests</dt>
                  <dd>
                    {receipt.guests} {receipt.guests === '1' ? 'guest' : 'guests'}
                  </dd>
                </div>
                <div>
                  <dt>Name</dt>
                  <dd>{receipt.name}</dd>
                </div>
              </dl>

              <p className="receipt-note">
                Open the draft below to send your request to the curatorial desk. Nothing has been sent yet.
                Your reference belongs to this request, so keep it in the subject line.
              </p>

              <div className="receipt-actions">
                <a className="btn btn-primary" href={receipt.mailto}>
                  <Mail size={17} strokeWidth={1.7} aria-hidden="true" />
                  Open email draft
                </a>
                <button type="button" className="btn btn-ghost" onClick={copyEmail}>
                  {copied ? (
                    <Check size={17} strokeWidth={1.8} aria-hidden="true" />
                  ) : (
                    <Copy size={16} strokeWidth={1.6} aria-hidden="true" />
                  )}
                  {copied ? 'Email address copied' : 'Copy email address'}
                </button>
              </div>
              <p className="receipt-address">{BRAND.email}</p>

              <button type="button" className="text-link receipt-reset" onClick={resetForm}>
                Make another request
              </button>
            </div>
          )}
          <span className="sr-only" role="status" aria-live="polite">
            {status}
          </span>
        </div>
      </div>
    </section>
  );
}
