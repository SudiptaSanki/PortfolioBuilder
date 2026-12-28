import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { VENUE } from '../data/site.js';

const TIMES = ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'];
const GUESTS = ['1', '2', '3', '4', '5', '6', '7', '8', '9-20', '20+'];

const EXP_LABELS = {
  table: 'Table — dinner in the dining room',
  pie: 'Reserve this pie',
  catering: 'Private catering event'
};

function guestLabel(v) {
  if (v === '9-20') return '9–20 guests (catering)';
  if (v === '20+') return '20+ guests (catering)';
  return `${v} ${v === '1' ? 'guest' : 'guests'}`;
}

export default function ReserveDialog({ open, mode, pie, tier, onClose }) {
  const dialogRef = useRef(null);
  const nameRef = useRef(null);
  const [submitted, setSubmitted] = useState(null);
  const [minDate, setMinDate] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    experience: 'table',
    date: '',
    time: '19:00',
    guests: '2',
    notes: ''
  });

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (!open) document.documentElement.classList.remove('dialog-open');
    if (open && !dlg.open) {
      const today = new Date();
      const ymd = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
      // Commit the fresh form before showModal paints, so the dialog opens at its
      // final height in one paint — no success-screen flash, no layout shift.
      flushSync(() => {
        setMinDate(ymd);
        setSubmitted(null);
        setForm({
          name: '',
          email: '',
          experience: mode === 'catering' ? 'catering' : mode === 'pie' ? 'pie' : 'table',
          date: '',
          time: mode === 'catering' ? '18:00' : '19:00',
          guests: mode === 'catering' ? '9-20' : '2',
          notes: tier ? `We'd like to book ${tier.name} (${tier.cap}) — ${tier.price}.` : ''
        });
      });
      dlg.showModal();
      document.documentElement.classList.add('dialog-open');
      window.setTimeout(() => {
        if (nameRef.current) nameRef.current.focus({ preventScroll: true });
      }, 40);
    } else if (!open && dlg.open) {
      dlg.close();
    }
  }, [open, mode, tier]);

  useEffect(
    () => () => {
      document.documentElement.classList.remove('dialog-open');
    },
    []
  );

  const closeDialog = () => {
    document.documentElement.classList.remove('dialog-open');
    if (dialogRef.current && dialogRef.current.open) dialogRef.current.close();
  };

  const handleCloseEvent = () => {
    document.documentElement.classList.remove('dialog-open');
    if (onClose) onClose();
  };

  const handleCancel = () => {
    document.documentElement.classList.remove('dialog-open');
  };

  const setField = (key) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    if (!formEl.checkValidity()) {
      formEl.reportValidity();
      return;
    }
    const reference = `FN-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmitted({ ...form, reference });
  };

  const onBackdrop = (e) => {
    if (e.target === dialogRef.current) closeDialog();
  };

  const heading = mode === 'catering' ? 'Plan a catering event' : mode === 'pie' ? 'Reserve this pie' : 'Reserve a table';
  const subcopy =
    mode === 'catering'
      ? 'Tell us the date and headcount. We reply within one working day with a quote and an oven plan.'
      : mode === 'pie'
        ? 'We will fire your build for pickup or hold a table for it. We confirm by email within the hour.'
        : 'Tables are held for 15 minutes. For parties of nine or more, choose catering and we will plan the menu with you.';

  const showPie = mode === 'pie' && pie;
  const showTier = mode === 'catering' && tier;
  const summaryPie = submitted ? pie : null;
  const summaryTier = submitted ? tier : null;

  return (
    <dialog
      ref={dialogRef}
      className="reserve-dialog"
      data-reserve-dialog
      onClose={handleCloseEvent}
      onCancel={handleCancel}
      onClick={onBackdrop}
      aria-labelledby="reserve-title"
    >
      <div className="dialog-card">
        <button type="button" className="dialog-close" aria-label="Close reservation dialog" onClick={closeDialog}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>

        {submitted ? (
          <div className="dialog-success" data-success>
            <span className="dialog-success-mark" aria-hidden="true">
              ✓
            </span>
            <h2 id="reserve-title" className="dialog-title">
              Grazie, {submitted.name.trim().split(/\s+/)[0]}.
            </h2>
            <p className="dialog-success-lead">
              Your request is in. Reference <strong data-success-ref>{submitted.reference}</strong> — we confirm by email at{' '}
              <strong>{submitted.email}</strong>.
            </p>
            <dl className="success-list">
              <div>
                <dt>Experience</dt>
                <dd>{EXP_LABELS[submitted.experience] || submitted.experience}</dd>
              </div>
              <div>
                <dt>When</dt>
                <dd>
                  {submitted.date} · {submitted.time}
                </dd>
              </div>
              <div>
                <dt>Party</dt>
                <dd>{guestLabel(submitted.guests)}</dd>
              </div>
              {summaryPie && (
                <div>
                  <dt>Your pie</dt>
                  <dd>
                    {summaryPie.name} — ${summaryPie.price} · {summaryPie.seconds}s bake · {summaryPie.char}
                    {summaryPie.toppings.length > 0 && <> · {summaryPie.toppings.join(', ')}</>}
                  </dd>
                </div>
              )}
              {summaryTier && (
                <div>
                  <dt>Catering tier</dt>
                  <dd>
                    {summaryTier.name} — {summaryTier.cap} · from {summaryTier.price}
                  </dd>
                </div>
              )}
              {submitted.notes && (
                <div>
                  <dt>Notes</dt>
                  <dd>{submitted.notes}</dd>
                </div>
              )}
            </dl>
            <div className="dialog-success-actions">
              <button type="button" className="btn btn-ember" data-success-close onClick={closeDialog}>
                Close
              </button>
              <button type="button" className="btn btn-outline" data-another onClick={() => setSubmitted(null)}>
                Make another request
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="dialog-head">
              <p className="kicker">Forno Nove — bookings</p>
              <h2 id="reserve-title" className="dialog-title">
                {heading}
              </h2>
              <p className="dialog-sub">{subcopy}</p>
            </div>

            {showPie && (
              <div className="dialog-pie" data-pie-summary>
                <div className="dialog-pie-head">
                  <span className="dialog-pie-label">Your build</span>
                  <strong data-pie-summary-name>{pie.name}</strong>
                </div>
                <p data-pie-summary-toppings>{pie.toppings.length ? pie.toppings.join(' · ') : 'Dough and fire only'}</p>
                <div className="dialog-pie-meta">
                  <span>{pie.char}</span>
                  <span>{pie.seconds}s at 485°C</span>
                  <strong data-pie-summary-price>${pie.price}</strong>
                </div>
              </div>
            )}

            {showTier && (
              <div className="dialog-pie" data-tier-summary>
                <div className="dialog-pie-head">
                  <span className="dialog-pie-label">Catering tier</span>
                  <strong>{tier.name}</strong>
                </div>
                <div className="dialog-pie-meta">
                  <span>{tier.cap}</span>
                  <strong>from {tier.price}</strong>
                </div>
              </div>
            )}

            <form className="reserve-form" onSubmit={onSubmit} noValidate={false}>
              <div className="field field-half">
                <label htmlFor="rf-name">Name</label>
                <input
                  id="rf-name"
                  ref={nameRef}
                  data-field="name"
                  type="text"
                  autoComplete="name"
                  required
                  minLength={2}
                  placeholder="Muse"
                  value={form.name}
                  onChange={setField('name')}
                />
              </div>
              <div className="field field-half">
                <label htmlFor="rf-email">Email</label>
                <input
                  id="rf-email"
                  data-field="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={setField('email')}
                />
              </div>

              <div className="field field-full">
                <label htmlFor="rf-experience">Experience</label>
                <select id="rf-experience" data-field="experience" value={form.experience} onChange={setField('experience')}>
                  <option value="table">Table — dinner in the dining room</option>
                  <option value="pie">Reserve this pie — pickup or dine-in</option>
                  <option value="catering">Private catering event</option>
                </select>
              </div>

              <div className="field field-third">
                <label htmlFor="rf-date">Date</label>
                <input
                  id="rf-date"
                  data-field="date"
                  type="date"
                  required
                  min={minDate}
                  value={form.date}
                  onChange={setField('date')}
                />
              </div>
              <div className="field field-third">
                <label htmlFor="rf-time">Time</label>
                <select id="rf-time" data-field="time" required value={form.time} onChange={setField('time')}>
                  {TIMES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field field-third">
                <label htmlFor="rf-guests">Guests</label>
                <select id="rf-guests" data-field="guests" required value={form.guests} onChange={setField('guests')}>
                  {GUESTS.map((g) => (
                    <option key={g} value={g}>
                      {g === '9-20' ? '9–20 guests' : g === '20+' ? '20+ guests' : `${g} ${g === '1' ? 'guest' : 'guests'}`}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field field-full">
                <label htmlFor="rf-notes">
                  Notes <span className="field-optional">optional</span>
                </label>
                <textarea
                  id="rf-notes"
                  data-field="notes"
                  rows={3}
                  placeholder="Allergies, a birthday, the dog, the playlist..."
                  value={form.notes}
                  onChange={setField('notes')}
                />
              </div>

              <div className="dialog-actions">
                <button type="submit" className="btn btn-ember btn-lg" data-submit>
                  Send request
                </button>
                <p className="dialog-call">
                  or call <a href={VENUE.phoneHref}>{VENUE.phone}</a>
                </p>
              </div>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
