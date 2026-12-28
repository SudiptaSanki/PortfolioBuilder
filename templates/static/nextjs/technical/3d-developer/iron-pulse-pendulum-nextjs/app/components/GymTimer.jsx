'use client';

import { useEffect, useRef, useState } from 'react';

const DURATIONS = [45, 60, 90];

export default function GymTimer() {
  const [soundOn, setSoundOn] = useState(false);
  const [duration, setDuration] = useState(45);
  const [left, setLeft] = useState(45);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const ctxRef = useRef(null);
  const soundRef = useRef(false);
  const endRef = useRef(0);
  const tickRef = useRef(null);

  useEffect(() => {
    soundRef.current = soundOn;
  }, [soundOn]);

  useEffect(
    () => () => {
      window.clearInterval(tickRef.current);
      const ctx = ctxRef.current;
      ctxRef.current = null;
      try {
        if (ctx) ctx.close();
      } catch (e) {
        /* ignore */
      }
    },
    []
  );

  const ensureCtx = () => {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctxRef.current) {
      try {
        ctxRef.current = new AC();
      } catch (e) {
        return null;
      }
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') {
      try {
        const p = ctx.resume();
        if (p && p.catch) p.catch(() => {});
      } catch (e) {
        /* no output device — nodes still build, nothing plays */
      }
    }
    return ctx;
  };

  const chime = () => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      [660, 880, 1320].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = freq;
        const t = now + i * 0.16;
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.22, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.52);
      });
    } catch (e) {
      /* audio output unavailable — stay silent, never throw */
    }
  };

  const stopTimer = () => {
    window.clearInterval(tickRef.current);
    tickRef.current = null;
    setRunning(false);
  };

  const toggleSound = () => {
    if (soundOn) {
      setSoundOn(false);
      soundRef.current = false;
      const ctx = ctxRef.current;
      ctxRef.current = null;
      try {
        if (ctx) {
          const p = ctx.close();
          if (p && p.catch) p.catch(() => {});
        }
      } catch (e) {
        /* ignore */
      }
    } else {
      ensureCtx();
      setSoundOn(true);
      soundRef.current = true;
    }
  };

  const start = () => {
    stopTimer();
    if (soundOn) ensureCtx();
    setDone(false);
    setLeft(duration);
    setRunning(true);
    endRef.current = performance.now() + duration * 1000;
    tickRef.current = window.setInterval(() => {
      const rem = Math.max(0, Math.ceil((endRef.current - performance.now()) / 1000));
      setLeft(rem);
      if (rem <= 0) {
        window.clearInterval(tickRef.current);
        tickRef.current = null;
        setRunning(false);
        setDone(true);
        if (soundRef.current) chime();
      }
    }, 200);
  };

  const reset = () => {
    stopTimer();
    setLeft(duration);
    setDone(false);
  };

  const pickDuration = (sec) => {
    stopTimer();
    setDuration(sec);
    setLeft(sec);
    setDone(false);
  };

  const testChime = () => {
    const ctx = ctxRef.current || ensureCtx();
    if (!ctx) return;
    if (!soundOn) {
      setSoundOn(true);
      soundRef.current = true;
    }
    chime();
  };

  const mm = String(Math.floor(left / 60)).padStart(2, '0');
  const ss = String(left % 60).padStart(2, '0');

  return (
    <div className="timer" data-testid="gym-timer">
      <div className="timer__head">
        <div>
          <p className="kicker">GYM TIMER</p>
          <h2 className="timer__title">Rest clock.</h2>
        </div>
        <div className="timer__sound">
          <button
            type="button"
            className="tswitch"
            role="switch"
            aria-checked={soundOn}
            onClick={toggleSound}
            data-testid="sound-toggle"
          >
            <span className="tswitch__track" aria-hidden="true">
              <span className="tswitch__knob" />
            </span>
            <span>Chime {soundOn ? 'on' : 'off'}</span>
          </button>
          <button type="button" className="timer__test" onClick={testChime} data-testid="timer-test">
            Test
          </button>
        </div>
      </div>

      <div className="timer__display" data-testid="timer-display" aria-live="off">
        {mm}:{ss}
      </div>

      <div className="timer__controls">
        <div className="seg seg--sm" role="group" aria-label="Timer length">
          {DURATIONS.map((sec) => (
            <button
              key={sec}
              type="button"
              className={`seg__btn${duration === sec ? ' is-on' : ''}`}
              aria-pressed={duration === sec}
              onClick={() => pickDuration(sec)}
              data-testid={`duration-${sec}`}
            >
              {sec}s
            </button>
          ))}
        </div>
        <div className="timer__actions">
          <button type="button" className="btn btn--solid" onClick={start} data-testid="timer-start">
            {running ? 'Restart' : 'Start'}
          </button>
          <button type="button" className="btn btn--ghost" onClick={reset} data-testid="timer-reset">
            Reset
          </button>
        </div>
      </div>

      <p className="timer__status" role="status" aria-live="polite">
        {done ? 'Time. Chime played.' : running ? 'Timer running.' : 'Ready. Sound stays off until you opt in.'}
      </p>
    </div>
  );
}
