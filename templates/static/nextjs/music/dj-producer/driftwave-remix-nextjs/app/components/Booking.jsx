'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { STUDIO, ENGAGEMENTS, BUDGETS, TEMPO_OPTIONS, PROCESS } from '../data/content.js';

const EMPTY = {
  name: '',
  email: '',
  project: '',
  service: '',
  tempo: '',
  budget: '',
  deadline: '',
  brief: '',
  stems: false,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function todayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Add your name so I know who I am writing to.';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'That email does not look right. Example: you@studio.com';
  if (!v.service) e.service = 'Pick the closest service. It can change after the first call.';
  if (!v.budget) e.budget = 'Choose a budget band, or pick "Not sure yet".';
  if (v.brief.trim().length < 20) {
    e.brief = 'Tell me a little more: what you are scoring, how long it runs and when you need it (at least 20 characters).';
  }
  if (v.deadline && v.deadline < todayISO()) e.deadline = 'Pick today or a later date.';
  return e;
}

function makeRef(v) {
  const s = [v.name.trim(), v.email.trim().toLowerCase(), v.service, v.budget, v.brief.trim(), v.deadline, v.tempo, v.project.trim()].join('|');
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return 'DW-26-' + String(h % 10000).padStart(4, '0');
}

function buildMailto(v, ref) {
  const subject = `Score inquiry ${ref}: ${v.service}${v.project.trim() ? ' for ' + v.project.trim() : ''}`;
  const lines = [
    'Hi Ines,',
    '',
    `Reference: ${ref}`,
    `Name: ${v.name.trim()}`,
    `Email: ${v.email.trim()}`,
    v.project.trim() ? `Project: ${v.project.trim()}` : null,
    `Service: ${v.service}`,
    v.tempo ? `Tempo: ${v.tempo}` : null,
    `Budget: ${v.budget}`,
    v.deadline ? `Deadline: ${v.deadline}` : null,
    `Multitrack stems needed: ${v.stems ? 'Yes' : 'No'}`,
    '',
    'Brief:',
    v.brief.trim(),
    '',
    `Sent from the Driftwave Synth site (${ref})`,
  ].filter((l) => l !== null);
  return `mailto:${STUDIO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

export default function Booking() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const [copied, setCopied] = useState(false);
  const fieldRefs = useRef({});
  const receiptRef = useRef(null);

  useEffect(() => {
    if (submitted && receiptRef.current) receiptRef.current.focus({ preventScroll: true });
  }, [submitted]);

  const set = (key) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setValues((prev) => ({ ...prev, [key]: val }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    const keys = Object.keys(errs);
    if (keys.length) {
      const first = fieldRefs.current[keys[0]];
      if (first && first.focus) first.focus();
      return;
    }
    const ref = makeRef(values);
    setSubmitted({ ref, mailto: buildMailto(values, ref), snapshot: { ...values }, deadlineText: values.deadline });
    setCopied(false);
  };

  const copyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(STUDIO.email);
        setCopied(true);
        return;
      }
    } catch (err) {
      /* fall through to legacy copy */
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = STUDIO.email;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      setCopied(true);
    } catch (err) {
      setCopied(false);
    }
  };

  const editBrief = () => {
    setSubmitted(null);
    requestAnimationFrame(() => {
      const first = fieldRefs.current.name;
      if (first && first.focus) first.focus();
    });
  };

  const field = (key) => ({
    id: `bf-${key}`,
    name: key,
    value: values[key],
    onChange: set(key),
    'aria-invalid': errors[key] ? 'true' : undefined,
    'aria-describedby': errors[key] ? `bf-${key}-err` : undefined,
    ref: (el) => {
      fieldRefs.current[key] = el;
    },
  });

  return (
    <section id="booking" className="section dw-booking reveal" aria-labelledby="booking-title">
      <div className="booking-grid">
        <div className="booking-copy">
          <p className="kicker">Start a brief</p>
          <h2 id="booking-title">Tell me what you are scoring.</h2>
          <p className="booking-lead">
            Send a short brief here and you get a fixed quote, a delivery calendar and two call slots
            back by email. No account, no payment and no sound plays from this page unless you press Play.
          </p>

          <ol className="process">
            {PROCESS.map((step, i) => (
              <li key={step.title}>
                <span className="step-num" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="availability">
            <p className="avail-main">{STUDIO.availability}</p>
            <p className="avail-sub">{STUDIO.responseTime}</p>
          </div>

          <p className="booking-direct">
            Prefer plain email? Write to{' '}
            <a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>
          </p>
        </div>

        <div className="brief-card">
          {!submitted ? (
            <form className="brief-form" noValidate onSubmit={onSubmit} aria-label="Custom score inquiry">
              <div className="form-row">
                <div className={`field${errors.name ? ' has-error' : ''}`}>
                  <label htmlFor="bf-name">Name</label>
                  <input type="text" autoComplete="name" placeholder="Your name" {...field('name')} />
                  {errors.name && (
                    <p className="field-err" id="bf-name-err" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div className={`field${errors.email ? ' has-error' : ''}`}>
                  <label htmlFor="bf-email">Email</label>
                  <input
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="you@studio.com"
                    {...field('email')}
                  />
                  {errors.email && (
                    <p className="field-err" id="bf-email-err" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="field">
                <label htmlFor="bf-project">
                  Project or studio <span className="optional">optional</span>
                </label>
                <input type="text" autoComplete="organization" placeholder="Film title, brand or studio name" {...field('project')} />
              </div>

              <div className="form-row">
                <div className={`field${errors.service ? ' has-error' : ''}`}>
                  <label htmlFor="bf-service">Service</label>
                  <select {...field('service')}>
                    <option value="">Choose one</option>
                    {ENGAGEMENTS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="field-err" id="bf-service-err" role="alert">
                      {errors.service}
                    </p>
                  )}
                </div>
                <div className={`field${errors.budget ? ' has-error' : ''}`}>
                  <label htmlFor="bf-budget">Budget</label>
                  <select {...field('budget')}>
                    <option value="">Choose a band</option>
                    {BUDGETS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                  {errors.budget && (
                    <p className="field-err" id="bf-budget-err" role="alert">
                      {errors.budget}
                    </p>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label htmlFor="bf-tempo">
                    Tempo feel <span className="optional">optional</span>
                  </label>
                  <select {...field('tempo')}>
                    <option value="">No preference</option>
                    {TEMPO_OPTIONS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div className={`field${errors.deadline ? ' has-error' : ''}`}>
                  <label htmlFor="bf-deadline">
                    Deadline <span className="optional">optional</span>
                  </label>
                  <input type="date" {...field('deadline')} />
                  {errors.deadline && (
                    <p className="field-err" id="bf-deadline-err" role="alert">
                      {errors.deadline}
                    </p>
                  )}
                </div>
              </div>

              <div className={`field${errors.brief ? ' has-error' : ''}`}>
                <label htmlFor="bf-brief">Brief</label>
                <textarea
                  rows={5}
                  placeholder="What are you scoring? Rough length, picture or level, references, and where it will be heard."
                  {...field('brief')}
                />
                <div className="field-meta">
                  {errors.brief ? (
                    <p className="field-err" id="bf-brief-err" role="alert">
                      {errors.brief}
                    </p>
                  ) : (
                    <span>Rough is fine. Two or three sentences is enough.</span>
                  )}
                  <span className="char-count">{values.brief.trim().length} characters</span>
                </div>
              </div>

              <label className="check-row" htmlFor="bf-stems">
                <input type="checkbox" id="bf-stems" name="stems" checked={values.stems} onChange={set('stems')} />
                <span>
                  <strong>I need multitrack stems</strong>
                  <em>Drums, bass, pad and lead as separate files, plus the mixed master.</em>
                </span>
              </label>

              <div className="form-actions">
                <button type="submit" className="btn-primary btn-submit" data-testid="submit-brief">
                  <Send size={17} strokeWidth={2} aria-hidden="true" />
                  Draft the brief
                </button>
                <p className="form-note">
                  This form prepares a reference and a mail draft. Nothing is sent until you open the
                  draft in your mail app and press send.
                </p>
              </div>
            </form>
          ) : (
            <div
              className="receipt"
              data-testid="receipt"
              ref={receiptRef}
              tabIndex={-1}
              role="status"
              aria-live="polite"
            >
              <span className="receipt-icon" aria-hidden="true">
                <Check size={22} strokeWidth={2.4} />
              </span>
              <p className="receipt-kicker">Brief drafted</p>
              <p className="receipt-ref" data-testid="receipt-ref">
                {submitted.ref}
              </p>
              <p className="receipt-lead">
                Quote this reference in any email. Open the mail draft to send the brief to{' '}
                <strong>{STUDIO.email}</strong>; the subject already carries {submitted.ref}.
              </p>

              <dl className="receipt-dl">
                <div>
                  <dt>Name</dt>
                  <dd>{submitted.snapshot.name}</dd>
                </div>
                <div>
                  <dt>Reply to</dt>
                  <dd>{submitted.snapshot.email}</dd>
                </div>
                <div>
                  <dt>Service</dt>
                  <dd>{submitted.snapshot.service}</dd>
                </div>
                <div>
                  <dt>Budget</dt>
                  <dd>{submitted.snapshot.budget}</dd>
                </div>
                {submitted.snapshot.deadline && (
                  <div>
                    <dt>Deadline</dt>
                    <dd>{submitted.deadlineText}</dd>
                  </div>
                )}
                <div>
                  <dt>Stems</dt>
                  <dd>{submitted.snapshot.stems ? 'Yes, multitrack stems needed' : 'No, mixed master only'}</dd>
                </div>
              </dl>

              <div className="receipt-actions">
                <a className="btn-primary" data-testid="mailto-link" href={submitted.mailto}>
                  <Mail size={17} strokeWidth={2} aria-hidden="true" />
                  Open mail draft
                </a>
                <button type="button" className="btn-ghost" data-testid="copy-email" onClick={copyEmail}>
                  {copied ? <Check size={16} strokeWidth={2.2} aria-hidden="true" /> : <Copy size={16} strokeWidth={2} aria-hidden="true" />}
                  <span data-testid="copy-email-label">{copied ? 'Copied' : 'Copy email'}</span>
                </button>
              </div>
              <button type="button" className="btn-text" onClick={editBrief}>
                Edit the brief
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
