"use client";

import { useState } from "react";
import {
  ENTRIES,
  type EntryId,
  RESOURCES,
  type ResourceId,
  SOCKETS,
  type SocketId,
  TRACE,
} from "@/lib/architecture";
import { Icon } from "./icons";
import { LogoMark } from "./pixel";
import { useSite } from "./site";

const ENTRY_ICONS: Record<EntryId, string> = {
  web: "monitor",
  mobile: "phone",
  im: "chat",
  sso: "users",
};
const RESOURCE_ICONS: Record<ResourceId, string> = {
  models: "cpu",
  erp: "db",
  api: "server",
  saas: "cloud",
  laptop: "laptop",
  sandbox: "box",
  storage: "hdd",
};
const SOCKET_ICONS: Record<SocketId, string> = {
  model: "cpu",
  channel: "chat",
  connector: "plug",
  execution: "box",
  storage: "hdd",
  identity: "key",
  ui: "palette",
  skills: "spark",
};
const CAP_ICONS = ["shield", "users", "history", "lock"];

/** Section 4: the kernel as the enterprise control plane, every capability a plugin socket. */
export function Architecture() {
  const { t } = useSite();
  const a = t.arch;
  const [active, setActive] = useState<SocketId | null>(null);
  const dimEntry = (e: EntryId) => active !== null && !TRACE[active].entries.includes(e);
  const dimResource = (r: ResourceId) => active !== null && !TRACE[active].resources.includes(r);
  return (
    <section className="section" id="architecture" aria-labelledby="architecture-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">{a.eyebrow}</p>
          <h2 className="section-title" id="architecture-title">
            {a.title}
          </h2>
          <p className="section-line">{a.line}</p>
        </div>
        <div className="card grid-bg arch">
          <div className="arch-col">
            <p className="arch-label">{a.entriesTitle}</p>
            {ENTRIES.map((e) => (
              <div className="arch-res" key={e} data-dim={dimEntry(e)}>
                <span className="tile">
                  <Icon name={ENTRY_ICONS[e]} />
                </span>
                {a.entries[e]}
              </div>
            ))}
          </div>
          <div className="arch-boundary">
            <span className="arch-boundary-label">{a.boundary}</span>
            <div className="arch-kernel">
              <div className="arch-kernel-head">
                <LogoMark width={22} height={16} />
                <b>{a.kernel}</b>
                <span>{a.controlPlane}</span>
              </div>
              <div className="arch-caps">
                {a.caps.map((cap, i) => (
                  <div className="arch-cap" key={cap.title}>
                    <Icon name={CAP_ICONS[i]} />
                    <b>{cap.title}</b>
                    <span>{cap.line}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="arch-drops" aria-hidden="true">
              {SOCKETS.map((s) => (
                <span key={s} />
              ))}
            </div>
            <fieldset
              className="arch-sockets"
              aria-label={a.socketNote}
              onMouseLeave={(e) => {
                if (!e.currentTarget.contains(document.activeElement)) setActive(null);
              }}
            >
              {SOCKETS.map((s) => (
                <button
                  type="button"
                  className="arch-socket"
                  key={s}
                  data-dim={active !== null && active !== s}
                  data-active={active === s}
                  onClick={() => setActive((a) => (a === s ? null : s))}
                  onMouseEnter={() => setActive(s)}
                  onFocus={() => setActive(s)}
                  onBlur={() => setActive(null)}
                >
                  <span className="arch-plug">
                    <span className="tile">
                      <Icon name={SOCKET_ICONS[s]} />
                    </span>
                  </span>
                  {a.sockets[s]}
                </button>
              ))}
            </fieldset>
            <p className="arch-note">{a.socketNote}</p>
          </div>
          <div className="arch-col">
            <p className="arch-label">{a.resourcesTitle}</p>
            {RESOURCES.map((r) => (
              <div className="arch-res" key={r} data-dim={dimResource(r)}>
                <span className="tile">
                  <Icon name={RESOURCE_ICONS[r]} />
                </span>
                {a.resources[r]}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
