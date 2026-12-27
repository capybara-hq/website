import { describe, expect, it } from "vitest";
import { MAC_DMG, PLATFORMS } from "./downloads";

describe("downloads", () => {
  it("links the dmg of the current release", () =>
    expect(MAC_DMG).toBe(
      "https://github.com/capybara-hq/clients/releases/download/v0.1.0-rc.2/Capybara-0.1.0-rc.2-universal.dmg",
    ));
  it("lists macOS, Windows and Linux in order", () =>
    expect(PLATFORMS.map((p) => p.id)).toEqual(["mac", "windows", "linux"]));
  it("links every macOS row", () => {
    const mac = PLATFORMS.find((p) => p.id === "mac");
    expect(mac).toBeDefined();
    for (const row of mac?.rows ?? []) expect(row.href).toBeTruthy();
  });
  it("links no Windows or Linux row until builds exist", () => {
    for (const p of PLATFORMS.filter((p) => p.id !== "mac")) {
      expect(p.live).toBe(false);
      for (const row of p.rows) expect(row.href).toBeUndefined();
    }
  });
});
