'use client';

import { useEffect, useRef, useState } from 'react';
import { ADVISING_SLOTS, FAQS, HOLIDAYS, img, PHOTOS } from '../lib/data.js';
import { useAudio } from './AudioProvider.jsx';

const TOPICS = ['Thesis proposal', 'Problem set or lab', 'Exam review', 'Policy memo', 'Reference letter', 'Other'];

const pad = (n) => String(n).padStart(2, '0');
const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseISO = (s) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  if (d.getFullYear() !== Number(m[1]) || d.getMonth() !== Number(m[2]) - 1 || d.getDate() !== Number(m[3])) return null;
  return d;
};
const prettyDate = (d) => d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };

function referenceCode(name, date, slot) {
  const src = `${name.trim().toLowerCase()}|${date}|${slot}`;
  let h = 7;
  for (let i = 0; i < src.length; i += 1) h = ((h << 5) - h + src.charCodeAt(i)) | 0;
  return `NAIR-${Math.abs(h).toString(36).toUpperCase().padStart(5, '0').slice(0, 5)}`;
}

function validate(form, today) {
  const errs = {};
  if (form.name.trim().length < 2) errs.name = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errs.email = 'Enter an email we can send the slot to, e.g. you@kipe.ac.in.';
  if (!/^[A-Za-z0-9-]{4,}$/.test(form.sid.trim())) errs.sid = 'Student ID looks like KIPE-2026-0142 (letters, digits, dashes).';
  if (!form.topic) errs.topic = 'Pick what the slot is for.';

  const d = parseISO(form.date);
  if (!form.date) {
    errs.date = 'Pick a date for the slot.';
  } else if (!d) {
    errs.date = 'That date doesn’t exist — check day and month.';
  } else {
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const min = addDays(start, 2);
    const max = addDays(start, 56);
    const dow = d.getDay();
    const iso = toISO(d);
    if (d < min) errs.date = `Choose a date at least two days ahead (earliest ${prettyDate(min)}).`;
    else if (d > max) errs.date = `Slots open up to eight weeks ahead (latest ${prettyDate(max)}).`;
    else if (dow === 0 || dow === 6) errs.date = 'Office hours run Monday to Friday — pick a weekday.';
    else if (HOLIDAYS.includes(iso)) errs.date = 'That date is an institute holiday — pick the next working day.';
    else if (form.slot === 'thu-1600' && dow !== 4) errs.date = 'The Thursday slot is thesis-only — pick a Thursday or another slot.';
    else if (form.slot === 'tue-1400' && dow !== 2) errs.date = 'That is the Tuesday slot — pick a Tuesday or change the slot.';
  }
  if (!form.slot) errs.slot = 'Pick a weekly slot.';
  return errs;
}

