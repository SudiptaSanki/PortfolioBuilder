'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { FORMATS } from '../lib/data.js';
import { useAudio } from './AudioProvider.jsx';
import { useToast } from './ToastProvider.jsx';

const BookingCtx = createContext({ openBooking: () => {}, closeBooking: () => {} });

export const useBooking = () => useContext(BookingCtx);

const SLOTS = ['09:00', '11:30', '15:00'];

const pad = (n) => String(n).padStart(2, '0');
const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const addDays = (d, n) => {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  x.setDate(x.getDate() + n);
  return x;
};
const prettyDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
};

const isBlackout = (dt) => {
  const m = dt.getMonth();
  const day = dt.getDate();
  return (m === 11 && day >= 24) || (m === 0 && day === 1);
};

export function validateBooking({ name, email, brand, date, slot }, today = new Date()) {
  const errors = {};
  if (!name || name.trim().length < 2) errors.name = 'Tell us who we are meeting.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((email || '').trim())) errors.email = 'Enter a valid work email.';
  if (!brand || brand.trim().length < 2) errors.brand = 'Add a brand or project name.';
  if (!slot || !SLOTS.includes(slot)) errors.slot = 'Pick a kickoff time.';
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    errors.date = 'Pick a kickoff date.';
  } else {
    const [y, m, d] = date.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    const valid = dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
    const start = addDays(today, 1);
    const end = addDays(today, 60);
    if (!valid) errors.date = 'That date does not exist.';
    else if (dt < start) errors.date = 'Kickoffs start tomorrow — pick a later date.';
    else if (dt > end) errors.date = 'Kickoffs open up to 60 days ahead.';
    else if (dt.getDay() === 0 || dt.getDay() === 6) errors.date = 'Kickoff calls run Monday to Friday.';
    else if (isBlackout(dt)) errors.date = 'The studio is closed 24 Dec – 1 Jan. Pick 2 Jan or later.';
  }
  return errors;
}

export default function BookingProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [prefill, setPrefill] = useState(null);

  const openBooking = useCallback((data = null) => {
    setPrefill(data && typeof data === 'object' ? data : null);
    setOpen(true);
  }, []);
  const closeBooking = useCallback(() => setOpen(false), []);

  return (
    <BookingCtx.Provider value={{ openBooking, closeBooking }}>
      {children}
      <BookingDialog open={open} prefill={prefill} onClose={closeBooking} />
    </BookingCtx.Provider>
  );
}

