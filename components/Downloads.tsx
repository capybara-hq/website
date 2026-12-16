"use client";

import { CLIENT_VERSION, PLATFORMS, type PlatformId } from "@/lib/downloads";
import { Icon } from "./icons";
import { useSite } from "./site";

const PLATFORM_ICONS: Record<PlatformId, string> = {
  mac: "apple",
  windows: "windows11",
  linux: "linux",
};

/** Section 6: the desktop client, one column per platform; only built platforms link. */
export function Downloads() {
  const { t, lang } = useSite();
  const d = t.downloads;
  return (
    <section className="section" id="download" aria-labelledby="download-title">
      <div className="wrap">
        <div className="section-head dl-intro">
          <div>
            <p className="eyebrow">{d.eyebrow}</p>
            <h2 className="section-title" id="download-title">
              {d.title}
            </h2>
            <p className="section-line">{d.line}</p>
          </div>
          <a
            className="inline-link"
            href={
              "https://github.com/capybara-hq/clients/releases/tag/v" +
              CLIENT_VERSION
            }
          >
            {lang === "zh" ? "版本说明" : "Release notes"} · v{CLIENT_VERSION}{" "}
            <Icon name="external" />
          </a>
        </div>
        <div className="dl-grid">
          {PLATFORMS.map((platform) => (
            <div
              className="dl-card"
              key={platform.id}
              data-live={platform.live}
            >
              <div className="dl-head">
                <img
                  alt=""
                  width="24"
                  height="24"
                  data-os={platform.id}
                  src={"/platform/" + PLATFORM_ICONS[platform.id] + ".svg"}
                />
                <b>{d.platforms[platform.id]}</b>
                {!platform.live && <span className="dl-soon">{d.soon}</span>}
              </div>
              <ul className="dl-rows">
                {platform.rows.map((row) => {
                  const body = (
                    <>
                      <span className="dl-label">
                        {d.rows[row.id]}
                        {row.ext.split(" · ").map((ext) => (
                          <span className="dl-ext" key={ext}>
                            {ext}
                          </span>
                        ))}
                      </span>
                      {row.href && (
                        <span className="dl-version">v{CLIENT_VERSION}</span>
                      )}
                      {row.href && <Icon name="download" />}
                    </>
                  );
                  return (
                    <li key={row.id}>
                      {row.href ? (
                        <a className="dl-row" href={row.href}>
                          {body}
                        </a>
                      ) : (
                        <span className="dl-row">{body}</span>
                      )}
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
