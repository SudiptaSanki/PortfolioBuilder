import { useEffect, useRef, useState } from 'react';
import useSheet from '../hooks/useSheet.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FIELD_ORDER = ['name', 'email', 'focus', 'consent'];
const FORMAT_LABEL = {
  'founder-advisory': '1:1 Founder Advisory',
  'board-prep': 'Board Prep',
  'leadership-offsites': 'Leadership Offsite',
  unsure: 'Not sure yet'
};

function freshValues(fmt) {
  return {
    name: '',
    email: '',
    role: '',
    format: FORMAT_LABEL[fmt] ? fmt : 'unsure',
    focus: '',
    consent: false
  };
}

function validateField(name, values) {
  switch (name) {
    case 'name':
      return values.name.trim().length >= 2 ? '' : 'Please tell me your name.';
    case 'email': {
      const v = values.email.trim();
      if (!v) return 'An email address lets me reply.';
      return EMAIL_RE.test(v) ? '' : 'That email does not look right. Please check it.';
    }
    case 'focus':
      return values.focus.trim().length >= 20
        ? ''
        : 'A sentence or two helps me prepare — at least 20 characters.';
    case 'consent':
      return values.consent ? '' : 'Please tick the box so I know I can reply by email.';
    default:
      return '';
  }
}

