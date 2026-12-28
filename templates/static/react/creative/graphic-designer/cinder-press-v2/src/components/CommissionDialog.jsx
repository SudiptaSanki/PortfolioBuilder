import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Close } from './Icons.jsx';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const COPY = {
  commission: {
    kicker: 'COMMISSION',
    title: 'Commission a press run.',
    line: "Tell us what you're printing — we reply within two press days.",
    label: 'What are we pressing?',
    placeholder: '120 gig posters, two-colour violet on 350 gsm…',
    noteErr: 'A line or two about the job helps us quote.',
    successKicker: 'ENQUIRY RECEIVED',
    successTitle: 'On the press schedule.',
    successLine: 'Proofs land in your inbox within two press days.',
    done: 'Back to the pressroom'
  },
  visit: {
    kicker: 'VISIT',
    title: 'Book a press tour.',
    line: 'Tours run Thursday to Saturday, on the hour — tell us when suits.',
    label: 'When would you like to visit?',
    placeholder: 'Saturday at 11:00, two of us…',
    noteErr: 'Tell us a day and time that suits.',
    successKicker: 'VISIT REQUESTED',
    successTitle: 'We saved you a stool.',
    successLine: 'We will confirm your tour slot within two press days.',
    done: 'Back to the pressroom'
  }
};

function makeRef() {
  const d = new Date();
  const yy = String(d.getFullYear()).slice(2);
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const tail = String(Math.floor(1000 + Math.random() * 9000));
  return `CP-${yy}${mm}-${tail}`;
}

const EMPTY = { name: '', email: '', note: '' };

export default function CommissionDialog({ open, intent = 'commission', onClose }) {
  const dlgRef = useRef(null);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const noteRef = useRef(null);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [refCode, setRefCode] = useState(null);
  const copy = COPY[intent] || COPY.commission;

  useEffect(() => {
    const dlg = dlgRef.current;
    if (!dlg) return undefined;
    if (open && !dlg.open) {
      dlg.showModal();
      window.setTimeout(() => nameRef.current?.focus(), 30);
    } else if (!open && dlg.open) {
      dlg.close();
    }
    if (!open) {
      const t = window.setTimeout(() => {
        setForm(EMPTY);
        setErrors({});
        setRefCode(null);
      }, 220);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [open]);

  const handleCancel = (e) => {
    e.preventDefault();
    onClose();
  };

  const handleBackdrop = (e) => {
    if (e.target === dlgRef.current) onClose();
  };

  const setField = (key) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Please tell us your name.';
    if (!EMAIL_RE.test(form.email.trim())) next.email = "That email doesn't look right.";
    if (form.note.trim().length < 6) next.note = copy.noteErr;
    setErrors(next);
    const firstKey = Object.keys(next)[0];
    if (firstKey) {
      ({ name: nameRef, email: emailRef, note: noteRef })[firstKey].current?.focus();
      return;
    }
    setRefCode(makeRef());
  };

  return (
    <dialog
      ref={dlgRef}
      className="commission-dialog"
      aria-labelledby="commission-title"
      onCancel={handleCancel}
      onClick={handleBackdrop}
      data-testid="commission-dialog"
      data-intent={intent}
    >
      <div className="cd">
        <button
          className="pd__close"
          type="button"
          aria-label="Close dialog"
          onClick={onClose}
          data-testid="commission-close"
        >
          <Close />
        </button>

        {refCode ? (
          <div className="cd__done" data-testid="commission-success">
            <span className="cd__check" aria-hidden="true">
              <Check />
            </span>
            <p className="cd__kicker">{copy.successKicker}</p>
            <h3 className="cd__title" id="commission-title">
              {copy.successTitle}
            </h3>
            <p className="cd__line">
              <em>{copy.successLine}</em>
            </p>
            <p className="cd__ref">
              REF — <strong>{refCode}</strong>
            </p>
            <button className="btn btn--primary btn--block" type="button" onClick={onClose}>
              {copy.done}
            </button>
          </div>
        ) : (
          <form className="cd__form" noValidate onSubmit={handleSubmit}>
            <p className="cd__kicker">{copy.kicker}</p>
            <h3 className="cd__title" id="commission-title">
              {copy.title}
            </h3>
            <p className="cd__line">
              <em>{copy.line}</em>
            </p>

            <div className="cd__fields">
              <div className="field">
                <label htmlFor="cd-name">Name</label>
                <input
                  ref={nameRef}
                  id="cd-name"
                  type="text"
                  value={form.name}
                  onChange={setField('name')}
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'cd-name-err' : undefined}
                  autoComplete="name"
                  data-testid="cd-name"
                />
                {errors.name && (
                  <p className="field__err" id="cd-name-err" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="cd-email">Email</label>
                <input
                  ref={emailRef}
                  id="cd-email"
                  type="email"
                  value={form.email}
                  onChange={setField('email')}
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'cd-email-err' : undefined}
                  autoComplete="email"
                  data-testid="cd-email"
                />
                {errors.email && (
                  <p className="field__err" id="cd-email-err" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="field field--wide">
                <label htmlFor="cd-note">{copy.label}</label>
                <textarea
                  ref={noteRef}
                  id="cd-note"
                  rows={3}
                  value={form.note}
                  onChange={setField('note')}
                  aria-invalid={errors.note ? 'true' : 'false'}
                  aria-describedby={errors.note ? 'cd-note-err' : undefined}
                  placeholder={copy.placeholder}
                  data-testid="cd-note"
                />
                {errors.note && (
                  <p className="field__err" id="cd-note-err" role="alert">
                    {errors.note}
                  </p>
                )}
              </div>
            </div>

            <button className="btn btn--primary btn--block" type="submit" data-testid="commission-submit">
              Send enquiry <ArrowRight />
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
