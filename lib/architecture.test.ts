import { describe, expect, it } from "vitest";
import { ENTRIES, RESOURCES, SOCKETS, TRACE } from "./architecture";

describe("architecture trace", () => {
  it("traces every socket", () => expect(Object.keys(TRACE).sort()).toEqual([...SOCKETS].sort()));
  it("reaches every entry point from some socket", () => {
    for (const e of ENTRIES) expect(SOCKETS.some((s) => TRACE[s].entries.includes(e))).toBe(true);
  });
  it("reaches every resource from some socket", () => {
    for (const r of RESOURCES)
      expect(SOCKETS.some((s) => TRACE[s].resources.includes(r))).toBe(true);
  });
});
