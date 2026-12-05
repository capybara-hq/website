export const MARKETPLACE = "https://github.com/capybara-hq/plugins";
/** @deprecated The previous homepage; removed with it (plan Task 9). */
export const PLUGIN_GROUPS = {
  models: [
    ["Anthropic", "anthropic"],
    ["OpenAI", "openai"],
    ["OpenAI-compatible", "openai-compatible"],
    ["DeepSeek", "deepseek"],
    ["Alibaba Cloud Model Studio", "bailian"],
    ["Volcengine Ark", "ark"],
  ],
  systems: [
    ["MCP", "connector-mcp"],
    ["OpenAPI", "connector-openapi"],
    ["Google Workspace", "google"],
    ["GitHub", "github"],
    ["Atlassian", "atlassian"],
  ],
  execution: [
    ["Browser", "browser"],
    ["Docker", "device-docker"],
    ["E2B", "device-e2b"],
    ["Local devices", "device-local"],
  ],
  work: [
    ["Projects", "collab"],
    ["Memory", "memory"],
    ["Core skills", "skills-core"],
    ["To-do", "todo"],
    ["Jina", "jina"],
  ],
  channels: [
    ["Slack", "slack"],
    ["Lark", "lark"],
    ["Telegram", "telegram"],
    ["APNs", "push-apns"],
    ["FCM", "push-fcm"],
    ["JPush", "push-jpush"],
  ],
  workspace: [
    ["S3 object storage", "object-store-s3"],
    ["File preview", "file-preview"],
    ["Cyberpunk theme", "theme-cyberpunk"],
  ],
} as const;

export type PluginGroup = keyof typeof PLUGIN_GROUPS;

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
