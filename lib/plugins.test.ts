import { describe, expect, it } from "vitest";
import { CATALOG, countByKind, filterPlugins } from "./plugins";

// The official marketplace (capybara-hq/plugins .capybara-plugin/marketplace.json), sorted.
const MARKETPLACE_IDS = "anthropic ark atlassian bailian browser collab connector-mcp connector-openapi deepseek device-docker device-e2b device-local file-preview github google jina lark local-agents memory object-store-s3 openai openai-compatible push-apns push-fcm push-jpush skills-core slack telegram theme-cyberpunk todo".split(" ");

describe("plugin catalog", () => {
  it("lists every official plugin exactly once", () =>
    expect(CATALOG.map((p) => p.id).sort()).toEqual(MARKETPLACE_IDS));
  it("puts every execution environment under execution", () =>
    expect(filterPlugins("execution").map((p) => p.id)).toEqual(["device-local", "device-docker", "device-e2b", "browser", "local-agents"]));
  it("shows everything for all", () => expect(filterPlugins("all")).toHaveLength(30));
  it("counts each kind, all included", () => {
    const counts = countByKind();
    expect(counts.all).toBe(30);
    expect(counts.models).toBe(6);
  });
});
