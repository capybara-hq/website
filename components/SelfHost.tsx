"use client";

import { useEffect, useState } from "react";
import { Icon } from "./icons";
import { useSite } from "./site";

type ShellToken =
  string | readonly [string, "command" | "option" | "value" | "variable" | "operator"];
const CREDENTIALS = [
  ["POSTGRES_PASSWORD", "-hex", "24"],
  ["CAPYBARA_DB_OWNER_PASSWORD", "-hex", "24"],
  ["CAPYBARA_DB_RUNTIME_PASSWORD", "-hex", "24"],
  ["CAPYBARA_DB_PROVISIONER_PASSWORD", "-hex", "24"],
  ["CAPYBARA_MASTER_KEY", "-base64", "32"],
  ["CAPYBARA_S3_ACCESS_KEY", "-hex", "24"],
  ["CAPYBARA_S3_SECRET_KEY", "-hex", "24"],
  ["CAPYBARA_SETUP_TOKEN", "-hex", "16"],
] as const;

const SHELL_LINES: readonly (readonly ShellToken[])[] = [
  [
    ["git", "command"],
    " clone ",
    ["--branch", "option"],
    " ",
    ["v0.1.0-rc.221", "value"],
    " ",
    ["https://github.com/capybara-hq/core.git", "value"],
    " ",
    ["&&", "operator"],
  ],
  [["cd", "command"], " ", ["core/docker", "value"], " ", ["&&", "operator"]],
  [["{", "operator"]],
  ...CREDENTIALS.map(([name, option, size]): ShellToken[] => [
    "    ",
    ["echo", "command"],
    ' "',
    [name, "variable"],
    "=",
    ["$(", "operator"],
    ["openssl", "command"],
    " rand ",
    [option, "option"],
    " ",
    [size, "value"],
    [")", "operator"],
    '"',
  ]),
  [["}", "operator"], " ", [">", "operator"], " ", [".env", "value"], " ", ["&&", "operator"]],
  [["docker", "command"], " compose up ", ["-d", "option"]],
];

const SHELL_LINE_ITEMS = SHELL_LINES.map((tokens, row) => ({
  key: `line-${row}`,
  first: row === 0,
  tokens: tokens.map((token, idx) => ({
    key: `line-${row}-tok-${idx}`,
    token,
  })),
}));

const SHELL_SCRIPT = SHELL_LINES.map((line) =>
  line.map((token) => (typeof token === "string" ? token : token[0])).join(""),
).join("\n");

/** Section 7: three steps beside the real commands; copy copies the commands only. */
export function SelfHost() {
  const { t, lang } = useSite();
  const s = t.selfHost;
  const [status, setStatus] = useState<"idle" | "copied" | "copyFailed">("idle");
  useEffect(() => {
    if (status === "idle") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [status]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SHELL_SCRIPT);
      setStatus("copied");
    } catch {
      setStatus("copyFailed");
    }
  };
  return (
    <section className="section" id="self-host" aria-labelledby="self-host-title">
      <div className="wrap sh">
        <div className="sh-text">
          <p className="eyebrow">{s.eyebrow}</p>
          <h2 className="section-title" id="self-host-title">
            {s.title}
          </h2>
          <p className="section-line">{s.line}</p>
          <ol className="sh-steps">
            {s.steps.map((step, i) => (
              <li key={step}>
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                {step}
              </li>
            ))}
          </ol>
          <a
            className="inline-link"
            href="https://github.com/capybara-hq/core/blob/v0.1.0-rc.221/docs/deploy/README.md"
          >
            {lang === "zh" ? "完整部署指南" : "Deployment guide"}
            <Icon name="external" />
          </a>
        </div>
        <div className="card sh-term">
          <div className="sh-bar">
            <span className="sh-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="mono sh-path">core/docker · bash</span>
            <button type="button" className="sh-copy" onClick={copy}>
              <Icon name={status === "copied" ? "check" : "copy"} />
              <span aria-live="polite">{status === "idle" ? s.copy : s[status]}</span>
            </button>
          </div>
          <pre className="mono">
            <code>
              {SHELL_LINE_ITEMS.map((line) => (
                <span key={line.key}>
                  {line.first && (
                    <span className="sh-p" aria-hidden="true">
                      ${" "}
                    </span>
                  )}
                  {line.tokens.map(({ key, token }) =>
                    typeof token === "string" ? (
                      token
                    ) : (
                      <span key={key} className={`sh-${token[1]}`}>
                        {token[0]}
                      </span>
                    ),
                  )}
                  {"\n"}
                </span>
              ))}
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}
