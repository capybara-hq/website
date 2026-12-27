// The execution section's script: the server reasons, sends a command down to one device, the
// device runs it, and the artifact comes back up to be shared, referenced and audited.
// Language-free, like lib/timeline.ts.

export type ExStepId =
  "think" | "profile" | "review" | "send" | "cmd" | "out" | "back" | "share" | "ref" | "audit";
export type ExRun = "computer" | "browser" | "agents";
export type ExDeviceId = "lin" | "proc" | "chen" | "rd";

export const EX_STEPS: readonly ExStepId[] = [
  "think",
  "profile",
  "review",
  "send",
  "cmd",
  "out",
  "back",
  "share",
  "ref",
  "audit",
];

export const EX_MOMENTS: readonly { at: number; step: ExStepId }[] = [
  { at: 0, step: "think" },
  { at: 900, step: "profile" },
  { at: 1800, step: "review" },
  { at: 2700, step: "send" },
  { at: 3600, step: "cmd" },
  { at: 4800, step: "out" },
  { at: 5800, step: "back" },
  { at: 6800, step: "share" },
  { at: 7800, step: "ref" },
  { at: 8800, step: "audit" },
];

export const EX_LOOP_MS = 13000;
export const EX_INITIAL: ExStepId = "audit";

/** The devices under the server, in display order: employee computers and assigned sandboxes. */
export const EX_DEVICES: readonly { id: ExDeviceId; kind: "laptop" | "sandbox"; run?: ExRun }[] = [
  { id: "lin", kind: "laptop", run: "computer" },
  { id: "proc", kind: "sandbox", run: "browser" },
  { id: "chen", kind: "laptop", run: "agents" },
  { id: "rd", kind: "sandbox" },
];

/** Each loop shows one highlight on its device: commands on a computer, a browser, peer agents. */
export const EX_RUNS: readonly ExRun[] = ["computer", "browser", "agents"];

export function exStepAt(ms: number): ExStepId {
  const t = ((ms % EX_LOOP_MS) + EX_LOOP_MS) % EX_LOOP_MS;
  let step = EX_MOMENTS[0].step;
  for (const m of EX_MOMENTS) if (m.at <= t) step = m.step;
  return step;
}

export function exReached(current: ExStepId, step: ExStepId): boolean {
  return EX_STEPS.indexOf(step) <= EX_STEPS.indexOf(current);
}

export function runOfLoop(loops: number): ExRun {
  return EX_RUNS[loops % EX_RUNS.length];
}

export function deviceOfRun(run: ExRun): ExDeviceId {
  const device = EX_DEVICES.find((d) => d.run === run);
  if (!device) throw new Error(`No device configured for run: ${run}`);
  return device.id;
}

/** Which way the beam flows: down while the command travels and runs, up while the artifact returns. */
export function beam(step: ExStepId): "down" | "up" | null {
  if (exReached(step, "send") && !exReached(step, "back")) return "down";
  if (step === "back") return "up";
  return null;
}
