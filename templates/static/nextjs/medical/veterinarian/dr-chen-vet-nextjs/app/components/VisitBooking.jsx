'use client';

import { useEffect, useRef, useState } from 'react';
import { VISIT_REASONS, VISIT_SPECIES, VISIT_SLOTS, CLOSED_DATES } from '../lib/data.js';
import { useAudio } from './AudioProvider.jsx';

/* Clinic appointment request form with real date rules and a native <dialog>
   confirmation. All rules are evaluated in the browser against the client's
   own calendar on submit. */

const EMPTY = { reason: '', species: '', date: '', slot: '', name: '', pet: '', email: '', phone: '', notes: '' };

const pad = (n) => String(n).padStart(2, '0');
const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromISO = (s) => {
  const [y, m, d] = String(s).split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
};
const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d, n) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};
const fmt = (d) => d.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

function refFor(name, date, slot) {
  const s = `${name.trim().toLowerCase()}|${date}|${slot}|chen-vet`;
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
  return `CHEN-${out}`;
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
    setBounds({ min: toISO(addDays(today, 1)), max: toISO(addDays(today, 45)) });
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
    const latest = addDays(today, 45);
    const e = {};
    if (!v.reason) e.reason = 'Choose a reason for the visit.';
    if (!v.species) e.species = 'Choose your pet’s species.';
    if (!v.name.trim()) e.name = 'Enter your full name.';
    if (!v.pet.trim()) e.pet = 'Tell us your pet’s name.';
    if (!v.email.trim()) e.email = 'Enter your email address.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid email (name@example.com).';
    if (v.phone.trim() && !/^[+0-9()\-\s]{7,}$/.test(v.phone.trim())) e.phone = 'Use digits, spaces, + and ( ) only — at least 7 characters.';

    let dateOk = false;
    if (!v.date) e.date = 'Choose a visit date.';
    else {
      const d = fromISO(v.date);
      if (Number.isNaN(d.getTime())) e.date = 'Enter a valid date.';
      else if (d < earliest) e.date = `Choose a date from tomorrow onward (earliest ${fmt(earliest)}).`;
      else if (d > latest) e.date = `The diary opens 45 days ahead (latest ${fmt(latest)}).`;
      else if (CLOSED_DATES.includes(v.date)) e.date = 'That date is a clinic holiday — choose the next working day.';
      else if (d.getDay() === 0) e.date = 'The clinic runs Monday to Saturday — Sundays are urgent-only on the triage line.';
      else dateOk = true;
    }

    if (!v.slot) e.slot = 'Choose a time slot.';
    else if (dateOk) {
      const d = fromISO(v.date);
      if (d.getDay() === 6 && ['13:00', '15:30', '17:00'].includes(v.slot)) {
        e.slot = 'Saturday is a half day — choose a morning slot (09:00 or 10:30).';
      } else if (d.getDay() === 3 && ['09:00', '10:30'].includes(v.slot)) {
        e.slot = 'Wednesday mornings are reserved for surgery — choose 13:00 or later.';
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
      const order = ['reason', 'species', 'date', 'slot', 'name', 'pet', 'email', 'phone'];
      const first = order.find((k) => errs[k]);
      if (first && formRef.current) {
        const el = formRef.current.querySelector(`[name="${first}"]`);
        if (el && el.focus) el.focus();
      }
      return;
    }
    const slotObj = VISIT_SLOTS.find((s) => s.value === values.slot);
    setRefCode(refFor(values.name, values.date, values.slot));
    setSummary({ ...values, prettyDate: fmt(fromISO(values.date)), slotLabel: slotObj ? slotObj.label : values.slot });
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
      <form className="visit-form" id="visit-form" noValidate onSubmit={onSubmit} ref={formRef} aria-label="Request a clinic appointment">
        <div className="visit-form__grid">
          <div className="field">
            <label htmlFor="v-reason">Reason for visit</label>
            <select id="v-reason" name="reason" value={values.reason} onChange={setField('reason')} aria-invalid={errors.reason ? 'true' : undefined} aria-describedby={errors.reason ? 'err-reason' : undefined}>
              <option value="">Choose a reason…</option>
              {VISIT_REASONS.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
            {err('reason')}
          </div>

          <div className="field">
            <label htmlFor="v-species">Species</label>
            <select id="v-species" name="species" value={values.species} onChange={setField('species')} aria-invalid={errors.species ? 'true' : undefined} aria-describedby={errors.species ? 'err-species' : undefined}>
              <option value="">Choose a species…</option>
              {VISIT_SPECIES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            {err('species')}
          </div>

          <div className="field">
            <label htmlFor="v-date">Visit date</label>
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
            <p className="field-hint" id="hint-date">Monday to Saturday · from tomorrow, up to 45 days ahead.</p>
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
            <input id="v-name" name="name" type="text" autoComplete="name" placeholder="e.g. Jordan Ellis" value={values.name} onChange={setField('name')} aria-invalid={errors.name ? 'true' : undefined} aria-describedby={errors.name ? 'err-name' : undefined} />
            {err('name')}
          </div>

          <div className="field">
            <label htmlFor="v-pet">Pet’s name</label>
            <input id="v-pet" name="pet" type="text" placeholder="e.g. Juniper" value={values.pet} onChange={setField('pet')} aria-invalid={errors.pet ? 'true' : undefined} aria-describedby={errors.pet ? 'err-pet' : undefined} />
            {err('pet')}
          </div>

          <div className="field">
            <label htmlFor="v-email">Email</label>
            <input id="v-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={setField('email')} aria-invalid={errors.email ? 'true' : undefined} aria-describedby={errors.email ? 'err-email' : undefined} />
            {err('email')}
          </div>

          <div className="field">
            <label htmlFor="v-phone">Phone <span className="field-opt">optional</span></label>
            <input id="v-phone" name="phone" type="tel" autoComplete="tel" placeholder="(503) 555-0123" value={values.phone} onChange={setField('phone')} aria-invalid={errors.phone ? 'true' : undefined} aria-describedby={errors.phone ? 'err-phone' : undefined} />
            {err('phone')}
          </div>

          <div className="field field--full">
            <label htmlFor="v-notes">Anything we should know? <span className="field-opt">optional</span></label>
            <textarea id="v-notes" name="notes" rows="3" placeholder="Nervous around other dogs, limping on the left hind leg since Tuesday…" value={values.notes} onChange={setField('notes')} />
          </div>
        </div>

        <div className="visit-form__foot">
          <p className="visit-form__note">
            Requests are confirmed by the front desk within one working hour. For anything urgent, call the triage line on <strong>(503) 555-0199</strong>.
          </p>
          <button type="submit" className="btn btn--amber visit-form__submit">Request appointment <span aria-hidden="true">→</span></button>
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
            <span className="visit-dialog__kicker mono">Appointment request received</span>
            <h2 id="visit-dialog-title">You’re on the diary, {summary.name.trim().split(/\s+/)[0]}.</h2>
            <p className="visit-dialog__code mono" data-ref>{refCode}</p>
            <dl className="visit-dialog__list">
              <div><dt>Owner</dt><dd>{summary.name}</dd></div>
              <div><dt>Email</dt><dd>{summary.email}</dd></div>
              <div><dt>Patient</dt><dd>{summary.pet} · {summary.species}</dd></div>
              <div><dt>Reason</dt><dd>{summary.reason}</dd></div>
              <div><dt>Date &amp; time</dt><dd>{summary.prettyDate} · {summary.slotLabel}</dd></div>
              {summary.phone ? <div><dt>Phone</dt><dd>{summary.phone}</dd></div> : null}
              {summary.notes ? <div><dt>Notes</dt><dd>{summary.notes}</dd></div> : null}
            </dl>
            <p className="visit-dialog__note">
              This is a request, not a confirmed booking — the front desk will email or call within one working hour to confirm.
              Bring any previous records, medicine packets and a favourite treat.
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
