'use client';

import { useEffect, useRef, useState } from 'react';
import { CONSULTATIONS, VISIT_SLOTS, FAMILY_PREFS, CLOSED_DATES } from '../lib/data.js';
import { useAudio } from './AudioProvider.jsx';

/* Private fitting request form with real date rules and a native <dialog>
   confirmation. All rules are evaluated in the browser against the guest's
   own calendar on submit. */

const EMPTY = { consultation: '', date: '', slot: '', name: '', email: '', phone: '', family: '', notes: '' };

const pad = (n) => String(n).padStart(2, '0');
const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromISO = (s) => {
  const [y, m, d] = String(s).split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
};
const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const fmt = (d) => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

function refFor(name, date, slot) {
  const s = `${name.trim().toLowerCase()}|${date}|${slot}|solvay-bloom`;
  let h = 2166136261;
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let x = (h >>> 0) || 1;
  let out = '';
  for (let i = 0; i < 5; i += 1) {
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    out += alphabet[(x >>> 16) % alphabet.length];
  }
  return `SB-${out}`;
}

export default function VisitBooking() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [summary, setSummary] = useState(null);
  const [refCode, setRefCode] = useState('');
  const [pendingOpen, setPendingOpen] = useState(false);
  const [bounds, setBounds] = useState({ min: '', max: '' });
  const dialogRef = useRef(null);
  const formRef = useRef(null);
  const { play } = useAudio();

  useEffect(() => {
    const today = startOfDay(new Date());
    setBounds({ min: toISO(addDays(today, 1)), max: toISO(addDays(today, 60)) });
  }, []);

  useEffect(() => {
    if (!pendingOpen || !summary) return;
    const d = dialogRef.current;
    if (d && !d.open && typeof d.showModal === 'function') d.showModal();
    setPendingOpen(false);
  }, [pendingOpen, summary]);

  const setField = (key) => (e) => {
    const { value } = e.target;
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) {
      setErrors((er) => {
        const next = { ...er };
        delete next[key];
        return next;
      });
    }
  };

  const validate = (v) => {
    const today = startOfDay(new Date());
    const earliest = addDays(today, 1);
    const latest = addDays(today, 60);
    const e = {};
    if (!v.consultation) e.consultation = 'Choose a consultation.';
    if (!v.name.trim()) e.name = 'Enter your full name.';
    if (!v.email.trim()) e.email = 'Enter your email address.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid email (name@example.com).';
    if (v.phone.trim() && !/^[+0-9()\-\s]{7,}$/.test(v.phone.trim())) e.phone = 'Use digits, spaces, + and ( ) only — at least 7 characters.';
    if (!v.family) e.family = 'Choose a family — or let us surprise you.';

    let dateOk = false;
    if (!v.date) e.date = 'Choose a fitting date.';
    else {
      const d = fromISO(v.date);
      if (Number.isNaN(d.getTime())) e.date = 'Enter a valid date.';
      else if (d < earliest) e.date = `Choose a date from tomorrow onward (earliest ${fmt(earliest)}).`;
      else if (d > latest) e.date = `The diary opens 60 days ahead (latest ${fmt(latest)}).`;
      else if (CLOSED_DATES.includes(v.date)) e.date = 'The atelier is closed that day — choose the next working day.';
      else if (d.getDay() === 0 || d.getDay() === 1) e.date = 'The atelier is closed Sundays and Mondays — choose Tuesday to Saturday.';
      else dateOk = true;
    }

    if (!v.slot) e.slot = 'Choose a time slot.';
    else if (dateOk) {
      const d = fromISO(v.date);
      if (d.getDay() === 6 && ['16:00', '17:00'].includes(v.slot)) {
        e.slot = 'Saturday closes at 18:00 — choose a morning or early-afternoon slot.';
      }
    }
    return e;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      play('tick');
      const order = ['consultation', 'date', 'slot', 'name', 'email', 'phone', 'family'];
      const first = order.find((k) => errs[k]);
      if (first && formRef.current) {
        const el = formRef.current.querySelector(`[name="${first}"]`);
        if (el && el.focus) el.focus();
      }
      return;
    }
    const slotObj = VISIT_SLOTS.find((s) => s.value === values.slot);
    const cons = CONSULTATIONS.find((c) => c.key === values.consultation);
    setRefCode(refFor(values.name, values.date, values.slot));
    setSummary({
      ...values,
      prettyDate: fmt(fromISO(values.date)),
      slotLabel: slotObj ? slotObj.label : values.slot,
      consultationLabel: cons ? cons.label : values.consultation,
      consultationShort: cons ? cons.short : values.consultation,
      fee: cons ? cons.fee : '',
    });
    setPendingOpen(true);
    play('chime');
  };

  const closeDialog = (clear = false) => {
    const d = dialogRef.current;
    if (d && d.open) d.close();
    play('tick');
    if (clear) {
      setValues(EMPTY);
      setErrors({});
      setSummary(null);
      setRefCode('');
    }
  };

  const err = (k) => (errors[k] ? (
    <p className="field-error" id={`err-${k}`} role="alert">{errors[k]}</p>
  ) : null);

  return (
    <>
      <form className="visit-form" id="visit-form" noValidate onSubmit={onSubmit} ref={formRef} aria-label="Request a private scent fitting">
        <div className="visit-form__grid">
          <div className="field field--full">
            <label htmlFor="v-consultation">Consultation</label>
            <select id="v-consultation" name="consultation" value={values.consultation} onChange={setField('consultation')} aria-invalid={errors.consultation ? 'true' : undefined} aria-describedby={errors.consultation ? 'err-consultation' : undefined}>
              <option value="">Choose a consultation…</option>
              {CONSULTATIONS.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
            </select>
            {err('consultation')}
          </div>

          <div className="field">
            <label htmlFor="v-date">Fitting date</label>
            <input
              id="v-date"
              name="date"
              type="date"
              value={values.date}
              min={bounds.min || undefined}
              max={bounds.max || undefined}
              onChange={setField('date')}
              aria-invalid={errors.date ? 'true' : undefined}
              aria-describedby={errors.date ? 'err-date' : 'hint-date'}
            />
            <p className="field-hint" id="hint-date">Tuesday to Saturday · from tomorrow, up to 60 days ahead.</p>
            {err('date')}
          </div>

          <div className="field">
            <label htmlFor="v-slot">Time slot</label>
            <select id="v-slot" name="slot" value={values.slot} onChange={setField('slot')} aria-invalid={errors.slot ? 'true' : undefined} aria-describedby={errors.slot ? 'err-slot' : undefined}>
              <option value="">Choose a time…</option>
              {VISIT_SLOTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
            {err('slot')}
          </div>

          <div className="field">
            <label htmlFor="v-name">Your name</label>
            <input id="v-name" name="name" type="text" autoComplete="name" placeholder="e.g. Camille Laurent" value={values.name} onChange={setField('name')} aria-invalid={errors.name ? 'true' : undefined} aria-describedby={errors.name ? 'err-name' : undefined} />
            {err('name')}
          </div>

          <div className="field">
            <label htmlFor="v-email">Email</label>
            <input id="v-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={setField('email')} aria-invalid={errors.email ? 'true' : undefined} aria-describedby={errors.email ? 'err-email' : undefined} />
            {err('email')}
          </div>

          <div className="field">
            <label htmlFor="v-phone">Phone <span className="field-opt">optional</span></label>
            <input id="v-phone" name="phone" type="tel" autoComplete="tel" placeholder="+33 6 12 34 56 78" value={values.phone} onChange={setField('phone')} aria-invalid={errors.phone ? 'true' : undefined} aria-describedby={errors.phone ? 'err-phone' : undefined} />
            {err('phone')}
          </div>

          <div className="field">
            <label htmlFor="v-family">Family you lean towards</label>
            <select id="v-family" name="family" value={values.family} onChange={setField('family')} aria-invalid={errors.family ? 'true' : undefined} aria-describedby={errors.family ? 'err-family' : undefined}>
              <option value="">Choose a family…</option>
              {FAMILY_PREFS.map((f) => <option key={f} value={f}>{f}</option>)}
            </select>
            {err('family')}
          </div>

          <div className="field field--full">
            <label htmlFor="v-notes">A scent memory or anything we should know <span className="field-opt">optional</span></label>
            <textarea id="v-notes" name="notes" rows="3" placeholder="My grandmother’s iris garden after rain; I dislike very sweet vanilla…" value={values.notes} onChange={setField('notes')} />
          </div>
        </div>

        <div className="visit-form__foot">
          <p className="visit-form__note">
            The atelier replies within one working day to confirm. Fitting fees are settled on the day and redeemed
            in full against a 50 ml extrait. To speak with us: <strong>+33 1 84 55 26 26</strong>.
          </p>
          <button type="submit" className="btn btn--amber visit-form__submit">Request the fitting <span aria-hidden="true">→</span></button>
        </div>
      </form>

      <dialog
        ref={dialogRef}
        className="visit-dialog"
        id="visit-dialog"
        aria-labelledby="visit-dialog-title"
        onCancel={(e) => { e.preventDefault(); closeDialog(false); }}
        onClick={(e) => { if (e.target === dialogRef.current) closeDialog(false); }}
      >
        {summary ? (
          <div className="visit-dialog__inner">
            <span className="visit-dialog__kicker mono">Fitting request received · 26 Rue de l’Iris</span>
            <h2 id="visit-dialog-title">The salon is holding a seat for you, {summary.name.trim().split(/\s+/)[0]}.</h2>
            <p className="visit-dialog__code mono" data-ref>{refCode}</p>
            <dl className="visit-dialog__list">
              <div><dt>Guest</dt><dd>{summary.name}</dd></div>
              <div><dt>Email</dt><dd>{summary.email}</dd></div>
              <div><dt>Consultation</dt><dd>{summary.consultationLabel}</dd></div>
              <div><dt>Date &amp; time</dt><dd>{summary.prettyDate} · {summary.slotLabel}</dd></div>
              <div><dt>Family</dt><dd>{summary.family}</dd></div>
              {summary.phone ? <div><dt>Phone</dt><dd>{summary.phone}</dd></div> : null}
              {summary.notes ? <div><dt>Notes</dt><dd>{summary.notes}</dd></div> : null}
            </dl>
            <p className="visit-dialog__note">
              This is a request, not a confirmed booking — the atelier will email or call within one working day to
              confirm your seat. {summary.fee && summary.fee !== 'Complimentary'
                ? `Your ${summary.fee} fitting fee is settled on the day and redeemed in full against a 50 ml extrait. `
                : 'The library tour is complimentary. '}
              Bring one scent you love and one you cannot stand.
            </p>
            <div className="visit-dialog__actions">
              <button type="button" className="btn btn--ghost" onClick={() => closeDialog(false)}>Close &amp; keep editing</button>
              <button type="button" className="btn btn--amber" onClick={() => closeDialog(true)}>Close &amp; clear form</button>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
