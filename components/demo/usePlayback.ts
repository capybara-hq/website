"use client";

import { type RefObject, useCallback, useEffect, useRef, useState } from "react";
import { INITIAL_STEP, LOOP_MS, type StepId, stepAt } from "@/lib/timeline";

const VISIBLE_FRACTION = 0.15;

/**
 * Plays the demo timeline while the element is at least 15% visible. The server render and reduced
 * motion show the finished run (INITIAL_STEP); playback starts from the question the first time.
 */
export function usePlayback(ref: RefObject<HTMLElement | null>) {
  const elapsed = useRef(0);
  const [step, setStep] = useState<StepId>(INITIAL_STEP);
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
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= VISIBLE_FRACTION), {
      threshold: VISIBLE_FRACTION,
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);

  useEffect(() => {
    if (!playing) return;
    let previous = performance.now();
    let frame: number;
    const tick = (now: number) => {
      elapsed.current = (elapsed.current + Math.max(0, Math.min(now - previous, 100))) % LOOP_MS;
      previous = now;
      setStep(stepAt(elapsed.current));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  const play = useCallback(() => setPreference(true), []);
  const pause = useCallback(() => setPreference(false), []);
  const replay = useCallback(() => {
    elapsed.current = 0;
    setStep(stepAt(0));
    setPreference(true);
  }, []);

  return { step, playing, play, pause, replay };
}
