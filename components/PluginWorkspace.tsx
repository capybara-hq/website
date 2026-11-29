"use client";

import { useState } from "react";
import { DemoSidebar } from "./DemoSidebar";
import { Icon } from "./icons";
import { useSite } from "./site";

const EXAMPLES = {
  operations: {
    icon: "building",
    metrics: ["118", "94%", "3"],
    values: [18, 22, 16, 29, 33],
    scale: 40,
  },
  support: {
    icon: "chat",
    metrics: ["48", "14 min", "32"],
    values: [4, 12, 25, 7],
    scale: 30,
  },
} as const;

type Example = keyof typeof EXAMPLES;
const exampleIds: Example[] = ["operations", "support"];

export function PluginWorkspace() {
  const { t, lang } = useSite();
  const { cases, example } = t.plugins.workspace;
  const [active, setActive] = useState<Example>("operations");
  const content = cases[active];
  const data = EXAMPLES[active];

  return (
    <figure className="shot plugin-workspace">
      <figcaption className="shot-caption">{example}</figcaption>
      <div className="plugin-shell">
        <DemoSidebar
          shell={t.workspace.walkthrough.shell}
          extensionMenu={exampleIds.map((id) => (
            <li className="plugin-menu-item" key={id} data-active={active === id}>
              <button type="button" aria-pressed={active === id} aria-controls="plugin-page" onClick={() => setActive(id)}>
                <Icon name={EXAMPLES[id].icon} />{cases[id].name}
              </button>
            </li>
          ))}
        />
        <div className="plugin-page" id="plugin-page">
          <div className="demo-pane-heading plugin-page-heading">
            <span>Capybara</span><span aria-hidden="true">/</span><span>{content.name}</span>
            <span className="plugin-updated"><Icon name="agent" />{content.updated}</span>
          </div>
          <div className="plugin-page-body">
            <h3>{content.title}</h3>
            <dl className="plugin-metrics">
              {content.metrics.map((label, index) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{lang === "zh" && active === "support" && index === 1 ? "14 分钟" : data.metrics[index]}</dd>
                </div>
              ))}
            </dl>
            <div className="plugin-insights">
              <div className="plugin-chart" data-example={active}>
                <h4>{content.chart}</h4>
                <dl className="plugin-columns">
                  {data.values.map((value, index) => (
                    <div key={content.categories[index]}>
                      <dt>{content.categories[index]}</dt>
                      <dd>
                        <span>{value}</span>
                        <span className="plugin-bar" aria-hidden="true" style={{ height: `${value / data.scale * 100}%` }} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="plugin-queue">
                <h4>{content.queue}</h4>
                <ul>
                  {content.items.map((item, index) => (
                    <li key={item}><strong>{item}</strong><span>{content.notes[index]}</span></li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="plugin-sources"><Icon name="db" />{content.sources}</p>
          </div>
        </div>
      </div>
    </figure>
  );
}
