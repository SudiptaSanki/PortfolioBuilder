import { useRef, useState } from 'react';
import ApertureModal from './ApertureModal.jsx';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EMPTY = { name: '', email: '', message: '' };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please tell us your name.';
  else if (values.name.trim().length < 2) errors.name = 'A name needs at least 2 characters.';
  if (!values.email.trim()) errors.email = 'An email address is required.';
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Enter a valid email, like name@studio.com.';
  if (!values.message.trim()) errors.message = 'Tell us a little about the project.';
  else if (values.message.trim().length < 10) errors.message = 'A few more words, please (at least 10 characters).';
  return errors;
}

export default function ContactModal({ onClose }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [sentName, setSentName] = useState('');
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const setField = (field) => (e) => {
    const v = e.target.value;
    setValues((prev) => ({ ...prev, [field]: v }));
    if (errors[field]) {
      const nextErrors = { ...errors, [field]: validate({ ...values, [field]: v })[field] };
      if (!nextErrors[field]) delete nextErrors[field];
      setErrors(nextErrors);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    const keys = Object.keys(errs);
    if (keys.length) {
      const first = keys[0];
      const ref = first === 'name' ? nameRef : first === 'email' ? emailRef : messageRef;
      if (ref.current) ref.current.focus();
      return;
    }
    setSentName(values.name.trim().split(/\s+/)[0]);
    setSent(true);
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setSent(false);
    setSentName('');
  };

  return (
    <ApertureModal
      kicker="CONTACT — APERTURE 02"
      titleId="contact-title"
      testid="contact-modal"
      closeTestid="contact-close"
      onClose={onClose}
    >
      <h2 className="ap-title" id="contact-title">
        Start a <em>conversation</em>
      </h2>

      {sent ? (
        <div className="contact-success" role="status" data-testid="contact-success">
          <span className="contact-success__mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
              <path d="M4.5 12.5 9.5 17.5 19.5 6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <h3>Inquiry received.</h3>
          <p>
            Thank you, {sentName}. We read everything ourselves and reply within two working days — usually sooner.
          </p>
          <button type="button" className="ap-btn ap-btn--ghost" data-testid="contact-again" onClick={reset}>
            SEND ANOTHER
          </button>
        </div>
      ) : (
        <>
          <p className="ap-lede">
            Tell us what you are making. Every inquiry reaches a person, not a queue.
          </p>
          <form className="contact-form" data-testid="contact-form" noValidate onSubmit={onSubmit}>
            <div className={`field${errors.name ? ' has-err' : ''}`}>
              <label htmlFor="c-name">NAME</label>
              <input
                id="c-name"
                ref={nameRef}
                data-testid="contact-name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={values.name}
                onChange={setField('name')}
                aria-invalid={errors.name ? 'true' : 'false'}
                aria-describedby={errors.name ? 'err-name' : undefined}
              />
              {errors.name && (
                <p className="field__err" id="err-name" role="alert" data-testid="err-name">
                  {errors.name}
                </p>
              )}
            </div>

            <div className={`field${errors.email ? ' has-err' : ''}`}>
              <label htmlFor="c-email">EMAIL</label>
              <input
                id="c-email"
                ref={emailRef}
                data-testid="contact-email"
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder="name@studio.com"
                value={values.email}
                onChange={setField('email')}
                aria-invalid={errors.email ? 'true' : 'false'}
                aria-describedby={errors.email ? 'err-email' : undefined}
              />
              {errors.email && (
                <p className="field__err" id="err-email" role="alert" data-testid="err-email">
                  {errors.email}
                </p>
              )}
            </div>

            <div className={`field${errors.message ? ' has-err' : ''}`}>
              <label htmlFor="c-message">PROJECT / MESSAGE</label>
              <textarea
                id="c-message"
                ref={messageRef}
                data-testid="contact-message"
                rows={4}
                placeholder="A new identity, a building, a film — a sentence or two is enough."
                value={values.message}
                onChange={setField('message')}
                aria-invalid={errors.message ? 'true' : 'false'}
                aria-describedby={errors.message ? 'err-message' : undefined}
              />
              {errors.message && (
                <p className="field__err" id="err-message" role="alert" data-testid="err-message">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="field__submit">
              <button type="submit" className="ap-btn ap-btn--solid" data-testid="contact-submit">
                <span>SEND INQUIRY</span>
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
                  <path
                    d="M7 17 17 7M8.5 7H17v8.5"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <p className="field__note">No newsletters. No CRM. Just an email back.</p>
            </div>
            <p className="sr-live" role="status" aria-live="polite" data-testid="contact-status">
              {Object.keys(errors).length ? `Please check ${Object.keys(errors).length} field${Object.keys(errors).length > 1 ? 's' : ''}.` : ''}
            </p>
          </form>
        </>
      )}
    </ApertureModal>
  );
}
