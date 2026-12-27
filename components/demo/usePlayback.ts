"use client";

import { type RefObject, useCallback, useEffect, useRef, useState } from "react";
import { INITIAL_STEP, LOOP_MS, type StepId, stepAt } from "@/lib/timeline";

/** A looping script: which step shows at a moment, how long a loop is, and the finished state. */
export interface Script<S> {
  stepAt: (ms: number) => S;
  loopMs: number;
  initial: S;
}

const DEMO: Script<StepId> = { stepAt, loopMs: LOOP_MS, initial: INITIAL_STEP };

const VISIBLE_FRACTION = 0.15;

/**
 * Plays a script while the element is at least 15% visible. The server render and reduced motion
 * show the finished run (`initial`); playback starts from the first step. `loops` counts the
 * completed loops, so a caller can vary the next one.
 */
export function usePlayback<S = StepId>(
  ref: RefObject<HTMLElement | null>,
  script: Script<S> = DEMO as unknown as Script<S>,
) {
  const elapsed = useRef(0);
  const [step, setStep] = useState<S>(script.initial);
  const [loops, setLoops] = useState(0);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [preference, setPreference] = useState<boolean | null>(null);
  const playing = (preference ?? !reducedMotion) && visible;

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.intersectionRatio >= VISIBLE_FRACTION),
      {
        threshold: VISIBLE_FRACTION,
      },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);

  useEffect(() => {
    if (!playing) return;
    let previous = performance.now();
    let frame: number;
    const tick = (now: number) => {
      const next = elapsed.current + Math.max(0, Math.min(now - previous, 100));
      if (next >= script.loopMs) setLoops((n) => n + 1);
      elapsed.current = next % script.loopMs;
      previous = now;
      setStep(script.stepAt(elapsed.current));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, script]);

  const play = useCallback(() => setPreference(true), []);
  const pause = useCallback(() => setPreference(false), []);
  const replay = useCallback(() => {
    elapsed.current = 0;
    setStep(script.stepAt(0));
    setPreference(true);
  }, [script]);

  return { step, loops, playing, reducedMotion, play, pause, replay };
}
