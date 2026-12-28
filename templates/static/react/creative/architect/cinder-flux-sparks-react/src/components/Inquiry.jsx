import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';

const STUDIO_EMAIL = 'hello@cinderflux.example';
const TYPES = ['Sculpture', 'Architectural steelwork', 'Kinetic lighting', 'Foundry edition', 'Something else'];
const BUDGETS = ['Under $10k', '$10k to $40k', '$40k to $120k', 'Above $120k', 'Not sure yet'];
const TIMELINES = ['Next 3 months', '3 to 6 months', '6 to 12 months', 'Flexible'];

const EMPTY = { name: '', email: '', type: '', budget: '', timeline: 'Flexible', brief: '' };

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Add your name so we know who we are writing to.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = 'Check the email address. It needs an @ and a domain.';
  if (!values.type) errors.type = 'Choose the kind of work you have in mind.';
  if (!values.budget) errors.budget = 'Choose a budget band, or pick Not sure yet.';
  const b = values.brief.trim();
  if (b.length < 20) errors.brief = 'A couple of sentences helps. At least 20 characters.';
  else if (b.length > 600) errors.brief = 'Keep the brief under 600 characters.';
  return errors;
}

function Field({ id, label, error, optional, children }) {
  return (
    <div className={`field ${error ? 'has-error' : ''}`} data-field={id}>
      <label className="field__label" htmlFor={id}>
        {label}
        {optional ? <span className="field__opt"> optional</span> : null}
      </label>
      {children}
      {error ? (
        <p className="field__err" id={`${id}-err`} data-err={id}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function Inquiry({ presetType, presetTick }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [copied, setCopied] = useState(false);
  const formRef = useRef(null);
  const copyTimer = useRef(0);

  useEffect(() => {
    if (!presetType) return;
    setValues((v) => ({ ...v, type: presetType }));
    setErrors((e) => {
      const next = { ...e };
      delete next.type;
      return next;
    });
    setReceipt(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [presetTick]);

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const set = (k) => (e) => {
    const val = e.target.value;
    setValues((v) => {
      const next = { ...v, [k]: val };
      if (attempted || touched[k]) setErrors(validate(next));
      return next;
    });
  };

  const blur = (k) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate(values));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setAttempted(true);
    const errs = validate(values);
    setErrors(errs);
    const keys = Object.keys(errs);
    if (keys.length) {
      const first = formRef.current && formRef.current.querySelector(`#f-${keys[0]}`);
      if (first && first.focus) first.focus();
      return;
    }
    const id = `CF-26-${String(1000 + Math.floor(Math.random() * 9000))}`;
    setReceipt({ id, ...values, type: values.type, budget: values.budget, timeline: values.timeline });
  };

  const reset = () => {
    setReceipt(null);
    setValues(EMPTY);
    setErrors({});
    setTouched({});
    setAttempted(false);
    setCopied(false);
  };

  const copyEmail = async () => {
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(STUDIO_EMAIL);
        ok = true;
      }
    } catch (err) {
      ok = false;
    }
    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = STUDIO_EMAIL;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (err) {
        ok = false;
      }
    }
    setCopied(ok);
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(false), 1900);
  };

  const err = (k) => (errors[k] && (attempted || touched[k]) ? errors[k] : '');
  const mailtoHref = receipt
    ? `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(`Commission inquiry ${receipt.id}`)}&body=${encodeURIComponent(
        [
          'Hello Cinder & Flux,',
          '',
          'I would like to start a commission.',
          '',
          `Name: ${receipt.name}`,
          `Email: ${receipt.email}`,
          `Project: ${receipt.type}`,
          `Budget: ${receipt.budget}`,
          `Timeline: ${receipt.timeline}`,
          '',
          'Brief:',
          receipt.brief,
          '',
          `Receipt: ${receipt.id}`,
        ].join('\n')
      )}`
    : `mailto:${STUDIO_EMAIL}`;

  return (
    <section id="inquiry" className="section inquiry" aria-labelledby="inquiry-title">
      <div className="wrap inquiry__grid">
        <div className="inquiry__intro reveal">
          <h2 id="inquiry-title" className="sec-title">
            Start a commission
          </h2>
          <p className="sec-lead">
            Tell us what you have in mind: the site, the rough scale, and when it needs to stand. We answer every
            serious inquiry within two working days.
          </p>
          <dl className="inquiry__contact">
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a>
              </dd>
            </div>
            <div>
              <dt>Foundry</dt>
              <dd>214 Ember Row, Portland, Oregon</dd>
            </div>
            <div>
              <dt>Visits</dt>
              <dd>Thursday pours, by appointment</dd>
            </div>
          </dl>
        </div>

        <div className="inquiry__panel reveal" style={{ '--d': '110ms' }}>
          {receipt ? (
            <div className="receipt" role="status" aria-live="polite" data-receipt={receipt.id}>
              <div className="receipt__tick" aria-hidden="true">
                <Check size={20} strokeWidth={2.2} />
              </div>
              <p className="receipt__label">Inquiry received</p>
              <p className="receipt__code" data-receipt-code>
                {receipt.id}
              </p>
              <dl className="receipt__list">
                <div>
                  <dt>Name</dt>
                  <dd>{receipt.name}</dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>{receipt.email}</dd>
                </div>
                <div>
                  <dt>Project</dt>
                  <dd>{receipt.type}</dd>
                </div>
                <div>
                  <dt>Budget</dt>
                  <dd>{receipt.budget}</dd>
                </div>
                <div>
                  <dt>Timeline</dt>
                  <dd>{receipt.timeline}</dd>
                </div>
                <div className="receipt__wide">
                  <dt>Brief</dt>
                  <dd>{receipt.brief}</dd>
                </div>
              </dl>
              <p className="receipt__note">Keep this code for your records. A reply usually lands within two working days.</p>
              <div className="receipt__actions">
                <a className="btn btn--solid" href={mailtoHref} data-mailto>
                  <Mail size={16} strokeWidth={1.9} aria-hidden="true" />
                  Open email draft
                </a>
                <button type="button" className="btn btn--ghost" onClick={copyEmail} data-copy>
                  {copied ? <Check size={16} strokeWidth={2} aria-hidden="true" /> : <Copy size={16} strokeWidth={1.9} aria-hidden="true" />}
                  {copied ? 'Email copied' : 'Copy email'}
                </button>
              </div>
              <button type="button" className="receipt__again" onClick={reset} data-reset>
                Start another inquiry
              </button>
            </div>
          ) : (
            <form className="form" ref={formRef} noValidate onSubmit={onSubmit} aria-label="Commission inquiry" data-form>
              <div className="form__row">
                <Field id="name" label="Name" error={err('name')}>
                  <input
                    id="f-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={set('name')}
                    onBlur={blur('name')}
                    className="input"
                    placeholder="Ada Halvorsen"
                    aria-invalid={err('name') ? 'true' : undefined}
                    aria-describedby={err('name') ? 'name-err' : undefined}
                  />
                </Field>
                <Field id="email" label="Email" error={err('email')}>
                  <input
                    id="f-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={set('email')}
                    onBlur={blur('email')}
                    className="input"
                    placeholder="ada@studio.example"
                    aria-invalid={err('email') ? 'true' : undefined}
                    aria-describedby={err('email') ? 'email-err' : undefined}
                  />
                </Field>
              </div>

              <div className="form__row">
                <Field id="type" label="Project type" error={err('type')}>
                  <select
                    id="f-type"
                    name="type"
                    value={values.type}
                    onChange={set('type')}
                    onBlur={blur('type')}
                    className="input select"
                    aria-invalid={err('type') ? 'true' : undefined}
                    aria-describedby={err('type') ? 'type-err' : undefined}
                  >
                    <option value="">Choose one</option>
                    {TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field id="budget" label="Budget" error={err('budget')}>
                  <select
                    id="f-budget"
                    name="budget"
                    value={values.budget}
                    onChange={set('budget')}
                    onBlur={blur('budget')}
                    className="input select"
                    aria-invalid={err('budget') ? 'true' : undefined}
                    aria-describedby={err('budget') ? 'budget-err' : undefined}
                  >
                    <option value="">Choose a band</option>
                    {BUDGETS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <div className="form__row form__row--one">
                <Field id="timeline" label="Timeline" optional>
                  <select id="f-timeline" name="timeline" value={values.timeline} onChange={set('timeline')} className="input select">
                    {TIMELINES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <Field id="brief" label="Project brief" error={err('brief')}>
                <textarea
                  id="f-brief"
                  name="brief"
                  rows={5}
                  value={values.brief}
                  onChange={set('brief')}
                  onBlur={blur('brief')}
                  className="input textarea"
                  placeholder="A 4 m arch outside a library entrance, weathering steel, ideally standing by next autumn."
                  maxLength={640}
                  aria-invalid={err('brief') ? 'true' : undefined}
                  aria-describedby={err('brief') ? 'brief-err' : undefined}
                />
                <span className="field__count" aria-hidden="true">
                  {values.brief.trim().length} / 600
                </span>
              </Field>

              <div className="form__foot">
                <p className="form__note">No payment now. We reply with questions, a rough range and next steps.</p>
                <button type="submit" className="btn btn--solid form__submit" data-submit>
                  Send inquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
