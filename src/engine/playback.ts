import { createSignal, onCleanup } from "solid-js";
import type { Tactic } from "../schema/tactic";

const DEFAULT_DURATION_MS = 1800;
const DEFAULT_AUTO_ADVANCE_DELAY_MS = 2500;

export type PlaybackSpeed = 0.5 | 1;

export interface PlaybackController {
  phaseIndex: () => number;
  progress: () => number;
  isPlaying: () => boolean;
  autoAdvance: () => boolean;
  speed: () => PlaybackSpeed;
  nextPhase: () => void;
  prevPhase: () => void;
  goToPhase: (index: number) => void;
  togglePlay: () => void;
  toggleAutoAdvance: () => void;
  toggleSpeed: () => void;
}

export function createPlaybackController(tactic: Tactic): PlaybackController {
  const [phaseIndex, setPhaseIndex] = createSignal(0);
  const [progress, setProgress] = createSignal(0);
  const [isPlaying, setIsPlaying] = createSignal(false);
  const [autoAdvance, setAutoAdvance] = createSignal(false);
  const [speed, setSpeed] = createSignal<PlaybackSpeed>(1);

  let rafId: number | null = null;
  let autoTimerId: ReturnType<typeof setTimeout> | null = null;
  let lastTimestamp: number | null = null;

  const cancelRaf = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTimestamp = null;
  };

  const cancelAutoTimer = () => {
    if (autoTimerId !== null) {
      clearTimeout(autoTimerId);
      autoTimerId = null;
    }
  };

  const scheduleAutoAdvance = () => {
    cancelAutoTimer();
    if (!autoAdvance()) return;
    const idx = phaseIndex();
    if (idx >= tactic.phases.length - 1) return;
    const delay =
      tactic.phases[idx].autoAdvanceDelayMs ?? DEFAULT_AUTO_ADVANCE_DELAY_MS;
    autoTimerId = setTimeout(() => {
      autoTimerId = null;
      if (autoAdvance() && phaseIndex() < tactic.phases.length - 1) {
        nextPhase();
      }
    }, delay);
  };

  const tick = (now: number) => {
    if (!isPlaying()) {
      cancelRaf();
      return;
    }
    if (lastTimestamp === null) {
      lastTimestamp = now;
    }
    const dt = Math.max(0, now - lastTimestamp);
    lastTimestamp = now;

    const currentPhase = tactic.phases[phaseIndex()];
    const duration = currentPhase.durationMs ?? DEFAULT_DURATION_MS;
    const nextProgress = progress() + (dt * speed()) / duration;

    if (nextProgress >= 1) {
      setProgress(1);
      setIsPlaying(false);
      cancelRaf();
      scheduleAutoAdvance();
      return;
    }

    setProgress(nextProgress);
    rafId = requestAnimationFrame(tick);
  };

  const startPlayback = () => {
    cancelAutoTimer();
    cancelRaf();
    setIsPlaying(true);
    rafId = requestAnimationFrame(tick);
  };

  const pausePlayback = () => {
    cancelAutoTimer();
    cancelRaf();
    setIsPlaying(false);
  };

  const nextPhase = () => {
    cancelAutoTimer();
    cancelRaf();
    if (phaseIndex() < tactic.phases.length - 1) {
      setPhaseIndex((i) => i + 1);
      setProgress(0);
      startPlayback();
    }
  };

  const prevPhase = () => {
    cancelAutoTimer();
    cancelRaf();
    setIsPlaying(false);
    if (progress() > 0.15) {
      setProgress(0);
      return;
    }
    if (phaseIndex() > 0) {
      setPhaseIndex((i) => i - 1);
      setProgress(0);
    }
  };

  const goToPhase = (index: number) => {
    cancelAutoTimer();
    cancelRaf();
    setIsPlaying(false);
    const clamped = Math.max(0, Math.min(tactic.phases.length - 1, index));
    setPhaseIndex(clamped);
    setProgress(0);
  };

  const togglePlay = () => {
    if (isPlaying()) {
      pausePlayback();
      return;
    }
    if (progress() >= 1) {
      setProgress(0);
    }
    startPlayback();
  };

  const toggleAutoAdvance = () => {
    const next = !autoAdvance();
    setAutoAdvance(next);
    if (!next) {
      cancelAutoTimer();
      return;
    }
    if (!isPlaying()) {
      if (progress() >= 1) {
        scheduleAutoAdvance();
      } else {
        startPlayback();
      }
    }
  };

  const toggleSpeed = () => {
    setSpeed((s) => (s === 1 ? 0.5 : 1));
  };

  onCleanup(() => {
    cancelRaf();
    cancelAutoTimer();
  });

  return {
    phaseIndex,
    progress,
    isPlaying,
    autoAdvance,
    speed,
    nextPhase,
    prevPhase,
    goToPhase,
    togglePlay,
    toggleAutoAdvance,
    toggleSpeed,
  };
}
