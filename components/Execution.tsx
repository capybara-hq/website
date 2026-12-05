"use client";

import type { PluginId } from "@/lib/plugins";
import { Icon } from "./icons";
import { LogoMark } from "./pixel";
import { useSite } from "./site";

const SERVER_ICONS = ["cpu", "shield", "history"];
const TARGETS: readonly { id: "laptop" | "sandbox"; icon: string; plugins: readonly PluginId[] }[] = [
  { id: "laptop", icon: "laptop", plugins: ["device-local", "local-agents"] },
  { id: "sandbox", icon: "box", plugins: ["device-docker", "device-e2b"] },
];
const CAP_ICONS = ["terminal", "file", "globe"];

/** The execution model: reasoning and permissions in the deployment, hands on an employee's computer or a sandbox. */
export function Execution() {
  const { t } = useSite();
  const e = t.execution;
  return (
    <section className="section" id="execution" aria-labelledby="execution-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">{e.eyebrow}</p>
          <h2 className="section-title" id="execution-title">{e.title}</h2>
          <p className="section-line">{e.line}</p>
        </div>
        <div className="card grid-bg ex">
          <div className="ex-server">
            <div className="ex-server-head"><LogoMark width={22} height={16} /><b>{e.server.title}</b></div>
            <ul>
              {e.server.rows.map((row, i) => <li key={row}><Icon name={SERVER_ICONS[i]} />{row}</li>)}
            </ul>
          </div>
          <div className="ex-links" aria-hidden="true">
            {TARGETS.map((target) => <span className="ex-link" key={target.id}><i /></span>)}
            <span className="ex-guard"><Icon name="lock" />{e.guard}</span>
          </div>
          <div className="ex-targets">
            {TARGETS.map((target) => (
              <div className="ex-target" key={target.id}>
                <span className="tile"><Icon name={target.icon} /></span>
                <div className="ex-target-body">
                  <b>{e.targets[target.id].title}</b>
                  <p>{e.targets[target.id].line}</p>
                  <div className="ex-plugins">
                    {target.plugins.map((id) => <span className="chip mono" key={id}>{id}</span>)}
                  </div>
                </div>
              </div>
            ))}
            <div className="ex-caps">
              {e.caps.map((cap, i) => <span key={cap}><Icon name={CAP_ICONS[i]} />{cap}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
