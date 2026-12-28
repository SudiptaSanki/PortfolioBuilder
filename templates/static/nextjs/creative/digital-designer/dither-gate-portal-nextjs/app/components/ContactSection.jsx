'use client';

import { useRef, useState } from 'react';
import { ArrowRight, Check, Copy, Mail, RotateCcw } from 'lucide-react';
import { EMAIL } from '../lib/content.js';

const TYPES = ['Editorial site', 'Shader and WebGL build', 'Print and identity', 'Not sure yet'];

const EMPTY = { name: '', studio: '', email: '', type: '', brief: '' };

function validate(v) {
  const errs = {};
  if (!v.name.trim()) errs.name = 'Add your name so we know who is writing.';
  if (!v.email.trim()) errs.email = 'Add an email address for the reply.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) errs.email = 'That email address looks incomplete.';
  if (!v.type) errs.type = 'Choose the closest kind of project.';
  if (!v.brief.trim()) errs.brief = 'Tell us a little about the project.';
  else if (v.brief.trim().length < 12) errs.brief = 'A sentence or two is plenty, at least 12 characters.';
  return errs;
}

function makeCode(v) {
  const s = `${v.name}|${v.email}|${v.type}|${Date.now()}|${Math.random()}`;
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return `DG-26-${1000 + (h % 9000)}`;
}

