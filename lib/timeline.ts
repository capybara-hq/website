// The homepage demo's script: which step shows at a given moment and which plugins it uses.
// Language-free, so switching languages mid-run keeps the playback position.

export type StepId =
  | "ask"
  | "think"
  | "connector"
  | "read"
  | "bash"
  | "write"
  | "reply"
  | "approval"
  | "submitted"
  | "approved";
export type PluginId = "anthropic" | "connector-openapi" | "skills-core" | "device-docker" | "lark";

export const STEPS: readonly StepId[] = [
  "ask",
  "think",
  "connector",
  "read",
  "bash",
  "write",
  "reply",
  "approval",
  "submitted",
  "approved",
];

export const MOMENTS: readonly { at: number; step: StepId }[] = [
  { at: 0, step: "ask" },
  { at: 1500, step: "think" },
  { at: 3000, step: "connector" },
  { at: 4500, step: "read" },
  { at: 6000, step: "bash" },
  { at: 7500, step: "write" },
  { at: 9000, step: "reply" },
  { at: 11000, step: "approval" },
  { at: 13500, step: "submitted" },
  { at: 15500, step: "approved" },
];

export const LOOP_MS = 20000;

/** What the server renders and what reduced motion keeps: the finished run. */
export const INITIAL_STEP: StepId = "approved";

/** The plugin strip under the frame, in display order (real IDs from capybara-hq/plugins). */
export const PLUGINS: readonly PluginId[] = [
  "anthropic",
  "connector-openapi",
  "skills-core",
  "device-docker",
  "lark",
];

const STEP_PLUGINS: Partial<Record<StepId, readonly PluginId[]>> = {
  think: ["anthropic"],
  connector: ["connector-openapi"],
  read: ["skills-core"],
  bash: ["device-docker"],
  write: ["device-docker"],
  reply: ["anthropic", "skills-core"],
  submitted: ["lark"],
};

export function stepAt(ms: number): StepId {
  const t = ((ms % LOOP_MS) + LOOP_MS) % LOOP_MS;
  let step = MOMENTS[0].step;
  for (const m of MOMENTS) if (m.at <= t) step = m.step;
  return step;
}

export function reached(current: StepId, step: StepId): boolean {
  return STEPS.indexOf(step) <= STEPS.indexOf(current);
}

export function activePlugins(step: StepId): readonly PluginId[] {
  return STEP_PLUGINS[step] ?? [];
}
