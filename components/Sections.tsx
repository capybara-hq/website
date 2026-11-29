"use client";

import { useEffect, useState } from "react";
import type { Rich } from "@/content/types";
import { MONTHLY_AMOUNTS, TOTAL } from "@/lib/finance-demo";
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

function FinanceDashboard() {
  const { lang, t } = useSite();
  const { dashboard } = t.plugins;
  const { headers, rows } = t.workspace.walkthrough.preview;
  const number = new Intl.NumberFormat(lang === "zh" ? "zh-CN" : "en-US");
  const maxRevenue = Math.max(...MONTHLY_AMOUNTS.map(({ revenue }) => revenue));

  return (
    <figure className="plugin-dashboard">
      <figcaption className="plugin-dashboard-header">
        <span><LogoMark width={23} height={16} />{dashboard.title}</span>
        <span>{dashboard.example}</span>
      </figcaption>
      <div className="plugin-dashboard-body">
        <p className="plugin-dashboard-period">{dashboard.period}</p>
        <dl className="plugin-metrics">
          <div><dt>{headers[1]}</dt><dd>{number.format(TOTAL.revenue)}</dd></div>
          <div><dt>{headers[2]}</dt><dd>{number.format(TOTAL.expenses)}</dd></div>
        </dl>
        <div className="plugin-chart">
          <p>{dashboard.monthlyRevenue}</p>
          <dl>
            {MONTHLY_AMOUNTS.map(({ revenue }, index) => (
              <div key={rows[index]}>
                <dt>{rows[index]}</dt>
                <dd>
                  <span className="plugin-bar" aria-hidden="true"><span style={{ width: `${revenue / maxRevenue * 100}%` }} /></span>
                  <span>{number.format(revenue)}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="plugin-dashboard-footer">
        <strong><Icon name="automations" />{dashboard.review}</strong>
        <span>{dashboard.sources}</span>
      </div>
    </figure>
  );
}

export function Plugins() {
  const { t } = useSite();
  const { plugins } = t;
  const groups = Object.keys(PLUGIN_GROUPS) as PluginGroup[];

  return (
    <section id="plugins" aria-labelledby="plugin-title">
      <div className="wrap">
        <div className="plugin-story">
          <div className="plugin-story-copy">
            <h2 id="plugin-title">{plugins.title}</h2>
            <p>{plugins.lead}</p>
            <dl className="plugin-paths">
              <div><dt>{plugins.skill.title}</dt><dd>{plugins.skill.desc}</dd></div>
              <div><dt>{plugins.extension.title}</dt><dd>{plugins.extension.desc}</dd></div>
            </dl>
            <a className="text-link" href={`${MARKETPLACE}/tree/main/plugins/example-board`}>
              {plugins.authorGuide}<Icon name="arrow" />
            </a>
          </div>
          <FinanceDashboard />
        </div>
        <h3 className="plugin-catalog-title">{plugins.marketplace}</h3>
        <div className="plugin-grid">
          {groups.map((key) => (
            <div className="plugin-group" key={key}>
              <h4>{plugins.groups[key]}</h4>
              <ul>
                {PLUGIN_GROUPS[key].map(([name, slug]) => (
                  <li key={slug}>
                    <a href={`${MARKETPLACE}/tree/main/plugins/${slug}`}>{plugins.names[slug] ?? name}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <a className="text-link" href={MARKETPLACE}>
          {plugins.catalog}<Icon name="arrow" />
        </a>
      </div>
    </section>
  );
}

type ShellToken = string | readonly [string, "command" | "option" | "value" | "variable" | "operator"];
const CREDENTIALS = [
  ["POSTGRES_PASSWORD", "-hex", "24"],
  ["CAPYBARA_MASTER_KEY", "-base64", "32"],
  ["CAPYBARA_S3_ACCESS_KEY", "-hex", "24"],
  ["CAPYBARA_S3_SECRET_KEY", "-hex", "24"],
  ["CAPYBARA_SETUP_TOKEN", "-hex", "16"],
] as const;

const SHELL_LINES: readonly (readonly ShellToken[])[] = [
  [["git", "command"], " clone ", ["--branch", "option"], " ", ["'<release-tag>'", "value"],
    " ", ["https://github.com/capybara-hq/core.git", "value"], " ", ["&&", "operator"]],
  [["cd", "command"], " ", ["core/docker", "value"], " ", ["&&", "operator"]],
  [["{", "operator"]],
  ...CREDENTIALS.map(([name, option, size]): ShellToken[] => [
    "    ", ["echo", "command"], ' "', [name, "variable"], "=", ["$(", "operator"],
    ["openssl", "command"], " rand ", [option, "option"], " ", [size, "value"], [")", "operator"], '"',
  ]),
  [["}", "operator"], " ", [">", "operator"], " ", [".env", "value"], " ", ["&&", "operator"]],
  [["docker", "command"], " compose up ", ["-d", "option"]],
];

const SHELL_SCRIPT = SHELL_LINES
  .map((line) => line.map((token) => typeof token === "string" ? token : token[0]).join(""))
  .join("\n");

export function Deploy() {
  const { t } = useSite();
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "copyFailed">("idle");
  useEffect(() => {
    if (copyStatus === "idle") return;
    const timer = window.setTimeout(() => setCopyStatus("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [copyStatus]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SHELL_SCRIPT);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("copyFailed");
    }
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
              <span aria-live="polite">{copyStatus === "idle" ? t.deploy.copy : t.deploy[copyStatus]}</span>
            </button>
          </div>
          <pre><code>{SHELL_LINES.map((line, row) => (
            <span key={row}>
              {row === 0 && <span className="p" aria-hidden="true">$ </span>}
              {line.map((token, index) => typeof token === "string"
                ? token
                : <span key={index} className={`shell-${token[1]}`}>{token[0]}</span>)}
              {row < SHELL_LINES.length - 1 && "\n"}
            </span>
          ))}</code></pre>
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
