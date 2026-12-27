export const MARKETPLACE = "https://github.com/capybara-hq/plugins";
export type PluginKind =
  "models" | "channels" | "push" | "connectors" | "execution" | "storage" | "tools" | "ui";
export const PLUGIN_KINDS: readonly PluginKind[] = [
  "models",
  "channels",
  "push",
  "connectors",
  "execution",
  "storage",
  "tools",
  "ui",
];

export type PluginId =
  | "anthropic"
  | "openai"
  | "openai-compatible"
  | "deepseek"
  | "bailian"
  | "ark"
  | "lark"
  | "slack"
  | "telegram"
  | "push-apns"
  | "push-fcm"
  | "push-jpush"
  | "connector-mcp"
  | "connector-openapi"
  | "github"
  | "google"
  | "atlassian"
  | "device-local"
  | "device-docker"
  | "device-e2b"
  | "browser"
  | "local-agents"
  | "object-store-s3"
  | "skills-core"
  | "memory"
  | "todo"
  | "jina"
  | "file-preview"
  | "collab"
  | "theme-cyberpunk";

/** `icon` is a sprite id from components/icons.tsx without the `i-` prefix; names live in content. */
export interface CatalogPlugin {
  id: PluginId;
  kind: PluginKind;
  icon: string;
}

/** Every official plugin of the marketplace, grouped by kind. */
export const CATALOG: readonly CatalogPlugin[] = [
  { id: "anthropic", kind: "models", icon: "cpu" },
  { id: "openai", kind: "models", icon: "cpu" },
  { id: "openai-compatible", kind: "models", icon: "cpu" },
  { id: "deepseek", kind: "models", icon: "cpu" },
  { id: "bailian", kind: "models", icon: "cpu" },
  { id: "ark", kind: "models", icon: "cpu" },
  { id: "lark", kind: "channels", icon: "chat" },
  { id: "slack", kind: "channels", icon: "chat" },
  { id: "telegram", kind: "channels", icon: "chat" },
  { id: "push-apns", kind: "push", icon: "phone" },
  { id: "push-fcm", kind: "push", icon: "phone" },
  { id: "push-jpush", kind: "push", icon: "phone" },
  { id: "connector-mcp", kind: "connectors", icon: "plug" },
  { id: "connector-openapi", kind: "connectors", icon: "plug" },
  { id: "github", kind: "connectors", icon: "github" },
  { id: "google", kind: "connectors", icon: "globe" },
  { id: "atlassian", kind: "connectors", icon: "kanban" },
  { id: "device-local", kind: "execution", icon: "laptop" },
  { id: "device-docker", kind: "execution", icon: "box" },
  { id: "device-e2b", kind: "execution", icon: "cloud" },
  { id: "browser", kind: "execution", icon: "globe" },
  { id: "local-agents", kind: "execution", icon: "terminal" },
  { id: "object-store-s3", kind: "storage", icon: "hdd" },
  { id: "skills-core", kind: "tools", icon: "spark" },
  { id: "memory", kind: "tools", icon: "bulb" },
  { id: "todo", kind: "tools", icon: "list" },
  { id: "jina", kind: "tools", icon: "search" },
  { id: "file-preview", kind: "tools", icon: "file" },
  { id: "collab", kind: "tools", icon: "users" },
  { id: "theme-cyberpunk", kind: "ui", icon: "palette" },
];

/**
 * The "all" view of the homepage shows four rows: these plugins, then a "more" card and the
 * dashed "your plugin" card. Four columns fit all fourteen; two columns fit the first six.
 */
export const FEATURED: readonly PluginId[] = [
  "anthropic",
  "lark",
  "connector-mcp",
  "device-local",
  "device-e2b",
  "browser",
  "openai",
  "deepseek",
  "slack",
  "connector-openapi",
  "github",
  "device-docker",
  "local-agents",
  "skills-core",
];
export const NARROW_FEATURED = 6;

export function filterPlugins(kind: PluginKind | "all"): readonly CatalogPlugin[] {
  return kind === "all" ? CATALOG : CATALOG.filter((p) => p.kind === kind);
}

export function countByKind(): Record<PluginKind | "all", number> {
  const counts = { all: CATALOG.length } as Record<PluginKind | "all", number>;
  for (const kind of PLUGIN_KINDS) counts[kind] = filterPlugins(kind).length;
  return counts;
}
