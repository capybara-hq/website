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
}
