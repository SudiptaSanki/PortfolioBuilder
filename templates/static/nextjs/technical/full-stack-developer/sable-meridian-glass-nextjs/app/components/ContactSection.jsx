'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Copy, Mail } from 'lucide-react';
import { SCOPES, STUDIO_EMAIL } from '../lib/data';

const MESSAGE_MAX = 600;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const EMPTY = { name: '', email: '', scope: '', message: '' };

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Tell us who you are, even just a first name.';
  }
  if (!values.email.trim()) {
    errors.email = 'We need an address to reply to.';
  } else if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = 'That address looks incomplete. Check for typos.';
  }
  if (!values.scope) {
    errors.scope = 'Pick the closest scope so we can route your note.';
  }
  const length = values.message.trim().length;
  if (length < 20) {
    errors.message = 'A couple of sentences helps. Twenty characters or more.';
  } else if (values.message.length > MESSAGE_MAX) {
    errors.message = `Trim the note to ${MESSAGE_MAX} characters or fewer.`;
  }
  return errors;
}

const FIELD_IDS = {
  name: 'inq-name',
  email: 'inq-email',
  scope: 'inq-scope',
  message: 'inq-message',
};

export default function ContactSection() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);
  const [copied, setCopied] = useState(false);

  const serialRef = useRef(4106);
  const copyTimer = useRef(null);
  const receiptTitleRef = useRef(null);
  const nameInputRef = useRef(null);
  const resetFocus = useRef(false);

  useEffect(
    () => () => {
      clearTimeout(copyTimer.current);
    },
    []
  );

  useEffect(() => {
    if (sent && receiptTitleRef.current) receiptTitleRef.current.focus();
  }, [sent]);

  useEffect(() => {
    if (!sent && resetFocus.current) {
      resetFocus.current = false;
      if (nameInputRef.current) nameInputRef.current.focus();
    }
  }, [sent]);

  const updateField = (field) => (event) => {
    const value = event.target.value;
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const keys = Object.keys(nextErrors);
    if (keys.length) {
      const firstId = FIELD_IDS[keys[0]];
      const firstField = document.getElementById(firstId);
      if (firstField) firstField.focus();
      return;
    }
    serialRef.current += 1;
    const digits = 1000 + (((serialRef.current * 2654435761) >>> 0) % 9000);
    const receipt = `SM-26-${String(digits).padStart(4, '0')}`;
    setSent({
      receipt,
      name: values.name.trim(),
      email: values.email.trim(),
      scope: values.scope,
      message: values.message.trim(),
    });
  };

  const resetForm = () => {
    resetFocus.current = true;
    setValues(EMPTY);
    setErrors({});
    setSent(null);
  };

  const copyEmail = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      ok = true;
    } catch (err) {
      try {
        const helper = document.createElement('textarea');
        helper.value = STUDIO_EMAIL;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        ok = document.execCommand('copy');
        helper.remove();
      } catch (fallbackErr) {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2200);
    }
  };

  const mailto = sent
    ? `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(
        `Project inquiry ${sent.receipt}: ${sent.scope}`
      )}&body=${encodeURIComponent(
        `Receipt: ${sent.receipt}\nName: ${sent.name}\nEmail: ${sent.email}\nScope: ${sent.scope}\n\n${sent.message}`
      )}`
    : '';

  const firstName = sent ? sent.name.split(/\s+/)[0] : '';
  const nearLimit = values.message.length > MESSAGE_MAX - 60;

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="contact-grid">
          <div className="contact-intro">
            <h2 id="contact-title" className="section-title">
              Start a conversation
            </h2>
            <p className="section-lede">
              Tell us what you’re building and where it hurts. A short, specific note is more useful
              than a brief, and we read every one ourselves.
            </p>

            <div className="contact-direct">
              <p className="contact-label">Or write straight to</p>
              <div className="email-row">
                <a className="contact-email" href={`mailto:${STUDIO_EMAIL}`}>
                  {STUDIO_EMAIL}
                </a>
                <button
                  type="button"
                  className={`copy-btn${copied ? ' is-copied' : ''}`}
                  onClick={copyEmail}
                  aria-label={copied ? 'Email address copied' : 'Copy email address'}
                >
                  {copied ? (
                    <Check size={17} strokeWidth={2} aria-hidden="true" />
                  ) : (
                    <Copy size={17} strokeWidth={1.75} aria-hidden="true" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <p className="contact-note">We reply within two working days.</p>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? 'Email address copied to clipboard.' : ''}
              </span>
            </div>
          </div>

          <div className="contact-card">
            {!sent ? (
              <form className="inquiry-form" noValidate onSubmit={handleSubmit} aria-label="Project inquiry">
                <div className="field">
                  <label htmlFor="inq-name">Your name</label>
                  <input
                    ref={nameInputRef}
                    id="inq-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={updateField('name')}
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'inq-name-error' : undefined}
                    placeholder="Sam Rivera"
                  />
                  {errors.name ? (
                    <p id="inq-name-error" className="field-error">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div className="field-row">
                  <div className="field">
                    <label htmlFor="inq-email">Your email</label>
                    <input
                      id="inq-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={updateField('email')}
                      aria-invalid={errors.email ? 'true' : undefined}
                      aria-describedby={errors.email ? 'inq-email-error' : undefined}
                      placeholder="sam@company.com"
                    />
                    {errors.email ? (
                      <p id="inq-email-error" className="field-error">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>

                  <div className="field">
                    <label htmlFor="inq-scope">Project scope</label>
                    <div className="select-wrap">
                      <select
                        id="inq-scope"
                        name="scope"
                        value={values.scope}
                        onChange={updateField('scope')}
                        aria-invalid={errors.scope ? 'true' : undefined}
                        aria-describedby={errors.scope ? 'inq-scope-error' : undefined}
                      >
                        <option value="">Choose a scope</option>
                        {SCOPES.map((scope) => (
                          <option key={scope} value={scope}>
                            {scope}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" className="select-icon" />
                    </div>
                    {errors.scope ? (
                      <p id="inq-scope-error" className="field-error">
                        {errors.scope}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="field">
                  <div className="field-label-row">
                    <label htmlFor="inq-message">What are you building?</label>
                    <span
                      id="inq-message-count"
                      className={`char-count mono${nearLimit ? ' is-warn' : ''}`}
                    >
                      {values.message.length} / {MESSAGE_MAX}
                    </span>
                  </div>
                  <textarea
                    id="inq-message"
                    name="message"
                    rows={5}
                    maxLength={MESSAGE_MAX}
                    value={values.message}
                    onChange={updateField('message')}
                    aria-invalid={errors.message ? 'true' : undefined}
                    aria-describedby={`inq-message-count${errors.message ? ' inq-message-error' : ''}`}
                    placeholder="A payments console that finance teams actually trust, a design system for four product squads, or something else entirely."
                  />
                  {errors.message ? (
                    <p id="inq-message-error" className="field-error">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div className="form-foot">
                  <p className="form-demo-note">
                    Nothing leaves this page when you press prepare. You get a receipt and a ready mail
                    draft to send from your own app.
                  </p>
                  <button type="submit" className="btn btn-mint btn-trail">
                    <span>Prepare inquiry</span>
                    <Mail size={16} strokeWidth={1.9} aria-hidden="true" />
                  </button>
                </div>
              </form>
            ) : (
              <div className="receipt">
                <span className="receipt-badge">
                  <Check size={15} strokeWidth={2.4} aria-hidden="true" />
                  <span>Inquiry ready</span>
                </span>
                <h3 className="receipt-title" tabIndex={-1} ref={receiptTitleRef}>
                  Thanks, {firstName}. Your note is logged.
                </h3>
                <p className="receipt-lede">
                  Nothing has been sent yet. Open the prepared draft in your mail app, or copy the
                  details below into an email of your own.
                </p>

                <dl className="receipt-list">
                  <div>
                    <dt>Receipt</dt>
                    <dd className="receipt-id mono">{sent.receipt}</dd>
                  </div>
                  <div>
                    <dt>Scope</dt>
                    <dd>{sent.scope}</dd>
                  </div>
                  <div>
                    <dt>Reply to</dt>
                    <dd className="mono">{sent.email}</dd>
                  </div>
                </dl>

                <p className="receipt-message">{sent.message}</p>

                <div className="receipt-actions">
                  <a className="btn btn-mint btn-trail" href={mailto}>
                    <span>Open draft in mail app</span>
                    <Mail size={16} strokeWidth={1.9} aria-hidden="true" />
                  </a>
                  <button type="button" className="btn btn-quiet" onClick={resetForm}>
                    Start another inquiry
                  </button>
                </div>
                <p className="receipt-foot mono">Draft addressed to {STUDIO_EMAIL}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
