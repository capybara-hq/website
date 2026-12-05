"use client";

import { MAC_DMG } from "@/lib/downloads";
import { Icon } from "./icons";
import { useSite } from "./site";

export function Hero() {
  const { t } = useSite();
  const hero = t.home.hero;
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <a className="hero-badge" href="#download">
          <span className="dot" />
          {hero.badge}
          <Icon name="chevron-right" />
        </a>
        <h1 id="hero-title">{hero.title}</h1>
        <p className="hero-line">{hero.line}</p>
        <div className="hero-ctas">
          <a className="btn primary" href={MAC_DMG}>
            <Icon name="download" />
            {hero.download}
          </a>
          <a className="btn secondary" href="#self-host">
            <Icon name="terminal" />
            {hero.selfHost}
          </a>
        </div>
        <p className="hero-also">
          {hero.also} · <a href="#download">{hero.allDownloads}</a>
        </p>
      </div>
    </section>
  );
}
