'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { PERSON, FITTING } from '../data/content.js';
import { copyText, fittingCode, isoToText, mailtoFor, requestText, todayISO } from '../lib/forms.js';

const EMPTY = { name: '', email: '', date: '', commission: FITTING.commissions[0], place: FITTING.places[0], notes: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(f) {
  const e = {};
  if (!f.name || f.name.trim().length < 2) e.name = 'Tell me who the fitting is for.';
  if (!EMAIL_RE.test((f.email || '').trim())) e.email = 'That email address looks incomplete.';
  if (!f.date) e.date = 'Pick a preferred date.';
  else {
    const min = todayISO();
    const maxD = new Date();
    maxD.setFullYear(maxD.getFullYear() + 2);
    if (f.date < min) e.date = 'Pick a date from today onward.';
    else if (f.date > maxD.toISOString().slice(0, 10)) e.date = 'That is a little far ahead — pick a date within two years.';
  }
  return e;
}

// Book a fitting — anchored over the stamped fitting ticket.
export default function FittingPanel({ panelRef, onClose, onOpenGuide, onToast, receipt, setReceipt }) {
  const [f, setF] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedReq, setCopiedReq] = useState(false);
  const formRef = useRef(null);
  const timers = useRef({});
  const minDate = useMemo(() => todayISO(), []);

  useEffect(() => () => {
    clearTimeout(timers.current.email);
    clearTimeout(timers.current.req);
  }, []);

  const setField = (key, value) => {
    setF((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validate(f);
    setErrors(errs);
    const keys = Object.keys(errs);
    if (keys.length) {
      const el = formRef.current && formRef.current.querySelector(`[data-field="${keys[0]}"]`);
      if (el && el.focus) el.focus();
      return;
    }
    const r = { ...f, name: f.name.trim(), email: f.email.trim(), notes: (f.notes || '').trim() };
    r.code = fittingCode(r);
    r.mailto = mailtoFor(r);
    r.text = requestText(r);
    setCopiedReq(false);
    setReceipt(r);
  };

  const copyEmail = async () => {
    const ok = await copyText(PERSON.email);
    onToast(ok ? `Copied ${PERSON.email}` : `Copy blocked — it is ${PERSON.email}`);
    if (ok) {
      setCopiedEmail(true);
      clearTimeout(timers.current.email);
      timers.current.email = setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  const copyRequest = async () => {
    if (!receipt) return;
    const ok = await copyText(receipt.text);
    onToast(ok ? `Copied request ${receipt.code}` : `Copy blocked — reference ${receipt.code}`);
    if (ok) {
      setCopiedReq(true);
      clearTimeout(timers.current.req);
      timers.current.req = setTimeout(() => setCopiedReq(false), 2200);
    }
  };

  const reset = () => {
    setReceipt(null);
    setCopiedReq(false);
    setF((prev) => ({ ...EMPTY, name: prev.name, email: prev.email }));
    setErrors({});
  };

  return (
    <section className="overlay-panel" data-overlay="fitting" aria-label="Book a fitting" ref={panelRef}>
      <div className="sheet-card">
        <div className="ov-scroll">
          <button type="button" className="ov-close" aria-label="Close fitting sheet" data-overlay-close onClick={onClose}>
            <X size={18} strokeWidth={2} aria-hidden="true" />
          </button>
          <div className="res-grid">
            <div className="res-info">
              <p className="ov-kicker">{FITTING.kicker}</p>
              <h2 className="ov-title">{FITTING.title}</h2>
              <p className="ov-lede">{FITTING.blurb}</p>
              <div className="res-actions">
                <button type="button" className={`soft-btn${copiedEmail ? ' is-done' : ''}`} data-copy-email onClick={copyEmail}>
                  {copiedEmail ? <Check size={15} strokeWidth={2.2} aria-hidden="true" /> : <Copy size={15} strokeWidth={1.8} aria-hidden="true" />}
                  {copiedEmail ? 'Email copied' : 'Copy email'}
                </button>
                <button type="button" className="soft-btn" data-guide-open onClick={onOpenGuide}>
                  Measurement &amp; price guide
                </button>
              </div>
              <p className="res-mail">{PERSON.email}</p>
              <ul className="res-facts">
                {FITTING.facts.map((t) => (
                  <li key={t.slice(0, 18)}>{t}</li>
                ))}
              </ul>
            </div>

            {receipt ? (
              <div className="res-form res-form--receipt" data-receipt-box>
                <div className="receipt" data-receipt>
                  <p className="rec-kicker">Fitting request received</p>
                  <p className="rec-code" data-receipt-code>{receipt.code}</p>
                  <p className="rec-line">
                    {receipt.commission} · {receipt.place === 'Home visit' ? 'Home visit' : 'Atelier visit'} · {isoToText(receipt.date)}
                  </p>
                  <p className="rec-name">
                    Under the name {receipt.name} — a copy goes to {receipt.email}
                  </p>
                  {receipt.notes ? <p className="rec-note">“{receipt.notes}”</p> : null}
                  <p className="rec-note">
                    Open the email draft to send it straight to Henri — your reference is already in the subject line.
                  </p>
                  <div className="res-actions">
                    <a className="solid-btn" data-mailto href={receipt.mailto}>
                      Open email draft
                    </a>
                    <button type="button" className={`soft-btn${copiedReq ? ' is-done' : ''}`} data-copy-request onClick={copyRequest}>
                      {copiedReq ? <Check size={15} strokeWidth={2.2} aria-hidden="true" /> : <Copy size={15} strokeWidth={1.8} aria-hidden="true" />}
                      {copiedReq ? 'Request copied' : 'Copy request'}
                    </button>
                    <button type="button" className="ghost-link" data-reset onClick={reset}>
                      Book another fitting
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form className="res-form" noValidate onSubmit={submit} ref={formRef} data-fitting-form>
                <div className="field field--wide">
                  <label htmlFor="fit-name">Name</label>
                  <input
                    id="fit-name"
                    data-field="name"
                    value={f.name}
                    onChange={(e) => setField('name', e.target.value)}
                    placeholder="Who is the fitting for?"
                    autoComplete="name"
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                  />
                  {errors.name && <p className="field-err" id="err-name" role="alert">{errors.name}</p>}
                </div>
                <div className="field">
                  <label htmlFor="fit-email">Email</label>
                  <input
                    id="fit-email"
                    type="email"
                    inputMode="email"
                    data-field="email"
                    value={f.email}
                    onChange={(e) => setField('email', e.target.value)}
                    placeholder="name@example.com"
                    autoComplete="email"
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                  />
                  {errors.email && <p className="field-err" id="err-email" role="alert">{errors.email}</p>}
                </div>
                <div className="field">
                  <label htmlFor="fit-date">Preferred date</label>
                  <input
                    id="fit-date"
                    type="date"
                    data-field="date"
                    min={minDate}
                    value={f.date}
                    onChange={(e) => setField('date', e.target.value)}
                    aria-invalid={errors.date ? 'true' : undefined}
                    aria-describedby={errors.date ? 'err-date' : undefined}
                  />
                  {errors.date && <p className="field-err" id="err-date" role="alert">{errors.date}</p>}
                </div>
                <div className="field">
                  <label htmlFor="fit-commission">Commission</label>
                  <select id="fit-commission" data-field="commission" value={f.commission} onChange={(e) => setField('commission', e.target.value)}>
                    {FITTING.commissions.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <fieldset className="field seg-field field--wide">
                  <legend>Where</legend>
                  <div className="seg">
                    {FITTING.places.map((pl) => (
                      <label key={pl}>
                        <input
                          type="radio"
                          name="fit-place"
                          value={pl}
                          data-place={pl}
                          checked={f.place === pl}
                          onChange={() => setField('place', pl)}
                        />
                        {pl === 'Atelier' ? 'At the atelier' : 'Home visit in Lyon'}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="field field--wide">
                  <label htmlFor="fit-notes">
                    Anything I should know <span className="opt">— occasion, cloth you like, timing (optional)</span>
                  </label>
                  <textarea
                    id="fit-notes"
                    data-field="notes"
                    maxLength={240}
                    value={f.notes}
                    onChange={(e) => setField('notes', e.target.value)}
                    placeholder="A wedding in June, a cloth from the book, a morning slot…"
                  />
                </div>
                <div className="form-foot">
                  <p className="tiny">No payment now. You send a ready-made email draft to confirm.</p>
                  <button type="submit" className="solid-btn" data-fitting-submit>
                    Request a fitting
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
