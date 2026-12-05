import { describe, expect, it } from "vitest";
import { EX_INITIAL, EX_LOOP_MS, EX_MOMENTS, EX_STEPS, exReached, exStepAt, nextTarget } from "./execution";

describe("execution timeline", () => {
  it("starts with the request", () => expect(exStepAt(0)).toBe("ask"));
  it("runs the first command after the review", () => expect(EX_STEPS.indexOf(exStepAt(EX_MOMENTS[4].at))).toBeGreaterThan(EX_STEPS.indexOf("review")));
  it("holds the reply until the loop ends", () => expect(exStepAt(EX_LOOP_MS - 1)).toBe("reply"));
  it("renders the finished run before playback", () => expect(EX_INITIAL).toBe("reply"));
  it("covers every step once, in order", () => expect(EX_MOMENTS.map((m) => m.step)).toEqual([...EX_STEPS]));
  it("counts earlier steps as reached", () => expect(exReached("cmd1", "review")).toBe(true));
  it("alternates the machine each loop", () => {
    expect(nextTarget("laptop")).toBe("sandbox");
    expect(nextTarget("sandbox")).toBe("laptop");
  });
});
