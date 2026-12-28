import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FAQ, PROJECTS, STAYS, photo } from '../data/content.js';
import { parseHashQuery } from '../hooks/useHashRoute.js';
import { CalendarIcon, CheckIcon, CloseIcon, SnowIcon, MountainIcon, ClockIcon, ArrowUpRight } from './Icons.jsx';

function pad(n) {
  return String(n).padStart(2, '0');
}
function isoDay(d) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
function parseDay(str) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(str || '')) return null;
  const [y, m, d] = str.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null;
  return dt;
}
function prettyDay(str) {
  const d = parseDay(str);
  if (!d) return str || '—';
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}
function inSeason(d) {
  return [10, 11, 0, 1, 2, 3].includes(d.getMonth());
}
function seasonEnd(today) {
  const y = today.getMonth() >= 10 ? today.getFullYear() + 1 : today.getFullYear();
  return new Date(y, 3, 30);
}
function stayById(id) {
  return STAYS.find((s) => s.id === id) || STAYS[0];
}
const SEASON_MONTHS = [10, 11, 0, 1, 2, 3];

function blankForm() {
  return {
    stay: 'ice-loft',
    checkin: '',
    checkout: '',
    guests: '2',
    name: '',
    email: '',
    project: '',
    notes: '',
    terms: false
  };
}

