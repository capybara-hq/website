import { describe, expect, it } from "vitest";
import {
  activePlugins,
  INITIAL_STEP,
  LOOP_MS,
  MOMENTS,
  PLUGINS,
  reached,
  STEPS,
  stepAt,
} from "./timeline";

describe("stepAt", () => {
  it("starts with the question", () => expect(stepAt(0)).toBe("ask"));
  it("is on the connector call just after it starts", () => expect(stepAt(3100)).toBe("connector"));
  it("holds the approved state until the loop ends", () => expect(stepAt(19999)).toBe("approved"));
  it("wraps around after a full loop", () => expect(stepAt(LOOP_MS + 3100)).toBe("connector"));
});

describe("reached", () => {
  it("counts earlier steps as reached", () => expect(reached("bash", "read")).toBe(true));
  it("does not count later steps", () => expect(reached("read", "bash")).toBe(false));
  it("counts the current step", () => expect(reached("ask", "ask")).toBe(true));
});

describe("activePlugins", () => {
  it("lights Lark when the reviewer is notified", () =>
    expect(activePlugins("submitted")).toEqual(["lark"]));
  it("lights nothing for the kernel's approval", () =>
    expect(activePlugins("approval")).toEqual([]));
  it("lights the model and the skills for the reply", () =>
    expect(activePlugins("reply")).toEqual(["anthropic", "skills-core"]));
  it("lights every strip plugin at some step", () => {
    for (const plugin of PLUGINS)
      expect(STEPS.some((s) => activePlugins(s).includes(plugin))).toBe(true);
  });
});

describe("moments", () => {
  it("renders the final state before playback", () => expect(INITIAL_STEP).toBe("approved"));
  it("are sorted and cover every step once", () => {
    const ats = MOMENTS.map((m) => m.at);
    expect([...ats].sort((a, b) => a - b)).toEqual(ats);
    expect(MOMENTS.map((m) => m.step)).toEqual([...STEPS]);
  });
});