function BookingDialog({ open, prefill, onClose }) {
  const dialogRef = useRef(null);
  const nameRef = useRef(null);
  const { play } = useAudio();
  const { toast } = useToast();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brand, setBrand] = useState('');
  const [format, setFormat] = useState('story');
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('11:30');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({});
  const [confirmed, setConfirmed] = useState(null);
  const [bounds, setBounds] = useState({ min: '', max: '' });
  const confirmedRef = useRef(null);
  const resetOnOpenRef = useRef(false);

  useEffect(() => {
    const today = new Date();
    setBounds({ min: toISO(addDays(today, 1)), max: toISO(addDays(today, 60)) });
  }, []);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open) {
      if (!d.open) d.showModal();
      if (resetOnOpenRef.current) {
        setName('');
        setEmail('');
        setBrand('');
        setDate('');
        setNotes('');
        resetOnOpenRef.current = false;
        confirmedRef.current = null;
      }
      setConfirmed(null);
      setErrors({});
      setFormat(prefill?.format && FORMATS.some((f) => f.id === prefill.format) ? prefill.format : 'story');
      setNotes(prefill?.note ? String(prefill.note).slice(0, 900) : '');
      const t = setTimeout(() => {
        if (nameRef.current) nameRef.current.focus();
      }, 60);
      return () => clearTimeout(t);
    }
    if (d.open) d.close();
    return undefined;
  }, [open, prefill]);

  const closeWithToast = () => {
    const c = confirmedRef.current || confirmed;
    if (c) {
      toast(`Kickoff held — ${c.ref}`, { tone: 'emerald' });
      confirmedRef.current = null;
      resetOnOpenRef.current = true;
    }
    onClose();
  };

  const onCancel = (e) => {
    e.preventDefault();
    play('tick');
    closeWithToast();
  };

  const onBackdrop = (e) => {
    if (e.target === dialogRef.current) closeWithToast();
  };

  const setField = (setter, key) => (e) => {
    setter(e.target.value);
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const formatLabel = useMemo(() => FORMATS.find((f) => f.id === format)?.label || 'Story', [format]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = validateBooking({ name, email, brand, date, slot });
    setErrors(next);
    if (Object.keys(next).length) {
      play('tick');
      const first = ['name', 'email', 'brand', 'date'].find((k) => next[k]);
      if (first) {
        const el = e.currentTarget.querySelector(`[data-field="${first}"]`);
        if (el) el.focus();
      }
      return;
    }
    const ref = `VT-26-${(Math.random().toString(36) + '00000').slice(2, 7).toUpperCase()}`;
    const record = {
      ref,
      name: name.trim(),
      email: email.trim(),
      brand: brand.trim(),
      format: formatLabel,
      date,
      slot,
      dateLabel: prettyDate(date),
    };
    setConfirmed(record);
    confirmedRef.current = record;
    play('chime');
  };

  const resetForm = () => {
    setConfirmed(null);
    confirmedRef.current = null;
    setName('');
    setEmail('');
    setBrand('');
    setDate('');
    setNotes('');
    setErrors({});
    play('tick');
    const t = setTimeout(() => { if (nameRef.current) nameRef.current.focus(); }, 40);
    return () => clearTimeout(t);
  };

  return (
    <dialog
      ref={dialogRef}
      className="booking-dialog"
      id="booking-dialog"
      aria-labelledby="booking-title"
      onCancel={onCancel}
      onClick={onBackdrop}
      data-testid="booking-dialog"
    >
      <div className="booking-dialog__panel">
        <header className="booking-dialog__head">
          <div>
            <p className="booking-dialog__kicker">Wrap kickoff · 30 minutes · free</p>
            <h2 id="booking-title">{confirmed ? 'Kickoff held' : 'Book a wrap kickoff'}</h2>
          </div>
          <button type="button" className="icon-btn" onClick={closeWithToast} aria-label="Close booking form" data-testid="booking-close">
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
              <path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        {confirmed ? (
          <div className="booking-confirm" data-testid="booking-confirm">
            <div className="booking-confirm__stamp" aria-hidden="true">
              <svg viewBox="0 0 48 48" width="46" height="46" fill="none">
                <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2" />
                <path d="M14 24.5l6.5 6.5L34 17" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="booking-confirm__ref" data-testid="booking-ref">{confirmed.ref}</p>
            <p className="booking-confirm__lead">
              Thanks, {confirmed.name.split(' ')[0]}. Your 30-minute kickoff for <strong>{confirmed.brand}</strong> is pencilled in.
            </p>
            <dl className="booking-confirm__grid">
              <div><dt>When</dt><dd data-testid="confirm-date">{confirmed.dateLabel} · {confirmed.slot} WET</dd></div>
              <div><dt>Format</dt><dd>{confirmed.format}</dd></div>
              <div><dt>Reply to</dt><dd>{confirmed.email}</dd></div>
            </dl>
            <p className="booking-confirm__note">
              We confirm every slot by email within one working day. Need to change it? Reply to the confirmation or write to hello@verveandtally.studio.
            </p>
            <div className="booking-confirm__actions">
              <button type="button" className="btn btn--ghost" onClick={resetForm} data-testid="booking-another">Book another</button>
              <button type="button" className="btn btn--emerald" onClick={closeWithToast} data-testid="booking-done">Done</button>
            </div>
          </div>
        ) : (
          <form className="booking-form" noValidate onSubmit={handleSubmit} data-testid="booking-form">
            <div className="booking-form__row">
              <label className="field" data-field="name">
                <span className="field__label">Your name</span>
                <input
                  ref={nameRef}
                  type="text"
                  className={`field__input${errors.name ? ' has-error' : ''}`}
                  value={name}
                  onChange={setField(setName, 'name')}
                  placeholder="Mara Velloso"
                  autoComplete="name"
                  aria-invalid={errors.name ? 'true' : undefined}
                  data-testid="booking-name"
                />
                {errors.name && <span className="field__err" data-testid="err-name">{errors.name}</span>}
              </label>
              <label className="field" data-field="email">
                <span className="field__label">Work email</span>
                <input
                  type="email"
                  className={`field__input${errors.email ? ' has-error' : ''}`}
                  value={email}
                  onChange={setField(setEmail, 'email')}
                  placeholder="you@studio.com"
                  autoComplete="email"
                  aria-invalid={errors.email ? 'true' : undefined}
                  data-testid="booking-email"
                />
                {errors.email && <span className="field__err" data-testid="err-email">{errors.email}</span>}
              </label>
            </div>

            <label className="field" data-field="brand">
              <span className="field__label">Brand or project</span>
              <input
                type="text"
                className={`field__input${errors.brand ? ' has-error' : ''}`}
                value={brand}
                onChange={setField(setBrand, 'brand')}
                placeholder="Palma Records"
                autoComplete="organization"
                aria-invalid={errors.brand ? 'true' : undefined}
                data-testid="booking-brand"
              />
              {errors.brand && <span className="field__err" data-testid="err-brand">{errors.brand}</span>}
            </label>

            <fieldset className="field field--set">
              <legend className="field__label">Wrap format</legend>
              <div className="seg segmented--wrap" role="radiogroup" aria-label="Wrap format">
                {FORMATS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    role="radio"
                    aria-checked={format === f.id}
                    className={`seg__btn${format === f.id ? ' is-active' : ''}`}
                    data-format={f.id}
                    onClick={() => { setFormat(f.id); play('tick'); }}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="booking-form__row">
              <label className="field" data-field="date">
                <span className="field__label">Kickoff date</span>
                <input
                  type="date"
                  className={`field__input${errors.date ? ' has-error' : ''}`}
                  value={date}
                  min={bounds.min || undefined}
                  max={bounds.max || undefined}
                  onChange={setField(setDate, 'date')}
                  aria-invalid={errors.date ? 'true' : undefined}
                  data-testid="booking-date"
                />
                {errors.date
                  ? <span className="field__err" data-testid="err-date">{errors.date}</span>
                  : <span className="field__hint">Mon–Fri · closed 24 Dec–1 Jan · up to 60 days ahead</span>}
              </label>
              <fieldset className="field field--set" data-field="slot">
                <legend className="field__label">Lisbon time (WET)</legend>
                <div className="seg segmented--wrap" role="radiogroup" aria-label="Kickoff time">
                  {SLOTS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      role="radio"
                      aria-checked={slot === s}
                      className={`seg__btn${slot === s ? ' is-active' : ''}`}
                      data-slot={s}
                      onClick={() => { setSlot(s); play('tick'); }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                {errors.slot && <span className="field__err">{errors.slot}</span>}
              </fieldset>
            </div>

            <label className="field">
              <span className="field__label">Anything we should know? <em>(optional)</em></span>
              <textarea
                className="field__input field__input--area"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Numbers we should look at, launch date, channels…"
                data-testid="booking-notes"
              />
            </label>

            <div className="booking-form__foot">
              <p className="booking-form__fine">No payment now. We reply within one working day with two slot options and a short data checklist.</p>
              <button type="submit" className="btn btn--emerald booking-form__submit" data-testid="booking-submit">
                Hold this kickoff
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
