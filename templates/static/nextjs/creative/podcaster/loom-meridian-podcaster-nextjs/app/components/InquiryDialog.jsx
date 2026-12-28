'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { EPISODES, INQUIRY } from '../lib/data';
import { referenceFor } from '../lib/reference';
import { useModalDialog } from './useModalDialog';

const EMPTY = {
  name: '',
  email: '',
  type: '',
  episode: '',
  subject: '',
  date: '',
  message: '',
};

const ORDER = ['name', 'email', 'type', 'subject', 'date', 'message'];

function todayIso() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function validate(v) {
  const e = {};
  if (!v.name.trim() || v.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) {
    e.email = 'Enter a valid email address, like name@example.com.';
  }
  if (!v.type || !INQUIRY.types.includes(v.type)) e.type = 'Choose the type of inquiry.';
  if (!v.subject.trim() || v.subject.trim().length < 2) e.subject = 'Tell us who or what this is about.';
  if (!v.date) {
    e.date = 'Pick a date from today onward.';
  } else {
    const d = new Date(`${v.date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (Number.isNaN(d.getTime())) e.date = 'Use the date picker or YYYY-MM-DD.';
    else if (d < today) e.date = 'Pick a date from today onward.';
  }
  if (v.message.trim().length < 20) e.message = 'Tell us a little more, at least 20 characters.';
  return e;
}

function prettyDate(iso) {
  if (!iso) return '';
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function InquiryDialog({ inquiry, onClose }) {
  const open = !!inquiry;
  const preselectedType = inquiry?.type || '';
  const preselectedEpisode = inquiry?.episodeId || '';
  const instanceKey = inquiry?.at || 0;
  const ref = useModalDialog(open, onClose);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);
  const [minDate, setMinDate] = useState('');
  const fieldRefs = useRef({});
  const firstFieldDone = useRef(false);

  useEffect(() => {
    setMinDate(todayIso());
  }, []);

  // Reset the whole form each time the dialog opens (fresh id or reopened).
  useEffect(() => {
    if (open) {
      setValues({ ...EMPTY, type: preselectedType, episode: preselectedEpisode });
      setErrors({});
      setSent(null);
      firstFieldDone.current = false;
    }
  }, [open, preselectedType, preselectedEpisode, instanceKey]);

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
      type: values.type,
      episode: values.episode,
      subject: values.subject.trim(),
      date: values.date,
      ref: referenceFor([values.name.trim(), values.email.trim(), values.type, values.episode, values.subject.trim()]),
    });
  };

  const sentEpisode = useMemo(() => EPISODES.find((ep) => ep.id === sent?.episode) || null, [sent]);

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
          <p className="sheet__eyebrow">{sent ? 'Inquiry logged' : 'Write to us'}</p>
          <button
            type="button"
            className="dialog-close"
            data-testid="inquiry-close"
            onClick={onClose}
            aria-label="Close inquiry"
          >
            Close <span className="dialog-close__x" aria-hidden="true">×</span>
          </button>
        </div>

        {sent ? (
          <div className="inq-success" data-testid="inquiry-success" role="status">
            <h2 className="inq-success__title" id="inquiry-title" tabIndex={-1}>
              Note received
            </h2>
            <p className="inq-success__text">
              Thank you, <strong>{sent.name}</strong>. Mara will reply to <strong>{sent.email}</strong> within two
              weeks about <strong>{sent.type.toLowerCase()}</strong> and <strong>{sent.subject}</strong>.
            </p>
            <dl className="inq-ref" data-testid="inquiry-summary">
              <div>
                <dt>Reference</dt>
                <dd data-testid="inquiry-ref">{sent.ref}</dd>
              </div>
              <div>
                <dt>Earliest start date</dt>
                <dd>{prettyDate(sent.date)}</dd>
              </div>
              {sentEpisode ? (
                <div>
                  <dt>Related episode</dt>
                  <dd>
                    EP {sentEpisode.no} / {sentEpisode.title}
                  </dd>
                </div>
              ) : null}
            </dl>
            <p className="inq-success__demo">{INQUIRY.demoNote}</p>
            <div className="sheet__actions">
              <button type="button" className="btn btn--lav" data-testid="inquiry-done" onClick={onClose}>
                Back to the show
              </button>
            </div>
          </div>
        ) : (
          <>
            <h2 className="sheet__title" id="inquiry-title">
              Guest &amp; sponsor inquiry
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
                  placeholder="name@example.com"
                  maxLength={160}
                  required
                />
                {errors.email ? (
                  <p className="inq-error" id="err-email" role="alert">
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div className={fieldClass('type')}>
                <label className="inq-label" htmlFor="inq-type">
                  Inquiry type <b aria-hidden="true">*</b>
                </label>
                <select {...bind('type')} className="inq-select" data-testid="inquiry-type-select" required>
                  <option value="">Choose one</option>
                  {INQUIRY.types.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                {errors.type ? (
                  <p className="inq-error" id="err-type" role="alert">
                    {errors.type}
                  </p>
                ) : null}
              </div>

              <div className={fieldClass('episode')}>
                <label className="inq-label" htmlFor="inq-episode">
                  Related episode <span className="inq-optional">Optional</span>
                </label>
                <select {...bind('episode')} className="inq-select" data-testid="inquiry-episode-select">
                  <option value="">Not episode-specific</option>
                  {EPISODES.map((ep) => (
                    <option key={ep.id} value={ep.id}>
                      EP {ep.no} / {ep.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className={`${fieldClass('subject')} inq-field--full`}>
                <label className="inq-label" htmlFor="inq-subject">
                  Guest, brand or link <b aria-hidden="true">*</b>
                </label>
                <input
                  {...bind('subject')}
                  className="inq-input"
                  type="text"
                  placeholder="A name, a website, or both"
                  maxLength={160}
                  required
                />
                {errors.subject ? (
                  <p className="inq-error" id="err-subject" role="alert">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div className={fieldClass('date')}>
                <label className="inq-label" htmlFor="inq-date">
                  Earliest start date <b aria-hidden="true">*</b>
                </label>
                <input
                  {...bind('date')}
                  className="inq-input"
                  type="date"
                  min={minDate || undefined}
                  required
                />
                {errors.date ? (
                  <p className="inq-error" id="err-date" role="alert">
                    {errors.date}
                  </p>
                ) : (
                  <p className="inq-hint">Any date from today onward.</p>
                )}
              </div>

              <div className={`${fieldClass('message')} inq-field--full`}>
                <label className="inq-label" htmlFor="inq-message">
                  Message <b aria-hidden="true">*</b>
                </label>
                <textarea
                  {...bind('message')}
                  className="inq-textarea"
                  rows={3}
                  placeholder="Who are they, what do they make, and why should we hear them?"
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
                <button type="submit" className="btn btn--lav" data-testid="inquiry-submit">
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
