import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * MASTER CINEMATIC TIMELINE CONTROLLER
 * Precise 7-Scene Animation Timeline:
 * Scene 1 (0.0s - 2.6s): Person enters walking on outdoor ground in front of Plots, Villa & High-Rise Apartments
 * Scene 2 (2.6s - 4.2s): Person pauses, organic thought cloud emerges: "Planning to buy a property in Hyderabad... But can I buy a Plot, a Villa, or Gated Flats?"
 * Scene 3 (4.2s - 8.2s): Inside the cloud, thoughts are flowing & cycling through Plot, Villa, Gated Flats (not choosing immediately)
 * Scene 4 (8.2s - 9.6s): Deliberation: "So many choices... Not choosing now — let's explore all options beyond the entrance!"
 * Scene 5 (9.6s - 11.2s): Character walks naturally along stone promenade towards grand natural wood door
 * Scene 6 (11.2s - 12.4s): Waiting for Approval to Open Door (Verification -> Access Approved ✓)
 * Scene 7 (12.4s - 13.5s): Natural wood door swings open in 3D perspective, light pours out, camera flies through, website revealed
 * Total Duration: 13.5 seconds
 */
export const TOTAL_INTRO_DURATION = 13.5; // seconds

export function useMasterTimeline(reducedMotion = false) {
  const [timelineState, setTimelineState] = useState(() => ({
    time: reducedMotion ? TOTAL_INTRO_DURATION : 0,
    progress: reducedMotion ? 1 : 0,
    isComplete: reducedMotion,
    isPlaying: !reducedMotion
  }));

  const startTimeRef = useRef(null);
  const pausedAtRef = useRef(0);
  const rafIdRef = useRef(null);
  const isPlayingRef = useRef(!reducedMotion);

  const tick = useCallback((timestamp) => {
    if (!startTimeRef.current) {
      startTimeRef.current = timestamp;
    }

    const elapsedSeconds = (timestamp - startTimeRef.current) / 1000;
    const currentTime = Math.min(elapsedSeconds, TOTAL_INTRO_DURATION);
    const progress = currentTime / TOTAL_INTRO_DURATION;
    const isComplete = currentTime >= TOTAL_INTRO_DURATION;

    setTimelineState({
      time: currentTime,
      progress,
      isComplete,
      isPlaying: !isComplete
    });

    if (!isComplete && isPlayingRef.current) {
      rafIdRef.current = requestAnimationFrame(tick);
    } else {
      isPlayingRef.current = false;
    }
  }, []);

  const startTimeline = useCallback(() => {
    if (reducedMotion) return;
    isPlayingRef.current = true;
    startTimeRef.current = performance.now() - (pausedAtRef.current * 1000);
    rafIdRef.current = requestAnimationFrame(tick);
  }, [reducedMotion, tick]);

  const pauseTimeline = useCallback(() => {
    isPlayingRef.current = false;
    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current);
    }
    setTimelineState(prev => {
      pausedAtRef.current = prev.time;
      return { ...prev, isPlaying: false };
    });
  }, []);

  const skipIntro = useCallback(() => {
    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current);
    }
    isPlayingRef.current = false;
    setTimelineState({
      time: TOTAL_INTRO_DURATION,
      progress: 1,
      isComplete: true,
      isPlaying: false
    });
  }, []);

  const replayIntro = useCallback(() => {
    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current);
    }
    startTimeRef.current = null;
    pausedAtRef.current = 0;
    isPlayingRef.current = true;
    setTimelineState({
      time: 0,
      progress: 0,
      isComplete: false,
      isPlaying: true
    });
    rafIdRef.current = requestAnimationFrame(tick);
  }, [tick]);

  useEffect(() => {
    if (reducedMotion) {
      setTimelineState({
        time: TOTAL_INTRO_DURATION,
        progress: 1,
        isComplete: true,
        isPlaying: false
      });
      return;
    }

    const timer = setTimeout(() => {
      startTimeline();
    }, 50);

    return () => {
      clearTimeout(timer);
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [reducedMotion, startTimeline]);

  return {
    time: timelineState.time,
    progress: timelineState.progress,
    isComplete: timelineState.isComplete,
    isPlaying: timelineState.isPlaying,
    skipIntro,
    replayIntro,
    pauseTimeline,
    startTimeline
  };
}

/**
 * Parametric Cubic Bezier Evaluator
 */
export function cubicBezier(t, p1x, p1y, p2x, p2y) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;

  let startX = 0;
  let endX = 1;
  let sampleT = t;
  for (let i = 0; i < 8; i++) {
    const currentX = 3 * (1 - sampleT) * (1 - sampleT) * sampleT * p1x +
                     3 * (1 - sampleT) * sampleT * sampleT * p2x +
                     sampleT * sampleT * sampleT;
    if (Math.abs(currentX - t) < 0.001) break;
    if (currentX < t) {
      startX = sampleT;
    } else {
      endX = sampleT;
    }
    sampleT = (startX + endX) / 2;
  }

  const y = 3 * (1 - sampleT) * (1 - sampleT) * sampleT * p1y +
            3 * (1 - sampleT) * sampleT * sampleT * p2y +
            sampleT * sampleT * sampleT;
  return Math.max(0, Math.min(1, y));
}
