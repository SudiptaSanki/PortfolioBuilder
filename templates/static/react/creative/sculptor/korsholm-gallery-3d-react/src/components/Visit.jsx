import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { BRAND, HOURS, PRIVATE_VIEW, VISIT, WORKS } from '../data/site.js';

// ---------------------------------------------------------------------------
// Time helpers — the hall keeps Copenhagen time (Aarhus).
// ---------------------------------------------------------------------------
const DAY_INDEX = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 };

export function copenhagenNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Copenhagen',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  }).formatToParts(date);
  const get = (t) => parts.find((p) => p.type === t)?.value;
  return { day: DAY_INDEX[get('weekday')] ?? 0, mins: parseInt(get('hour'), 10) * 60 + parseInt(get('minute'), 10) };
}

const toMin = (hhmm) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5));

export function openStatus(now = copenhagenNow()) {
  const today = HOURS[now.day];
  if (today.open && now.mins >= toMin(today.open) && now.mins < toMin(today.close)) {
    return { state: 'open', text: `Open now, until ${today.close}` };
  }
  if (today.open && now.mins < toMin(today.open)) {
    return { state: 'closed', text: `Closed, opens today at ${today.open}` };
  }
  for (let step = 1; step <= 7; step += 1) {
    const next = HOURS[(now.day + step) % 7];
    if (next.open) {
      const when = step === 1 ? 'tomorrow' : next.day;
      return { state: 'closed', text: `Closed, opens ${when} at ${next.open}` };
    }
  }
  return { state: 'closed', text: '' };
}

function todayISO() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

