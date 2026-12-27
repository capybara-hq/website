import { describe, expect, it } from "vitest";
import {
  beam,
  deviceOfRun,
  EX_DEVICES,
  EX_INITIAL,
  EX_LOOP_MS,
  EX_MOMENTS,
  EX_RUNS,
  EX_STEPS,
  exReached,
  exStepAt,
  runOfLoop,
} from "./execution";

describe("execution timeline", () => {
  it("starts with the server thinking", () => expect(exStepAt(0)).toBe("think"));
  it("holds the audit line until the loop ends", () =>
    expect(exStepAt(EX_LOOP_MS - 1)).toBe("audit"));
  it("renders the finished run before playback", () => expect(EX_INITIAL).toBe("audit"));
  it("covers every step once, in order", () =>
    expect(EX_MOMENTS.map((m) => m.step)).toEqual([...EX_STEPS]));
  it("counts earlier steps as reached", () => expect(exReached("cmd", "review")).toBe(true));
});

describe("devices and the beam", () => {
  it("shows employee computers and assigned sandboxes", () =>
    expect(new Set(EX_DEVICES.map((d) => d.kind))).toEqual(new Set(["laptop", "sandbox"])));
  it("cycles the three highlights, each on its own device", () => {
    expect([0, 1, 2, 3].map(runOfLoop)).toEqual(["computer", "browser", "agents", "computer"]);
    expect(new Set(EX_RUNS.map(deviceOfRun)).size).toBe(3);
    expect(EX_DEVICES.find((d) => d.id === deviceOfRun("browser"))?.kind).toBe("sandbox");
  });
  it("sends down, returns up, rests otherwise", () => {
    expect(beam("review")).toBeNull();
    expect(beam("send")).toBe("down");
    expect(beam("out")).toBe("down");
    expect(beam("back")).toBe("up");
    expect(beam("audit")).toBeNull();
  });
});
