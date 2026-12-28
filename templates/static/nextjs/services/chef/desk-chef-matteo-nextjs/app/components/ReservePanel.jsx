'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { PERSON, RESERVE } from '../data/content.js';
import { copyText, isoToText, mailtoFor, requestText, reservationCode, todayISO } from '../lib/forms.js';

const EMPTY = { name: '', email: '', date: '', guests: '2', format: RESERVE.formats[0], notes: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(f) {
  const e = {};
  if (!f.name || f.name.trim().length < 2) e.name = 'Tell me who the table is for.';
  if (!EMAIL_RE.test((f.email || '').trim())) e.email = 'That email address looks incomplete.';
  if (!f.date) e.date = 'Pick a date.';
  else {
    const min = todayISO();
    const maxD = new Date();
    maxD.setFullYear(maxD.getFullYear() + 2);
    if (f.date < min) e.date = 'Pick a date from today onward.';
    else if (f.date > maxD.toISOString().slice(0, 10)) e.date = 'That is a little far ahead — pick a date within two years.';
  }
  return e;
}

// Book a table / private dining — anchored over the unrolled knife roll.
export default function ReservePanel({ panelRef, onClose, onOpenMenu, prefill, onToast, receipt, setReceipt }) {
  const [f, setF] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedReq, setCopiedReq] = useState(false);
  const formRef = useRef(null);
  const timers = useRef({});
  const minDate = useMemo(() => todayISO(), []);

  // a date picked in the pop-up calendar lands here as a prefilled request
  useEffect(() => {
    if (!prefill) return;
    setF((prev) => ({
      ...prev,
      date: prefill.iso || prev.date,
      guests: prefill.guests ? String(prefill.guests) : prev.guests,
      format: prefill.format || prev.format,
      notes: prefill.notes || prev.notes,
    }));
  }, [prefill]);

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
    const r = { ...f, name: f.name.trim(), email: f.email.trim(), notes: (f.notes || '').trim(), guests: Number(f.guests) };
    r.code = reservationCode(r);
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
    <section className="overlay-panel" data-overlay="reserve" aria-label="Book a table or private dining" ref={panelRef}>
      <div className="sheet-card">
        <div className="ov-scroll">
          <button type="button" className="ov-close" aria-label="Close reservation sheet" data-overlay-close onClick={onClose}>
            <X size={18} strokeWidth={2} aria-hidden="true" />
          </button>
          <div className="res-grid">
            <div className="res-info">
              <p className="ov-kicker">Book a table · private dining</p>
              <h2 className="ov-title">Sit at the counter</h2>
              <p className="ov-lede">{RESERVE.blurb}</p>
              <div className="res-actions">
                <button type="button" className={`soft-btn${copiedEmail ? ' is-done' : ''}`} data-copy-email onClick={copyEmail}>
                  {copiedEmail ? <Check size={15} strokeWidth={2.2} aria-hidden="true" /> : <Copy size={15} strokeWidth={1.8} aria-hidden="true" />}
                  {copiedEmail ? 'Email copied' : 'Copy email'}
                </button>
                <button type="button" className="soft-btn" data-menu-open onClick={onOpenMenu}>
                  Sample menu
                </button>
              </div>
              <p className="res-mail">{PERSON.email}</p>
              <ul className="res-facts">
                <li>Counter tastings: Friday and Saturday evenings, 19:30</li>
                <li>Private dining: the whole room, 8–24 guests</li>
                <li>Every request is answered personally within one working day</li>
              </ul>
            </div>

            {receipt ? (
              <div className="res-form res-form--receipt" data-receipt-box>
                <div className="receipt" data-receipt>
                  <p className="rec-kicker">Table request received</p>
                  <p className="rec-code" data-receipt-code>{receipt.code}</p>
                  <p className="rec-line">
                    Table for {receipt.guests} · {receipt.format} · {isoToText(receipt.date)}
                  </p>
                  <p className="rec-name">
                    Under the name {receipt.name} — a copy goes to {receipt.email}
                  </p>
                  {receipt.notes ? <p className="rec-note">“{receipt.notes}”</p> : null}
                  <p className="rec-note">
                    Open the email draft to send it straight to Matteo — your reference is already in the subject line.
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
                      Book another table
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form className="res-form" noValidate onSubmit={submit} ref={formRef} data-reserve-form>
                <div className="field field--wide">
                  <label htmlFor="res-name">Name</label>
                  <input
                    id="res-name"
                    data-field="name"
                    value={f.name}
                    onChange={(e) => setField('name', e.target.value)}
                    placeholder="Who is the table for?"
                    autoComplete="name"
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                  />
                  {errors.name && <p className="field-err" id="err-name" role="alert">{errors.name}</p>}
                </div>
                <div className="field">
                  <label htmlFor="res-email">Email</label>
                  <input
                    id="res-email"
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
                  <label htmlFor="res-date">Date</label>
                  <input
                    id="res-date"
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
                  <label htmlFor="res-guests">Guests</label>
                  <select id="res-guests" data-field="guests" value={f.guests} onChange={(e) => setField('guests', e.target.value)}>
                    {RESERVE.guestOptions.map((n) => (
                      <option key={n} value={n}>
                        {n} guests
                      </option>
                    ))}
                  </select>
                </div>
                <fieldset className="field seg-field">
                  <legend>Seating</legend>
                  <div className="seg">
                    {RESERVE.formats.map((fm) => (
                      <label key={fm}>
                        <input
                          type="radio"
                          name="res-format"
                          value={fm}
                          data-format={fm}
                          checked={f.format === fm}
                          onChange={() => setField('format', fm)}
                        />
                        {fm}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="field field--wide">
                  <label htmlFor="res-notes">
                    Anything I should know <span className="opt">— allergies, an occasion (optional)</span>
                  </label>
                  <textarea
                    id="res-notes"
                    data-field="notes"
                    maxLength={240}
                    value={f.notes}
                    onChange={(e) => setField('notes', e.target.value)}
                    placeholder="Allergies, a birthday, a quieter corner…"
                  />
                </div>
                <div className="form-foot">
                  <p className="tiny">No payment now. You send a ready-made email draft to confirm.</p>
                  <button type="submit" className="solid-btn" data-reserve-submit>
                    Request a table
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
