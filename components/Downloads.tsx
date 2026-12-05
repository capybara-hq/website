"use client";

import { CLIENT_VERSION, PLATFORMS, type PlatformId } from "@/lib/downloads";
import { Icon } from "./icons";
import { useSite } from "./site";

const PLATFORM_ICONS: Record<PlatformId, string> = { mac: "laptop", windows: "monitor", linux: "terminal" };

/** Section 6: the desktop client, one column per platform; only built platforms link. */
export function Downloads() {
  const { t } = useSite();
  const d = t.home.downloads;
  const rows: Record<string, string> = d.rows;
  return (
    <section className="section" id="download" aria-labelledby="download-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">{d.eyebrow}</p>
          <h2 className="section-title" id="download-title">{d.title}</h2>
          <p className="section-line">{d.line}</p>
        </div>
        <div className="dl-grid">
          {PLATFORMS.map((platform) => (
            <div className="card dl-card" key={platform.id} data-live={platform.live}>
              <div className="dl-head">
                <span className="tile"><Icon name={PLATFORM_ICONS[platform.id]} /></span>
                <b>{d.platforms[platform.id]}</b>
                {!platform.live && <span className="dl-soon">{d.soon}</span>}
              </div>
              <ul className="dl-rows">
                {platform.rows.map((row) => {
                  const body = (
                    <>
                      <span className="dl-label">{rows[row.id]}<span className="dl-ext">{row.ext}</span></span>
                      {row.href && <span className="dl-version">v{CLIENT_VERSION}</span>}
                      <Icon name="download" />
                    </>
                  );
                  return (
                    <li key={row.id}>
                      {row.href ? <a className="dl-row" href={row.href}>{body}</a> : <span className="dl-row" aria-disabled="true">{body}</span>}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
