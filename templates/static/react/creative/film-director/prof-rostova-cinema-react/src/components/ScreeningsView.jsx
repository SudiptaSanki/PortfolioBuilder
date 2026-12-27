import { useEffect, useMemo, useRef, useState } from 'react';
import { FAQS, THESIS_TRACKS, SESSION_TYPES, TIME_SLOTS, PHOTOS, photo } from '../data/content.js';
import { useAudio } from '../hooks/useAudio.jsx';
import {
  CalendarIcon, ClockIcon, PinIcon, MailIcon, CloseIcon, ChevronDown, ArrowRight, ArrowUpRight
} from './Icons.jsx';

/* ---------------------------------------------------------------- dates */

const pad2 = (n) => String(n).padStart(2, '0');
const ymd = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const parseYmd = (s) => {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
};
const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d, n) => {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  x.setDate(x.getDate() + n);
  return x;
};
const fmtLong = (d) => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const fmtShort = (d) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

/* Winter recess: 22 December – 3 January inclusive (fictional academy calendar). */
const isRecess = (d) => {
  const m = d.getMonth();
  const day = d.getDate();
  return (m === 11 && day >= 22) || (m === 0 && day <= 3);
};
const isOpenDay = (d) => d.getDay() >= 1 && d.getDay() <= 5 && !isRecess(d);

function nextOpenDay(from) {
  let d = addDays(from, 1);
  for (let i = 0; i < 90; i += 1) {
    if (isOpenDay(d)) return d;
    d = addDays(d, 1);
  }
  return d;
}

function dateError(dateStr, today) {
  if (!dateStr) return 'Choose a date for the session.';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return 'Enter a valid calendar date.';
  const d = parseYmd(dateStr);
  if (Number.isNaN(d.getTime()) || ymd(d) !== dateStr) return 'Enter a valid calendar date.';
  if (d < addDays(today, 1)) return 'Critique hours must be booked at least one day ahead.';
  if (d > addDays(today, 60)) return `Bookings open 60 days ahead — pick a date on or before ${fmtLong(addDays(today, 60))}.`;
  if (d.getDay() === 0 || d.getDay() === 6) return 'Critique hours run on weekdays only — pick a Monday to Friday.';
  if (isRecess(d)) return `The academy is closed for the winter recess (22 Dec – 3 Jan). The next open day is ${fmtLong(nextOpenDay(d))}.`;
  return '';
}

const EMPTY_FORM = { name: '', email: '', sid: '', type: 'critique', date: '', time: '', topic: '', consent: false };
const FIELD_LABELS = {
  name: 'Full name', email: 'Email', sid: 'Student ID', type: 'Session type', date: 'Date', time: 'Time slot', topic: 'Topic', consent: 'Consent'
};
const FIELD_ORDER = ['name', 'email', 'sid', 'type', 'date', 'time', 'topic', 'consent'];
const typeLabel = (v) => (SESSION_TYPES.find((s) => s.value === v) || SESSION_TYPES[0]).label;

function validate(values, today) {
  const e = {};
  if (values.name.trim().length < 2) e.name = 'Enter your full name (at least 2 characters).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) e.email = 'Enter a valid email address, e.g. name@lumen.example.';
  if (values.sid.trim() && !/^[A-Za-z0-9-]{4,16}$/.test(values.sid.trim())) e.sid = 'Student ID should be 4–16 letters, digits or dashes.';
  const de = dateError(values.date, today);
  if (de) e.date = de;
  if (!SESSION_TYPES.some((s) => s.value === values.type)) e.type = 'Pick a session type.';
  if (!TIME_SLOTS.includes(values.time)) e.time = 'Pick a time slot.';
  if (values.topic.trim().length < 10) e.topic = 'Tell me what you want to cover — at least 10 characters.';
  if (!values.consent) e.consent = 'Please agree to be contacted about this booking.';
  return e;
}

function refCode(values) {
  let h = 7;
  const s = values.name + values.date + values.time + values.type;
  for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return `ER-27-${h.toString(36).toUpperCase().slice(-4).padStart(4, '0')}`;
}

/* ------------------------------------------------------------- component */

