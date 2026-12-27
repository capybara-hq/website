"use client";

import { useState } from "react";
import { Phone } from "@/components/Phone";
import { journey } from "@/content/journey";
import { Icon } from "./icons";
import { useSite } from "./site";

export { Tour } from "@/components/WorkspaceTour";

const plugins = "https://github.com/capybara-hq/plugins/tree/main/plugins/";
const integrations = ["DeepSeek", "OpenAI", "Anthropic", "GitHub", "Slack", "Lark", "Docker"];

function devicePathIcon(index: number, mode: number): string {
  if (index === 0) return "phone";
  if (index === 1) return mode ? "server" : "chat";
  return "laptop";
}

export function Hero() {
  const { lang } = useSite();
  const copy = journey[lang];
  return (
    <>
      <section className="valley" aria-labelledby="intro">
        <div className="landscape" aria-hidden="true" />
        <div className="wrap intro-wrap">
          <div className="release">
            <span />
            {copy.badge}
          </div>
          <h1 id="intro">
            {copy.first} <br />
            {copy.last}
            <em>{lang === "zh" ? "。" : "."}</em>
          </h1>
          <p>{copy.intro}</p>
          <div className="actions">
            <a className="btn primary" href="#self-host">
              <Icon name="terminal" />
              {copy.start}
            </a>
            <a className="btn secondary" href="#workspace">
              {copy.tour}
              <Icon name="arrow-right" />
            </a>
          </div>
        </div>
      </section>
      <div className="integrations">
        <div className="wrap">
          {integrations.map((name) => (
            <a key={name} href={`${plugins}${name.toLowerCase()}`}>
              <img src={`/logos/${name.toLowerCase()}.svg`} alt="" width={24} height={24} />
              {name === "Lark" && lang === "zh" ? "飞书" : name}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}

export function Devices() {
  const { lang } = useSite();
  const copy = journey[lang];
  const [mode, setMode] = useState(0);
  const item = copy.modes[mode];
  return (
    <section className="wrap section" id="devices">
      <div className="routes">
        <div className="route-text">
          <p className="eyebrow">{copy.access}</p>
          <h2 className="section-title">{copy.accessTitle}</h2>
          <div className="choices">
            {copy.modes.map((m, i) => (
              <button
                type="button"
                key={m.label}
                aria-pressed={mode === i}
                onClick={() => setMode(i)}
              >
                {m.label}
              </button>
            ))}
          </div>
          <p className="explanation">{item.detail}</p>
          <ol className="device-path">
            {item.nodes.map(([label, sub], i) => (
              <li key={label}>
                <Icon name={devicePathIcon(i, mode)} />
                <span>
                  <b>{label}</b>
                  {sub}
                </span>
              </li>
            ))}
          </ol>
          <a
            className="inline-link"
            href={`${plugins}${mode === 0 ? "local-agents" : "device-local"}`}
          >
            {item.link}
            <Icon name="external" />
          </a>
          <small className="mobile-note">
            {lang === "zh" ? "移动网页实景演示 · 示例数据" : "Mobile web preview · Sample data"}
          </small>
        </div>
        <Phone key={lang + mode} mode={mode} lang={lang} />
      </div>
    </section>
  );
}
