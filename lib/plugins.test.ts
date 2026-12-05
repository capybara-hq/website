import { describe, expect, it } from "vitest";
import { filterPlugins, SHOWCASE } from "./plugins";

const REPO = "anthropic ark atlassian bailian browser collab connector-mcp connector-openapi deepseek device-docker device-e2b device-local file-preview github google jina lark memory object-store-s3 openai openai-compatible push-apns push-fcm push-jpush sandbox-docker sandbox-e2b skills-core slack telegram theme-cyberpunk todo".split(" ");

describe("plugin showcase", () => {
  it("shows the curated eleven in order", () =>
    expect(SHOWCASE.map((p) => p.id)).toEqual([
      "anthropic", "openai-compatible", "lark", "slack", "connector-mcp", "connector-openapi",
      "device-docker", "browser", "memory", "object-store-s3", "theme-cyberpunk",
    ]));
  it("filters by kind", () => expect(filterPlugins("tools").map((p) => p.id)).toEqual(["browser", "memory"]));
  it("shows everything for all", () => expect(filterPlugins("all")).toHaveLength(11));
  it("only names plugins that exist in capybara-hq/plugins", () => {
    for (const p of SHOWCASE) expect(REPO).toContain(p.id);
  });
});
