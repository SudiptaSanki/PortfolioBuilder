import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Opt-in synth pulse (pattern concept adapted read-only from the
 * `opt-in-web-audio-switch` component in the cinematic-3d-shaders pack).
 *
 * No AudioContext exists until the visitor presses "Play pulse". The context is
 * closed on mute and on unmount, so nothing runs or holds audio hardware in the
 * background. The pulse follows the selected tempo and a bass line in A minor.
 */
export default function useAudioPulse(bpm) {
  const [on, setOn] = useState(false);
  const bpmRef = useRef(bpm);
  bpmRef.current = bpm;

  const ctxRef = useRef(null);
  const masterRef = useRef(null);
  const noiseRef = useRef(null);
  const timerRef = useRef(0);
  const runRef = useRef(0);
  const nextBeatRef = useRef(0);
  const beatRef = useRef(0);

  const stateRef = useRef({
    audioOn: false,
    audioState: 'off',
    contextsCreated: 0,
    beatsScheduled: 0,
    bpm: bpm
  });
  stateRef.current.audioOn = on;
  stateRef.current.bpm = bpm;

  const clearTimer = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = 0;
    }
  };

  const buildNoise = (ctx) => {
    const len = Math.floor(ctx.sampleRate * 0.08);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i += 1) data[i] = Math.random() * 2 - 1;
    return buffer;
  };

  const scheduleBeat = (ctx, master, time, index) => {
    const beatSec = 60 / bpmRef.current;
    const runId = runRef.current;

    // Kick: four on the floor, short pitch drop.
    const kick = ctx.createOscillator();
    const kickGain = ctx.createGain();
    kick.type = 'sine';
    kick.frequency.setValueAtTime(148, time);
    kick.frequency.exponentialRampToValueAtTime(46, time + 0.12);
    kickGain.gain.setValueAtTime(0.0001, time);
    kickGain.gain.exponentialRampToValueAtTime(0.62, time + 0.006);
    kickGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.24);
    kick.connect(kickGain).connect(master);
    kick.start(time);
    kick.stop(time + 0.26);

    // Bass: two-bar pattern in A minor, filtered saw.
    const bassNotes = [55, 55, 65.41, 55, 49, 49, 55, 82.41];
    const note = bassNotes[index % bassNotes.length];
    const bass = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const bassGain = ctx.createGain();
    bass.type = 'sawtooth';
    bass.frequency.setValueAtTime(note, time);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, time);
    filter.Q.value = 4;
    bassGain.gain.setValueAtTime(0.0001, time);
    bassGain.gain.exponentialRampToValueAtTime(0.16, time + 0.015);
    bassGain.gain.exponentialRampToValueAtTime(0.0001, time + Math.min(0.42, beatSec * 0.72));
    bass.connect(filter).connect(bassGain).connect(master);
    bass.start(time);
    bass.stop(time + Math.min(0.46, beatSec * 0.8));

    // Off-beat hat: short high-passed noise.
    if (index % 2 === 1 && noiseRef.current) {
      const hat = ctx.createBufferSource();
      hat.buffer = noiseRef.current;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 7600;
      const hatGain = ctx.createGain();
      hatGain.gain.setValueAtTime(0.0001, time);
      hatGain.gain.exponentialRampToValueAtTime(0.045, time + 0.004);
      hatGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.035);
      hat.connect(hp).connect(hatGain).connect(master);
      hat.start(time);
      hat.stop(time + 0.05);
    }

    if (runId === runRef.current) stateRef.current.beatsScheduled += 1;
  };

  const stop = useCallback(() => {
    runRef.current += 1;
    clearTimer();
    const ctx = ctxRef.current;
    const master = masterRef.current;
    ctxRef.current = null;
    masterRef.current = null;
    if (ctx) {
      try {
        if (master && ctx.state === 'running') {
          const now = ctx.currentTime;
          master.gain.cancelScheduledValues(now);
          master.gain.setValueAtTime(master.gain.value || 0.14, now);
          master.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
        }
      } catch (err) {
        /* context may already be closed */
      }
      window.setTimeout(() => {
        try {
          if (ctx.state !== 'closed') ctx.close();
        } catch (err) {
          /* noop */
        }
      }, 90);
    }
    stateRef.current.audioState = 'off';
    setOn(false);
  }, []);

  const start = useCallback(() => {
    if (ctxRef.current) return;
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) {
      stateRef.current.audioState = 'unavailable';
      return;
    }
    let ctx;
    try {
      ctx = new AudioCtor();
    } catch (err) {
      stateRef.current.audioState = 'unavailable';
      return;
    }
    runRef.current += 1;
    const runId = runRef.current;
    stateRef.current.contextsCreated += 1;
    ctxRef.current = ctx;
    noiseRef.current = buildNoise(ctx);

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.16, ctx.currentTime + 0.09);
    master.connect(ctx.destination);
    masterRef.current = master;

    if (ctx.state === 'suspended' && ctx.resume) ctx.resume().catch(() => {});
    stateRef.current.audioState = ctx.state;

    nextBeatRef.current = ctx.currentTime + 0.06;
    beatRef.current = 0;
    timerRef.current = window.setInterval(() => {
      if (runRef.current !== runId || !ctxRef.current) return;
      const activeCtx = ctxRef.current;
      const activeMaster = masterRef.current;
      if (!activeMaster) return;
      const horizon = activeCtx.currentTime + 0.14;
      let guard = 0;
      while (nextBeatRef.current < horizon && guard < 8) {
        scheduleBeat(activeCtx, activeMaster, nextBeatRef.current, beatRef.current);
        nextBeatRef.current += 60 / Math.max(40, bpmRef.current);
        beatRef.current += 1;
        guard += 1;
      }
      stateRef.current.audioState = activeCtx.state;
    }, 25);

    setOn(true);
  }, []);

  const toggle = useCallback(() => {
    if (on) stop();
    else start();
  }, [on, start, stop]);

  useEffect(() => {
    return () => {
      runRef.current += 1;
      clearTimer();
      const ctx = ctxRef.current;
      ctxRef.current = null;
      masterRef.current = null;
      if (ctx) {
        try {
          if (ctx.state !== 'closed') ctx.close();
        } catch (err) {
          /* noop */
        }
      }
    };
  }, []);

  useEffect(() => {
    stateRef.current.audioState = ctxRef.current ? ctxRef.current.state : 'off';
  }, [on, bpm]);

  return { audioOn: on, toggle, audioDebugRef: stateRef };
}
