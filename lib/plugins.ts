export const MARKETPLACE = "https://github.com/capybara-hq/plugins";
export type PluginKind = "models" | "channels" | "connectors" | "execution" | "storage" | "tools" | "ui";
/** `icon` is a sprite id from components/icons.tsx without the `i-` prefix. */
export interface ShowcasePlugin { id: string; name: string; kind: PluginKind; icon: string }

/** The curated plugins of the homepage grid (all official today). */
export const SHOWCASE: readonly ShowcasePlugin[] = [
  { id: "anthropic", name: "Anthropic", kind: "models", icon: "cpu" },
  { id: "openai-compatible", name: "OpenAI-compatible", kind: "models", icon: "cpu" },
  { id: "lark", name: "Lark", kind: "channels", icon: "chat" },
  { id: "slack", name: "Slack", kind: "channels", icon: "chat" },
  { id: "connector-mcp", name: "MCP", kind: "connectors", icon: "plug" },
  { id: "connector-openapi", name: "OpenAPI", kind: "connectors", icon: "plug" },
  { id: "device-docker", name: "Docker sandbox", kind: "execution", icon: "box" },
  { id: "browser", name: "Browser", kind: "tools", icon: "globe" },
  { id: "memory", name: "Memory", kind: "tools", icon: "bulb" },
  { id: "object-store-s3", name: "S3 storage", kind: "storage", icon: "hdd" },
  { id: "theme-cyberpunk", name: "Cyberpunk", kind: "ui", icon: "palette" },
];

export function filterPlugins(kind: PluginKind | "all"): readonly ShowcasePlugin[] {
  return kind === "all" ? SHOWCASE : SHOWCASE.filter((p) => p.kind === kind);
}
