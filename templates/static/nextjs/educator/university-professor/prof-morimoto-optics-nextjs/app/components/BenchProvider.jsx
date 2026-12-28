'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { PRISM_DEFAULT_ANGLE, PRISM_HALF_SPAN, computeReadout } from '../lib/opticsMath.js';

const BenchContext = createContext(null);

export function useBench() {
  const ctx = useContext(BenchContext);
  if (!ctx) throw new Error('useBench must be used inside BenchProvider');
  return ctx;
}

const clampAngle = (v) => {
  const n = Number(v);
  if (!Number.isFinite(n)) return PRISM_DEFAULT_ANGLE;
  return Math.min(PRISM_HALF_SPAN[1], Math.max(PRISM_HALF_SPAN[0], Math.round(n * 10) / 10));
};

export default function BenchProvider({ children }) {
  const [wavelength, setWavelengthState] = useState('532');
  const [angle, setAngleState] = useState(PRISM_DEFAULT_ANGLE);
  const [visit, setVisit] = useState({ open: false, mode: 'office' });

  const setWavelength = useCallback((key) => {
    setWavelengthState(String(key));
  }, []);
  const setAngle = useCallback((v) => setAngleState(clampAngle(v)), []);
  const nudgeAngle = useCallback((delta) => setAngleState((a) => clampAngle(a + delta)), []);
  const resetAngle = useCallback(() => setAngleState(PRISM_DEFAULT_ANGLE), []);

  const readout = useMemo(() => computeReadout(wavelength, angle), [wavelength, angle]);

  const openVisit = useCallback((mode = 'office') => setVisit({ open: true, mode }), []);
  const closeVisit = useCallback(() => setVisit((v) => ({ ...v, open: false })), []);

  const value = useMemo(
    () => ({
      wavelength,
      setWavelength,
      angle,
      setAngle,
      nudgeAngle,
      resetAngle,
      readout,
      visit,
      openVisit,
      closeVisit,
    }),
    [wavelength, setWavelength, angle, setAngle, nudgeAngle, resetAngle, readout, visit, openVisit, closeVisit]
  );

  return <BenchContext.Provider value={value}>{children}</BenchContext.Provider>;
}
