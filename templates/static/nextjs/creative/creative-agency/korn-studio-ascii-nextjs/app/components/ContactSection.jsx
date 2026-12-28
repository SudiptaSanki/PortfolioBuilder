'use client';

import { useCallback, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { BUDGETS, SITE, STUDIOS } from '../lib/content';

const EMPTY = { name: '', brand: '', email: '', budget: '', brief: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please tell us your name.';
  if (v.brand.trim().length < 2) e.brand = 'Which brand or company is this for?';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter an email address we can reply to.';
  if (!v.budget) e.budget = 'Choose an approximate range.';
  if (v.brief.trim().length < 12) e.brief = 'Tell us a little about the project, at least a sentence.';
  return e;
}

async function writeClipboard(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (err) {
    // fall through to the legacy path
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch (err) {
    return false;
  }
}

export default function ContactSection() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [draft, setDraft] = useState(null);
  const [copied, setCopied] = useState('');
  const copyTimer = useRef(null);
  const submitRef = useRef(null);

  const pulseSubmit = () => {
    const b = submitRef.current;
    if (!b || !b.animate) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    b.animate(
      [
        { transform: 'scale(0.95)' },
        { transform: 'scale(1.03)', offset: 0.55 },
        { transform: 'scale(1)' },
      ],
      { duration: 280, easing: 'cubic-bezier(0.22, 0.8, 0.24, 1)' }
    );
  };

  const onChange = (key) => (ev) => {
    const val = ev.target.value;
    setValues((v) => ({ ...v, [key]: val }));
    setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    pulseSubmit();
    const e = validate(values);
    setErrors(e);
    const first = ['name', 'brand', 'email', 'budget', 'brief'].find((k) => e[k]);
    if (first) {
      const el = document.getElementById(`f-${first}`);
      if (el) el.focus();
      return;
    }
    const code = `KS-26-${1000 + Math.floor(Math.random() * 9000)}`;
    const subject = `New inquiry — ${values.brand.trim()} — ${code}`;
    const body = [
      `Reference: ${code}`,
      '',
      `Name: ${values.name.trim()}`,
      `Brand: ${values.brand.trim()}`,
      `Email: ${values.email.trim()}`,
      `Budget: ${values.budget}`,
      '',
      'Project',
      values.brief.trim(),
      '',
      'Sent from korn.studio',
    ].join('\n');
    const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft({ code, subject, body, mailto });
    setCopied('');
  };

  const flash = useCallback((key) => {
    setCopied(key);
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(''), 2400);
  }, []);

  const copyDraft = async () => {
    if (!draft) return;
    const ok = await writeClipboard(`To: ${SITE.email}\nSubject: ${draft.subject}\n\n${draft.body}`);
    flash(ok ? 'draft' : 'failed');
  };

  const copyAddress = async () => {
    const ok = await writeClipboard(SITE.email);
    flash(ok ? 'address' : 'failed');
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setDraft(null);
    setCopied('');
  };

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="contact-grid">
          <div className="contact-left">
            <h2 id="contact-title" className="sec-title">
              New business
            </h2>
            <p className="contact-lede">
              We take on a small number of projects each quarter. Tell us what you are building,
              who it is for and roughly what you have in mind for budget. We reply within two
              working days.
            </p>
            <p className="contact-mail">
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </p>
            <ul className="contact-studios">
              {STUDIOS.map((s) => (
                <li key={s.city}>
                  <span className="cs-city">{s.city}</span>
                  <span className="cs-addr">{s.address}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="contact-right">
            {!draft && (
              <form className="inquiry" onSubmit={onSubmit} noValidate aria-label="New business inquiry">
                <div className="field">
                  <label htmlFor="f-name">Name</label>
                  <input
                    id="f-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={onChange('name')}
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? 'e-name' : undefined}
                  />
                  {errors.name && (
                    <p className="field-err" id="e-name" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="f-brand">Brand or company</label>
                  <input
                    id="f-brand"
                    name="brand"
                    type="text"
                    autoComplete="organization"
                    value={values.brand}
                    onChange={onChange('brand')}
                    aria-invalid={errors.brand ? 'true' : 'false'}
                    aria-describedby={errors.brand ? 'e-brand' : undefined}
                  />
                  {errors.brand && (
                    <p className="field-err" id="e-brand" role="alert">
                      {errors.brand}
                    </p>
                  )}
                </div>

                <div className="field-row">
                  <div className="field">
                    <label htmlFor="f-email">Email</label>
                    <input
                      id="f-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={onChange('email')}
                      aria-invalid={errors.email ? 'true' : 'false'}
                      aria-describedby={errors.email ? 'e-email' : undefined}
                    />
                    {errors.email && (
                      <p className="field-err" id="e-email" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="f-budget">Budget</label>
                    <select
                      id="f-budget"
                      name="budget"
                      value={values.budget}
                      onChange={onChange('budget')}
                      aria-invalid={errors.budget ? 'true' : 'false'}
                      aria-describedby={errors.budget ? 'e-budget' : undefined}
                    >
                      <option value="">Select a range</option>
                      {BUDGETS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                    {errors.budget && (
                      <p className="field-err" id="e-budget" role="alert">
                        {errors.budget}
                      </p>
                    )}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="f-brief">What are you building?</label>
                  <textarea
                    id="f-brief"
                    name="brief"
                    rows={4}
                    value={values.brief}
                    onChange={onChange('brief')}
                    placeholder="A new storefront, a replatform, a brand refresh…"
                    aria-invalid={errors.brief ? 'true' : 'false'}
                    aria-describedby={errors.brief ? 'e-brief' : undefined}
                  />
                  {errors.brief && (
                    <p className="field-err" id="e-brief" role="alert">
                      {errors.brief}
                    </p>
                  )}
                </div>

                <div className="inquiry-foot">
                  <button ref={submitRef} type="submit" className="btn btn-primary">
                    Send inquiry
                  </button>
                  <p className="inquiry-note">
                    No newsletter, no CRM. Your note becomes an email draft you can read before
                    sending.
                  </p>
                </div>
              </form>
            )}

            {draft && (
              <div className="receipt" role="status" aria-live="polite" data-testid="receipt">
                <p className="rc-k">Inquiry prepared</p>
                <p className="rc-code" data-testid="receipt-code">
                  {draft.code}
                </p>
                <p className="rc-text">
                  Keep this reference. Nothing has been sent yet: open the mail draft, or copy it
                  into a message you already have open. We reply within two working days.
                </p>
                <div className="rc-actions">
                  <a className="btn btn-primary" href={draft.mailto}>
                    Open mail draft
                  </a>
                  <button
                    type="button"
                    className={`btn btn-ghost${copied === 'draft' ? ' is-copied' : ''}`}
                    onClick={copyDraft}
                  >
                    {copied === 'draft' ? (
                      <Check size={15} strokeWidth={1.7} aria-hidden="true" />
                    ) : (
                      <Copy size={15} strokeWidth={1.5} aria-hidden="true" />
                    )}
                    {copied === 'draft' ? 'Copied' : 'Copy email'}
                  </button>
                </div>
                <p className="rc-addr">
                  Or write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                  <button
                    type="button"
                    className={`linkbtn${copied === 'address' ? ' is-copied' : ''}`}
                    onClick={copyAddress}
                  >
                    {copied === 'address' ? 'Address copied' : 'Copy address'}
                  </button>
                </p>
                {copied === 'failed' && (
                  <p className="field-err" role="alert">
                    Copying is blocked in this browser. Select the draft text and copy it manually.
                  </p>
                )}
                <button type="button" className="linkbtn rc-reset" onClick={reset}>
                  Start a new inquiry
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
