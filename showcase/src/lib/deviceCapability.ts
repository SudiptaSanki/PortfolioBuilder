export type PreviewTier = 'high' | 'balanced' | 'light' | 'eco';

export interface DeviceSignals {
  viewportWidth: number;
  hardwareConcurrency?: number;
  deviceMemory?: number;
  saveData?: boolean;
  effectiveType?: string;
  reducedData?: boolean;
}

export interface DevicePreviewProfile {
  tier: PreviewTier;
  label: string;
  summary: string;
  autoEnable: boolean;
  maxConcurrent: number;
  maxCached: number;
  maxHeavy3d: number;
  stepDelayMs: number;
  initialBatchSize: number;
  allow3dAuto: boolean;
}

export const SSR_DEFAULT_PREVIEW_PROFILE: DevicePreviewProfile = {
  tier: 'balanced',
  label: 'Balanced',
  summary: '2 concurrent · 15 cached',
  autoEnable: true,
  maxConcurrent: 2,
  maxCached: 15,
  maxHeavy3d: 2,
  stepDelayMs: 130,
  initialBatchSize: 18,
  allow3dAuto: true,
};

export function computePreviewProfile(signals: DeviceSignals): DevicePreviewProfile {
  const viewportWidth = signals.viewportWidth;
  const cores = signals.hardwareConcurrency ?? 4;
  const memory = signals.deviceMemory ?? (viewportWidth < 768 ? 4 : 8);
  const effectiveType = (signals.effectiveType || '').toLowerCase();

  if (
    signals.saveData ||
    signals.reducedData ||
    effectiveType === 'slow-2g' ||
    effectiveType === '2g'
  ) {
    return {
      tier: 'eco',
      label: 'Data saver',
      summary: '1 at a time · 4 cached',
      autoEnable: true,
      maxConcurrent: 1,
      maxCached: 4,
      maxHeavy3d: 0,
      stepDelayMs: 420,
      initialBatchSize: 12,
      allow3dAuto: false,
    };
  }

  if (viewportWidth < 768 || cores <= 2 || memory <= 2 || effectiveType === '3g') {
    return {
      tier: 'light',
      label: 'Mobile',
      summary: '1 at a time · 6 cached',
      autoEnable: true,
      maxConcurrent: 1,
      maxCached: 6,
      maxHeavy3d: 1,
      stepDelayMs: 240,
      initialBatchSize: 12,
      allow3dAuto: true,
    };
  }

  if (viewportWidth < 1200 || cores <= 4 || memory <= 4) {
    return { ...SSR_DEFAULT_PREVIEW_PROFILE };
  }

  return {
    tier: 'high',
    label: 'Desktop',
    summary: '3 concurrent · 24 cached',
    autoEnable: true,
    maxConcurrent: 3,
    maxCached: 24,
    maxHeavy3d: 4,
    stepDelayMs: 75,
    initialBatchSize: 24,
    allow3dAuto: true,
  };
}

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

export function detectDevicePreviewProfile(): DevicePreviewProfile {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return { ...SSR_DEFAULT_PREVIEW_PROFILE };
  }

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: NetworkInformationLike;
  };
  const reducedData =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-data: reduce)').matches
      : false;

  return computePreviewProfile({
    viewportWidth: window.innerWidth || 1280,
    hardwareConcurrency: nav.hardwareConcurrency,
    deviceMemory: nav.deviceMemory,
    saveData: nav.connection?.saveData,
    effectiveType: nav.connection?.effectiveType,
    reducedData,
  });
}
