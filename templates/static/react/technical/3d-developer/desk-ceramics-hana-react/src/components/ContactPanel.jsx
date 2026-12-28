import { useEffect, useRef, useState } from 'react';
import { CalendarClock, Check, Copy, Mail } from 'lucide-react';
import { PERSON, COMMISSION_TYPES } from '../data/profile.js';
import { validateInquiry, receiptFor, mailtoHref, copyText } from '../lib/forms.js';

const EMPTY = { name: '', email: '', message: '', type: 'Studio commission' };

export default function ContactPanel({ onToast, onOpenSchedule }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [receipt, setReceipt] = useState(null);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(null);
  const refs = { name: useRef(null), email: useRef(null), message: useRef(null) };

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const setField = (k) => (e) => {
    const v = e.target.value;
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const copyEmail = async () => {
    const ok = await copyText(PERSON.email);
    onToast(ok ? `Copied ${PERSON.email}` : `Copy blocked — it's ${PERSON.email}`);
    if (ok) {
      setCopied(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2200);
    }
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validateInquiry(form);
    setErrors(errs);
    const first = ['name', 'email', 'message'].find((k) => errs[k]);
    if (first) {
      if (refs[first].current) refs[first].current.focus();
      return;
    }
    const code = receiptFor(form);
    setReceipt({ code, href: mailtoHref(form, code) });
    onToast(`Inquiry logged — ${code}`);
  };

  const reset = () => {
    setReceipt(null);
    setErrors({});
    setForm((f) => ({ ...EMPTY, type: f.type, name: f.name, email: f.email }));
  };

  return (
    <aside className="panel contact-panel" data-panel="contact" aria-label="Commission a vessel from Hana Cho">
      <p className="panel-kicker">Packing tag &amp; wax seal · commission / stockist inquiry</p>
      <h2 className="panel-title">Commission a vessel</h2>
      <p className="panel-lead">
        Editions, stockist orders, tableware runs and workshop visits. I read every note at the bench and reply within
        two working days.
      </p>

      <div className="contact-line">
        <a className="contact-email" href={`mailto:${PERSON.email}`} data-email-link>
          {PERSON.email}
        </a>
        <button type="button" className="chip-btn" data-copy-email onClick={copyEmail}>
          {copied ? <Check size={15} strokeWidth={2.4} aria-hidden="true" /> : <Copy size={15} strokeWidth={1.8} aria-hidden="true" />}
          {copied ? 'Copied' : 'Copy email'}
        </button>
      </div>

      <button type="button" className="ghost-btn schedule-link" data-open-schedule onClick={onOpenSchedule}>
        <span className="schedule-link-main">
          <CalendarClock size={16} strokeWidth={1.9} aria-hidden="true" />
          <span>Open price &amp; firing schedule</span>
        </span>
        <span className="ghost-note">printable, one page</span>
      </button>

      {!receipt ? (
        <form className="inquiry-form" noValidate onSubmit={submit} data-inquiry-form>
          <div className="field">
            <label htmlFor="inq-name">Your name</label>
            <input
              id="inq-name"
              ref={refs.name}
              data-field="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={setField('name')}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'err-name' : undefined}
              placeholder="e.g. Jiwon Park"
            />
            {errors.name && <p className="field-err" id="err-name" data-error="name">{errors.name}</p>}
          </div>
          <div className="field">
            <label htmlFor="inq-email">Email</label>
            <input
              id="inq-email"
              ref={refs.email}
              data-field="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={setField('email')}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'err-email' : undefined}
              placeholder="you@example.com"
            />
            {errors.email && <p className="field-err" id="err-email" data-error="email">{errors.email}</p>}
          </div>
          <fieldset className="type-row">
            <legend>What kind of inquiry?</legend>
            <div className="type-chips">
              {COMMISSION_TYPES.map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`type-chip${form.type === t ? ' is-on' : ''}`}
                  aria-pressed={form.type === t}
                  data-type={t}
                  onClick={() => setForm((f) => ({ ...f, type: t }))}
                >
                  {t}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="field">
            <label htmlFor="inq-message">About the commission</label>
            <textarea
              id="inq-message"
              ref={refs.message}
              data-field="message"
              rows={3}
              value={form.message}
              onChange={setField('message')}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? 'err-message' : undefined}
              placeholder="Form, glaze, quantity, timing — anything you already know."
            />
            {errors.message && <p className="field-err" id="err-message" data-error="message">{errors.message}</p>}
          </div>
          <button type="submit" className="btn-primary btn-wide" data-submit-inquiry>
            <Mail size={16} strokeWidth={1.9} aria-hidden="true" />
            Draft the inquiry
          </button>
        </form>
      ) : (
        <div className="receipt" role="status" aria-live="polite">
          <p className="receipt-k">Inquiry logged at the glaze workbench</p>
          <p className="receipt-code" data-receipt={receipt.code}>{receipt.code}</p>
          <p className="receipt-d">
            Thank you, {form.name.trim()}. Your note is stamped <strong>{receipt.code}</strong> and carries the inquiry
            &ldquo;{form.type}&rdquo;. Open it as an email draft and I&rsquo;ll reply within two working days.
          </p>
          <div className="receipt-actions">
            <a className="btn-primary" data-mailto href={receipt.href}>
              Open email draft
            </a>
            <button type="button" className="ghost-btn" data-again onClick={reset}>
              Write another
            </button>
          </div>
          <p className="receipt-fine">Mail to {PERSON.email} — nothing is sent until you press send in your mail app.</p>
        </div>
      )}
    </aside>
  );
}
