import type { PluginGroup } from "@/lib/plugins";

/** A run of text where some parts render as inline `<code>`. */
export type Rich = ReadonlyArray<string | { code: string }>;

export type Lang = "zh" | "en";

export interface Dict {
  nav: { map: string; features: string; workspace: string; plugins: string; deploy: string; docs: string; contact: string };
  theme: { system: string; light: string; dark: string };
  hero: {
    category: string;
    /** The two lines of the headline. */
    title: readonly [string, string];
    lead: string;
    github: string;
    deploy: string;
    cap: string;
    demo: {
      caption: string;
      prompt: readonly (string | { kind: "file" | "connector"; name: string })[];
      references: string;
    };
  };
  workspace: {
    title: string;
    lead: string;
    walkthrough: {
      label: string;
      play: string;
      pause: string;
      restart: string;
      steps: readonly [string, string, string, string];
      contextLabel: string;
      device: string;
      project: string;
      projectName: string;
      projectOption: string;
      noProject: string;
      issue: string;
      issueId: string;
      running: string;
      note: string;
      setup: { description: string; run: string };
      fix: { thought: string; plan: string; read: string; change: string; verify: string };
      browser: {
        title: string; preview: string; checking: string; checkedStatus: string;
        opened: string; checked: string; comparison: string; before: string; after: string;
        formTitle: string; email: string; send: string; passed: string; failed: string; next: string;
      };
      progress: { project: string; summary: string; result: string; draft: string; post: string; keep: string; posted: string; saved: string };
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
    webNarrow: string;
    im: string;
    id: string;
    idNarrow: string;
    sso: string;
    models: string;
    modelsNarrow: string;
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
    saasNarrow: string;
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
