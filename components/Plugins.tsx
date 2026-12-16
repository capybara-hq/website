"use client";

import { useState } from "react";
import {
  CATALOG,
  countByKind,
  FEATURED,
  filterPlugins,
  MARKETPLACE,
  NARROW_FEATURED,
  PLUGIN_KINDS,
  type PluginKind,
} from "@/lib/plugins";
import { Icon } from "./icons";
import { useSite } from "./site";

const KINDS: readonly (PluginKind | "all")[] = ["all", ...PLUGIN_KINDS];
const COUNTS = countByKind();
const FEATURED_PLUGINS = FEATURED.map(
  (id) => CATALOG.find((p) => p.id === id)!,
);

/** Section 5: the official plugins, four rows of them under "all", filterable by kind, ending with the plugin you write. */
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
            <h2 className="section-title" id="plugins-title">
              {p.title}
            </h2>
            <p className="section-line">{p.line}</p>
          </div>
          <a className="btn light" href={MARKETPLACE}>
            {p.browse}
            <Icon name="external" />
          </a>
        </div>
        <div className="pl-chips" role="group" aria-label={p.eyebrow}>
          {KINDS.map((k) => (
            <button
              type="button"
              className="chip"
              key={k}
              aria-pressed={kind === k}
              onClick={() => setKind(k)}
            >
              {p.kinds[k]}
              <span className="pl-count">{COUNTS[k]}</span>
            </button>
          ))}
        </div>
        <ul className="pl-grid">
          {(kind === "all" ? FEATURED_PLUGINS : filterPlugins(kind)).map(
            (plugin, i) => (
              <li
                className="card pl-card"
                key={plugin.id}
                data-wide-only={kind === "all" && i >= NARROW_FEATURED}
              >
                <a
                  className="pl-entry"
                  href={MARKETPLACE + "/tree/main/plugins/" + plugin.id}
                >
                  <span className="tile">
                    <img
                      loading="lazy"
                      alt=""
                      width="26"
                      height="26"
                      src={"/plugin-icons/" + plugin.id + ".svg"}
                    />
                  </span>
                  <span className="pl-text">
                    <b>{p.names[plugin.id]}</b>
                    <span>{p.kinds[plugin.kind]}</span>
                  </span>
                  <Icon name="external" />
                </a>
              </li>
            ),
          )}
          {kind === "all" && (
            <li className="card pl-card pl-more">
              <a href={MARKETPLACE}>
                <span className="tile">
                  <Icon name="more" />
                </span>
                <span className="pl-text">
                  <b>
                    <span className="pl-wide">
                      {p.more.title.replace(
                        "{n}",
                        String(CATALOG.length - FEATURED.length),
                      )}
                    </span>
                    <span className="pl-narrow">
                      {p.more.title.replace(
                        "{n}",
                        String(CATALOG.length - NARROW_FEATURED),
                      )}
                    </span>
                  </b>
                  <span>
                    {p.more.line}
                    <Icon name="external" />
                  </span>
                </span>
              </a>
            </li>
          )}
          <li className="pl-card pl-yours">
            <a
              className="pl-entry"
              href="https://github.com/capybara-hq/core/tree/main/packages/plugin-sdk"
            >
              <span className="tile">
                <Icon name="plus" />
              </span>
              <span className="pl-text">
                <b>{p.yours.title}</b>
                <span>{p.yours.line}</span>
              </span>
              <Icon name="arrow-right" />
            </a>
          </li>
        </ul>
        <div className="pl-cli mono">
          <code>
            <span className="pl-prompt">$</span> npx capybara-plugin init
            my-erp-connector
          </code>
          <span className="pl-flow">{p.flow}</span>
        </div>
      </div>
    </section>
  );
}
