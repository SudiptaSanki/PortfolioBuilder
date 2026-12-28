'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Check, Printer } from 'lucide-react';
import { CONTACT, EMAIL } from '../lib/data';
import MailLink from './MailLink';
import CopyEmailButton from './CopyEmailButton';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function makeRef() {
  const yy = String(new Date().getFullYear()).slice(-2);
  const digits = String(Math.floor(1000 + Math.random() * 9000));
  return `KV-${yy}-${digits}`;
}

function fieldError(key, form) {
  if (key === 'name') return form.name.trim().length < 2 ? 'Please tell me your name.' : '';
  if (key === 'email') return !EMAIL_RE.test(form.email.trim()) ? 'That email address does not look right.' : '';
  if (key === 'message') {
    if (form.message.trim().length < 10) return 'A sentence or two helps. Ten characters minimum.';
  }
  return '';
}

export default function ContactSection({ onOpenCV }) {
  const [form, setForm] = useState({ name: '', email: '', topic: CONTACT.topics[0], message: '' });
  const [errors, setErrors] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const receiptRef = useRef(null);
  const nameRef = useRef(null);

  useEffect(() => {
    if (receipt && receiptRef.current) receiptRef.current.focus({ preventScroll: true });
  }, [receipt]);

  const errorCount = Object.keys(errors).length;

  const validateField = (key, nextForm) => {
    const msg = fieldError(key, nextForm);
    setErrors((prev) => {
      const next = { ...prev };
      if (msg) next[key] = msg;
      else delete next[key];
      return next;
    });
    return !msg;
  };

  const onChange = (key) => (e) => {
    const nextForm = { ...form, [key]: e.target.value };
    setForm(nextForm);
    if (attempted || errors[key]) validateField(key, nextForm);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setAttempted(true);
    const nextErrors = {};
    ['name', 'email', 'message'].forEach((k) => {
      const msg = fieldError(k, form);
      if (msg) nextErrors[k] = msg;
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      window.requestAnimationFrame(() => {
        const el = document.querySelector('[data-testid="contact-form"] [aria-invalid="true"]');
        if (el) el.focus({ preventScroll: false });
      });
      return;
    }
    const ref = makeRef();
    const subject = `Hello from ${form.name.trim()} (${form.topic})`;
    const lines = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Topic: ${form.topic}`,
      `Reference: ${ref}`,
      '',
      form.message.trim(),
    ];
    const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    const first = form.name.trim().split(/\s+/)[0];
    setReceipt({ ref, mailto, name: first, topic: form.topic });
  };

  const resetForm = () => {
    setForm({ name: '', email: '', topic: CONTACT.topics[0], message: '' });
    setErrors({});
    setAttempted(false);
    setReceipt(null);
    window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 0);
  };

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="sec-head" data-reveal>
        <div className="sec-head__row">
          <h2 className="sec-head__title" id="contact-title">
            Contact
          </h2>
          <p className="sec-head__meta">Open to roles and projects</p>
        </div>
        <p className="sec-head__lede">{CONTACT.intro}</p>
      </div>

      <div className="contact-grid">
        <div className="contact-info" data-reveal>
          <dl className="contact-facts">
            <div className="contact-fact">
              <dt>Email</dt>
              <dd className="contact-email-row">
                <MailLink email={EMAIL} className="contact-email" testid="contact-email" />
                <CopyEmailButton />
              </dd>
            </div>
            <div className="contact-fact">
              <dt>Based</dt>
              <dd>{CONTACT.location}</dd>
            </div>
            <div className="contact-fact">
              <dt>Reply time</dt>
              <dd>{CONTACT.reply}</dd>
            </div>
          </dl>
          <div className="contact-info__actions">
            <p className="contact-info__note">
              Applying for a role? The full CV is in the Experience section above.
            </p>
            <button
              type="button"
              className="btn btn--ghost btn--sm btn--icon-left"
              onClick={onOpenCV}
              aria-haspopup="dialog"
              data-testid="contact-print"
            >
              <Printer size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Print or save A4 CV</span>
            </button>
          </div>
        </div>

        <div className="contact-panel bento-card" data-reveal>
          {!receipt ? (
            <form className="cform" noValidate onSubmit={onSubmit} aria-label="Contact Mina Kova" data-testid="contact-form">
              <header className="card-head">
                <div className="card-head__text">
                  <h3 className="card-title">Send a message</h3>
                  <p className="card-sub">Tell me about the team or the problem. It takes a minute.</p>
                </div>
              </header>

              {attempted && errorCount > 0 && (
                <div className="cform__alert" role="alert">
                  {errorCount === 1
                    ? 'One field needs a look before the message is ready.'
                    : `${errorCount} fields need a look before the message is ready.`}
                </div>
              )}

              <div className="cform__row">
                <div className="field">
                  <label htmlFor="cf-name">Name</label>
                  <input
                    id="cf-name"
                    ref={nameRef}
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={onChange('name')}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'cf-name-err' : undefined}
                    data-testid="cf-name"
                  />
                  {errors.name && (
                    <p className="field__err" id="cf-name-err">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="cf-email">Email</label>
                  <input
                    id="cf-email"
                    type="email"
                    name="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={onChange('email')}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'cf-email-err' : undefined}
                    data-testid="cf-email"
                  />
                  {errors.email && (
                    <p className="field__err" id="cf-email-err">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="field">
                <label htmlFor="cf-topic">What do you have in mind?</label>
                <div className="select-wrap">
                  <select
                    id="cf-topic"
                    name="topic"
                    value={form.topic}
                    onChange={onChange('topic')}
                    data-testid="cf-topic"
                  >
                    {CONTACT.topics.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
                </div>
              </div>

              <div className="field">
                <label htmlFor="cf-message">Message</label>
                <textarea
                  id="cf-message"
                  name="message"
                  rows={4}
                  maxLength={600}
                  placeholder="What are you building, and when would you need someone?"
                  value={form.message}
                  onChange={onChange('message')}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'cf-message-err' : undefined}
                  data-testid="cf-message"
                />
                {errors.message && (
                  <p className="field__err" id="cf-message-err">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="cform__actions">
                <button type="submit" className="btn btn--solid" data-testid="cf-submit">
                  Prepare message
                </button>
                <p className="cform__note">{CONTACT.demoNote}</p>
              </div>
            </form>
          ) : (
            <div className="contact-receipt" ref={receiptRef} tabIndex={-1} role="status" aria-live="polite" data-testid="cf-receipt">
              <span className="contact-receipt__mark" aria-hidden="true">
                <Check size={20} strokeWidth={2.4} />
              </span>
              <h3 className="contact-receipt__title">Thanks, {receipt.name}.</h3>
              <p className="contact-receipt__text">
                Your note is ready and referenced as <span className="mono contact-receipt__ref">{receipt.ref}</span>.
                Nothing has been sent yet: open the draft in your mail app to finish.
              </p>
              <div className="contact-receipt__actions">
                <a className="btn btn--solid" href={receipt.mailto} data-testid="cf-mailto">
                  Open mail draft
                </a>
                <button type="button" className="btn btn--ghost" onClick={resetForm} data-testid="cf-reset">
                  Write another
                </button>
              </div>
              <p className="cform__note">{CONTACT.demoNote}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
