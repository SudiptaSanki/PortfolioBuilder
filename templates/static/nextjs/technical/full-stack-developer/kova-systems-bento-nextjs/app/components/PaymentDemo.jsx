'use client';

import { useCallback, useRef, useState } from 'react';
import { ArrowUpRight, Check, ChevronsRight, Nfc, RotateCcw } from 'lucide-react';
import { useReducedMotion } from './useReducedMotion';

const ARM = 0.8;
const THUMB_TRAVEL_GUTTER = 58; // 6px inset + 46px thumb + 6px inset

function formatStamp() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch (_) {
    return 'Just now';
  }
}

function makeRef() {
  const s = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `SET-${s}`;
}

export default function PaymentDemo({ onOpenCase }) {
  const reduced = useReducedMotion();
  const [p, setP] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [sent, setSent] = useState(false);
  const [refId, setRefId] = useState('');
  const [paidAt, setPaidAt] = useState('');
  const [announce, setAnnounce] = useState('');

  const pRef = useRef(0);
  const dragRef = useRef({ active: false, startX: 0, startP: 0, id: null });
  const sliderRef = useRef(null);
  const stageRef = useRef(null);
  const cardRef = useRef(null);

  const armed = p >= ARM;

  const applyP = useCallback((next) => {
    const clamped = Math.round(Math.max(0, Math.min(1, next)) * 10000) / 10000;
    pRef.current = clamped;
    setP(clamped);
  }, []);

  const complete = useCallback(() => {
    if (pRef.current < ARM) return;
    const id = makeRef();
    setRefId(id);
    setPaidAt(formatStamp());
    setSent(true);
    setDragging(false);
    setAnnounce(`Payment sent. $240.00 to Anya Sokolova. Reference ${id}.`);
  }, []);

  const reset = useCallback(() => {
    setSent(false);
    setDragging(false);
    pRef.current = 0;
    setP(0);
    setAnnounce('Payment reset. $240.00 ready to send to Anya Sokolova.');
  }, []);

  const onPointerDown = (e) => {
    if (sent || dragRef.current.active) return;
    if (e.button != null && e.button !== 0) return;
    const rect = sliderRef.current?.getBoundingClientRect();
    if (!rect) return;
    const travel = Math.max(1, rect.width - THUMB_TRAVEL_GUTTER);
    // Clicking anywhere along the track starts the drag from that position,
    // pulling the thumb toward the pointer first.
    const pointerP = Math.max(0, Math.min(1, (e.clientX - rect.left - 29) / travel));
    const startP = pRef.current === 0 && pointerP > 0.12 ? pointerP : pRef.current;
    dragRef.current = { active: true, startX: e.clientX, startP, id: e.pointerId, moved: false };
    applyP(startP);
    setDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (_) {}
  };

  const onPointerMove = (e) => {
    const d = dragRef.current;
    if (!d.active || e.pointerId !== d.id) return;
    const rect = sliderRef.current?.getBoundingClientRect();
    if (!rect) return;
    const travel = Math.max(1, rect.width - THUMB_TRAVEL_GUTTER);
    const next = d.startP + (e.clientX - d.startX) / travel;
    if (Math.abs(e.clientX - d.startX) > 3) d.moved = true;
    applyP(next);
  };

  const endDrag = (e) => {
    const d = dragRef.current;
    if (!d.active) return;
    if (e && e.pointerId != null && e.pointerId !== d.id) return;
    d.active = false;
    try {
      if (e && e.currentTarget?.releasePointerCapture && d.id != null) {
        e.currentTarget.releasePointerCapture(d.id);
      }
    } catch (_) {}
    setDragging(false);
    if (pRef.current >= ARM) complete();
    else applyP(0);
  };

  const onKeyDown = (e) => {
    if (sent) return;
    let next = pRef.current;
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowUp':
        next = Math.min(1, pRef.current + 0.1);
        break;
      case 'ArrowLeft':
      case 'ArrowDown':
        next = Math.max(0, pRef.current - 0.1);
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = 1;
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (pRef.current >= ARM) complete();
        else applyP(ARM);
        return;
      default:
        return;
    }
    e.preventDefault();
    applyP(next);
  };

  // Subtle pointer tilt on the card — fine pointers only, never under reduced motion.
  const tilt = (e) => {
    if (reduced) return;
    const fine = typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const card = cardRef.current;
    const stage = stageRef.current;
    if (!fine || !card || !stage) return;
    const r = stage.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`);
    card.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`);
  };
  const tiltEnd = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty('--ry', '0deg');
    card.style.setProperty('--rx', '0deg');
  };

  const pct = Math.round(p * 100);

  return (
    <article
      className={`bento-card pay${sent ? ' is-sent' : ''}${armed ? ' is-armed' : ''}`}
      id="payment-demo"
      data-testid="payment-demo"
      data-state={sent ? 'sent' : 'idle'}
      aria-labelledby="pay-title"
      tabIndex={-1}
      data-reveal
    >
      <header className="card-head">
        <div className="card-head__text">
          <p className="card-label">Halcyon Pay / Settle</p>
          <h3 className="card-title" id="pay-title">
            Swipe to send
          </h3>
        </div>
        <button
          type="button"
          className="icon-btn"
          onClick={onOpenCase}
          aria-label="Open the Halcyon Pay case study"
          data-testid="pay-case-btn"
        >
          <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </header>

      <div
        className="pay__stage"
        ref={stageRef}
        onPointerMove={tilt}
        onPointerLeave={tiltEnd}
      >
        <div className="pay__halo" aria-hidden="true" />
        <div className="paycard" ref={cardRef} data-testid="paycard">
          <div className="paycard__face">
            <div className="paycard__default" aria-hidden={sent}>
              <div className="paycard__top">
                <span className="paycard__brand">Settle</span>
                <Nfc size={20} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <p className="paycard__num">•••• •••• •••• 4912</p>
              <div className="paycard__bottom">
                <span>Mina Kova</span>
                <span className="mono">09/29</span>
              </div>
            </div>

            <div className="paycard__receipt" aria-hidden={!sent}>
              <span className="paycard__check" aria-hidden="true">
                <Check size={24} strokeWidth={2.4} />
              </span>
              <p className="paycard__amount">$240.00</p>
              <p className="paycard__paid">Paid to Anya Sokolova</p>
              <p className="paycard__date">{paidAt}</p>
            </div>
          </div>
        </div>
      </div>

      {!sent ? (
        <div className="pay__controls">
          <p className="swipe-meta">
            <span>
              Sending <strong>$240.00</strong> to Anya Sokolova
            </span>
            <span className="mono swipe-meta__pct">{pct}%</span>
          </p>
          <div
            ref={sliderRef}
            className={`swipe${armed ? ' is-armed' : ''}${dragging ? ' is-dragging' : ''}`}
            style={{ '--p': p }}
            role="slider"
            tabIndex={0}
            aria-label="Swipe to send $240.00 to Anya Sokolova"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
            aria-valuetext={armed ? 'Release to send' : 'Swipe right to send'}
            data-testid="swipe-slider"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onKeyDown={onKeyDown}
          >
            <span className="swipe__fill" aria-hidden="true" />
            <span className="swipe__hint" aria-hidden="true">
              {armed ? 'Release to send' : 'Swipe to send'}
            </span>
            <span className="swipe__thumb" aria-hidden="true">
              <ChevronsRight size={20} strokeWidth={2.25} />
            </span>
          </div>
        </div>
      ) : (
        <div className="pay__done" data-testid="pay-receipt">
          <p className="pay__done-line">
            <Check size={15} strokeWidth={2.25} aria-hidden="true" />
            <span>Sent in one gesture</span>
            <span className="mono pay__ref">ref {refId}</span>
          </p>
          <button type="button" className="btn btn--ghost btn--sm btn--icon-left" onClick={reset} data-testid="pay-reset">
            <RotateCcw size={15} strokeWidth={1.75} aria-hidden="true" />
            <span>Send another</span>
          </button>
        </div>
      )}

      <p className="sr-only" role="status" aria-live="polite">
        {announce}
      </p>
    </article>
  );
}
