"use client";

import { Icon } from "./icons";
import { ProductPreview } from "./ProductPreview";
import { useSite } from "./site";

export function Hero() {
  const { t } = useSite();

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-intro">
          <div>
            <p className="hero-category">{t.hero.category}</p>
            <h1 id="hero-title">{t.hero.title}</h1>
          </div>
          <div className="hero-details">
            <p className="lead">{t.hero.lead}</p>
            <div className="ctas">
              <a className="btn primary" href="#deploy">
                <span>{t.hero.deploy}</span>
                <Icon name="arrow" />
              </a>
              <a className="hero-source" href="https://github.com/capybara-hq/core">
                <Icon name="github" />
                <span>{t.hero.github}</span>
              </a>
            </div>
          </div>
        </div>
        <div id="workspace" className="hero-workspace">
          <ProductPreview />
        </div>
      </div>
    </section>
  );
}