export default function OfficeHours() {
  const [form, setForm] = useState({ slot: '', date: '', name: '', email: '', sid: '', topic: '', notes: '' });
  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [bounds, setBounds] = useState({ min: '', max: '' });
  const dialogRef = useRef(null);
  const todayRef = useRef(null);
  const { play } = useAudio();

  useEffect(() => {
    const start = new Date();
    todayRef.current = start;
    setBounds({ min: toISO(addDays(start, 2)), max: toISO(addDays(start, 56)) });
  }, []);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (confirmation && !dlg.open) {
      if (typeof dlg.showModal === 'function') dlg.showModal();
      else dlg.setAttribute('open', '');
    }
  }, [confirmation]);

  const set = (k) => (e) => {
    const v = e.target.value;
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((er) => (er[k] ? { ...er, [k]: undefined } : er));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const today = todayRef.current || new Date();
    const errs = validate(form, today);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      play('click');
      return;
    }
    const d = parseISO(form.date);
    const slot = ADVISING_SLOTS.find((s) => s.id === form.slot);
    setConfirmation({
      name: form.name.trim(),
      email: form.email.trim(),
      sid: form.sid.trim().toUpperCase(),
      topic: form.topic,
      dateText: prettyDate(d),
      slotText: slot ? slot.label : form.slot,
      ref: referenceCode(form.name, form.date, form.slot),
    });
    play('register');
  };

  const closeDialog = () => {
    const dlg = dialogRef.current;
    if (dlg && dlg.open) dlg.close();
    setConfirmation(null);
  };

  const resetForm = () => {
    setForm({ slot: '', date: '', name: '', email: '', sid: '', topic: '', notes: '' });
    setErrors({});
    play('click');
  };

  return (
    <div className="office">
      <div className="office__grid">
        <div className="office__left">
          <div className="office__photo">
            <img src={img('lectureLaptop', 1400)} alt={PHOTOS.lectureLaptop.alt} width={1400} height={934} loading="lazy" />
            <span className="office__photo-cap mono">E-204 · TUESDAY, 14:10</span>
          </div>

          <div className="office__info">
            <p className="kicker kicker--emerald">How advising works</p>
            <h2 className="display h3">One page, one question, <em>twenty minutes.</em></h2>
            <ol className="office__steps">
              <li><span className="method__n">01</span><div><strong>Send the one-pager</strong><p>Question, data you can actually get, and the counterfactual. Put it in the notes box or email it before the slot.</p></div></li>
              <li><span className="method__n">02</span><div><strong>Book a real weekday</strong><p>At least two working days ahead, up to eight weeks out. Weekends and institute holidays are rejected with the reason.</p></div></li>
              <li><span className="method__n">03</span><div><strong>Leave with the next sentence</strong><p>The aim of a slot is one sentence you can write when you sit down at the desk: the next data step.</p></div></li>
            </ol>

            <div className="slots">
              <span className="kicker">Weekly slots · Autumn 2026</span>
              <ul>
                {ADVISING_SLOTS.map((s) => (
                  <li key={s.id}>
                    <strong>{s.label}</strong>
                    <span>{s.kind}</span>
                  </li>
                ))}
              </ul>
              <p className="slots__note">Room E-204, Ashoka Wing · Policy Studio E-11 for thesis clinics. Reference letters need three working weeks.</p>
            </div>
          </div>
        </div>

        <div className="office__right">
          <form className="booking-form" onSubmit={onSubmit} noValidate aria-labelledby="booking-title">
            <div className="booking-form__head">
              <p className="kicker kicker--amber">Student advising &amp; thesis</p>
              <h2 className="display h3" id="booking-title">Request a slot</h2>
              <p className="booking-form__sub">Fields marked <span aria-hidden="true">*</span> are required. Dates are validated against today’s calendar in your browser.</p>
            </div>

            <div className="form-row">
              <label className="field" htmlFor="f-slot">
                <span className="field__label">Weekly slot *</span>
                <select id="f-slot" className="form-slot" value={form.slot} onChange={set('slot')} aria-invalid={!!errors.slot}>
                  <option value="">Choose a slot…</option>
                  {ADVISING_SLOTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                </select>
                {errors.slot && <span className="field-error" role="alert">{errors.slot}</span>}
              </label>

              <label className="field" htmlFor="f-date">
                <span className="field__label">Date *</span>
                <input id="f-date" type="date" className="form-date" value={form.date} min={bounds.min || undefined} max={bounds.max || undefined} onChange={set('date')} aria-invalid={!!errors.date} aria-describedby={errors.date ? 'err-date' : undefined} />
                {errors.date && <span className="field-error" id="err-date" role="alert">{errors.date}</span>}
              </label>
            </div>

            <div className="form-row">
              <label className="field" htmlFor="f-name">
                <span className="field__label">Full name *</span>
                <input id="f-name" type="text" className="form-name" autoComplete="name" placeholder="e.g. Meera Joshi" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} />
                {errors.name && <span className="field-error" role="alert">{errors.name}</span>}
              </label>
              <label className="field" htmlFor="f-sid">
                <span className="field__label">Student ID *</span>
                <input id="f-sid" type="text" className="form-id" placeholder="KIPE-2026-0142" value={form.sid} onChange={set('sid')} aria-invalid={!!errors.sid} />
                {errors.sid && <span className="field-error" role="alert">{errors.sid}</span>}
              </label>
            </div>

            <div className="form-row">
              <label className="field" htmlFor="f-email">
                <span className="field__label">Email *</span>
                <input id="f-email" type="email" className="form-email" autoComplete="email" placeholder="you@kipe.ac.in" value={form.email} onChange={set('email')} aria-invalid={!!errors.email} />
                {errors.email && <span className="field-error" role="alert">{errors.email}</span>}
              </label>
              <label className="field" htmlFor="f-topic">
                <span className="field__label">What is the slot for? *</span>
                <select id="f-topic" className="form-topic" value={form.topic} onChange={set('topic')} aria-invalid={!!errors.topic}>
                  <option value="">Choose a topic…</option>
                  {TOPICS.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
                {errors.topic && <span className="field-error" role="alert">{errors.topic}</span>}
              </label>
            </div>

            <label className="field" htmlFor="f-notes">
              <span className="field__label">Your one-page question (optional)</span>
              <textarea id="f-notes" className="form-notes" rows={3} placeholder="The question, the data you can get, the counterfactual…" value={form.notes} onChange={set('notes')} />
            </label>

            <div className="booking-form__actions">
              <button type="submit" className="btn btn--amber form-submit">Request this slot <span aria-hidden="true">→</span></button>
              <button type="button" className="btn btn--ghost btn--sm form-clear" onClick={resetForm}>Clear form</button>
            </div>
            <p className="booking-form__foot mono">Response within one working day · Room E-204, Ashoka Wing</p>
          </form>
        </div>
      </div>

      <section className="faq" id="faq">
        <div className="section-head">
          <div>
            <p className="kicker kicker--amber">FAQ</p>
            <h2 className="display h2">Questions asked <em>every term.</em></h2>
          </div>
          <p className="section-head__aside">Open a question for the long answer. If yours is not here, put it in the notes box of the form.</p>
        </div>
        <div className="faq-list">
          {FAQS.map((f, i) => {
            const open = openFaq === i;
            const id = `faq-panel-${i}`;
            return (
              <div className={`faq-item${open ? ' is-open' : ''}`} key={f.q}>
                <button
                  type="button"
                  className="faq-btn"
                  aria-expanded={open}
                  aria-controls={id}
                  onClick={() => { setOpenFaq(open ? -1 : i); play('click'); }}
                >
                  <span className="faq-btn__q">{f.q}</span>
                  <span className="faq-btn__plus" aria-hidden="true">{open ? '−' : '+'}</span>
                </button>
                <div className="faq-a" id={id} hidden={!open}>
                  <p>{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <dialog ref={dialogRef} className="advise-dialog" aria-labelledby="dialog-title" onCancel={(e) => { e.preventDefault(); closeDialog(); }}>
        {confirmation && (
          <div className="advise-dialog__inner">
            <p className="kicker kicker--emerald">Slot requested</p>
            <h2 className="display h3" id="dialog-title">See you in Room E-204.</h2>
            <p className="advise-dialog__lead">
              {confirmation.name}, your advising slot is pencilled in. A confirmation will go to <strong>{confirmation.email}</strong> within one working day.
            </p>
            <dl className="advise-dialog__dl">
              <div><dt>Reference</dt><dd className="mono dialog-ref">{confirmation.ref}</dd></div>
              <div><dt>Slot</dt><dd>{confirmation.slotText}</dd></div>
              <div><dt>Date</dt><dd>{confirmation.dateText}</dd></div>
              <div><dt>Topic</dt><dd>{confirmation.topic}</dd></div>
              <div><dt>Student ID</dt><dd>{confirmation.sid}</dd></div>
            </dl>
            <p className="advise-dialog__note">
              Bring one page: the question, the data you can actually get, and the counterfactual. Thesis students: two printed copies are plenty.
            </p>
            <div className="advise-dialog__actions">
              <button type="button" className="btn btn--amber dialog-close" onClick={closeDialog}>Close &amp; keep editing</button>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => { closeDialog(); resetForm(); }}>Close &amp; clear form</button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
