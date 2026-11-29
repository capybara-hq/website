"use client";

import { useState, type KeyboardEvent } from "react";
import type { Dict } from "@/content/types";
import { DemoSidebar } from "./DemoSidebar";
import { Icon } from "./icons";
import { useSite } from "./site";

const EXAMPLES = {
  operations: {
    metrics: ["128 / 136", "94.1%", "8"],
    values: [18, 22, 16, 29, 43],
    plan: [21, 22, 18, 30, 45],
    scale: 50,
    refs: ["FUL-2418", "FUL-2431", "FUL-2440"],
  },
  support: {
    metrics: ["48", "14", "32"],
    values: [4, 12, 25, 7],
    plan: null,
    scale: 30,
    refs: ["SUP-8314", "SUP-8322", "SUP-8331"],
  },
} as const;

type Example = keyof typeof EXAMPLES;
type Workspace = Dict["plugins"]["workspace"];
const examples = ["operations", "support"] as const;

function ExamplePage({ id, content, hidden }: { id: Example; content: Workspace["cases"][Example]; hidden: boolean }) {
  const data = EXAMPLES[id];
  const headingId = `plugin-tab-${id}`;

  return (
    <div className="plugin-page-body" role="tabpanel" id={`plugin-panel-${id}`} aria-labelledby={headingId} hidden={hidden}>
      <div className="plugin-report-heading">
        <div><p>{content.period}</p><h3>{content.title}</h3></div>
        <span className="plugin-updated"><Icon name="agent" />{content.updated}</span>
      </div>
      <dl className="plugin-metrics">
        {content.metrics.map(({ label, detail }, index) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{data.metrics[index]}{index === 1 && id === "support" && <small>{content.minutes}</small>}</dd>
            <dd className="plugin-metric-detail">{detail}</dd>
          </div>
        ))}
      </dl>
      <div className="plugin-insights">
        <div className="plugin-chart" data-example={id}>
          <h4>{content.chart}</h4>
          {content.legend && <p className="plugin-chart-legend"><span>{content.legend[0]}</span><span>{content.legend[1]}</span></p>}
          <dl className="plugin-columns">
            {data.values.map((value, index) => {
              const plan = data.plan?.[index];
              return (
                <div key={content.categories[index]}>
                  <dt>{content.categories[index]}</dt>
                  <dd>
                    <span>{value}{plan !== undefined && <span className="plugin-planned-value"> / {plan}</span>}</span>
                    <span className="plugin-bar-track" aria-hidden="true" style={{ height: `${(plan ?? value) / data.scale * 100}%` }}>
                      <span className="plugin-bar" style={{ height: `${value / (plan ?? value) * 100}%` }} />
                    </span>
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
        <div className="plugin-queue">
          <h4>{content.queue}</h4>
          <ul>
            {content.items.map(({ title, owner, status }, index) => (
              <li key={title}>
                <div><code>{data.refs[index]}</code><strong>{title}</strong></div>
                <div><span>{owner}</span><span className="plugin-queue-status">{status}</span></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="plugin-sources"><Icon name="db" />{content.sources}</p>
    </div>
  );
}

export function PluginWorkspace() {
  const { t } = useSite();
  const { cases, example, navigation } = t.plugins.workspace;
  const [active, setActive] = useState<Example>("operations");

  function switchWithKeyboard(event: KeyboardEvent<HTMLButtonElement>) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? "operations" : event.key === "End" ? "support" : active === "operations" ? "support" : "operations";
    setActive(next);
    document.getElementById(`plugin-tab-${next}`)?.focus();
  }

  return (
    <figure className="shot plugin-workspace">
      <figcaption className="shot-caption">{example}</figcaption>
      <div className="plugin-shell">
        <DemoSidebar
          shell={t.workspace.walkthrough.shell}
          extensionMenu={<li className="plugin-menu-item" data-active="true"><Icon name="building" />{navigation}</li>}
        />
        <div className="plugin-page">
          <div className="demo-pane-heading plugin-page-heading">
            <span>Capybara</span><span aria-hidden="true">/</span><span>{navigation}</span>
          </div>
          <div className="plugin-tabs" role="tablist" aria-label={navigation}>
            {examples.map((id) => (
              <button
                key={id}
                type="button"
                id={`plugin-tab-${id}`}
                role="tab"
                aria-selected={active === id}
                aria-controls={`plugin-panel-${id}`}
                tabIndex={active === id ? 0 : -1}
                onClick={() => setActive(id)}
                onKeyDown={switchWithKeyboard}
              >
                {cases[id].name}
              </button>
            ))}
          </div>
          {examples.map((id) => <ExamplePage key={id} id={id} content={cases[id]} hidden={active !== id} />)}
        </div>
      </div>
    </figure>
  );
}
