export const MARKETPLACE = "https://github.com/capybara-hq/plugins";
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
