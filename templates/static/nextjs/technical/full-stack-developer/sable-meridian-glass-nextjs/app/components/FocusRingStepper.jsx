'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { STEP_TITLES } from '../lib/data';

export default function FocusRingStepper() {
  const [step, setStep] = useState(0);
  const [cardName, setCardName] = useState('Studio operations');
  const [billing, setBilling] = useState('finance@studio.example');
  const [confirmed, setConfirmed] = useState(false);
  const headingRef = useRef(null);
  const mounted = useRef(false);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    if (headingRef.current) headingRef.current.focus();
  }, [step]);

  const go = (next) => {
    const clamped = Math.min(2, Math.max(0, next));
    if (clamped === step) return;
    setConfirmed(false);
    setStep(clamped);
  };

  const onKeyDown = (event) => {
    const tag = (event.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      go(step + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      go(step - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      go(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      go(2);
    }
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (step < 2) go(step + 1);
    else setConfirmed(true);
  };

  return (
    <div className="step-demo" onKeyDown={onKeyDown}>
      <ol className="step-rail" aria-label="Card setup steps">
        {STEP_TITLES.map((title, index) => (
          <li key={title} className="step-rail-item">
            <button
              type="button"
              className="step-rail-btn"
              aria-current={step === index ? 'step' : undefined}
              data-done={index < step ? 'true' : 'false'}
              onClick={() => go(index)}
            >
              <span className="step-dot" aria-hidden="true">
                {index < step ? <Check size={12} strokeWidth={2.6} /> : null}
              </span>
              <span>{title}</span>
            </button>
          </li>
        ))}
      </ol>

      <form className="step-panel" onSubmit={onSubmit} noValidate>
        {step === 0 ? (
          <div className="step-body">
            <h4 ref={headingRef} tabIndex={-1} className="step-focus-target">
              Name this card
            </h4>
            <p className="step-help">Shown on statements and in the payout list.</p>
            <label className="step-label" htmlFor="step-card-name">
              Card name
            </label>
            <input
              id="step-card-name"
              className="step-input"
              type="text"
              value={cardName}
              onChange={(event) => setCardName(event.target.value)}
              placeholder="Studio operations"
              autoComplete="off"
            />
          </div>
        ) : null}

        {step === 1 ? (
          <div className="step-body">
            <h4 ref={headingRef} tabIndex={-1} className="step-focus-target">
              Where should receipts go?
            </h4>
            <p className="step-help">Limit alerts and monthly receipts use this address.</p>
            <label className="step-label" htmlFor="step-billing-email">
              Billing email
            </label>
            <input
              id="step-billing-email"
              className="step-input"
              type="email"
              value={billing}
              onChange={(event) => setBilling(event.target.value)}
              placeholder="finance@studio.example"
              autoComplete="off"
            />
          </div>
        ) : null}

        {step === 2 ? (
          <div className="step-body">
            <h4 ref={headingRef} tabIndex={-1} className="step-focus-target">
              Check the details
            </h4>
            <dl className="step-review">
              <div>
                <dt>Card name</dt>
                <dd>{cardName.trim() || 'Studio operations'}</dd>
              </div>
              <div>
                <dt>Billing email</dt>
                <dd>{billing.trim() || 'finance@studio.example'}</dd>
              </div>
            </dl>
          </div>
        ) : null}

        <div className="step-actions">
          <button
            type="button"
            className="btn btn-quiet btn-lead"
            onClick={() => go(step - 1)}
            disabled={step === 0}
          >
            <ChevronLeft size={16} strokeWidth={2} aria-hidden="true" />
            <span>Back</span>
          </button>
          <button type="submit" className="btn btn-mint btn-trail">
            <span>{step < 2 ? 'Next' : 'Confirm setup'}</span>
            {step < 2 ? <ChevronRight size={16} strokeWidth={2} aria-hidden="true" /> : null}
          </button>
        </div>

        <p className="step-status mono" role="status" aria-live="polite">
          {confirmed
            ? 'Card setup confirmed.'
            : `Step ${step + 1} of 3: ${STEP_TITLES[step]}`}
        </p>
      </form>
    </div>
  );
}
