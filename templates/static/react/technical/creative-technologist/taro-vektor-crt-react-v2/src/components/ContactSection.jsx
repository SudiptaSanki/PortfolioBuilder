import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { CONTACT, PROFILE } from '../data/content.js';
import Reveal from './Reveal.jsx';

async function copyText(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (err) {
    /* fall through to the legacy path */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    ta.style.top = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch (err) {
    return false;
  }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* Inline contact section: copy the email address directly, or fill in a short brief that is
   turned into a draft in the visitor's own mail app. Nothing is sent from this page. */
export default function ContactSection({ seed }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [prepared, setPrepared] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [status, setStatus] = useState('');
  const emailTimer = useRef(0);
  const briefTimer = useRef(0);
  const statusTimer = useRef(0);

  // A "Commission similar" click in a drawer seeds the message and scrolls here.
  useEffect(() => {
    if (!seed) return;
    setMessage(seed.text || '');
    setErrors({});
    setPrepared(null);
    announce('A starting point has been filled in below.');
  }, [seed]);

  useEffect(() => {
    return () => {
      window.clearTimeout(emailTimer.current);
      window.clearTimeout(briefTimer.current);
      window.clearTimeout(statusTimer.current);
    };
  }, []);

  const announce = (msg) => {
    setStatus('');
    window.clearTimeout(statusTimer.current);
    statusTimer.current = window.setTimeout(() => setStatus(msg), 30);
  };

  const onCopyEmail = async () => {
    const ok = await copyText(PROFILE.email);
    setCopiedEmail(ok);
    announce(ok ? 'Email address copied to clipboard.' : 'Could not copy automatically. Select the address to copy.');
    window.clearTimeout(emailTimer.current);
    emailTimer.current = window.setTimeout(() => setCopiedEmail(false), 1600);
  };

  const onCopyBrief = async () => {
    if (!prepared) return;
    const ok = await copyText(prepared.text);
    setCopiedBrief(ok);
    announce(ok ? 'Brief copied to clipboard.' : 'Could not copy automatically. Select the brief to copy.');
    window.clearTimeout(briefTimer.current);
    briefTimer.current = window.setTimeout(() => setCopiedBrief(false), 1600);
  };

  const updateField = (field, value) => {
    if (field === 'name') setName(value);
    if (field === 'email') setEmail(value);
    if (field === 'message') setMessage(value);
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (prepared) setPrepared(null);
  };

  const validate = () => {
    const next = {};
    if (!name.trim()) next.name = 'Please add your name.';
    if (!EMAIL_RE.test(email.trim())) next.email = 'Please enter a valid email address.';
    if (message.trim().length < 12) next.message = 'Tell me a little more, at least a sentence.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      announce('Please check the highlighted fields.');
      return;
    }
    const subject = `Commission enquiry from ${name.trim()}`;
    const body = `Hi Taro,\n\n${message.trim()}\n\n${name.trim()}\n${email.trim()}`;
    const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const text = `To: ${PROFILE.email}\nSubject: ${subject}\n\n${body}`;
    setPrepared({ mailto, text, subject });
    announce('Brief ready. Nothing has been sent yet.');
  };

  return (
    <section id="contact" className="section section--contact" aria-labelledby="contact-heading">
      <div className="col">
        <Reveal>
          <h2 id="contact-heading">{CONTACT.heading}</h2>
          <p className="lede">{CONTACT.lede}</p>
        </Reveal>

        <div className="contact-grid">
          <Reveal className="contact-direct">
            <p className="contact-label">Email</p>
            <a className="contact-email-link" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
            </a>
            <button
              type="button"
              className="btn btn--ghost btn--icon-end copy-btn"
              data-copy-email
              onClick={onCopyEmail}
            >
              {copiedEmail ? (
                <>
                  <span>Copied</span>
                  <Check size={14} strokeWidth={1.75} aria-hidden="true" />
                </>
              ) : (
                <>
                  <span>Copy email</span>
                  <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
                </>
              )}
            </button>
            <p className="contact-avail">
              <span className="avail-dot" aria-hidden="true" />
              <span>{PROFILE.availability}.</span>
            </p>
            <p className="contact-note">
              Based in Kyoto, with a second desk in Rotterdam. Video calls work in either time zone.
            </p>
          </Reveal>

          <Reveal className="contact-form-wrap" delay={60}>
            <form className="contact-form" data-contact-form noValidate onSubmit={onSubmit}>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    onChange={(e) => updateField('name', e.target.value)}
                  />
                  {errors.name && (
                    <p className="field-error" id="contact-name-error" data-error-for="name">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div className="field">
                  <label htmlFor="contact-email-input">Email</label>
                  <input
                    id="contact-email-input"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={email}
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    onChange={(e) => updateField('email', e.target.value)}
                  />
                  {errors.email && (
                    <p className="field-error" id="contact-email-error" data-error-for="email">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="field">
                <label htmlFor="contact-message">What are you making?</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={message}
                  aria-invalid={errors.message ? 'true' : undefined}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  onChange={(e) => updateField('message', e.target.value)}
                />
                {errors.message && (
                  <p className="field-error" id="contact-message-error" data-error-for="message">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn--solid" data-submit-brief>
                  Prepare brief
                </button>
                <p className="form-note">Nothing is sent from this page. You get a draft in your own mail app.</p>
              </div>
            </form>

            {prepared && (
              <div className="prepared" data-prepared>
                <p className="prepared-head">
                  <Check size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>Brief ready. Nothing has been sent yet.</span>
                </p>
                <pre className="prepared-pre">{prepared.text}</pre>
                <div className="prepared-actions">
                  <a className="btn btn--solid btn--icon-end" href={prepared.mailto} data-mailto>
                    <span>Open in mail app</span>
                    <Mail size={14} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                  <button type="button" className="btn btn--ghost btn--icon-end" data-copy-brief onClick={onCopyBrief}>
                    {copiedBrief ? (
                      <>
                        <span>Copied</span>
                        <Check size={14} strokeWidth={1.75} aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <span>Copy brief</span>
                        <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </Reveal>
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {status}
        </p>
      </div>
    </section>
  );
}
