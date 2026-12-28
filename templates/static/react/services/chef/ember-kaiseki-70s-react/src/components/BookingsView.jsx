import { useEffect, useRef, useState } from 'react';
import { COURSES, FAQ, PHOTOS, photo } from '../data/content.js';
import {
  CalendarIcon,
  CloseIcon,
  PlusIcon,
  CheckIcon,
  ArrowRight,
  LocationIcon,
  ClockIcon
} from './Icons.jsx';

function startOfDay(d) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}
function isoLocal(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function parseISODate(str) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str || '');
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const dt = new Date(y, mo - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
  return dt;
}

function validateBooking(form) {
  const errs = [];
  const name = form.name.trim();
  if (name.length < 2) errs.push({ field: 'name', msg: 'Tell us the name for the reservation.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errs.push({ field: 'email', msg: 'Enter a valid email address so we can confirm.' });
  }
  const today = startOfDay(new Date());
  const dt = parseISODate(form.date);
  if (!form.date) {
    errs.push({ field: 'date', msg: 'Choose a date for your visit.' });
  } else if (!dt) {
    errs.push({ field: 'date', msg: 'Enter a valid calendar date.' });
  } else {
    const diffDays = Math.round((startOfDay(dt) - today) / 86400000);
    if (diffDays < 0) {
      errs.push({ field: 'date', msg: 'The counter can’t be booked in the past — choose a date from today onward.' });
    } else if (diffDays > 120) {
      errs.push({ field: 'date', msg: 'We open reservations up to 120 days ahead.' });
    } else if (dt.getDay() === 0 || dt.getDay() === 1) {
      errs.push({ field: 'date', msg: 'The counter is closed Sundays and Mondays — choose Tuesday to Saturday.' });
    }
  }
  if (!['18:00', '20:30'].includes(form.seating)) {
    errs.push({ field: 'seating', msg: 'Choose one of the two seatings.' });
  }
  const g = Number(form.guests);
  if (!Number.isInteger(g) || g < 1 || g > 8) {
    errs.push({ field: 'guests', msg: 'Choose between 1 and 8 counter seats (for 9–12 guests, write to us about the private room).' });
  }
  if (!(form.course === 'omakase' || COURSES.some((c) => c.id === form.course))) {
    errs.push({ field: 'course', msg: 'Choose a course or the chef’s omakase.' });
  }
  return errs;
}

function hashRef(str) {
  let h = 1974;
  for (let i = 0; i < str.length; i += 1) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return String(1000 + (h % 9000));
}

export default function BookingsView() {
  const dialogRef = useRef(null);
  const confirmRef = useRef(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [stage, setStage] = useState('form');
  const [errors, setErrors] = useState([]);
  const [summary, setSummary] = useState(null);
  const [faqOpen, setFaqOpen] = useState(0);

  const [form, setForm] = useState(() => {
    let course = 'omakase';
    try {
      const id = window.sessionStorage.getItem('ek_course_id');
      if (id && COURSES.some((c) => c.id === id)) course = id;
    } catch (e) { /* storage blocked */ }
    return { name: '', email: '', date: '', seating: '18:00', guests: '2', course, notes: '' };
  });

  const today = startOfDay(new Date());
  const maxDay = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 120);
  const minDate = isoLocal(today);
  const maxDate = isoLocal(maxDay);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (dialogOpen && !d.open) {
      if (typeof d.showModal === 'function') d.showModal();
      else d.setAttribute('open', '');
    } else if (!dialogOpen && d.open) {
      if (typeof d.close === 'function') d.close();
      else d.removeAttribute('open');
    }
  }, [dialogOpen]);

  useEffect(() => {
    if (stage === 'confirm' && confirmRef.current) confirmRef.current.focus();
  }, [stage]);

  const openDialog = (opts = {}) => {
    setErrors([]);
    setStage('form');
    if (opts.private) {
      setForm((f) => ({ ...f, guests: '6', notes: 'Private cedar room request — 6 guests.' }));
    }
    setDialogOpen(true);
  };

  const closeDialog = () => setDialogOpen(false);

  const onDialogClose = () => {
    setDialogOpen(false);
    setStage('form');
    setErrors([]);
  };

  const setField = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validateBooking(form);
    setErrors(errs);
    if (errs.length) {
      const el = document.getElementById(`field-${errs[0].field}`);
      if (el) el.focus();
      return;
    }
    const dt = parseISODate(form.date);
    const dateLabel = dt.toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    const courseLabel =
      form.course === 'omakase'
        ? 'Chef’s nine-course seasonal omakase'
        : (() => {
            const c = COURSES.find((x) => x.id === form.course);
            return `${c.name} — ${c.en} (${c.season}, ${c.hours}) · ${c.price}`;
          })();
    const ref = `EK-74-${hashRef(`${form.name.trim()}|${form.email.trim()}|${form.date}|${form.seating}|${form.guests}`)}`;
    setSummary({
      ref,
      name: form.name.trim(),
      email: form.email.trim(),
      dateLabel,
      seating: form.seating,
      guests: form.guests,
      courseLabel
    });
    setErrors([]);
    setStage('confirm');
  };

  const onBackdropClick = (e) => {
    if (e.target === dialogRef.current) closeDialog();
  };

  const errFor = (field) => errors.find((er) => er.field === field);

  return (
    <>
      <header className="page-head page-head--bookings">
        <div className="container">
          <p className="page-crumb mono">
            <a href="#/">Hearth</a> <span aria-hidden="true">/</span> Bookings
          </p>
          <div className="page-head__grid">
            <div>
              <p className="kicker reveal"><span>04</span> Reservations — private counter, Nakagyō-ku</p>
              <h1 className="page-title reveal">
                Reserve <em>the counter.</em>
              </h1>
            </div>
            <p className="page-lede reveal">
              Twelve seats at the hinoki counter, two seatings a night, Tuesday to Saturday. Request a seat in
              the booking dialog below — dates are validated against the studio calendar (closed Sundays and
              Mondays) and the kitchen opens reservations up to 120 days ahead.
            </p>
          </div>
          <dl className="page-stats reveal" aria-label="Reservation summary">
            <div><dt>Per seat</dt><dd>¥28,000</dd></div>
            <div><dt>Courses</dt><dd>09</dd></div>
            <div><dt>Seatings</dt><dd>18:00 · 20:30</dd></div>
            <div><dt>Open</dt><dd>Tue–Sat</dd></div>
            <div><dt>Seats</dt><dd>12</dd></div>
          </dl>
        </div>
      </header>

      <section className="bookings-body" aria-label="Reservations">
        <div className="container">
          <div className="bookings-grid">
            <article className="booking-card reveal">
              <div className="booking-card__media">
                <img
                  src={photo('counter', 1200)}
                  alt="A long hinoki omakase counter lit by spotlights, chefs at work behind it."
                  width={PHOTOS.counter.w}
                  height={PHOTOS.counter.h}
                  loading="lazy"
                />
                <span className="booking-card__tag mono">THE HINOKI COUNTER · 12 SEATS</span>
              </div>
              <div className="booking-card__body">
                <p className="mono-label">THE ROOM — EST. 1974</p>
                <h2 className="h-display booking-card__title">The hinoki counter.</h2>
                <p>
                  One L-shaped cypress counter, twelve seats, the hearth at its centre. Chef Kenji Takahashi and
                  two senior chefs cook and serve the nine courses in front of you; the night runs about three
                  and a half hours.
                </p>
                <dl className="booking-prices">
                  <div>
                    <dt>Nine-course seasonal omakase</dt>
                    <dd>¥28,000 <small>/ seat</small></dd>
                  </div>
                  <div>
                    <dt>Private cedar room (6–12 guests)</dt>
                    <dd>¥168,000 <small>/ six seats</small></dd>
                  </div>
                  <div>
                    <dt>Sake pairing · five Kyoto pours</dt>
                    <dd>¥9,500 <small>/ guest</small></dd>
                  </div>
                  <div>
                    <dt>Tea &amp; koji pairing</dt>
                    <dd>¥6,500 <small>/ guest</small></dd>
                  </div>
                </dl>
                <div className="booking-card__actions">
                  <button
                    type="button"
                    className="btn btn--ember"
                    onClick={() => openDialog()}
                    data-testid="open-booking"
                  >
                    <CalendarIcon size={16} /> Reserve the counter
                  </button>
                  <button
                    type="button"
                    className="btn btn--ghost"
                    onClick={() => openDialog({ private: true })}
                    data-testid="open-booking-private"
                  >
                    Private room for six
                  </button>
                </div>
                <p className="booking-card__note mono">
                  TEMPLATE DEMONSTRATION — REQUESTS ARE VALIDATED IN-BROWSER AND NOT TRANSMITTED
                </p>
              </div>
            </article>

            <aside className="booking-info reveal" aria-label="Evening and visit details">
              <div className="booking-info__block">
                <p className="mono-label">THE EVENING</p>
                <ol className="timeline">
                  <li>
                    <span className="timeline__t mono">18:00</span>
                    <div>
                      <b>Arrival &amp; welcome bowl</b>
                      <p>House-pressed tea and a first bite at the counter while the embers settle.</p>
                    </div>
                  </li>
                  <li>
                    <span className="timeline__t mono">18:30</span>
                    <div>
                      <b>Nine courses over binchōtan</b>
                      <p>Sakizuke to mizumono, written to the current micro-season.</p>
                    </div>
                  </li>
                  <li>
                    <span className="timeline__t mono">21:30</span>
                    <div>
                      <b>Matcha &amp; the close</b>
                      <p>Final whisk, a hand warmer for the walk, and a word with the chef.</p>
                    </div>
                  </li>
                </ol>
              </div>

              <div className="booking-info__block">
                <p className="mono-label">VISIT</p>
                <ul className="visit-list">
                  <li><LocationIcon size={15} /> Sanjō-dōri, Nakagyō-ku, Kyoto 604-8103</li>
                  <li><ClockIcon size={15} /> Tuesday–Saturday · seatings 18:00 &amp; 20:30</li>
                  <li><CalendarIcon size={15} /> Closed Sundays &amp; Mondays</li>
                  <li><CheckIcon size={15} /> Allergies &amp; vegetarian menus — note 72 hrs ahead</li>
                  <li>hello@emberkaiseki.studio</li>
                </ul>
              </div>

              <figure className="booking-info__fig">
                <img
                  src={photo('counterRoom', 700)}
                  alt="A traditional Japanese restaurant interior with a timber sushi bar and warm lights."
                  width={PHOTOS.counterRoom.w}
                  height={PHOTOS.counterRoom.h}
                  loading="lazy"
                />
                <figcaption className="mono">PL. 10 — THE PRIVATE CEDAR ROOM, SIX SEATS</figcaption>
              </figure>
            </aside>
          </div>

          {/* FAQ accordion */}
          <div className="faq" id="faq" aria-labelledby="faq-title">
            <div className="section-top reveal">
              <p className="kicker kicker--ink"><span>05</span> FAQ — before you sit down</p>
              <p className="section-top__index" aria-hidden="true">06 QUESTIONS</p>
            </div>
            <h2 className="h-display faq-title reveal" id="faq-title">
              Questions from the <em>counter.</em>
            </h2>
            <div className="faq-list reveal">
              {FAQ.map((item, i) => {
                const on = faqOpen === i;
                return (
                  <div className={`faq-item${on ? ' is-open' : ''}`} key={item.q} data-testid={`faq-item-${i}`}>
                    <h3>
                      <button
                        type="button"
                        className="faq-item__btn"
                        id={`faq-btn-${i}`}
                        aria-expanded={on}
                        aria-controls={`faq-panel-${i}`}
                        onClick={() => setFaqOpen(on ? -1 : i)}
                        data-testid={`faq-toggle-${i}`}
                      >
                        <span className="faq-item__no mono">{String(i + 1).padStart(2, '0')}</span>
                        <span className="faq-item__q">{item.q}</span>
                        <span className="faq-item__ico" aria-hidden="true"><PlusIcon size={16} /></span>
                      </button>
                    </h3>
                    <div
                      className="faq-item__panel"
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-btn-${i}`}
                      hidden={!on}
                      data-testid={`faq-panel-${i}`}
                    >
                      <p>{item.a}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="faq-cta reveal">
              <p>Still deciding? Carry a course into the reservation or write to the bookings desk.</p>
              <div className="hero-actions">
                <button type="button" className="btn btn--ember" onClick={() => openDialog()} data-testid="faq-open-booking">
                  Reserve the counter <ArrowRight />
                </button>
                <a className="btn btn--line-ink" href="#/courses">
                  Browse twelve courses
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Native <dialog> reservation form / confirmation */}
      <dialog
        ref={dialogRef}
        className="booking-dialog"
        aria-labelledby="booking-dialog-title"
        onClose={onDialogClose}
        onCancel={() => setDialogOpen(false)}
        onClick={onBackdropClick}
        data-testid="booking-dialog"
      >
        <div className="booking-dialog__in">
          {stage === 'form' ? (
            <form className="booking-form" noValidate onSubmit={handleSubmit} data-testid="booking-form">
              <div className="booking-dialog__head">
                <div>
                  <p className="mono-label">RESERVATION — PRIVATE COUNTER, KYOTO</p>
                  <h2 id="booking-dialog-title">Reserve the counter.</h2>
                </div>
                <button
                  type="button"
                  className="dialog-x"
                  aria-label="Close reservation form"
                  onClick={closeDialog}
                  data-testid="dialog-close"
                >
                  <CloseIcon size={20} />
                </button>
              </div>

              {errors.length > 0 && (
                <div className="form-errors" role="alert" data-testid="form-errors">
                  <p><b>{errors.length} thing{errors.length > 1 ? 's' : ''} to fix before we can hold your seat.</b></p>
                  <ul>
                    {errors.map((er) => (
                      <li key={er.field}>
                        <a
                          href={`#field-${er.field}`}
                          onClick={(ev) => {
                            ev.preventDefault();
                            const el = document.getElementById(`field-${er.field}`);
                            if (el) el.focus();
                          }}
                        >
                          {er.msg}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="form-grid">
                <div className={`field${errFor('name') ? ' has-error' : ''}`}>
                  <label htmlFor="field-name">Guest name</label>
                  <input
                    id="field-name"
                    name="name"
                    type="text"
                    placeholder="e.g. Aiko Tanaka"
                    value={form.name}
                    onChange={(e) => setField('name', e.target.value)}
                    aria-invalid={errFor('name') ? 'true' : undefined}
                    aria-describedby={errFor('name') ? 'err-name' : undefined}
                    autoComplete="name"
                    data-testid="field-name"
                  />
                  {errFor('name') && <p className="field__err" id="err-name">{errFor('name').msg}</p>}
                </div>

                <div className={`field${errFor('email') ? ' has-error' : ''}`}>
                  <label htmlFor="field-email">Email</label>
                  <input
                    id="field-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setField('email', e.target.value)}
                    aria-invalid={errFor('email') ? 'true' : undefined}
                    aria-describedby={errFor('email') ? 'err-email' : undefined}
                    autoComplete="email"
                    data-testid="field-email"
                  />
                  {errFor('email') && <p className="field__err" id="err-email">{errFor('email').msg}</p>}
                </div>

                <div className={`field${errFor('date') ? ' has-error' : ''}`}>
                  <label htmlFor="field-date">Date <span className="field__hint mono">Tue–Sat · up to 120 days ahead</span></label>
                  <input
                    id="field-date"
                    name="date"
                    type="date"
                    min={minDate}
                    max={maxDate}
                    value={form.date}
                    onChange={(e) => setField('date', e.target.value)}
                    aria-invalid={errFor('date') ? 'true' : undefined}
                    aria-describedby={errFor('date') ? 'err-date' : 'date-help'}
                    data-testid="field-date"
                  />
                  <p className="field__hint" id="date-help">Closed Sundays and Mondays.</p>
                  {errFor('date') && <p className="field__err" id="err-date" data-testid="err-date">{errFor('date').msg}</p>}
                </div>

                <div className={`field${errFor('seating') ? ' has-error' : ''}`}>
                  <label htmlFor="field-seating">Seating</label>
                  <select
                    id="field-seating"
                    name="seating"
                    value={form.seating}
                    onChange={(e) => setField('seating', e.target.value)}
                    data-testid="field-seating"
                  >
                    <option value="18:00">18:00 — first seating</option>
                    <option value="20:30">20:30 — second seating</option>
                  </select>
                </div>

                <div className={`field${errFor('guests') ? ' has-error' : ''}`}>
                  <label htmlFor="field-guests">Guests</label>
                  <select
                    id="field-guests"
                    name="guests"
                    value={form.guests}
                    onChange={(e) => setField('guests', e.target.value)}
                    data-testid="field-guests"
                  >
                    {['1', '2', '3', '4', '5', '6', '7', '8'].map((g) => (
                      <option key={g} value={g}>{g} {g === '1' ? 'guest' : 'guests'}</option>
                    ))}
                  </select>
                </div>

                <div className={`field${errFor('course') ? ' has-error' : ''}`}>
                  <label htmlFor="field-course">Course</label>
                  <select
                    id="field-course"
                    name="course"
                    value={form.course}
                    onChange={(e) => setField('course', e.target.value)}
                    data-testid="field-course"
                  >
                    <option value="omakase">Chef’s nine-course seasonal omakase · ¥28,000</option>
                    {COURSES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.no} — {c.name}: {c.en} ({c.season}) · {c.price}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field field--full">
                  <label htmlFor="field-notes">Notes <span className="field__hint mono">allergies · celebration · private room</span></label>
                  <textarea
                    id="field-notes"
                    name="notes"
                    rows="3"
                    placeholder="Allergies, dietary needs, a celebration, or a private-room request…"
                    value={form.notes}
                    onChange={(e) => setField('notes', e.target.value)}
                    data-testid="field-notes"
                  />
                </div>
              </div>

              <div className="booking-form__foot">
                <p className="booking-form__estimate mono" data-testid="price-estimate">
                  Estimate — 9-course omakase × {form.guests} = ¥{(28000 * (Number(form.guests) || 0)).toLocaleString('en-US')}
                </p>
                <div className="booking-form__btns">
                  <button type="button" className="btn btn--line-ink" onClick={closeDialog} data-testid="dialog-cancel">
                    Cancel
                  </button>
                  <button type="submit" className="btn btn--ember" data-testid="submit-booking">
                    Request this seat <CalendarIcon size={15} />
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <div className="booking-confirm" data-testid="booking-confirm" role="status">
              <div className="booking-confirm__stamp" aria-hidden="true"><span>74</span><small>RECEIVED</small></div>
              <p className="mono-label">REQUEST RECEIVED — EK-74</p>
              <h2 id="booking-dialog-title" tabIndex={-1} ref={confirmRef} data-testid="booking-confirm-title">
                The counter is held for {summary.name.split(' ')[0]}.
              </h2>
              <p className="booking-confirm__ref mono" data-testid="booking-ref">{summary.ref}</p>
              <dl className="booking-confirm__list">
                <div><dt>Guest</dt><dd>{summary.name} · {summary.email}</dd></div>
                <div><dt>Date</dt><dd data-testid="confirm-date">{summary.dateLabel}</dd></div>
                <div><dt>Seating</dt><dd>{summary.seating} · {summary.guests} {Number(summary.guests) === 1 ? 'guest' : 'guests'}</dd></div>
                <div><dt>Course</dt><dd>{summary.courseLabel}</dd></div>
                <div><dt>Confirmation</dt><dd>We’ll write to {summary.email} within one business day.</dd></div>
              </dl>
              <p className="booking-confirm__note mono">
                TEMPLATE DEMONSTRATION — THIS REQUEST IS HELD IN THIS BROWSER SESSION ONLY AND IS NOT TRANSMITTED.
              </p>
              <div className="booking-confirm__actions">
                <button type="button" className="btn btn--dark" onClick={closeDialog} data-testid="confirm-close">
                  Done
                </button>
                <button
                  type="button"
                  className="btn btn--line-ink"
                  onClick={() => {
                    setStage('form');
                    setErrors([]);
                    setForm((f) => ({ ...f, date: '', notes: '' }));
                  }}
                  data-testid="confirm-another"
                >
                  Book another seating
                </button>
              </div>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
