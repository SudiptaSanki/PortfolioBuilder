'use client';

import { useEffect, useRef, useState } from 'react';
import { useBench } from './BenchProvider.jsx';
import { HOURS } from '../lib/data.js';

const MODE_META = {
  office: { label: 'Office hours', heading: 'Request office hours', timeLabel: 'Time slot', note: 'Office hours run on Tuesdays and Thursdays in Room 4-412.' },
  visit: { label: 'Lab visit', heading: 'Request a lab visit', timeLabel: 'Tour window', note: 'Lab visits run on the 1st and 3rd Friday of each month, up to six people.' },
  opening: { label: 'Opening enquiry', heading: 'Ask about an opening', timeLabel: 'Preferred call window', note: 'Mention the position (PhD, Postdoc or MSc RA) in your notes.' },
};

const OPENING_SLOTS = ['Morning (JST, 09:00–12:00)', 'Afternoon (JST, 13:00–17:00)', 'Email only'];

const pad = (n) => String(n).padStart(2, '0');
const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseISO = (s) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return Number.isNaN(d.getTime()) ? null : d;
};

const emptyForm = { name: '', email: '', affiliation: '', date: '', slot: '', group: '2', notes: '' };

export default function VisitDialog() {
  const { visit, closeVisit } = useBench();
  const open = visit.open;
  const ref = useRef(null);
  const [mode, setMode] = useState('office');
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null);
  const [bounds, setBounds] = useState({ min: '', max: '' });

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      setMode(visit.mode);
      setForm(emptyForm);
      setErrors({});
      setDone(null);
      const now = new Date();
      const max = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 90);
      setBounds({ min: toISO(now), max: toISO(max) });
      try {
        d.showModal();
      } catch (e) {
        d.setAttribute('open', '');
      }
    } else if (!open && d.open) {
      d.close();
    }
  }, [open, visit.mode]);

  const meta = MODE_META[mode];
  const slots = mode === 'office' ? HOURS.officeSlots : mode === 'visit' ? HOURS.tourSlots : OPENING_SLOTS;

  const setField = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => (e[k] ? { ...e, [k]: undefined } : e));
  };

  const changeMode = (v) => {
    setMode(v);
    setForm((f) => ({ ...f, slot: '', date: v === 'opening' ? f.date : f.date }));
    setErrors({});
  };

  const validate = () => {
    const e = {};
    const name = form.name.trim();
    if (name.length < 2) e.name = 'Enter your full name (at least two characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) e.email = 'Enter a valid email address, for example name@university.jp.';
    const d = parseISO(form.date);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const limit = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 90);
    if (!d) {
      e.date = 'Choose a preferred date.';
    } else if (d < today) {
      e.date = 'Choose today or a later date.';
    } else if (d > limit) {
      e.date = 'Choose a date within the next 90 days.';
    } else {
      const dow = d.getDay();
      if (mode === 'office' && dow !== 2 && dow !== 4) {
        e.date = 'Office hours run on Tuesdays and Thursdays only.';
      } else if (mode === 'visit') {
        if (dow !== 5) e.date = 'Lab visits run on Fridays only.';
        else if (Math.floor((d.getDate() - 1) / 7) % 2 !== 0) e.date = 'Lab visits run on the 1st and 3rd Friday of each month.';
      } else if (mode === 'opening' && (dow === 0 || dow === 6)) {
        e.date = 'Choose a weekday (Monday to Friday) for a call.';
      }
    }
    if (!form.slot) e.slot = mode === 'opening' ? 'Choose a call window or email only.' : `Choose a ${meta.timeLabel.toLowerCase()}.`;
    if (mode === 'visit') {
      const g = Number(form.group);
      if (!Number.isInteger(g) || g < 1 || g > 6) e.group = 'Group size must be between 1 and 6 visitors.';
    }
    return e;
  };

  const submit = (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      const first = ['name', 'email', 'date', 'slot', 'group'].find((k) => e[k]);
      const el = first && document.getElementById(`visit-${first}`);
      if (el) el.focus();
      return;
    }
    const code = mode === 'office' ? 'OFF' : mode === 'visit' ? 'VIS' : 'OPN';
    const rnd = Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, 'X');
    setDone({
      ref: `KIPS-${code}-${rnd}`,
      name: form.name.trim(),
      email: form.email.trim(),
      date: form.date,
      slot: form.slot,
      group: form.group,
      mode,
    });
  };

  const prettyDate = (iso) => {
    const d = parseISO(iso);
    if (!d) return iso;
    return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  };

  return (
    <dialog
      ref={ref}
      className="modal visit-dialog"
      data-testid="visit-dialog"
      aria-labelledby="visit-dialog-title"
      onClose={() => closeVisit()}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close();
      }}
    >
      {done ? (
        <div className="modal__inner visit-done" data-testid="visit-confirm">
          <div className="visit-done__mark" aria-hidden="true">
            <svg viewBox="0 0 48 48" width="46" height="46">
              <circle cx="24" cy="24" r="21" fill="none" stroke="#10B981" strokeWidth="2" />
              <path d="M14 25 21 32 34 17" fill="none" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h3 id="visit-dialog-title" className="visit-done__title">Request received</h3>
          <p className="visit-done__ref">
            Reference <b data-testid="visit-ref">{done.ref}</b>
          </p>
          <dl className="visit-done__list">
            <div>
              <dt>Name</dt>
              <dd>{done.name}</dd>
            </div>
            <div>
              <dt>Request</dt>
              <dd>{MODE_META[done.mode].label}</dd>
            </div>
            <div>
              <dt>Date</dt>
              <dd>{prettyDate(done.date)}</dd>
            </div>
            <div>
              <dt>{MODE_META[done.mode].timeLabel}</dt>
              <dd>{done.slot}</dd>
            </div>
            {done.mode === 'visit' && (
              <div>
                <dt>Group</dt>
                <dd>{done.group} {Number(done.group) === 1 ? 'visitor' : 'visitors'}</dd>
              </div>
            )}
          </dl>
          <p className="visit-done__note">
            This is a fictional template — no message has been sent. In a live lab this request would be confirmed by
            email within two working days.
          </p>
          <div className="modal__actions">
            <button type="button" className="btn btn--primary" onClick={() => ref.current && ref.current.close()} data-testid="visit-done-btn">
              Done
            </button>
          </div>
        </div>
      ) : (
        <div className="modal__inner">
          <div className="modal__bar">
            <div>
              <p className="modal__kicker">KIPS · Quantum Optics &amp; Photonics Lab</p>
              <h3 id="visit-dialog-title" className="modal__title">{meta.heading}</h3>
            </div>
            <button type="button" className="modal__close" onClick={() => ref.current && ref.current.close()} aria-label="Close request form" data-testid="visit-close">
              ×
            </button>
          </div>

          <form className="vform" onSubmit={submit} noValidate>
            <div className="vform__grid">
              <div className={`field ${errors.name ? 'has-error' : ''}`}>
                <label htmlFor="visit-name">Full name <span aria-hidden="true">*</span></label>
                <input
                  id="visit-name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setField('name', e.target.value)}
                  aria-invalid={errors.name ? 'true' : undefined}
                  aria-describedby={errors.name ? 'err-name' : undefined}
                  data-testid="visit-name"
                  placeholder="Aiko Tanaka"
                />
                {errors.name && <p className="field__err" id="err-name" role="alert" data-testid="err-name">{errors.name}</p>}
              </div>
              <div className={`field ${errors.email ? 'has-error' : ''}`}>
                <label htmlFor="visit-email">Email <span aria-hidden="true">*</span></label>
                <input
                  id="visit-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setField('email', e.target.value)}
                  aria-invalid={errors.email ? 'true' : undefined}
                  aria-describedby={errors.email ? 'err-email' : undefined}
                  data-testid="visit-email"
                  placeholder="aiko@university.jp"
                />
                {errors.email && <p className="field__err" id="err-email" role="alert" data-testid="err-email">{errors.email}</p>}
              </div>
            </div>

            <div className="vform__grid">
              <div className="field">
                <label htmlFor="visit-affiliation">Affiliation or school</label>
                <input
                  id="visit-affiliation"
                  type="text"
                  value={form.affiliation}
                  onChange={(e) => setField('affiliation', e.target.value)}
                  data-testid="visit-affiliation"
                  placeholder="Optional"
                />
              </div>
              <div className="field">
                <label htmlFor="visit-purpose">Purpose</label>
                <select id="visit-purpose" value={mode} onChange={(e) => changeMode(e.target.value)} data-testid="visit-purpose">
                  <option value="office">Office hours</option>
                  <option value="visit">Lab visit</option>
                  <option value="opening">PhD / postdoc opening enquiry</option>
                </select>
              </div>
            </div>

            <div className="vform__grid">
              <div className={`field ${errors.date ? 'has-error' : ''}`}>
                <label htmlFor="visit-date">Preferred date <span aria-hidden="true">*</span></label>
                <input
                  id="visit-date"
                  type="date"
                  value={form.date}
                  min={bounds.min}
                  max={bounds.max}
                  onChange={(e) => setField('date', e.target.value)}
                  aria-invalid={errors.date ? 'true' : undefined}
                  aria-describedby={errors.date ? 'err-date' : 'hint-date'}
                  data-testid="visit-date"
                />
                <p className="field__hint" id="hint-date">{meta.note}</p>
                {errors.date && <p className="field__err" id="err-date" role="alert" data-testid="err-date">{errors.date}</p>}
              </div>
              <div className={`field ${errors.slot ? 'has-error' : ''}`}>
                <label htmlFor="visit-slot">{meta.timeLabel} <span aria-hidden="true">*</span></label>
                <select
                  id="visit-slot"
                  value={form.slot}
                  onChange={(e) => setField('slot', e.target.value)}
                  aria-invalid={errors.slot ? 'true' : undefined}
                  aria-describedby={errors.slot ? 'err-slot' : undefined}
                  data-testid="visit-slot"
                >
                  <option value="">Choose…</option>
                  {slots.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                {errors.slot && <p className="field__err" id="err-slot" role="alert" data-testid="err-slot">{errors.slot}</p>}
              </div>
            </div>

            {mode === 'visit' && (
              <div className={`field field--narrow ${errors.group ? 'has-error' : ''}`}>
                <label htmlFor="visit-group">Group size (1–6 visitors)</label>
                <input
                  id="visit-group"
                  type="number"
                  min="1"
                  max="6"
                  step="1"
                  value={form.group}
                  onChange={(e) => setField('group', e.target.value)}
                  aria-invalid={errors.group ? 'true' : undefined}
                  aria-describedby={errors.group ? 'err-group' : undefined}
                  data-testid="visit-group"
                />
                {errors.group && <p className="field__err" id="err-group" role="alert" data-testid="err-group">{errors.group}</p>}
              </div>
            )}

            <div className="field">
              <label htmlFor="visit-notes">Notes</label>
              <textarea
                id="visit-notes"
                rows={3}
                value={form.notes}
                onChange={(e) => setField('notes', e.target.value)}
                data-testid="visit-notes"
                placeholder={mode === 'opening' ? 'Which position are you asking about, and what is your background?' : 'Anything you want me to read before we meet.'}
              />
            </div>

            <div className="modal__actions">
              <button type="button" className="btn btn--ghost" onClick={() => ref.current && ref.current.close()} data-testid="visit-cancel">
                Cancel
              </button>
              <button type="submit" className="btn btn--primary" data-testid="visit-submit">
                Send request
              </button>
            </div>
          </form>
        </div>
      )}
    </dialog>
  );
}
