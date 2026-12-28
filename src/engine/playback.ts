import { createSignal, onCleanup } from "solid-js";

const DEFAULT_DURATION_MS = 1800;

export interface PlayableSequence {
  phases: readonly { durationMs?: number }[];
}

export interface PlaybackController {
  phaseIndex: () => number;
  progress: () => number;
  isPlaying: () => boolean;
  goToPhase: (index: number) => void;
  restart: () => void;
  togglePlay: () => void;
}

export function createPlaybackController(
  sequence: PlayableSequence
): PlaybackController {
  const [phaseIndex, setPhaseIndex] = createSignal(0);
  const [progress, setProgress] = createSignal(0);
  const [isPlaying, setIsPlaying] = createSignal(false);

  let rafId: number | null = null;
  let lastTimestamp: number | null = null;

  const cancelRaf = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTimestamp = null;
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

    const currentPhase = sequence.phases[phaseIndex()];
    const duration = currentPhase.durationMs ?? DEFAULT_DURATION_MS;
    const nextProgress = progress() + dt / duration;

    if (nextProgress >= 1) {
      setProgress(1);
      setIsPlaying(false);
      cancelRaf();
      return;
    }

    setProgress(nextProgress);
    rafId = requestAnimationFrame(tick);
  };

  const startPlayback = () => {
    cancelRaf();
    setIsPlaying(true);
    rafId = requestAnimationFrame(tick);
  };

  const pausePlayback = () => {
    cancelRaf();
    setIsPlaying(false);
  };

  const restart = () => {
    cancelRaf();
    setIsPlaying(false);
    setPhaseIndex(0);
    setProgress(0);
  };

  const goToPhase = (index: number) => {
    cancelRaf();
    setIsPlaying(false);
    const clamped = Math.max(0, Math.min(sequence.phases.length - 1, index));
    setPhaseIndex(clamped);
    setProgress(0);
  };

  const togglePlay = () => {
    if (isPlaying()) {
      pausePlayback();
      return;
    }
    if (progress() >= 1) {
      if (phaseIndex() < sequence.phases.length - 1) {
        setPhaseIndex((i) => i + 1);
      } else {
        setPhaseIndex(0);
      }
      setProgress(0);
    }
    startPlayback();
  };

  onCleanup(() => {
    cancelRaf();
  });

  return {
    phaseIndex,
    progress,
    isPlaying,
    goToPhase,
    restart,
    togglePlay,
  };
}
