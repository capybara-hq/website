// The execution section's script: one request travels from the chat through the server to the
// machine that runs it. Language-free, like lib/timeline.ts.

export type ExStepId = "ask" | "think" | "profile" | "review" | "cmd1" | "out1" | "cmd2" | "out2" | "reply";
export type ExTarget = "laptop" | "sandbox";

export const EX_STEPS: readonly ExStepId[] = ["ask", "think", "profile", "review", "cmd1", "out1", "cmd2", "out2", "reply"];

export const EX_MOMENTS: readonly { at: number; step: ExStepId }[] = [
  { at: 0, step: "ask" },
  { at: 1000, step: "think" },
  { at: 2000, step: "profile" },
  { at: 2900, step: "review" },
  { at: 3800, step: "cmd1" },
  { at: 4800, step: "out1" },
  { at: 5700, step: "cmd2" },
  { at: 6900, step: "out2" },
  { at: 8000, step: "reply" },
];

export const EX_LOOP_MS = 12000;
export const EX_INITIAL: ExStepId = "reply";
export const EX_TARGETS: readonly ExTarget[] = ["laptop", "sandbox"];

export function exStepAt(ms: number): ExStepId {
  const t = ((ms % EX_LOOP_MS) + EX_LOOP_MS) % EX_LOOP_MS;
  let step = EX_MOMENTS[0].step;
  for (const m of EX_MOMENTS) if (m.at <= t) step = m.step;
  return step;
}

export function exReached(current: ExStepId, step: ExStepId): boolean {
  return EX_STEPS.indexOf(step) <= EX_STEPS.indexOf(current);
}

export function nextTarget(target: ExTarget): ExTarget {
  return target === "laptop" ? "sandbox" : "laptop";
}
