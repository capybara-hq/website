"use client";

import { Fragment } from "react";

import { Icon } from "./icons";
import { LogoMark } from "./pixel";
import { ProductPreview } from "./ProductPreview";
import { useSite } from "./site";

function ComposerPreview() {
  const { t } = useSite();
  const { demo } = t.hero;

  return (
    <figure className="composer-preview">
      <div className="composer-art" aria-hidden="true">
        <LogoMark className="px composer-mark" width={280} height={200} />
      </div>
      <figcaption className="composer-panel">
        <span className="composer-caption">{demo.caption}</span>
        <div className="composer-draft">
          <p>
            {demo.prompt.map((part, index) => typeof part === "string" ? (
              <Fragment key={index}>{part}</Fragment>
            ) : (
              <span key={part.kind} className="composer-token">
                {part.kind === "file" ? (
                  <span aria-hidden="true" className="composer-file">XLSX</span>
                ) : (
                  <img src="/logos/slack.svg" alt="" width={15} height={15} />
                )}
                {part.name}
              </span>
            ))}
          </p>
          <div className="composer-tools">
            <span><kbd>@</kbd> {demo.references}</span>
            <span className="composer-send" aria-hidden="true"><Icon name="send" /></span>
          </div>
        </div>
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
        <ComposerPreview />
      </div>
    </div>
  );
}

export function Workspace() {
  const { t } = useSite();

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
          </figcaption>
          <ProductPreview />
        </figure>
      </div>
    </section>
  );
}