function maxDateISO() {
  const d = new Date();
  d.setMonth(d.getMonth() + 12);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

function parseISO(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function longDate(iso) {
  const d = parseISO(iso);
  return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).replace(',', '');
}

const INITIAL = { name: '', email: '', date: '', slot: '', guests: '2', work: '', message: '' };

export function validateBooking(v) {
  const e = {};
  const err = PRIVATE_VIEW.errorCopy;
  if (!v.name.trim() || v.name.trim().length < 2) e.name = err.name;
  if (!v.email.trim()) e.email = err.emailRequired;
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = err.emailInvalid;
  if (!v.date) e.date = err.dateRequired;
  else {
    const d = parseISO(v.date);
    const today = parseISO(todayISO());
    const far = parseISO(maxDateISO());
    if (Number.isNaN(d.getTime())) e.date = err.dateRequired;
    else if (d < today) e.date = err.datePast;
    else if (d.getDay() === 1) e.date = err.dateMonday;
    else if (d > far) e.date = err.dateFar;
  }
  if (!PRIVATE_VIEW.slots.includes(v.slot)) e.slot = err.slot;
  const g = Number(v.guests);
  if (!Number.isInteger(g) || g < 1 || g > 6) e.guests = err.guests;
  if (v.work && !WORKS.some((w) => w.id === v.work)) e.work = err.work;
  return e;
}

function makeReference() {
  return `KH-26-${1000 + Math.floor(Math.random() * 9000)}`;
}

// ---------------------------------------------------------------------------
// Visit section — hours, admission, access + the private-view booking form.
// ---------------------------------------------------------------------------
export default function Visit({ preset }) {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [booking, setBooking] = useState(null);
  const [copied, setCopied] = useState('');
  const confirmRef = useRef(null);
  const nameRef = useRef(null);

  const status = useMemo(() => openStatus(), []);
  const today = useMemo(() => todayISO(), []);
  const maxDate = useMemo(() => maxDateISO(), []);

  // "Ask about a loan" in an exhibition sheet scrolls here and preselects the work.
  useEffect(() => {
    if (!preset || !preset.id) return;
    setBooking(null);
    setValues((v) => ({ ...v, work: preset.id }));
    setErrors((e) => ({ ...e, work: undefined }));
    const el = nameRef.current;
    if (el) {
      try {
        el.focus({ preventScroll: true });
      } catch (err) {
        el.focus();
      }
    }
  }, [preset]);

  useEffect(() => {
    if (booking && confirmRef.current) confirmRef.current.focus({ preventScroll: true });
  }, [booking]);

  const setField = useCallback((key, value) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));
  }, []);

  const onSubmit = (e) => {
    e.preventDefault();
    const found = validateBooking(values);
    const keys = Object.keys(found).filter((k) => found[k]);
    setErrors(found);
    if (keys.length) {
      const el = document.getElementById(`pv-${keys[0]}`);
      if (el) el.focus();
      return;
    }
    const work = WORKS.find((w) => w.id === values.work) || null;
    const guests = Number(values.guests);
    const ref = makeReference();
    setBooking({
      ref,
      name: values.name.trim(),
      email: values.email.trim(),
      date: values.date,
      slot: values.slot,
      guests,
      work: work ? `${work.title} (${work.accession})` : 'No particular work',
      message: values.message.trim(),
      summary: `${longDate(values.date)} at ${values.slot}, for ${guests} ${guests === 1 ? 'guest' : 'guests'}.`
    });
    setCopied('');
  };

  const resetForm = () => {
    setBooking(null);
    setValues(INITIAL);
    setErrors({});
    setCopied('');
  };

  const copyEmail = async () => {
    const text = BRAND.privateViewEmail;
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch (err) {
      ok = false;
    }
    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        ta.remove();
      } catch (err) {
        ok = false;
      }
    }
    setCopied(ok ? 'copied' : 'failed');
    window.setTimeout(() => setCopied(''), 2500);
  };

  let mailto = '';
  if (booking) {
    const subject = `Private view ${booking.ref}, ${booking.date}`;
    const lines = [
      `Reference: ${booking.ref}`,
      `Name: ${booking.name}`,
      `Email: ${booking.email}`,
      `Date: ${longDate(booking.date)}`,
      `Time: ${booking.slot}`,
      `Guests: ${booking.guests}`,
      `Work of interest: ${booking.work}`,
      booking.message ? `Note: ${booking.message}` : null,
      '',
      'Sent from the Korsholm Sculpture Hall website.'
    ].filter((l) => l !== null);
    mailto = `mailto:${BRAND.privateViewEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
  }

  const fieldError = (key) =>
    errors[key] ? (
      <p className="field__error" id={`err-${key}`} role="alert">
        {errors[key]}
      </p>
    ) : null;

  return (
    <section id="visit" className="section visit" data-reveal>
      <div className="visit__grid">
        <div className="visit__info">
          <h2 className="section__title">{VISIT.title}</h2>
          <p className="section__lede">{VISIT.lede}</p>

          <div className="visit__status" data-state={status.state}>
            <span className="visit__dot" aria-hidden="true" />
            <span>{status.text}</span>
          </div>

          <table className="hours">
            <caption className="hours__caption">Opening hours</caption>
            <tbody>
              {HOURS.map((h) => {
                const isToday = HOURS[copenhagenNow().day].day === h.day;
                return (
                  <tr key={h.day} className={isToday ? 'is-today' : undefined}>
                    <th scope="row">
                      {h.day}
                      {isToday && <span className="hours__today">today</span>}
                    </th>
                    <td>{h.open ? `${h.open} to ${h.close}` : 'Closed'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <dl className="visit__facts">
            <div>
              <dt>Admission</dt>
              <dd>{VISIT.admission}</dd>
            </div>
            <div>
              <dt>Address</dt>
              <dd>
                {BRAND.address[0]}
                <br />
                {BRAND.address[1]}, {BRAND.address[2]}
              </dd>
            </div>
            <div>
              <dt>Getting there</dt>
              <dd>{VISIT.gettingThere}</dd>
            </div>
            <div>
              <dt>Access</dt>
              <dd>
                <ul className="visit__access">
                  {VISIT.accessibility.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>

        <div className="visit__form-col">
          <div className="booking">
            <h3 className="booking__title">{PRIVATE_VIEW.title}</h3>
            <p className="booking__lede">{PRIVATE_VIEW.lede}</p>

            {booking ? (
              <div className="confirm" role="status" ref={confirmRef} tabIndex={-1} data-ref={booking.ref}>
                <p className="confirm__label">Private view requested</p>
                <p className="confirm__ref">{booking.ref}</p>
                <p className="confirm__summary">{booking.summary}</p>
                <p className="confirm__line">Work of interest: {booking.work}</p>
                <p className="confirm__hint">
                  Your email draft is ready and waiting. Send it to finish the request; we reply within two working days.
                </p>
                <div className="confirm__actions">
                  <a className="btn btn--accent" href={mailto}>
                    Open email draft
                  </a>
                  <button type="button" className="btn btn--ghost" onClick={copyEmail}>
                    {copied === 'copied' ? (
                      <>
                        <Check size={16} strokeWidth={1.75} aria-hidden="true" />
                        <span>Email copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={16} strokeWidth={1.75} aria-hidden="true" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="confirm__alt">
                  If nothing opens, write to <span className="mono">{BRAND.privateViewEmail}</span> and quote {booking.ref}.
                </p>
                <button type="button" className="btn btn--text" onClick={resetForm}>
                  Book another view
                </button>
                <span className="sr-only" aria-live="polite">
                  {copied === 'copied' ? 'Email address copied to clipboard.' : copied === 'failed' ? 'Could not copy automatically.' : ''}
                </span>
              </div>
            ) : (
              <form className="booking__form" noValidate onSubmit={onSubmit} aria-label="Private view booking">
                <div className="field">
                  <label htmlFor="pv-name">Your name</label>
                  <input
                    ref={nameRef}
                    id="pv-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => setField('name', e.target.value)}
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                  />
                  {fieldError('name')}
                </div>

                <div className="field">
                  <label htmlFor="pv-email">Email</label>
                  <input
                    id="pv-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    value={values.email}
                    onChange={(e) => setField('email', e.target.value)}
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                  />
                  {fieldError('email')}
                </div>

                <div className="field-row">
                  <div className="field">
                    <label htmlFor="pv-date">Date</label>
                    <input
                      id="pv-date"
                      name="date"
                      type="date"
                      min={today}
                      max={maxDate}
                      value={values.date}
                      onChange={(e) => setField('date', e.target.value)}
                      aria-invalid={errors.date ? 'true' : undefined}
                      aria-describedby={errors.date ? 'err-date' : 'pv-date-hint'}
                    />
                    <p className="field__hint" id="pv-date-hint">
                      Closed on Mondays
                    </p>
                    {fieldError('date')}
                  </div>
                  <div className="field">
                    <label htmlFor="pv-slot">Time</label>
                    <select
                      id="pv-slot"
                      name="slot"
                      value={values.slot}
                      onChange={(e) => setField('slot', e.target.value)}
                      aria-invalid={errors.slot ? 'true' : undefined}
                      aria-describedby={errors.slot ? 'err-slot' : undefined}
                    >
                      <option value="">Choose a time</option>
                      {PRIVATE_VIEW.slots.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    {fieldError('slot')}
                  </div>
                </div>

                <div className="field-row">
                  <div className="field">
                    <label htmlFor="pv-guests">Guests</label>
                    <select
                      id="pv-guests"
                      name="guests"
                      value={values.guests}
                      onChange={(e) => setField('guests', e.target.value)}
                      aria-invalid={errors.guests ? 'true' : undefined}
                      aria-describedby={errors.guests ? 'err-guests' : undefined}
                    >
                      {PRIVATE_VIEW.guestOptions.map((g) => (
                        <option key={g} value={String(g)}>
                          {g} {g === 1 ? 'guest' : 'guests'}
                        </option>
                      ))}
                    </select>
                    {fieldError('guests')}
                  </div>
                  <div className="field">
                    <label htmlFor="pv-work">Work of interest</label>
                    <select
                      id="pv-work"
                      name="work"
                      value={values.work}
                      onChange={(e) => setField('work', e.target.value)}
                      aria-invalid={errors.work ? 'true' : undefined}
                      aria-describedby={errors.work ? 'err-work' : undefined}
                    >
                      <option value="">No particular work</option>
                      {WORKS.map((w) => (
                        <option key={w.id} value={w.id}>
                          {w.title}, {w.artist}
                        </option>
                      ))}
                    </select>
                    {fieldError('work')}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="pv-message">
                    Anything we should know <span className="field__optional">optional</span>
                  </label>
                  <textarea
                    id="pv-message"
                    name="message"
                    rows={3}
                    value={values.message}
                    onChange={(e) => setField('message', e.target.value)}
                  />
                </div>

                <div className="booking__actions">
                  <button type="submit" className="btn btn--accent">
                    Request a private view
                  </button>
                  <p className="booking__fine">No charge. Up to six visitors.</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
