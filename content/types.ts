import type { EntryId, ResourceId, SocketId } from "@/lib/architecture";
import type { DownloadRowId, PlatformId } from "@/lib/downloads";
import type { ExDeviceId, ExRun } from "@/lib/execution";
import type { PluginId, PluginKind } from "@/lib/plugins";

export type Lang = "zh" | "en";

/** A label and one line, the shape of every card and capability tile. */
export interface Blurb {
  title: string;
  line: string;
}

/** Copy of the redesigned homepage (spec docs/superpowers/specs/2026-12-05-homepage-redesign-design.md). */
export interface Dict {
  theme: { system: string; light: string; dark: string };
  nav: { plugins: string; download: string; docs: string; changelog: string; menu: string };
  hero: {
    badge: string;
    title: string;
    line: string;
    download: string;
    selfHost: string;
    also: string;
    allDownloads: string;
  };
  demo: {
    label: string;
    controls: { label: string; play: string; pause: string; replay: string };
    sidebar: {
      org: string;
      newChat: string;
      agents: string;
      automations: string;
      personalize: string;
      board: string;
      more: string;
      conversations: string;
      groups: readonly {
        name: string;
        items: readonly { title: string; dot?: "accent" | "warn" }[];
      }[];
      admin: string;
      user: string;
      userInitial: string;
    };
    title: string;
    ask: string;
    steps: {
      think: string;
      connector: { tool: string; arg: string };
      read: { tool: string; arg: string };
      bash: { tool: string; arg: string };
      write: { tool: string; arg: string };
    };
    reply: {
      before: string;
      amount: string;
      middle: string;
      file: string;
      after: string;
      skill: string;
      end: string;
    };
    approval: {
      need: string;
      kind: string;
      tool: string;
      fields: readonly (readonly [string, string])[];
      approve: string;
      approveSession: string;
      reject: string;
      policy: string;
    };
    submitted: string;
    approved: string;
    composer: { placeholder: string; model: string; effort: string };
    panel: {
      context: string;
      facts: readonly (readonly [string, string])[];
      todo: string;
      todos: readonly [string, string, string, string];
      files: string;
    };
    pluginsLabel: string;
  };
  highlights: {
    eyebrow: string;
    title: string;
    line: string;
    cards: readonly [Blurb, Blurb, Blurb];
    deploy: { infra: string; racks: readonly [string, string, string]; external: string };
    fde: { nodes: readonly [string, string, string, string, string, string] };
    evolve: { org: string; rows: readonly (readonly [string, string])[] };
  };
  arch: {
    eyebrow: string;
    title: string;
    line: string;
    entriesTitle: string;
    resourcesTitle: string;
    boundary: string;
    kernel: string;
    controlPlane: string;
    caps: readonly [Blurb, Blurb, Blurb, Blurb];
    sockets: Record<SocketId, string>;
    socketNote: string;
    entries: Record<EntryId, string>;
    resources: Record<ResourceId, string>;
  };
  execution: {
    eyebrow: string;
    title: string;
    line: string;
    server: {
      title: string;
      here: string;
      reasoning: string;
      shared: string;
      /** Shown in the artifact slot until it returns; `{x}` is the device's name. */
      waiting: string;
      /** `{x}` is the run's thought or the device's name. */
      think: string;
      send: string;
    };
    policy: { label: string; items: readonly [string, string, string, string] };
    here: string;
    kinds: Record<"laptop" | "sandbox", string>;
    /** `specs`: what an idle device shows, its setup under the org policy. */
    devices: Record<
      ExDeviceId,
      { name: string; team: string; idle: string; specs: readonly [string, string] }
    >;
    /** One highlight per run; `lines` are what the device shows, the second ending in `out`. */
    runs: Record<
      ExRun,
      {
        highlight: string;
        thought: string;
        profile: string;
        gate: string;
        lines: readonly [string, string];
        out: string;
        url?: string;
        live?: string;
        share: string;
        ref: string;
        audit: string;
      }
    >;
  };
  plugins: {
    eyebrow: string;
    title: string;
    line: string;
    browse: string;
    kinds: Record<PluginKind | "all", string>;
    names: Record<PluginId, string>;
    /** `{n}` is the number of plugins not shown. */
    more: Blurb;
    yours: Blurb;
    flow: string;
  };
  downloads: {
    eyebrow: string;
    title: string;
    line: string;
    platforms: Record<PlatformId, string>;
    rows: Record<DownloadRowId, string>;
    soon: string;
  };
  selfHost: {
    eyebrow: string;
    title: string;
    line: string;
    steps: readonly [string, string, string];
    copy: string;
    copied: string;
    copyFailed: string;
  };
  footer: {
    license: string;
    docs: string;
    marketplace: string;
    changelog: string;
    discuss: string;
  };
}