function validate(form) {
  const errs = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const stay = stayById(form.stay);

  if (!form.name.trim() || form.name.trim().length < 2) {
    errs.push({ field: 'name', msg: 'Please add your full name (at least 2 characters).' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
    errs.push({ field: 'email', msg: 'Please enter a valid email address, e.g. name@example.ch.' });
  }
  const g = Number(form.guests);
  if (!Number.isFinite(g) || g < 1 || Math.round(g) !== g) {
    errs.push({ field: 'guests', msg: 'Guests must be a whole number, at least 1.' });
  } else if (g > stay.maxGuests) {
    errs.push({ field: 'guests', msg: `${stay.name} sleeps up to ${stay.maxGuests} guests.` });
  }

  const ci = parseDay(form.checkin);
  const co = parseDay(form.checkout);
  if (!ci) {
    errs.push({ field: 'checkin', msg: 'Choose a check-in date.' });
  } else {
    if (ci < today) errs.push({ field: 'checkin', msg: 'Check-in cannot be in the past — pick today or a later date.' });
    if (!inSeason(ci)) errs.push({ field: 'checkin', msg: 'The lodge hosts guests 1 November – 30 April. Choose a check-in inside the winter season.' });
  }
  if (!co) {
    errs.push({ field: 'checkout', msg: 'Choose a check-out date.' });
  }
  if (ci && co) {
    if (co <= ci) {
      errs.push({ field: 'checkout', msg: 'Check-out must be after check-in.' });
    } else {
      const nights = Math.round((co - ci) / 86400000);
      if (nights > 14) errs.push({ field: 'checkout', msg: `Stays are limited to 14 nights (this booking is ${nights} nights).` });
      if (!inSeason(co)) errs.push({ field: 'checkout', msg: 'Check-out must fall inside the winter season, by 30 April.' });
    }
  }
  if (!form.terms) {
    errs.push({ field: 'terms', msg: 'Please confirm you have read the altitude and access note.' });
  }
  return errs;
}

function BookingDialog({ open, onClose, prefillProject, initialStay }) {
  const dlgRef = useRef(null);
  const [form, setForm] = useState(blankForm);
  const [errors, setErrors] = useState([]);
  const [done, setDone] = useState(null);
  const today = useMemo(() => {
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    return t;
  }, [open]);
  const minDay = isoDay(today);
  const maxDay = isoDay(seasonEnd(today));

  useEffect(() => {
    const d = dlgRef.current;
    if (!d) return;
    if (open) {
      setErrors([]);
      setDone(null);
      setForm((f) => ({
        ...blankForm(),
        stay: initialStay || f.stay || 'ice-loft',
        project: prefillProject || ''
      }));
      if (!d.open) {
        try {
          d.showModal();
        } catch (e) {
          d.setAttribute('open', '');
        }
      }
      const prev = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      return () => {
        document.documentElement.style.overflow = prev;
      };
    }
    if (d.open) {
      try {
        d.close();
      } catch (e) { /* already closed */ }
    }
    return undefined;
  }, [open, prefillProject, initialStay]);

  const setField = (name, value) => {
    setForm((f) => ({ ...f, [name]: value }));
    if (errors.some((e) => e.field === name)) {
      setErrors((errs) => errs.filter((e) => e.field !== name));
    }
  };

  const focusField = (name) => {
    const d = dlgRef.current;
    if (!d) return;
    const el = d.querySelector(`[name="${name}"]`);
    if (el && el.focus) el.focus();
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (errs.length) {
      setErrors(errs);
      const first = errs[0].field;
      window.setTimeout(() => focusField(first), 0);
      return;
    }
    const ci = parseDay(form.checkin);
    const co = parseDay(form.checkout);
    const nights = Math.round((co - ci) / 86400000);
    const stay = stayById(form.stay);
    const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
    setErrors([]);
    setDone({
      ref: `ZI-26-${rand}`,
      stay,
      checkin: form.checkin,
      checkout: form.checkout,
      nights,
      guests: Number(form.guests),
      name: form.name.trim(),
      project: form.project.trim()
    });
  };

  const resetForAnother = () => {
    setDone(null);
    setErrors([]);
    setForm((f) => ({ ...blankForm(), stay: f.stay }));
    window.setTimeout(() => focusField('name'), 0);
  };

  const stay = stayById(form.stay);

  return (
    <dialog
      ref={dlgRef}
      id="booking-dialog"
      className="bdialog"
      aria-labelledby="booking-title"
      data-testid="booking-dialog"
      onClose={() => onClose()}
      onClick={(e) => {
        if (e.target === dlgRef.current) onClose();
      }}
    >
      <div className="bdialog__card">
        <div className="bdialog__head">
          <div>
            <p className="kicker kicker--dark"><span>ZI·26</span> Lodge &amp; studio booking</p>
            <h2 id="booking-title" className="bdialog__title">{done ? 'Your provisional hold' : 'Reserve the Ice Loft'}</h2>
          </div>
          <button type="button" className="bdialog__x" onClick={() => onClose()} aria-label="Close booking sheet" data-testid="booking-close">
            <CloseIcon size={20} />
          </button>
        </div>

        {done ? (
          <div className="bconfirm" role="status" data-testid="booking-success">
            <span className="bconfirm__badge"><CheckIcon size={18} /> Provisional hold recorded</span>
            <p className="bconfirm__ref" data-testid="booking-ref">{done.ref}</p>
            <dl className="bconfirm__list">
              <div><dt>Stay</dt><dd>{done.stay.name} · {done.stay.altitude}</dd></div>
              <div><dt>Check-in</dt><dd>{prettyDay(done.checkin)}</dd></div>
              <div><dt>Check-out</dt><dd>{prettyDay(done.checkout)}</dd></div>
              <div><dt>Nights</dt><dd>{done.nights}</dd></div>
              <div><dt>Guests</dt><dd>{done.guests} · {done.stay.rate}</dd></div>
              <div><dt>Guest</dt><dd>{done.name}</dd></div>
              {done.project ? <div><dt>Project reference</dt><dd>{done.project}</dd></div> : null}
            </dl>
            <p className="bconfirm__note">
              Keep this reference. This is a portfolio template demo — no payment was taken, no email was sent
              and no booking is held with a real lodge.
            </p>
            <div className="bconfirm__actions">
              <button type="button" className="btn btn--crimson" onClick={() => onClose()} data-testid="booking-done">
                Done
              </button>
              <button type="button" className="chip chip--ghost" onClick={resetForAnother} data-testid="booking-another">
                Make another booking
              </button>
            </div>
          </div>
        ) : (
          <form className="bform" onSubmit={onSubmit} noValidate data-testid="booking-form">
            {errors.length > 0 ? (
              <div className="booking-errors" role="alert" data-testid="booking-errors">
                <p><b>{errors.length} {errors.length === 1 ? 'thing needs' : 'things need'} attention before we can hold the dates:</b></p>
                <ul>
                  {errors.map((er) => (
                    <li key={er.field}>
                      <button type="button" onClick={() => focusField(er.field)}>{er.msg}</button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="bform__grid">
              <div className="bfield bfield--full">
                <label htmlFor="bf-stay">Stay</label>
                <select
                  id="bf-stay"
                  name="stay"
                  data-testid="booking-stay"
                  value={form.stay}
                  onChange={(e) => setField('stay', e.target.value)}
                >
                  {STAYS.map((s) => (
                    <option key={s.id} value={s.id}>{s.name} — {s.altitude} · {s.beds} · {s.rate}</option>
                  ))}
                </select>
                <p className="bfield__hint">{stay.note} Sleeps up to {stay.maxGuests}.</p>
              </div>

              <div className="bfield">
                <label htmlFor="bf-checkin">Check-in</label>
                <input
                  id="bf-checkin"
                  name="checkin"
                  type="date"
                  data-testid="booking-checkin"
                  value={form.checkin}
                  min={minDay}
                  max={maxDay}
                  aria-invalid={errors.some((e) => e.field === 'checkin')}
                  onChange={(e) => setField('checkin', e.target.value)}
                />
                <p className="bfield__hint">Winter season: 1 Nov – 30 Apr</p>
              </div>

              <div className="bfield">
                <label htmlFor="bf-checkout">Check-out</label>
                <input
                  id="bf-checkout"
                  name="checkout"
                  type="date"
                  data-testid="booking-checkout"
                  value={form.checkout}
                  min={form.checkin || minDay}
                  max={maxDay}
                  aria-invalid={errors.some((e) => e.field === 'checkout')}
                  onChange={(e) => setField('checkout', e.target.value)}
                />
                <p className="bfield__hint">Maximum stay 14 nights</p>
              </div>

              <div className="bfield">
                <label htmlFor="bf-guests">Guests</label>
                <input
                  id="bf-guests"
                  name="guests"
                  type="number"
                  inputMode="numeric"
                  min="1"
                  max={stay.maxGuests}
                  step="1"
                  data-testid="booking-guests"
                  value={form.guests}
                  aria-invalid={errors.some((e) => e.field === 'guests')}
                  onChange={(e) => setField('guests', e.target.value)}
                />
                <p className="bfield__hint">Up to {stay.maxGuests} in {stay.name}</p>
              </div>

              <div className="bfield">
                <label htmlFor="bf-name">Full name</label>
                <input
                  id="bf-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  data-testid="booking-name"
                  value={form.name}
                  placeholder="Lina Biner"
                  aria-invalid={errors.some((e) => e.field === 'name')}
                  onChange={(e) => setField('name', e.target.value)}
                />
              </div>

              <div className="bfield bfield--full">
                <label htmlFor="bf-email">Email</label>
                <input
                  id="bf-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  data-testid="booking-email"
                  value={form.email}
                  placeholder="name@example.ch"
                  aria-invalid={errors.some((e) => e.field === 'email')}
                  onChange={(e) => setField('email', e.target.value)}
                />
              </div>

              <div className="bfield bfield--full">
                <label htmlFor="bf-project">Project reference <span className="bfield__opt">optional</span></label>
                <input
                  id="bf-project"
                  name="project"
                  type="text"
                  data-testid="booking-project"
                  value={form.project}
                  placeholder="e.g. Chalet Bianca — Findel"
                  onChange={(e) => setField('project', e.target.value)}
                />
              </div>

              <div className="bfield bfield--full">
                <label htmlFor="bf-notes">Notes for the lodge <span className="bfield__opt">optional</span></label>
                <textarea
                  id="bf-notes"
                  name="notes"
                  rows="2"
                  data-testid="booking-notes"
                  value={form.notes}
                  placeholder="Arrival train, dietary needs, altitude questions…"
                  onChange={(e) => setField('notes', e.target.value)}
                />
              </div>
            </div>

            <label className="bcheck">
              <input
                type="checkbox"
                name="terms"
                data-testid="booking-terms"
                checked={form.terms}
                aria-invalid={errors.some((e) => e.field === 'terms')}
                onChange={(e) => setField('terms', e.target.checked)}
              />
              <span>
                I have read the altitude and access note — {stay.name} sits at {stay.altitude}, is reached on foot
                or by e-vehicle, and the air carries roughly a quarter less oxygen than at sea level.
              </span>
            </label>

            <div className="bform__actions">
              <button type="submit" className="btn btn--crimson" data-testid="booking-submit">
                <CalendarIcon size={15} /> Hold these dates
              </button>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => onClose()} data-testid="booking-cancel">
                Cancel
              </button>
              <p className="bform__fine">Demo template — nothing is charged or sent.</p>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}

export default function BookingsView() {
  const [open, setOpen] = useState(false);
  const [initialStay, setInitialStay] = useState('ice-loft');
  const [prefillProject, setPrefillProject] = useState('');
  const autoOpened = useRef(false);

  const applyQuery = useCallback(() => {
    const q = parseHashQuery();
    if (q.enquire) {
      const p = PROJECTS.find((x) => x.slug === q.enquire);
      if (p) {
        setPrefillProject(`${p.title} — ${p.place}`);
        if (!autoOpened.current) {
          autoOpened.current = true;
          setInitialStay('ice-loft');
          window.setTimeout(() => setOpen(true), 320);
        }
      }
    }
  }, []);

  useEffect(() => {
    applyQuery();
    window.addEventListener('hashchange', applyQuery);
    return () => window.removeEventListener('hashchange', applyQuery);
  }, [applyQuery]);

  const openDialog = (stayId = 'ice-loft') => {
    setInitialStay(stayId);
    const q = parseHashQuery();
    if (!q.enquire) setPrefillProject('');
    setOpen(true);
  };

  return (
    <div className="bookings-view" data-testid="bookings-view">
      <header className="page-head page-head--bookings">
        <div className="wrap">
          <p className="kicker"><span>04</span> Stay &amp; commission</p>
          <h1 className="page-title">Sleep above<br />the snowline.</h1>
          <p className="page-lede">
            Three places to stay on the mountain — the Ice Loft at 2,410 m, the Trift Hut on the high traverse
            and the Observatory Quarters beside the dome. Pick a winter window and hold your dates on the
            booking sheet.
          </p>
          <div className="page-head__actions">
            <button type="button" className="btn btn--crimson" onClick={() => openDialog('ice-loft')} data-testid="open-booking">
              <CalendarIcon size={15} /> Open booking sheet
            </button>
            <a className="btn btn--ghost" href="#faq">Read the house notes <ArrowUpRight size={14} /></a>
          </div>
          <dl className="page-stats">
            <div><dt>Places</dt><dd>3</dd></div>
            <div><dt>Altitude</dt><dd>2,410–3,089 m</dd></div>
            <div><dt>Season</dt><dd>1 Nov – 30 Apr</dd></div>
            <div><dt>From</dt><dd>CHF 190</dd></div>
          </dl>
        </div>
      </header>

      <section className="stays" aria-label="Where to stay">
        <div className="wrap">
          <div className="stays__grid">
            {STAYS.map((s, i) => (
              <article className="staycard reveal" key={s.id} data-testid={`stay-${s.id}`}>
                <div className="staycard__top">
                  <span className="staycard__no">0{i + 1}</span>
                  <SnowIcon size={18} />
                </div>
                <p className="staycard__alt">{s.altitude}</p>
                <h2 className="staycard__name">{s.name}</h2>
                <p className="staycard__note">{s.note}</p>
                <dl className="staycard__meta">
                  <div><dt>Sleeps</dt><dd>{s.beds} · up to {s.maxGuests}</dd></div>
                  <div><dt>Rate</dt><dd>{s.rate}</dd></div>
                </dl>
                <button type="button" className="btn btn--ghost btn--sm" onClick={() => openDialog(s.id)} data-testid={`reserve-${s.id}`}>
                  <CalendarIcon size={14} /> Reserve {s.name}
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="stayband" aria-label="The lodge at night">
        <div className="wrap">
          <figure className="stayband__fig reveal">
            <img
              src={photo('x-cabin-night', 1400)}
              alt="A snow-covered timber cabin glowing warmly at night under a clear winter sky."
              width="1400"
              height="1050"
              loading="lazy"
            />
            <figcaption>
              <span className="stayband__capk">THE ICE LOFT · 2,410 M · WINKELMATTEN</span>
              <span className="stayband__capd">Larch, stone and a wood stove — nine minutes above the funicular, facing the Matterhorn.</span>
            </figcaption>
          </figure>

          <ol className="steps" data-testid="steps">
            <li className="reveal"><span>01</span><h3>Choose a winter window</h3><p>1 November to 30 April, up to 14 nights. The booking sheet checks the season, the dates and the beds before it will hold anything.</p></li>
            <li className="reveal"><span>02</span><h3>Hold the dates</h3><p>You get a provisional reference straight away (ZI-26-XXXX). In this template demo nothing is charged or sent.</p></li>
            <li className="reveal"><span>03</span><h3>Travel up</h3><p>Car-free Zermatt: train from Visp or Brig, shuttle from Täsch, funicular to Winkelmatten, then 400 m on foot.</p></li>
            <li className="reveal"><span>04</span><h3>Settle in at altitude</h3><p>Take the first afternoon slowly, drink more water than you think, and watch the 05:40 light hit the Matterhorn.</p></li>
          </ol>
        </div>
      </section>

      <section className="faq section section--ice" id="faq" data-testid="faq">
        <div className="wrap">
          <header className="sec-head sec-head--split">
            <div>
              <p className="kicker kicker--dark"><span>05</span> House notes</p>
              <h2 className="sec-title">Questions before you pack.</h2>
            </div>
            <p className="sec-lede sec-lede--dark">
              Six things guests and clients ask most about staying and building at 2,400 m and above.
            </p>
          </header>
          <div className="faq__list">
            {FAQ.map((f, i) => (
              <details className="faqitem" key={i} data-testid={`faq-${i}`}>
                <summary>
                  <span className="faqitem__no">0{i + 1}</span>
                  <span className="faqitem__q">{f.q}</span>
                  <span className="faqitem__plus" aria-hidden="true">+</span>
                </summary>
                <p className="faqitem__a">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="faq__cta">
            <p><MountainIcon size={16} /> Ready when the snow is — the booking sheet takes about a minute.</p>
            <button type="button" className="btn btn--crimson btn--sm" onClick={() => openDialog('ice-loft')} data-testid="open-booking-2">
              <CalendarIcon size={14} /> Open booking sheet
            </button>
          </div>
        </div>
      </section>

      <BookingDialog
        open={open}
        onClose={() => setOpen(false)}
        prefillProject={prefillProject}
        initialStay={initialStay}
      />
    </div>
  );
}
