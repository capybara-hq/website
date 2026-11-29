"use client";

import { useRef, useState } from "react";
import type { Rich } from "@/content/types";
import { MARKETPLACE, PLUGIN_GROUPS, type PluginGroup } from "@/lib/plugins";
import { Icon } from "./icons";
import { OverviewMap } from "./OverviewMap";
import { LogoMark } from "./pixel";
import { Section } from "./Section";
import { useSite } from "./site";

function RichText({ parts }: { parts: Rich }) {
  return (
    <>
      {parts.map((p, i) => (typeof p === "string" ? p : <code key={i}>{p.code}</code>))}
    </>
  );
}

export function Overview() {
  const { t } = useSite();
  return (
    <Section id="map" title={t.map.title} lead={t.map.lead}>
      <OverviewMap />
    </Section>
  );
}

export function Features() {
  const { t } = useSite();
  const { pillars, items } = t.features;
  const icons = ["shield", "users", "building"];

  return (
    <Section id="features" title={t.features.title} lead={t.features.lead}>
      <div className="pillars">
        {pillars.map((feature, index) => (
          <article className="pillar" key={feature.title}>
            <span className="pillar-icon" aria-hidden="true"><Icon name={icons[index]} /></span>
            <h3>{feature.title}</h3>
            <p>{feature.desc}</p>
          </article>
        ))}
      </div>
      <div className="more-features">
        {items.map((feature) => (
          <article key={feature.title}>
            <h3>{feature.title}</h3>
            <p>{feature.desc}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Plugins() {
  const { t } = useSite();
  const groups = Object.keys(PLUGIN_GROUPS) as PluginGroup[];

  return (
    <Section id="plugins" title={t.plugins.title} lead={t.plugins.lead}>
      <div className="plugin-grid">
        {groups.map((key) => (
          <div className="plugin-group" key={key}>
            <h3>{t.plugins.groups[key]}</h3>
            <ul>
              {PLUGIN_GROUPS[key].map(([name, slug]) => (
                <li key={slug}>
                  <a href={`${MARKETPLACE}/tree/main/plugins/${slug}`}>{t.plugins.names[slug] ?? name}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <a className="text-link" href={MARKETPLACE}>
        {t.plugins.catalog}<Icon name="arrow" />
      </a>
    </Section>
  );
}

const SECRETS = `{
    echo "POSTGRES_PASSWORD=$(openssl rand -hex 24)"
    echo "CAPYBARA_MASTER_KEY=$(openssl rand -base64 32)"
    echo "CAPYBARA_S3_ACCESS_KEY=$(openssl rand -hex 24)"
    echo "CAPYBARA_S3_SECRET_KEY=$(openssl rand -hex 24)"
    echo "CAPYBARA_SETUP_TOKEN=$(openssl rand -hex 16)"
  } > .env`;

export function Deploy() {
  const { t } = useSite();
  const cmd = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    const text = (cmd.current?.innerText ?? "").replace(/^\$ /gm, "");
    try {
      await navigator.clipboard.writeText(text);
    } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <Section id="deploy" title={t.deploy.title} lead={t.deploy.lead}>
      <div className="body deploy">
        <ol className="steps">
          {t.deploy.steps.map((s) => (
            <li key={s.title}>
              <div>
                <h3>{s.title}</h3>
                <p>
                  <RichText parts={s.desc} />
                </p>
              </div>
            </li>
          ))}
        </ol>
        <div className="code">
          <div className="code-top">
            <a href="https://github.com/capybara-hq/core/releases">{t.deploy.releases}</a>
            <button type="button" className="copy" onClick={copy}>
              <Icon name="copy" />
              <span>{copied ? t.deploy.copied : t.deploy.copy}</span>
            </button>
          </div>
          <pre ref={cmd}>
            <span className="p">$ </span>git clone --branch '&lt;release-tag&gt;' https://github.com/capybara-hq/core.git &amp;&amp;{"\n"}
            cd core/docker &amp;&amp;{"\n"}
            {SECRETS}
            {" &&\n"}
            docker compose up -d
          </pre>
        </div>
      </div>
    </Section>
  );
}

export function Contact() {
  const { t } = useSite();
  return (
    <Section id="contact" title={t.contact.title} lead={t.contact.lead}>
      <div className="contact-mark" aria-hidden="true"><LogoMark width={196} height={140} /></div>
      <div>
        <div className="contact">
          {t.contact.items.map((c) => (
            <div key={c.title}>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
            </div>
          ))}
        </div>
        <div className="contact-cta">
          <a className="btn primary" href="https://github.com/capybara-hq/core">
            <Icon name="github" />
            <span>capybara-hq/core</span>
          </a>
          <a className="btn secondary" href="https://github.com/capybara-hq/core/discussions">
            <span>{t.contact.discuss}</span>
            <Icon name="arrow" />
          </a>
        </div>
      </div>
    </Section>
  );
}
