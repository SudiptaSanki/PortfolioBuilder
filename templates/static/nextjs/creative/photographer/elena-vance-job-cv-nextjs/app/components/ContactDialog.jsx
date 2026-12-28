'use client';

import { useEffect, useRef, useState } from 'react';
import useModalDialog from './useModalDialog';
import { LOOKING_FOR, PROFILE, ROLE_TYPES } from '../lib/data';
import { copyText } from '../lib/clipboard';
import { ArrowUpRight, CheckIcon, CloseIcon, CopyIcon, MailIcon } from './Icons';

const EMPTY = {
  name: '',
  company: '',
  email: '',
  role: '',
  roleType: ROLE_TYPES[0],
  team: '',
  message: '',
};

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.';
  if (v.company.trim().length < 2) e.company = 'Company or organisation is required.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid work email address.';
  if (v.role.trim().length < 2) e.role = 'Add the role title you are hiring for.';
  if (v.message.trim().length < 20) e.message = 'Tell Elena a little more (at least 20 characters).';
  return e;
}

function briefText(v, refNo) {
  return [
    `Role brief — ${refNo}`,
    `Role: ${v.role} (${v.roleType})`,
    `Company: ${v.company}`,
    `Team / location: ${v.team || '—'}`,
    `From: ${v.name} <${v.email}>`,
    '',
    v.message,
  ].join('\n');
}

function mailtoHref(v, refNo) {
  const subject = encodeURIComponent(`Staff systems role — ${v.role} at ${v.company} (${refNo})`);
  const body = encodeURIComponent(briefText(v, refNo));
  return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
}

