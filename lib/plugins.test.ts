import { describe, expect, it } from "vitest";
import { CATALOG, countByKind, FEATURED, filterPlugins, NARROW_FEATURED } from "./plugins";

// The official marketplace (capybara-hq/plugins .capybara-plugin/marketplace.json), sorted.
const MARKETPLACE_IDS =
  "anthropic ark atlassian bailian browser collab connector-mcp connector-openapi deepseek device-docker device-e2b device-local file-preview github google jina lark local-agents memory object-store-s3 openai openai-compatible push-apns push-fcm push-jpush skills-core slack telegram theme-cyberpunk todo".split(
    " ",
  );

describe("plugin catalog", () => {
  it("lists every official plugin exactly once", () =>
    expect(CATALOG.map((p) => p.id).sort()).toEqual(MARKETPLACE_IDS));
  it("puts every execution environment under execution", () =>
    expect(filterPlugins("execution").map((p) => p.id)).toEqual([
      "device-local",
      "device-docker",
      "device-e2b",
      "browser",
      "local-agents",
    ]));
  it("shows everything for all", () => expect(filterPlugins("all")).toHaveLength(30));
  it("features fourteen distinct catalog plugins for the four-row overview", () => {
    expect(FEATURED).toHaveLength(14);
    expect(new Set(FEATURED).size).toBe(14);
    for (const id of FEATURED) expect(CATALOG.map((p) => p.id)).toContain(id);
  });
  it("keeps six for the two-column overview, one per main kind", () =>
    expect(
      FEATURED.slice(0, NARROW_FEATURED).map((id) => CATALOG.find((p) => p.id === id)?.kind),
    ).toEqual(["models", "channels", "connectors", "execution", "execution", "execution"]));
  it("counts each kind, all included", () => {
    const counts = countByKind();
    expect(counts.all).toBe(30);
    expect(counts.models).toBe(6);
  });
});
