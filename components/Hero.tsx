"use client";

import { useEffect, useState } from "react";
import { Icon } from "./icons";
import { LogoMark } from "./pixel";
import { ProductPreview } from "./ProductPreview";
import { useSite } from "./site";

const RELEASES = "https://github.com/capybara-hq/core/releases";
const RELEASES_API = "https://api.github.com/repos/capybara-hq/core/releases?per_page=1";

function useLatestRelease(): string | undefined {
  const [tag, setTag] = useState<string>();
  useEffect(() => {
    const controller = new AbortController();
    fetch(RELEASES_API, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : []))
      .then((releases: Array<{ tag_name?: string }>) => {
        if (!controller.signal.aborted) setTag(releases[0]?.tag_name);
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  return tag;
}

function ApprovalPreview() {
  const { t } = useSite();
  const { demo } = t.hero;

  return (
    <figure className="approval-preview">
      <div className="approval-art" aria-hidden="true">
        <LogoMark className="px approval-mark" width={280} height={200} />
      </div>
      <figcaption className="approval-panel">
        <span className="approval-caption">{demo.caption}</span>
        <p className="approval-task">{demo.task}</p>
        <ol className="approval-events">
          <li>
            <span className="approval-event-icon" aria-hidden="true"><Icon name="check" /></span>
            <span>{demo.checked}</span>
          </li>
          <li>
            <span className="approval-event-icon" aria-hidden="true"><Icon name="shield" /></span>
            <div>
              <strong>{demo.approval}</strong>
              <p>{demo.action}</p>
            </div>
          </li>
        </ol>
      </figcaption>
    </figure>
  );
}

export function Hero() {
  const { t } = useSite();

  return (
    <div className="hero">
      <div className="wrap hero-top">
        <div className="hero-copy">
          <p className="hero-category">{t.hero.category}</p>
          <h1>
            <span>{t.hero.title[0]}</span>{" "}
            <span>{t.hero.title[1]}</span>
          </h1>
          <p className="lead">{t.hero.lead}</p>
          <div className="ctas">
            <a className="btn primary" href="#deploy">
              <span>{t.hero.deploy}</span>
              <Icon name="arrow" />
            </a>
            <a className="btn secondary" href="https://github.com/capybara-hq/core">
              <Icon name="github" />
              <span>{t.hero.github}</span>
            </a>
          </div>
        </div>
        <ApprovalPreview />
      </div>
    </div>
  );
}

export function Workspace() {
  const { t } = useSite();
  const release = useLatestRelease();

  return (
    <section id="workspace">
      <div className="wrap">
        <div className="head">
          <h2>{t.workspace.title}</h2>
          <p>{t.workspace.lead}</p>
        </div>
        <figure className="shot">
          <figcaption className="shot-caption">
            <span>{t.hero.cap}</span>
            <a href={RELEASES}>{release ?? t.hero.releases}</a>
          </figcaption>
          <ProductPreview />
        </figure>
      </div>
    </section>
  );
}
