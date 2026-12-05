"use client";

import { useState } from "react";
import { countByKind, filterPlugins, MARKETPLACE, PLUGIN_KINDS, type PluginKind } from "@/lib/plugins";
import { Icon } from "./icons";
import { useSite } from "./site";

const KINDS: readonly (PluginKind | "all")[] = ["all", ...PLUGIN_KINDS];
const COUNTS = countByKind();

/** Section 5: every official plugin, filterable by kind, ending with the plugin you write. */
export function Plugins() {
  const { t } = useSite();
  const p = t.plugins;
  const [kind, setKind] = useState<PluginKind | "all">("all");
  return (
    <section className="section" id="plugins" aria-labelledby="plugins-title">
      <div className="wrap">
        <div className="section-head pl-head">
          <div>
            <p className="eyebrow">{p.eyebrow}</p>
            <h2 className="section-title" id="plugins-title">{p.title}</h2>
            <p className="section-line">{p.line}</p>
          </div>
          <a className="btn light" href={MARKETPLACE}>{p.browse}<Icon name="external" /></a>
        </div>
        <div className="pl-chips" role="group" aria-label={p.eyebrow}>
          {KINDS.map((k) => (
            <button type="button" className="chip" key={k} aria-pressed={kind === k} onClick={() => setKind(k)}>{p.kinds[k]}<span className="pl-count">{COUNTS[k]}</span></button>
          ))}
        </div>
        <ul className="pl-grid">
          {filterPlugins(kind).map((plugin) => (
            <li className="card pl-card" key={plugin.id}>
              <span className="tile"><Icon name={plugin.icon} /></span>
              <span className="pl-text"><b>{p.names[plugin.id]}</b><span>{p.kinds[plugin.kind]}</span></span>
            </li>
          ))}
          <li className="pl-card pl-yours">
            <span className="tile"><Icon name="plus" /></span>
            <span className="pl-text"><b>{p.yours.title}</b><span>{p.yours.line}</span></span>
          </li>
        </ul>
        <div className="pl-cli mono">
          <code><span className="pl-prompt">$</span> npx capybara-plugin init my-erp-connector</code>
          <span className="pl-flow">{p.flow}</span>
        </div>
      </div>
    </section>
  );
}
