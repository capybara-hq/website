// The architecture section's sockets and what each one reaches, for the hover trace.

export type SocketId =
  "model" | "channel" | "connector" | "execution" | "storage" | "identity" | "ui" | "skills";
export type EntryId = "web" | "mobile" | "im" | "sso";
export type ResourceId = "models" | "erp" | "api" | "saas" | "laptop" | "sandbox" | "storage";

export const SOCKETS: readonly SocketId[] = [
  "model",
  "channel",
  "connector",
  "execution",
  "storage",
  "identity",
  "ui",
  "skills",
];
export const ENTRIES: readonly EntryId[] = ["web", "mobile", "im", "sso"];
export const RESOURCES: readonly ResourceId[] = [
  "models",
  "erp",
  "api",
  "saas",
  "laptop",
  "sandbox",
  "storage",
];

export const TRACE: Readonly<
  Record<SocketId, { entries: readonly EntryId[]; resources: readonly ResourceId[] }>
> = {
  model: { entries: [], resources: ["models"] },
  channel: { entries: ["im"], resources: [] },
  connector: { entries: [], resources: ["erp", "api", "saas"] },
  execution: { entries: [], resources: ["laptop", "sandbox"] },
  storage: { entries: [], resources: ["storage"] },
  identity: { entries: ["sso"], resources: [] },
  ui: { entries: ["web", "mobile"], resources: [] },
  skills: { entries: ["web", "mobile", "im"], resources: [] },
};