export default function ConsultDialog({ open, initialFormat, onClose }) {
  const ref = useRef(null);
  const wasOpen = useRef(false);
  const [values, setValues] = useState(() => freshValues(initialFormat));
  const [errors, setErrors] = useState({});
  const [confirmed, setConfirmed] = useState(false);
  const handlers = useSheet(ref, open, onClose);

  useEffect(() => {
    if (open && !wasOpen.current) {
      setValues(freshValues(initialFormat));
      setErrors({});
      setConfirmed(false);
    }
    wasOpen.current = open;
  }, [open, initialFormat]);

  const setField = (name, value) => {
    setValues((prev) => {
      const next = { ...prev, [name]: value };
      setErrors((prevErr) => {
        if (!prevErr[name]) return prevErr;
        const msg = validateField(name, next);
        const copy = { ...prevErr };
        if (msg) copy[name] = msg;
        else delete copy[name];
        return copy;
      });
      return next;
    });
  };

  const blurField = (name) => {
    const value = values[name];
    if (name === 'consent' || String(value).trim().length > 0) {
      const msg = validateField(name, values);
      setErrors((prev) => {
        const copy = { ...prev };
        if (msg) copy[name] = msg;
        else delete copy[name];
        return copy;
      });
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    FIELD_ORDER.forEach((name) => {
      const msg = validateField(name, values);
      if (msg) nextErrors[name] = msg;
    });
    setErrors(nextErrors);
    const first = FIELD_ORDER.find((name) => nextErrors[name]);
    if (first) {
      const el = ref.current && ref.current.querySelector(`[name="${first}"]`);
      if (el) el.focus();
      return;
    }
    setConfirmed(true);
  };

  const firstName = values.name.trim().split(/\s+/)[0];

  return (
    <dialog
      ref={ref}
      id="consult-dialog"
      className="sheet sheet--consult"
      aria-labelledby="consult-title"
      data-consult-dialog
      {...handlers}
    >
      <div className="sheet__inner">
        <div className="sheet__bar">
          <span className="sheet__eyebrow">Private consultation</span>
          <button type="button" className="sheet__close" onClick={onClose} data-sheet-close>
            Close <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="sheet__body">
          {confirmed ? (
            <div className="confirm" data-confirm role="status" aria-live="polite">
              <span className="confirm__script" aria-hidden="true">
                Thank you{firstName ? `, ${firstName}` : ''}.
              </span>
              <h2 className="confirm__title" id="consult-title">
                Your note is on its way to Camila.
              </h2>
              <p className="confirm__copy">
                She reads every message herself and replies within two business days. If something is
                urgent, write to <a href="mailto:hello@camilareyes.co">hello@camilareyes.co</a> with
                “urgent” in the subject.
              </p>
              <p className="confirm__meta">
                Format noted: <strong>{FORMAT_LABEL[values.format] || 'Not sure yet'}</strong>
              </p>
              <div className="sheet__cta">
                <button type="button" className="btn btn--solid" onClick={onClose} data-confirm-close>
                  Close
                </button>
              </div>
            </div>
          ) : (
            <>
              <h2 className="sheet__title" id="consult-title">
                Tell me where you are.
              </h2>
              <p className="sheet__lede sheet__lede--tight">
                A first conversation is forty-five minutes and has no fee. Share as much or as little as
                you like — a few lines are enough to begin.
              </p>

              <form className="consult-form" onSubmit={onSubmit} noValidate data-consult-form>
                <div className="field-row">
                  <div className="field" data-field="name">
                    <label htmlFor="consult-name">Name</label>
                    <input
                      id="consult-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      value={values.name}
                      onChange={(e) => setField('name', e.target.value)}
                      onBlur={() => blurField('name')}
                      aria-required="true"
                      aria-invalid={errors.name ? 'true' : 'false'}
                      aria-describedby={errors.name ? 'err-name' : undefined}
                    />
                    {errors.name && (
                      <p className="field__error" id="err-name" role="alert" data-error="name">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="field" data-field="email">
                    <label htmlFor="consult-email">Email</label>
                    <input
                      id="consult-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={values.email}
                      onChange={(e) => setField('email', e.target.value)}
                      onBlur={() => blurField('email')}
                      aria-required="true"
                      aria-invalid={errors.email ? 'true' : 'false'}
                      aria-describedby={errors.email ? 'err-email' : undefined}
                    />
                    {errors.email && (
                      <p className="field__error" id="err-email" role="alert" data-error="email">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="field-row">
                  <div className="field" data-field="role">
                    <label htmlFor="consult-role">Role &amp; company (optional)</label>
                    <input
                      id="consult-role"
                      name="role"
                      type="text"
                      autoComplete="organization"
                      placeholder="e.g. Founder & CEO, Halden Studio"
                      value={values.role}
                      onChange={(e) => setField('role', e.target.value)}
                    />
                  </div>

                  <div className="field" data-field="format">
                    <label htmlFor="consult-format">Which format fits?</label>
                    <select
                      id="consult-format"
                      name="format"
                      value={values.format}
                      onChange={(e) => setField('format', e.target.value)}
                    >
                      <option value="unsure">Not sure yet</option>
                      <option value="founder-advisory">1:1 Founder Advisory</option>
                      <option value="board-prep">Board Prep</option>
                      <option value="leadership-offsites">Leadership Offsite</option>
                    </select>
                  </div>
                </div>

                <div className="field" data-field="focus">
                  <label htmlFor="consult-focus">What are you navigating?</label>
                  <textarea
                    id="consult-focus"
                    name="focus"
                    rows="4"
                    placeholder="The decision, the room, or the season you are in — in your own words."
                    value={values.focus}
                    onChange={(e) => setField('focus', e.target.value)}
                    onBlur={() => blurField('focus')}
                    aria-required="true"
                    aria-invalid={errors.focus ? 'true' : 'false'}
                    aria-describedby={errors.focus ? 'err-focus' : undefined}
                  />
                  {errors.focus && (
                    <p className="field__error" id="err-focus" role="alert" data-error="focus">
                      {errors.focus}
                    </p>
                  )}
                </div>

                <div className="field field--check" data-field="consent">
                  <label className="check" htmlFor="consult-consent">
                    <input
                      id="consult-consent"
                      name="consent"
                      type="checkbox"
                      checked={values.consent}
                      onChange={(e) => setField('consent', e.target.checked)}
                      onBlur={() => blurField('consent')}
                      aria-required="true"
                      aria-invalid={errors.consent ? 'true' : 'false'}
                      aria-describedby={errors.consent ? 'err-consent' : undefined}
                    />
                    <span>I’m happy for Camila to reply to this note by email.</span>
                  </label>
                  {errors.consent && (
                    <p className="field__error" id="err-consent" role="alert" data-error="consent">
                      {errors.consent}
                    </p>
                  )}
                </div>

                <div className="consult-form__foot">
                  <button type="submit" className="btn btn--solid" data-consult-submit>
                    Send my note
                    <span aria-hidden="true">→</span>
                  </button>
                  <p className="consult-form__note">
                    Your note goes straight to Camila. Nothing is shared or added to a list.
                  </p>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
