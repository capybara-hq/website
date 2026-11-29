import type { PluginGroup } from "@/lib/plugins";

/** A run of text where some parts render as inline `<code>`. */
export type Rich = ReadonlyArray<string | { code: string }>;

export type Lang = "zh" | "en";

export interface Dict {
  nav: { map: string; features: string; plugins: string; deploy: string; docs: string; contact: string };
  theme: { system: string; light: string; dark: string };
  hero: {
    category: string;
    /** The two lines of the headline. */
    title: readonly [string, string];
    lead: string;
    github: string;
    deploy: string;
    cap: string;
    releases: string;
    demo: { caption: string; task: string; checked: string; approval: string; action: string };
  };
  workspace: { title: string; lead: string };
  map: {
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