function Field({ id, label, error, full, children }) {
  return (
    <div className={`field${full ? ' field--full' : ''}${error ? ' has-err' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error ? (
        <p className="field__err" id={`${id}-err`} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function ContactDialog({ open, onClose }) {
  const ref = useModalDialog(open, onClose);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);
  const [copied, setCopied] = useState(false);
  const firstFieldRef = useRef(null);
  const bodyRef = useRef(null);
  const copyTimer = useRef(0);

  /* Focus the first field when opening; clear transient state when fully closed. */
  useEffect(() => {
    if (open) {
      setCopied(false);
      const t = window.setTimeout(() => {
        if (!sent && firstFieldRef.current) firstFieldRef.current.focus();
      }, 90);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => {
      setValues(EMPTY);
      setErrors({});
      setSent(null);
      setCopied(false);
    }, 260);
    return () => window.clearTimeout(t);
  }, [open, sent]);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const set = (key) => (ev) => {
    const val = ev.target.value;
    setValues((p) => ({ ...p, [key]: val }));
    setErrors((p) => (p[key] ? { ...p, [key]: undefined } : p));
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    const next = validate(values);
    setErrors(next);
    const keys = Object.keys(next);
    if (keys.length) {
      const first = bodyRef.current && bodyRef.current.querySelector(`[name="${keys[0]}"]`);
      if (first) first.focus();
      return;
    }
    let hash = 0;
    for (let i = 0; i < values.name.length + values.company.length; i += 1) {
      hash = (hash * 31 + (values.name + values.company).charCodeAt(i)) % 9000;
    }
    const refNo = `EV-2026-${1000 + Math.abs(hash)}`;
    setSent({ ...values, refNo, mailto: mailtoHref(values, refNo) });
  };

  const copyBrief = async () => {
    if (!sent) return;
    const ok = await copyText(briefText(sent, sent.refNo));
    if (!ok) return;
    setCopied(true);
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const resetAnother = () => {
    setSent(null);
    setValues(EMPTY);
    setErrors({});
    setCopied(false);
    window.setTimeout(() => {
      if (firstFieldRef.current) firstFieldRef.current.focus();
    }, 60);
  };

  return (
    <dialog ref={ref} className="dialog dialog--contact" data-testid="contact-dialog" aria-labelledby="contact-title">
      <div className="dialog__panel contact-panel">
        <header className="dialog__bar">
          <div className="dialog__bar-meta">
            <span className="dialog__code">DOC-02</span>
            <span className="dialog__tag">Recruiter direct line</span>
          </div>
          <button
            type="button"
            className="dialog__close"
            onClick={onClose}
            aria-label="Close contact form"
            data-testid="contact-dialog-close"
          >
            <CloseIcon />
          </button>
        </header>

        <div className="contact-body" ref={bodyRef}>
          <aside className="contact-aside">
            <div className="contact-aside__img asset asset--contact" aria-hidden="true" />
            <div className="contact-aside__shade" aria-hidden="true" />
            <div className="contact-aside__in">
              <p className="contact-aside__k">DIRECT LINE</p>
              <a className="contact-aside__mail" href={`mailto:${PROFILE.email}`}>
                {PROFILE.email}
              </a>
              <ul className="contact-aside__meta">
                <li>
                  <span>Reply time</span>
                  <strong>&lt; 1 business day</strong>
                </li>
                <li>
                  <span>Availability</span>
                  <strong>{PROFILE.availability}</strong>
                </li>
                <li>
                  <span>Based</span>
                  <strong>{PROFILE.location}</strong>
                </li>
              </ul>
              <div className="contact-aside__look">
                <p className="contact-aside__k">LOOKING FOR</p>
                <ul>
                  {LOOKING_FOR.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>

          <div className="contact-main">
            {sent ? (
              <div className="contact-sent" data-testid="contact-sent" role="status">
                <span className="contact-sent__badge">
                  <CheckIcon />
                  <span>Brief prepared · ref {sent.refNo}</span>
                </span>
                <h2 className="dialog__title" id="contact-title">
                  Thanks, {sent.name.trim().split(/\s+/)[0]}. Your brief is ready to send.
                </h2>
                <p className="contact-sent__sub">
                  Elena replies within one business day. This static demo does not send mail by
                  itself — open the draft in your mail app, or copy it into your own thread.
                </p>
                <dl className="contact-sent__sum">
                  <div>
                    <dt>Role</dt>
                    <dd>
                      {sent.role} · {sent.roleType}
                    </dd>
                  </div>
                  <div>
                    <dt>Company</dt>
                    <dd>{sent.company}</dd>
                  </div>
                  <div>
                    <dt>From</dt>
                    <dd>
                      {sent.name} &lt;{sent.email}&gt;
                    </dd>
                  </div>
                  <div>
                    <dt>Team / location</dt>
                    <dd>{sent.team || 'Not specified'}</dd>
                  </div>
                  <div>
                    <dt>Message</dt>
                    <dd>{sent.message}</dd>
                  </div>
                </dl>
                <div className="contact-sent__actions">
                  <a className="btn btn--primary" href={sent.mailto} data-testid="contact-mailto">
                    <MailIcon />
                    <span>Open in mail app</span>
                  </a>
                  <button type="button" className="btn btn--ghost" onClick={copyBrief} data-testid="contact-copy">
                    {copied ? <CheckIcon /> : <CopyIcon />}
                    <span>{copied ? 'Copied' : 'Copy brief'}</span>
                  </button>
                  <button type="button" className="btn btn--ghost" onClick={resetAnother} data-testid="contact-again">
                    Send another
                  </button>
                </div>
              </div>
            ) : (
              <form className="contact-form" noValidate onSubmit={onSubmit} data-testid="contact-form">
                <div className="contact-form__head">
                  <h2 className="dialog__title" id="contact-title">
                    Send a role brief
                  </h2>
                  <p className="contact-form__sub">
                    Five fields. Elena reads these herself — no ATS, no follow-up sequence.
                  </p>
                </div>

                <div className="field-grid">
                  <Field id="cf-name" label="Full name *" error={errors.name}>
                    <input
                      ref={firstFieldRef}
                      id="cf-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Jordan Ellis"
                      value={values.name}
                      onChange={set('name')}
                      aria-invalid={errors.name ? 'true' : undefined}
                      aria-describedby={errors.name ? 'cf-name-err' : undefined}
                    />
                  </Field>
                  <Field id="cf-company" label="Company *" error={errors.company}>
                    <input
                      id="cf-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      placeholder="Northstar Infrastructure"
                      value={values.company}
                      onChange={set('company')}
                      aria-invalid={errors.company ? 'true' : undefined}
                      aria-describedby={errors.company ? 'cf-company-err' : undefined}
                    />
                  </Field>
                  <Field id="cf-email" label="Work email *" error={errors.email}>
                    <input
                      id="cf-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="jordan@northstar.dev"
                      value={values.email}
                      onChange={set('email')}
                      aria-invalid={errors.email ? 'true' : undefined}
                      aria-describedby={errors.email ? 'cf-email-err' : undefined}
                    />
                  </Field>
                  <Field id="cf-role" label="Role title *" error={errors.role}>
                    <input
                      id="cf-role"
                      name="role"
                      type="text"
                      placeholder="Staff Systems Engineer"
                      value={values.role}
                      onChange={set('role')}
                      aria-invalid={errors.role ? 'true' : undefined}
                      aria-describedby={errors.role ? 'cf-role-err' : undefined}
                    />
                  </Field>
                  <Field id="cf-roleType" label="Role type">
                    <select id="cf-roleType" name="roleType" value={values.roleType} onChange={set('roleType')}>
                      {ROLE_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field id="cf-team" label="Team / location">
                    <input
                      id="cf-team"
                      name="team"
                      type="text"
                      placeholder="Platform · Remote (UK/EU)"
                      value={values.team}
                      onChange={set('team')}
                    />
                  </Field>
                  <Field id="cf-message" label="Role brief *" error={errors.message} full>
                    <textarea
                      id="cf-message"
                      name="message"
                      rows={4}
                      placeholder="Scope, team size, stack, and the problem this hire needs to solve."
                      value={values.message}
                      onChange={set('message')}
                      aria-invalid={errors.message ? 'true' : undefined}
                      aria-describedby={errors.message ? 'cf-message-err' : undefined}
                    />
                  </Field>
                </div>

                <div className="contact-form__foot">
                  <button type="submit" className="btn btn--primary btn--lg" data-testid="contact-submit">
                    <span>Send Role Brief</span>
                    <ArrowUpRight />
                  </button>
                  <p className="contact-form__note">
                    Demo form — nothing leaves this page. On success you get a draft for your mail app.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