export default function ScreeningsView() {
  const { play } = useAudio();
  const today = useMemo(() => startOfDay(new Date()), []);
  const latest = addDays(today, 60);
  const nextOpen = useMemo(() => nextOpenDay(today), [today]);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [success, setSuccess] = useState(null);
  const [faqOpen, setFaqOpen] = useState(0);

  const dialogRef = useRef(null);
  const openBtnRef = useRef(null);
  const summaryRef = useRef(null);
  const successRef = useRef(null);
  const nameRef = useRef(null);
  const dateRef = useRef(null);
  const fieldRefs = {
    name: nameRef,
    email: useRef(null),
    sid: useRef(null),
    date: dateRef,
    time: useRef(null),
    topic: useRef(null),
    consent: useRef(null)
  };

  const openDialog = () => {
    if (success) {
      setForm(EMPTY_FORM);
      setSuccess(null);
    }
    setErrors({});
    setAttempted(false);
    setDialogOpen(true);
    play('ping');
    const dlg = dialogRef.current;
    if (dlg) {
      try {
        if (typeof dlg.showModal === 'function') dlg.showModal();
        else dlg.setAttribute('open', '');
      } catch (e) { /* already open */ }
    }
    window.setTimeout(() => { if (nameRef.current) nameRef.current.focus(); }, 80);
  };

  const closeDialog = () => {
    const dlg = dialogRef.current;
    if (dlg) {
      try {
        if (typeof dlg.close === 'function') dlg.close();
        else dlg.removeAttribute('open');
      } catch (e) { /* already closed */ }
    }
    setDialogOpen(false);
    play('clack');
  };

  const onDialogClose = () => {
    setDialogOpen(false);
  };

  /* lock page scroll while the modal is open */
  useEffect(() => {
    if (!dialogOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [dialogOpen]);

  /* move focus into the confirmation once a booking succeeds */
  useEffect(() => {
    if (!success) return undefined;
    const t = window.setTimeout(() => { if (successRef.current) successRef.current.focus(); }, 90);
    return () => window.clearTimeout(t);
  }, [success]);

  const update = (key) => (ev) => {
    const v = ev.target.type === 'checkbox' ? ev.target.checked : ev.target.value;
    const nf = { ...form, [key]: v };
    setForm(nf);
    if (attempted) {
      const e = validate(nf, today);
      setErrors((old) => {
        const next = { ...e };
        if (!old[key]) delete next[key];
        return next;
      });
    }
  };
  const setType = (v) => { setForm((f) => ({ ...f, type: v })); play('ping'); };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate(form, today);
    setErrors(e);
    setAttempted(true);
    if (Object.keys(e).length > 0) {
      play('err');
      window.requestAnimationFrame(() => { if (summaryRef.current) summaryRef.current.focus(); });
      return;
    }
    setSuccess({ ...form, ref: refCode(form), dateObj: parseYmd(form.date) });
    play('ok');
  };

  const bookAnother = () => {
    setForm(EMPTY_FORM);
    setSuccess(null);
    setErrors({});
    setAttempted(false);
    play('ping');
    window.setTimeout(() => { if (nameRef.current) nameRef.current.focus(); }, 80);
  };

  const onDialogClick = (ev) => {
    if (ev.target === dialogRef.current) closeDialog();
  };

  const errorKeys = FIELD_ORDER.filter((k) => errors[k]);
  const dateLiveErr = form.date ? dateError(form.date, today) : '';

  return (
    <div className="view view--screenings">
      <section className="view-hero view-hero--screenings" aria-labelledby="screenings-title">
        <img className="view-hero__bg" src={photo('cinemaAudience', 1600)} alt="" aria-hidden="true" />
        <div className="view-hero__veil" aria-hidden="true" />
        <div className="wrap view-hero__in">
          <p className="kicker kicker--dark">04 / Screenings &amp; critique · Room F3.08</p>
          <h1 className="view-title" id="screenings-title">Critique &amp; Thesis.<br /><em>Bring the reel.</em></h1>
          <p className="view-lede">Tue &amp; Thu, 14:00–16:00, Screen Arts Wing, Room F3.08 — the Cutting Room. Book a 30-minute film critique or a 45-minute thesis review; walk-ins as the door allows.</p>
          <div className="view-hero__stats">
            <span><b>Tue &amp; Thu</b> 14:00–16:00</span>
            <span><b>F3.08</b> Screen Arts Wing</span>
            <span><b>1–60</b> days ahead</span>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ 01 · Hours & book (ice) */}
      <section className="sec sec--ice office-intro" aria-labelledby="office-how-title">
        <div className="wrap">
          <div className="office-intro__grid">
            <div className="office-intro__copy">
              <span className="kicker kicker--light">01 / Hours &amp; room</span>
              <h2 className="sec-title" id="office-how-title">Two afternoons a week,<br /><em>one cutting room.</em></h2>
              <p className="sec-lede">
                A critique is a screening with a conversation attached: arrive with the cut, the frame or the treatment;
                leave with one next step and a date to screen it.
              </p>
              <ul className="office-facts">
                <li><CalendarIcon size={15} /> Tue &amp; Thu · 14:00–16:00</li>
                <li><PinIcon size={15} /> Screen Arts Wing, Room F3.08 — the Cutting Room</li>
                <li><ClockIcon size={15} /> Drop-in 10 min · Critique 30 min · Thesis review 45 min</li>
                <li><MailIcon size={15} /> <a href="mailto:e.rostova@lumen.example">e.rostova@lumen.example</a></li>
              </ul>
              <button type="button" className="btn btn--primary btn--lg" id="bookOpen" ref={openBtnRef} onClick={openDialog}>
                <CalendarIcon size={16} /> Open booking form
              </button>
              <p className="office-intro__note">
                Next open day: <b>{fmtLong(nextOpen)}</b> · bookings open 60 days ahead · weekdays only
              </p>
            </div>

            <div className="office-intro__side">
              <div className="office-formats">
                {SESSION_TYPES.map((s, i) => (
                  <div className="office-format" key={s.value}>
                    <span className="office-format__no">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <h3>{s.label}</h3>
                      <p>{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <figure className="office-photo filmstrip">
                <img src={photo('lectureProf', 800)} alt={PHOTOS.lectureProf.alt} width="1000" height="1500" loading="lazy" decoding="async" data-photo="lectureProf" />
                <figcaption>Week 05 — lighting the interview frame.</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ 02 · Thesis tracks (dark) */}
      <section className="sec sec--dark tracks" aria-labelledby="tracks-title">
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker kicker--dark">02 / Open thesis &amp; final-film tracks · Spring 2027</span>
            <h2 className="sec-title" id="tracks-title">Four places.<br /><em>Four frames.</em></h2>
            <p className="sec-lede">Four final-film places, one per track. Book a 20-minute festival &amp; exam consult to scope one before the January deadline.</p>
          </div>
          <div className="tracks-grid">
            {THESIS_TRACKS.map((t) => (
              <article className="track-card" key={t.id}>
                <span className="track-card__id">{t.id}</span>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
                <span className="track-card__tag">{t.tag}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ 03 · FAQ (ice) */}
      <section className="sec sec--ice faq" aria-labelledby="faq-title">
        <div className="wrap">
          <div className="faq__grid">
            <div className="faq__head">
              <span className="kicker kicker--light">03 / Questions asked in the doorway</span>
              <h2 className="sec-title" id="faq-title">Before you<br /><em>book.</em></h2>
              <p className="sec-lede">Seven answers that save everyone a meeting. If yours is not here, the topic box in the booking form is the next best place.</p>
            </div>
            <div className="faq__list">
              {FAQS.map((f, i) => {
                const open = faqOpen === i;
                return (
                  <div key={f.q} className={`faq-item${open ? ' is-open' : ''}`} data-faq={i}>
                    <h3>
                      <button
                        type="button"
                        className="faq-btn"
                        aria-expanded={open}
                        aria-controls={`faq-panel-${i}`}
                        onClick={() => { setFaqOpen(open ? -1 : i); play('ping'); }}
                      >
                        <span className="faq-no">{String(i + 1).padStart(2, '0')}</span>
                        <span className="faq-q">{f.q}</span>
                        <span className="faq-chev" aria-hidden="true"><ChevronDown size={16} /></span>
                      </button>
                    </h3>
                    <div className="faq-panel" id={`faq-panel-${i}`} hidden={!open}>
                      <p>{f.a}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Closing strip */}
      <section className="office-close" aria-labelledby="office-close-title">
        <div className="wrap office-close__in">
          <div>
            <p className="kicker kicker--dark">Still deciding?</p>
            <h2 id="office-close-title">Email works too. <em>Subject line: “Critique”.</em></h2>
          </div>
          <div className="office-close__btns">
            <button type="button" className="btn btn--primary" onClick={openDialog}>Open booking form <ArrowRight size={14} /></button>
            <a className="btn btn--ghost" href="mailto:e.rostova@lumen.example">e.rostova@lumen.example</a>
            <a className="btn btn--ghost" href="#/seminars">Back to seminars <ArrowUpRight size={14} /></a>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Booking dialog */}
      <dialog
        ref={dialogRef}
        id="bookDialog"
        className="bk-dialog"
        aria-labelledby="bk-title"
        onClick={onDialogClick}
        onClose={onDialogClose}
      >
        <div className="bk-inner">
          <button type="button" className="bk-x" onClick={closeDialog} aria-label="Close booking dialog">
            <CloseIcon size={18} />
          </button>

          {success ? (
            <div className="bk-success" id="bk-success" role="status">
              <p className="bk-success__k">Critique booked · reference</p>
              <p className="bk-success__ref" id="bk-ref">{success.ref}</p>
              <h2 className="bk-title" id="bk-success-title" tabIndex={-1} ref={successRef}>
                See you {success.dateObj.toLocaleDateString('en-GB', { weekday: 'long' })} in the Cutting Room.
              </h2>
              <dl className="bk-summary">
                <div><dt>Who</dt><dd>{success.name.trim()} · {success.email.trim()}{success.sid.trim() ? ` · ${success.sid.trim()}` : ''}</dd></div>
                <div><dt>Session</dt><dd>{typeLabel(success.type)}</dd></div>
                <div><dt>When</dt><dd>{fmtLong(success.dateObj)} · {success.time}</dd></div>
                <div><dt>Where</dt><dd>Screen Arts Wing, Room F3.08 — the Cutting Room</dd></div>
                <div><dt>Topic</dt><dd>{success.topic.trim()}</dd></div>
              </dl>
              <p className="bk-success__note">
                A reminder will be sent to {success.email.trim()} one day before. Need to move the slot? Reply to
                that mail or book again — the reference keeps the thread together.
              </p>
              <div className="bk-success__btns">
                <button type="button" className="btn btn--primary" onClick={closeDialog}>Done</button>
                <button type="button" className="btn btn--flip" onClick={bookAnother}>Book another slot</button>
              </div>
            </div>
          ) : (
            <form className="bk-form" id="bk-form" noValidate onSubmit={handleSubmit}>
              <p className="bk-kicker">Prof. Elena Rostova · Critique &amp; thesis hours</p>
              <h2 className="bk-title" id="bk-title">Book a slot in Room F3.08.</h2>
              <p className="bk-sub">Tue &amp; Thu, 14:00–16:00 · weekdays only · one day to 60 days ahead · closed 22 Dec – 3 Jan.</p>

              {attempted && errorKeys.length > 0 && (
                <div className="bk-summary-error" id="bk-error-summary" role="alert" tabIndex={-1} ref={summaryRef}>
                  <p>Please fix {errorKeys.length === 1 ? 'one thing' : `${errorKeys.length} things`} before booking:</p>
                  <ul>
                    {errorKeys.map((k) => (
                      <li key={k}>
                        <button
                          type="button"
                          onClick={() => {
                            const ref = fieldRefs[k] && fieldRefs[k].current;
                            if (ref) ref.focus();
                          }}
                        >
                          {FIELD_LABELS[k]}: {errors[k]}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="bk-row">
                <div className="bk-field">
                  <label htmlFor="bk-name">Full name <span aria-hidden="true">*</span></label>
                  <input
                    id="bk-name" ref={nameRef} type="text" autoComplete="name" value={form.name}
                    onChange={update('name')} aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                  />
                  {errors.name && <p className="bk-err" id="err-name">{errors.name}</p>}
                </div>
                <div className="bk-field">
                  <label htmlFor="bk-email">Lumen email <span aria-hidden="true">*</span></label>
                  <input
                    id="bk-email" ref={fieldRefs.email} type="email" autoComplete="email" placeholder="name@lumen.example"
                    value={form.email} onChange={update('email')}
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                  />
                  {errors.email && <p className="bk-err" id="err-email">{errors.email}</p>}
                </div>
              </div>

              <div className="bk-row">
                <div className="bk-field">
                  <label htmlFor="bk-sid">Student ID <small>optional</small></label>
                  <input
                    id="bk-sid" ref={fieldRefs.sid} type="text" placeholder="lum-204188" value={form.sid}
                    onChange={update('sid')} aria-invalid={errors.sid ? 'true' : undefined}
                    aria-describedby={errors.sid ? 'err-sid' : undefined}
                  />
                  {errors.sid && <p className="bk-err" id="err-sid">{errors.sid}</p>}
                </div>
                <fieldset className="bk-field bk-fieldset">
                  <legend>Session type <span aria-hidden="true">*</span></legend>
                  <div className="bk-types">
                    {SESSION_TYPES.map((s) => (
                      <label key={s.value} className={`bk-type${form.type === s.value ? ' is-on' : ''}`}>
                        <input
                          type="radio" name="bk-type" value={s.value} checked={form.type === s.value}
                          onChange={() => setType(s.value)}
                        />
                        <span>{s.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>

              <div className="bk-row">
                <div className="bk-field">
                  <label htmlFor="bk-date">Date <span aria-hidden="true">*</span></label>
                  <input
                    id="bk-date" ref={dateRef} type="date" min={ymd(nextOpen)} max={ymd(latest)}
                    value={form.date} onChange={update('date')}
                    aria-invalid={(dateLiveErr || errors.date) ? 'true' : undefined}
                    aria-describedby="bk-date-hint err-date"
                  />
                  {dateLiveErr ? (
                    <p className="bk-err" id="err-date">{dateLiveErr}</p>
                  ) : errors.date ? (
                    <p className="bk-err" id="err-date">{errors.date}</p>
                  ) : (
                    <p className="bk-hint" id="bk-date-hint">
                      {form.date ? `Open — ${fmtShort(parseYmd(form.date))}. ` : ''}Earliest open day: {fmtShort(nextOpen)} · latest: {fmtShort(latest)}.
                    </p>
                  )}
                </div>
                <div className="bk-field">
                  <label htmlFor="bk-time">Time slot <span aria-hidden="true">*</span></label>
                  <select
                    id="bk-time" ref={fieldRefs.time} value={form.time} onChange={update('time')}
                    aria-invalid={errors.time ? 'true' : undefined}
                    aria-describedby={errors.time ? 'err-time' : undefined}
                  >
                    <option value="">Choose a time…</option>
                    {TIME_SLOTS.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                  {errors.time && <p className="bk-err" id="err-time">{errors.time}</p>}
                </div>
              </div>

              <div className="bk-field">
                <label htmlFor="bk-topic">What do you want to cover? <span aria-hidden="true">*</span></label>
                <textarea
                  id="bk-topic" ref={fieldRefs.topic} rows="3"
                  placeholder="e.g. Rough cut of the interview scene — the window key feels flat and I cannot tell whether the cut at 01:12 breathes."
                  value={form.topic} onChange={update('topic')}
                  aria-invalid={errors.topic ? 'true' : undefined}
                  aria-describedby={errors.topic ? 'err-topic' : undefined}
                />
                {errors.topic && <p className="bk-err" id="err-topic">{errors.topic}</p>}
              </div>

              <div className="bk-field bk-consent">
                <label className="bk-check">
                  <input
                    id="bk-consent" ref={fieldRefs.consent} type="checkbox" checked={form.consent}
                    onChange={update('consent')} aria-invalid={errors.consent ? 'true' : undefined}
                    aria-describedby={errors.consent ? 'err-consent' : undefined}
                  />
                  <span>I agree to be contacted at this email about the booking. <span aria-hidden="true">*</span></span>
                </label>
                {errors.consent && <p className="bk-err" id="err-consent">{errors.consent}</p>}
              </div>

              <div className="bk-submit-row">
                <button type="submit" className="btn btn--primary btn--lg" id="bk-submit">Confirm booking <ArrowRight size={14} /></button>
                <button type="button" className="link-arrow link-arrow--plain" onClick={closeDialog}>Cancel</button>
              </div>
              <p className="bk-disclaimer">Demo form — bookings are validated and stored only on this device; nothing leaves the page.</p>
            </form>
          )}
        </div>
      </dialog>
    </div>
  );
}
