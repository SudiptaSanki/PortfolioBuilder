import { useCallback, useEffect, useRef } from 'react';

export const VIDEO_SRC =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260826_041744_63efcd78-bf7d-4039-99e2-2461e8a61903.mp4';

/** How much of the clip a full-width mouse swipe covers (0.8 = 80% of the duration). */
export const SENSITIVITY = 0.8;

/**
 * Full-screen background video scrubbed by horizontal mouse movement.
 * The clip never autoplays: window `mousemove` deltas translate into a target
 * playhead position, and seeks are serialised through the `seeked` event so
 * fast pointer movement cannot flood the decoder.
 */
export default function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const prevXRef = useRef<number | null>(null);
  const targetTimeRef = useRef(0);
  const isSeekingRef = useRef(false);
  const pendingSeekRef = useRef(false);

  /** Seek to the latest target time, or queue one seek if another is in flight. */
  const flushSeek = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    const duration = video.duration;
    if (!Number.isFinite(duration) || duration <= 0) return;

    const clamped = Math.min(Math.max(targetTimeRef.current, 0), duration);
    targetTimeRef.current = clamped;

    if (isSeekingRef.current) {
      pendingSeekRef.current = true;
      return;
    }
    if (Math.abs(video.currentTime - clamped) < 0.0005) return;

    isSeekingRef.current = true;
    video.currentTime = clamped;
  }, []);

  // Mirror the muted state onto the DOM attribute as well as the property.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute('muted', '');
  }, []);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const video = videoRef.current;
      if (!video) return;

      const duration = video.duration;
      if (!Number.isFinite(duration) || duration <= 0) return;

      const currentX = event.clientX;
      const prevX = prevXRef.current;
      prevXRef.current = currentX;
      if (prevX === null) return; // first sample only seeds the cursor

      const delta = currentX - prevX;
      if (delta === 0) return;

      const timeOffset = (delta / window.innerWidth) * SENSITIVITY * duration;
      targetTimeRef.current = Math.min(Math.max(targetTimeRef.current + timeOffset, 0), duration);
      flushSeek();
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [flushSeek]);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video) return;

    // React sets `muted` as a DOM property; mirror it as the attribute too so
    // autoplay policies (if the video is ever started in JS) always allow it.
    video.muted = true;
    video.defaultMuted = true;

    if (Number.isFinite(video.duration) && video.duration > 0) {
      targetTimeRef.current = Math.min(Math.max(targetTimeRef.current, 0), video.duration);
      flushSeek();
    }
  };

  const handleSeeked = () => {
    isSeekingRef.current = false;
    if (pendingSeekRef.current) {
      pendingSeekRef.current = false;
      flushSeek();
    }
  };

  return (
    <video
      ref={videoRef}
      className="fixed inset-0 z-0 h-full w-full object-cover"
      style={{ objectPosition: '70% center', backgroundColor: '#000' }}
      src={VIDEO_SRC}
      muted
      playsInline
      preload="auto"
      onLoadedMetadata={handleLoadedMetadata}
      onSeeked={handleSeeked}
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
