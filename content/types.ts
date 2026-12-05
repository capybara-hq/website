import type { PluginGroup } from "@/lib/plugins";

/** A run of text where some parts render as inline `<code>`. */
export type Rich = ReadonlyArray<string | { code: string }>;

export type Lang = "zh" | "en";

export interface Dict {
  nav: { map: string; features: string; workspace: string; plugins: string; deploy: string; docs: string; contact: string };
  theme: { system: string; light: string; dark: string };
  hero: {
    category: string;
    title: string;
    lead: string;
    github: string;
    deploy: string;
  };
  workspace: {
    title: string;
    shortTitle: string;
    lead: string;
    walkthrough: {
      controls: string;
      play: string;
      pause: string;
      replay: string;
      agent: string;
      request: string;
      file: string;
      attachment: string;
      composer: string;
      running: string;
      sent: string;
      delivered: string;
      note: string;
      think: { label: string; detail: string };
      read: { label: string; detail: string };
      write: { label: string; detail: string };
      waiting: string;
      approval: string;
      allow: string;
      upload: string;
      shell: {
        newChat: string; agents: string; skills: string; automations: string;
        projects: string; more: string; admin: string;
        greeting: string; chooseAgent: string;
        session: string; history: readonly string[];
        freeMode: string; approvalMode: string;
      };
      preview: {
        title: string;
        sheet: string;
        headers: readonly [string, string, string, string];
        rows: readonly [string, string, string, string];
      };
    };
  };
  map: {
    trace: { label: string; all: string; access: string; systems: string; execution: string };
    title: string;
    lead: string;
    edge: string;
    legendCore: string;
    legendPlugin: string;
    kernel: string;
    run: string;
    runV: string;
    ctx: string;
    ctxV: string;
    gov: string;
    govV: string;
    plat: string;
    platV: string;
    gate: string;
    web: string;
    webSub: string;
    im: string;
    id: string;
    sso: string;
    models: string;
    internal: string;
    store: string;
    storeSub: string;
    market: string;
    marketSub: string;
    yours: string;
    yoursSub: string;
    laptop: string;
    sandbox: string;
    own: string;
    outside: string;
    cloud: string;
    saas: string;
  };
  features: {
    title: string;
    lead: string;
    pillars: readonly [
      { title: string; desc: string },
      { title: string; desc: string },
      { title: string; desc: string },
    ];
    items: ReadonlyArray<{ title: string; desc: string }>;
  };
  plugins: {
    title: string;
    lead: string;
    skill: { title: string; desc: string };
    extension: { title: string; desc: string };
    authorGuide: string;
    marketplace: string;
    workspace: {
      example: string; navigation: string;
      cases: Record<"operations" | "support", {
        name: string; title: string; period: string; updated: string;
        minutes?: string;
        metrics: readonly { label: string; detail: string }[];
        chart: string; categories: readonly string[];
        legend?: readonly [string, string];
        queue: string; items: readonly { title: string; owner: string; status: string }[];
        sources: string;
      }>;
    };
    groups: Record<PluginGroup, string>;
    names: Partial<Record<string, string>>;
    catalog: string;
  };
  deploy: {
    title: string;
    lead: string;
    steps: ReadonlyArray<{ title: string; desc: Rich }>;
    copy: string;
    copied: string;
    copyFailed: string;
    releases: string;
  };
  contact: {
    title: string;
    lead: string;
    items: ReadonlyArray<{ title: string; desc: string }>;
    discuss: string;
  };
  footer: { license: string; discuss: string };
  home: Home;
}

/** A label and one line, the shape of every card and capability tile. */
export interface Blurb { title: string; line: string }

/** Copy of the redesigned homepage (spec docs/superpowers/specs/2026-12-05-homepage-redesign-design.md). */
export interface Home {
  nav: { docs: string; marketplace: string; changelog: string; menu: string };
  hero: { badge: string; title: string; line: string; download: string; selfHost: string; also: string; allDownloads: string };
  demo: {
    label: string;
    controls: { label: string; play: string; pause: string; replay: string };
    sidebar: {
      org: string; newChat: string; agents: string; automations: string; personalize: string; board: string; more: string;
      conversations: string;
      groups: readonly { name: string; items: readonly { title: string; dot?: "accent" | "warn" }[] }[];
      admin: string; user: string; userInitial: string;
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
    reply: { before: string; amount: string; middle: string; file: string; after: string; skill: string; end: string };
    approval: {
      need: string; kind: string; tool: string;
      fields: readonly (readonly [string, string])[];
      approve: string; approveSession: string; reject: string; policy: string;
    };
    submitted: string;
    approved: string;
    composer: { placeholder: string; model: string; effort: string };
    panel: {
      context: string;
      facts: readonly (readonly [string, string])[];
      todo: string; todos: readonly [string, string, string, string];
      files: string;
    };
    pluginsLabel: string;
  };
  highlights: {
    eyebrow: string; title: string; line: string;
    cards: readonly [Blurb, Blurb, Blurb];
    deploy: { infra: string; racks: readonly [string, string, string]; external: string };
    fde: { nodes: readonly [string, string, string, string, string, string] };
    evolve: { org: string; rows: readonly (readonly [string, string])[] };
  };
  arch: {
    eyebrow: string; title: string; line: string;
    entriesTitle: string; resourcesTitle: string; boundary: string; kernel: string; controlPlane: string;
    caps: readonly [Blurb, Blurb, Blurb, Blurb];
    sockets: Record<"model" | "channel" | "connector" | "execution" | "storage" | "identity" | "ui" | "skills", string>;
    socketNote: string;
    entries: Record<"web" | "mobile" | "im" | "sso", string>;
    resources: Record<"models" | "erp" | "api" | "saas" | "laptop" | "sandbox" | "storage", string>;
  };
  plugins: {
    eyebrow: string; title: string; line: string; browse: string;
    kinds: Record<"all" | "models" | "channels" | "connectors" | "execution" | "storage" | "tools" | "ui", string>;
    names: Partial<Record<string, string>>;
    yours: Blurb;
    flow: string;
  };
  downloads: {
    eyebrow: string; title: string; line: string;
    platforms: Record<"mac" | "windows" | "linux", string>;
    rows: Record<string, string>;
    soon: string;
  };
  selfHost: { eyebrow: string; title: string; line: string; steps: readonly [string, string, string]; copy: string; copied: string; copyFailed: string };
  footer: { license: string; docs: string; marketplace: string; changelog: string; discuss: string };
}
