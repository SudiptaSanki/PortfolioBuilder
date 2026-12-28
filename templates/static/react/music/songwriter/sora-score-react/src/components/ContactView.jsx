import React, { useState } from 'react';
import { STUDIO } from '../data/projects.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function ContactView() {
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');

  const update = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((err) => ({ ...err, [field]: '' }));
    if (status) setStatus('');
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!values.name.trim()) next.name = 'Please add a name.';
    if (!EMAIL_RE.test(values.email.trim())) next.email = 'Please add a valid email.';
    if (values.message.trim().length < 4) next.message = 'A line or two is enough.';
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus('Please check the highlighted fields.');
      return;
    }
    // Template demo: no network request is made. The note is acknowledged locally.
    setStatus(`Note received, ${values.name.trim().split(' ')[0]} — Sora replies within two working days.`);
    setValues({ name: '', email: '', message: '' });
  };

  return (
    <div className="contact-view" data-testid="contact-view">
      <div className="panel-cap mono">
        <span>CONTACT — OPEN CHANNEL</span>
        <span className="panel-cap-hint">REPLY WITHIN TWO WORKING DAYS</span>
      </div>

      <div className="contact-grid">
        <div className="contact-left">
          <a className="contact-mail" href={`mailto:${STUDIO.email}`}>
            {STUDIO.email}
          </a>
          <p className="contact-avail mono">{STUDIO.availability}</p>
          <p className="contact-note">
            For commissions, collaborations and listening-room projects — write a line or two and Sora will reply
            within two working days.
          </p>
        </div>

        <form className="contact-form" data-testid="contact-form" onSubmit={onSubmit} noValidate>
          <div className="field-row">
            <label className={`field ${errors.name ? 'has-error' : ''}`}>
              <span className="mono field-label">NAME</span>
              <input
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Your name"
                value={values.name}
                onChange={update('name')}
                aria-invalid={errors.name ? 'true' : undefined}
                aria-describedby={errors.name ? 'err-name' : undefined}
              />
              {errors.name && (
                <span id="err-name" className="field-error mono">
                  {errors.name}
                </span>
              )}
            </label>

            <label className={`field ${errors.email ? 'has-error' : ''}`}>
              <span className="mono field-label">EMAIL</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@studio.com"
                value={values.email}
                onChange={update('email')}
                aria-invalid={errors.email ? 'true' : undefined}
                aria-describedby={errors.email ? 'err-email' : undefined}
              />
              {errors.email && (
                <span id="err-email" className="field-error mono">
                  {errors.email}
                </span>
              )}
            </label>
          </div>

          <label className={`field field--message ${errors.message ? 'has-error' : ''}`}>
            <span className="mono field-label">MESSAGE</span>
            <textarea
              name="message"
              rows={2}
              placeholder="What are we scoring?"
              value={values.message}
              onChange={update('message')}
              aria-invalid={errors.message ? 'true' : undefined}
              aria-describedby={errors.message ? 'err-message' : undefined}
            />
            {errors.message && (
              <span id="err-message" className="field-error mono">
                {errors.message}
              </span>
            )}
          </label>

          <div className="contact-submit-row">
            <button type="submit" className="contact-submit mono" data-testid="contact-submit">
              SEND NOTE <span aria-hidden="true">→</span>
            </button>
            <p className="contact-status mono" role="status" data-testid="contact-status">
              {status}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