async function copyText(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export default function ContactSection() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [receipt, setReceipt] = useState(null);
  const [pulse, setPulse] = useState(false);
  const [copied, setCopied] = useState(false);
  const [addrCopied, setAddrCopied] = useState(false);
  const refs = {
    name: useRef(null),
    email: useRef(null),
    type: useRef(null),
    brief: useRef(null),
  };
  const receiptRef = useRef(null);
  const pulseTimer = useRef(null);

  function set(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) {
      setErrors((e) => {
        const next = { ...e };
        delete next[field];
        return next;
      });
    }
  }

  function kickPulse() {
    setPulse(true);
    window.clearTimeout(pulseTimer.current);
    pulseTimer.current = window.setTimeout(() => setPulse(false), 340);
  }

  function handleSubmit(e) {
    e.preventDefault();
    kickPulse();
    const errs = validate(form);
    setErrors(errs);
    const order = ['name', 'email', 'type', 'brief'];
    const first = order.find((k) => errs[k]);
    if (first) {
      const el = refs[first].current;
      if (el) el.focus();
      return;
    }
    const code = makeCode(form);
    const name = form.name.trim();
    const email = form.email.trim();
    const studio = form.studio.trim();
    const type = form.type;
    const brief = form.brief.trim();
    const subject = `New inquiry: ${studio || name} (${type})`;
    const body = [
      'Hello Dither Gate,',
      '',
      brief,
      '',
      `Name: ${name}`,
      studio ? `Studio: ${studio}` : null,
      `Email: ${email}`,
      `Project: ${type}`,
      '',
      `Reference ${code}`,
    ]
      .filter((line) => line !== null)
      .join('\n');
    const r = {
      code,
      name,
      email,
      studio,
      type,
      brief,
      subject,
      mailto: `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      draft: `To: ${EMAIL}\nSubject: ${subject}\n\n${body}`,
    };
    setReceipt(r);
    setCopied(false);
    setAddrCopied(false);
    requestAnimationFrame(() => receiptRef.current?.focus());
  }

  function reset() {
    setReceipt(null);
    setForm(EMPTY);
    setErrors({});
    setCopied(false);
    setAddrCopied(false);
    requestAnimationFrame(() => refs.name.current?.focus());
  }

  async function copyDraft() {
    if (!receipt) return;
    await copyText(receipt.draft);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2600);
  }

  async function copyAddr() {
    await copyText(EMAIL);
    setAddrCopied(true);
    window.setTimeout(() => setAddrCopied(false), 2400);
  }

  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="contact-grid">
          <div className="contact-intro">
            <h2 id="contact-title" className="sec-title">
              Write to the desk
            </h2>
            <p className="sec-lede">
              Tell us what you are publishing, building or printing. A paragraph is enough to start a conversation.
            </p>
            <div className="contact-direct">
              <span className="direct-label">Email</span>
              <a className="contact-mail-link" href={`mailto:${EMAIL}`} data-testid="contact-mail">
                {EMAIL}
              </a>
              <button
                type="button"
                className={`linkbtn${addrCopied ? ' is-copied' : ''}`}
                onClick={copyAddr}
                data-testid="copy-addr"
              >
                {addrCopied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {addrCopied ? 'Copied' : 'Copy address'}
              </button>
            </div>
          </div>

          <div className="contact-panel">
            {receipt ? (
              <div
                className="receipt"
                role="status"
                aria-live="polite"
                data-testid="receipt"
                tabIndex={-1}
                ref={receiptRef}
              >
                <p className="rc-kicker">Inquiry received</p>
                <p className="rc-code" data-testid="receipt-code">
                  {receipt.code}
                </p>
                <p className="rc-line">
                  Keep this reference. We reply to every brief within two working days.
                </p>
                <dl className="rc-facts">
                  <div>
                    <dt>From</dt>
                    <dd>
                      {receipt.name}
                      {receipt.studio ? `, ${receipt.studio}` : ''} ({receipt.email})
                    </dd>
                  </div>
                  <div>
                    <dt>Project</dt>
                    <dd>{receipt.type}</dd>
                  </div>
                </dl>
                <div className="rc-actions">
                  <a className="btn btn-primary" href={receipt.mailto} data-testid="rc-mailto">
                    <Mail size={17} aria-hidden="true" />
                    Open email draft
                  </a>
                  <button
                    type="button"
                    className={`btn btn-ghost${copied ? ' is-copied' : ''}`}
                    onClick={copyDraft}
                    data-testid="rc-copy"
                  >
                    {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
                    {copied ? 'Copied' : 'Copy email'}
                  </button>
                </div>
                <button type="button" className="rc-reset" onClick={reset} data-testid="rc-reset">
                  <RotateCcw size={15} aria-hidden="true" />
                  Start a new inquiry
                </button>
              </div>
            ) : (
              <form className="inquiry" noValidate onSubmit={handleSubmit} data-testid="inquiry">
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="f-name">Name</label>
                    <input
                      id="f-name"
                      ref={refs.name}
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => set('name', e.target.value)}
                      aria-invalid={errors.name ? 'true' : undefined}
                      aria-describedby={errors.name ? 'err-name' : undefined}
                    />
                    {errors.name && (
                      <p className="field-err" id="err-name" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div className="field">
                    <label htmlFor="f-studio">
                      Studio or publication <span className="opt">optional</span>
                    </label>
                    <input
                      id="f-studio"
                      type="text"
                      autoComplete="organization"
                      placeholder="Where you work"
                      value={form.studio}
                      onChange={(e) => set('studio', e.target.value)}
                    />
                  </div>
                </div>

                <div className="field-row">
                  <div className="field">
                    <label htmlFor="f-email">Email</label>
                    <input
                      id="f-email"
                      ref={refs.email}
                      type="email"
                      autoComplete="email"
                      placeholder="you@studio.example"
                      value={form.email}
                      onChange={(e) => set('email', e.target.value)}
                      aria-invalid={errors.email ? 'true' : undefined}
                      aria-describedby={errors.email ? 'err-email' : undefined}
                    />
                    {errors.email && (
                      <p className="field-err" id="err-email" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div className="field">
                    <label htmlFor="f-type">Project type</label>
                    <select
                      id="f-type"
                      ref={refs.type}
                      value={form.type}
                      onChange={(e) => set('type', e.target.value)}
                      aria-invalid={errors.type ? 'true' : undefined}
                      aria-describedby={errors.type ? 'err-type' : undefined}
                    >
                      <option value="">Choose one</option>
                      {TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    {errors.type && (
                      <p className="field-err" id="err-type" role="alert">
                        {errors.type}
                      </p>
                    )}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="f-brief">Brief</label>
                  <textarea
                    id="f-brief"
                    ref={refs.brief}
                    rows={5}
                    placeholder="What are you making, and when does it need to exist?"
                    value={form.brief}
                    onChange={(e) => set('brief', e.target.value)}
                    aria-invalid={errors.brief ? 'true' : undefined}
                    aria-describedby={errors.brief ? 'err-brief' : undefined}
                  />
                  {errors.brief && (
                    <p className="field-err" id="err-brief" role="alert">
                      {errors.brief}
                    </p>
                  )}
                </div>

                <div className="inquiry-foot">
                  <button
                    type="submit"
                    className={`btn btn-primary btn-send${pulse ? ' is-pulsing' : ''}`}
                    data-testid="send-btn"
                  >
                    Send inquiry
                    <ArrowRight size={17} aria-hidden="true" />
                  </button>
                  <span className="foot-note">We reply within two working days.</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
