import { useEffect, useRef, useState } from 'react';
import { INQUIRY_TYPES, SHOW } from '../data/content.js';
import { useModalDialog } from '../hooks/useModalDialog.js';

const EMPTY = { name: '', email: '', type: '', message: '', link: '' };

function validate(v) {
  const e = {};
  const name = v.name.trim();
  const email = v.email.trim();
  const message = v.message.trim();
  const link = v.link.trim();
  if (name.length < 2) e.name = 'Please write your name, two letters or more.';
  if (!email) e.email = 'An email address is needed so I can reply.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = 'That address looks incomplete. Example: name@studio.com';
  if (!v.type) e.type = 'Pick one so I know what this is about.';
  if (message.length < 20) {
    const left = 20 - message.length;
    e.message = `A little more detail helps. ${left} more character${left === 1 ? '' : 's'} to go.`;
  }
  if (link && !/^https?:\/\/[^\s.]+\.[^\s]{2,}/.test(link)) e.link = 'Full links only, starting with https://';
  return e;
}

export default function Inquiry({ open, onOpen, onClose }) {
  const ref = useModalDialog(open, onClose);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [reference, setReference] = useState('');
  const statusRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    if (!open) {
      setValues(EMPTY);
      setErrors({});
      setTouched({});
      setStatus('idle');
      setReference('');
    }
  }, [open]);

  useEffect(() => {
    if (status === 'sent' && statusRef.current) statusRef.current.focus();
  }, [status]);

  const setField = (key, val) => {
    const next = { ...values, [key]: val };
    setValues(next);
    if (touched[key] || errors[key]) {
      const e = validate(next);
      setErrors((prev) => ({ ...prev, [key]: e[key] }));
    }
  };

  const blurField = (key) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    const e = validate(values);
    setErrors((prev) => ({ ...prev, [key]: e[key] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, type: true, message: true, link: true });
    const order = ['name', 'email', 'type', 'message', 'link'];
    const first = order.find((k) => found[k]);
    if (first && formRef.current) {
      const el = formRef.current.querySelector(`[data-field="${first}"]`);
      if (first === 'type') {
        const radio = formRef.current.querySelector('input[name="inq-type"]');
        radio && radio.focus();
      } else if (el) {
        el.focus();
      }
      return;
    }
    const yy = String(new Date().getFullYear()).slice(2);
    const n = String(Math.floor(1000 + Math.random() * 9000));
    setReference(`AV-${yy}-${n}`);
    setStatus('sent');
  };

  const err = (k) => (errors[k] ? `inq-${k}-err` : undefined);
  const firstWord = values.name.trim().split(/\s+/)[0] || 'friend';

  return (
    <>
      <section className="inquiry" id="inquire" aria-labelledby="inquire-title">
        <div className="shell">
          <div className="inquiry__box" data-reveal>
            <span className="inquiry__corner inquiry__corner--tl" aria-hidden="true" />
            <span className="inquiry__corner inquiry__corner--br" aria-hidden="true" />
            <div className="inquiry__head">
              <span className="sechead__no">04</span>
              <span className="inquiry__script" aria-hidden="true">
                Write in
              </span>
              <h2 className="inquiry__caps" id="inquire-title">
                Guest &amp; Sponsorship
                <br />
                Inquiries
              </h2>
            </div>
            <div className="inquiry__body">
              <p>
                Pitching a guest, or sponsoring a season? Tell me who you are and what you have in
                mind. I read every message myself and reply on Fridays.
              </p>
              <button type="button" className="btn-line" onClick={onOpen} aria-haspopup="dialog">
                <span>Open inquiry form</span>
                <span className="btn-line__arrow" aria-hidden="true">
                  →
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <dialog ref={ref} className="sheet sheet--inquiry" aria-labelledby="inq-title" data-dialog="inquiry">
        <div className="sheet__inner">
          <header className="sheet__bar">
            <span className="sheet__crumb">Guest &amp; Sponsorship Inquiry</span>
            <button type="button" className="sheet__close" onClick={onClose} aria-label="Close inquiry form">
              <span>Close</span>
              <kbd>Esc</kbd>
            </button>
          </header>

          {status === 'idle' ? (
            <form className="inqform" ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className="sheet__scroll">
                <h2 className="inqform__title" id="inq-title">
                  Say hello<span aria-hidden="true">.</span>
                </h2>
                <p className="inqform__lead">
                  Fields marked with an asterisk are required. Keep it short; I will follow up for
                  details.
                </p>

                <div className={`field${errors.name ? ' has-error' : ''}`}>
                  <label className="field__label" htmlFor="inq-name">
                    Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="inq-name"
                    data-field="name"
                    className="field__input"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => setField('name', e.target.value)}
                    onBlur={() => blurField('name')}
                    aria-required="true"
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={err('name')}
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p className="field__err" id="inq-name-err" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className={`field${errors.email ? ' has-error' : ''}`}>
                  <label className="field__label" htmlFor="inq-email">
                    Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="inq-email"
                    data-field="email"
                    className="field__input"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => setField('email', e.target.value)}
                    onBlur={() => blurField('email')}
                    aria-required="true"
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={err('email')}
                    placeholder="you@studio.com"
                  />
                  {errors.email && (
                    <p className="field__err" id="inq-email-err" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <fieldset className={`field field--choices${errors.type ? ' has-error' : ''}`} aria-describedby={err('type')}>
                  <legend className="field__label">
                    What is this about? <span aria-hidden="true">*</span>
                  </legend>
                  <div className="choices">
                    {INQUIRY_TYPES.map((t) => (
                      <label key={t.id} className={`choice${values.type === t.id ? ' is-checked' : ''}`}>
                        <input
                          type="radio"
                          name="inq-type"
                          value={t.id}
                          data-field="type"
                          checked={values.type === t.id}
                          onChange={() => {
                            setField('type', t.id);
                            setTouched((p) => ({ ...p, type: true }));
                          }}
                          onBlur={() => blurField('type')}
                          aria-invalid={errors.type ? 'true' : 'false'}
                        />
                        <span className="choice__label">{t.label}</span>
                        <span className="choice__hint">{t.hint}</span>
                      </label>
                    ))}
                  </div>
                  {errors.type && (
                    <p className="field__err" id="inq-type-err" role="alert">
                      {errors.type}
                    </p>
                  )}
                </fieldset>

                <div className={`field${errors.message ? ' has-error' : ''}`}>
                  <div className="field__row">
                    <label className="field__label" htmlFor="inq-message">
                      Message <span aria-hidden="true">*</span>
                    </label>
                    <span className="field__count" aria-hidden="true">
                      {values.message.trim().length} / 600
                    </span>
                  </div>
                  <textarea
                    id="inq-message"
                    data-field="message"
                    className="field__input field__input--area"
                    rows={5}
                    maxLength={600}
                    value={values.message}
                    onChange={(e) => setField('message', e.target.value)}
                    onBlur={() => blurField('message')}
                    aria-required="true"
                    aria-invalid={errors.message ? 'true' : 'false'}
                    aria-describedby={err('message')}
                    placeholder="Who would you like to hear, or what kind of partnership do you have in mind?"
                  />
                  {errors.message && (
                    <p className="field__err" id="inq-message-err" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className={`field${errors.link ? ' has-error' : ''}`}>
                  <label className="field__label" htmlFor="inq-link">
                    Link, if there is one <span className="field__opt">optional</span>
                  </label>
                  <input
                    id="inq-link"
                    data-field="link"
                    className="field__input"
                    type="url"
                    value={values.link}
                    onChange={(e) => setField('link', e.target.value)}
                    onBlur={() => blurField('link')}
                    aria-invalid={errors.link ? 'true' : 'false'}
                    aria-describedby={err('link')}
                    placeholder="https://"
                  />
                  {errors.link && (
                    <p className="field__err" id="inq-link-err" role="alert">
                      {errors.link}
                    </p>
                  )}
                </div>
              </div>

              <div className="inqform__foot">
                <p className="inqform__small">
                  Demo form. Nothing leaves this browser tab. Write to{' '}
                  <a href={`mailto:${SHOW.email}`}>{SHOW.email}</a> for a real conversation.
                </p>
                <button type="submit" className="btn-solid">
                  Send inquiry <span aria-hidden="true">→</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="receipt sheet__scroll">
              <span className="receipt__tick" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <path d="M4 12.5 9.5 18 20 6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </span>
              <h2 className="receipt__title" id="inq-title" tabIndex={-1} ref={statusRef}>
                Received, {firstWord}.
              </h2>
              <p className="receipt__ref">
                Reference <span>{reference}</span>
              </p>
              <p className="receipt__body">
                {values.type === 'sponsor'
                  ? 'Sponsorship notes get a reply with the current rate card and listener numbers.'
                  : values.type === 'guest'
                    ? 'Guest pitches get a reply once I have listened to a little of their work.'
                    : 'Your note gets a reply on Friday.'}{' '}
                I answer every message myself.
              </p>
              <dl className="receipt__sum">
                <div>
                  <dt>From</dt>
                  <dd>
                    {values.name.trim()} · {values.email.trim()}
                  </dd>
                </div>
                <div>
                  <dt>About</dt>
                  <dd>{INQUIRY_TYPES.find((t) => t.id === values.type)?.label}</dd>
                </div>
                <div>
                  <dt>Message</dt>
                  <dd>{values.message.trim()}</dd>
                </div>
              </dl>
              <p className="inqform__small">
                Demo form. Nothing was sent and nothing left this tab; this receipt is for layout.
                Write to <a href={`mailto:${SHOW.email}`}>{SHOW.email}</a> to reach Arjun for real.
              </p>
              <button type="button" className="btn-solid" onClick={onClose}>
                Close
              </button>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
