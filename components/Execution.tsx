"use client";

import { useRef, useState } from "react";
import {
  beam,
  deviceOfRun,
  EX_DEVICES,
  EX_INITIAL,
  EX_LOOP_MS,
  EX_RUNS,
  type ExRun,
  type ExStepId,
  exReached,
  exStepAt,
  runOfLoop,
} from "@/lib/execution";
import { type Script, usePlayback } from "./demo/usePlayback";
import { Icon } from "./icons";
import { LogoMark } from "./pixel";
import { useSite } from "./site";

const SCRIPT: Script<ExStepId> = { stepAt: exStepAt, loopMs: EX_LOOP_MS, initial: EX_INITIAL };
const RUN_ICONS: Record<ExRun, string> = {
  computer: "terminal",
  browser: "globe",
  agents: "agent",
};
const RUN_PLUGINS: Record<ExRun, string> = {
  computer: "device-local",
  browser: "browser",
  agents: "local-agents",
};

/** What a device screen shows once a run has finished there. */
function ScreenRun({
  run,
}: {
  run: { url?: string; lines: readonly [string, string]; live?: string };
}) {
  return (
    <>
      {run.url && (
        <span className="ex-url">
          <Icon name="globe" />
          {run.url}
        </span>
      )}
      <span className="ex-line">
        <DeviceLine text={run.lines[0]} />
      </span>
      <span className="ex-line ex-ok">
        <Icon name="check" />
        <DeviceLine text={run.lines[1]} />
      </span>
      {run.live && (
        <span className="ex-live">
          <span className="ex-dot" />
          {run.live}
        </span>
      )}
    </>
  );
}

/** An idle device: its status, then its setup under the org policy. */
function IdleScreen({
  copy,
  asleep,
}: {
  copy: { idle: string; specs: readonly [string, string] };
  asleep: boolean;
}) {
  return (
    <>
      <span className="ex-idle">
        <span className="ex-dot" data-asleep={asleep} />
        {copy.idle}
      </span>
      {copy.specs.map((spec) => (
        <span className="ex-spec" key={spec}>
          {spec}
        </span>
      ))}
    </>
  );
}

/** A device line: "Claude Code  fixed #142" shows the agent's name in bold. */
function DeviceLine({ text }: { text: string }) {
  const [head, ...rest] = text.split("  ");
  return rest.length ? (
    <>
      <b>{head}</b> {rest.join("  ")}
    </>
  ) : (
    text
  );
}

/**
 * Where agents think and where they act: the private server reasons and keeps the artifacts; a
 * command goes down to one device (an employee's computer or a team's sandbox), and the result comes
 * back up to be shared, referenced and audited. Each loop shows one highlight on its device.
 */
export function Execution() {
  const { t } = useSite();
  const e = t.execution;
  const ref = useRef<HTMLDivElement>(null);
  const { step, loops, reducedMotion, replay } = usePlayback(ref, SCRIPT);
  const [picked, setPicked] = useState<ExRun | null>(null);
  const runId = picked ?? runOfLoop(loops);
  const run = e.runs[runId];
  const active = deviceOfRun(runId);
  const at = (s: ExStepId) => exReached(step, s);
  const flow = beam(step);
  const pick = (next: ExRun) => {
    setPicked(next);
    // Under reduced motion the picked highlight shows its finished run instead of playing.
    if (!reducedMotion) replay();
  };
  return (
    <section className="section" id="execution" aria-labelledby="execution-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">{e.eyebrow}</p>
          <h2 className="section-title" id="execution-title">
            {e.title}
          </h2>
          <p className="section-line">{e.line}</p>
        </div>
        <div className="card grid-bg ex" ref={ref}>
          <div className="ex-server">
            <div className="ex-server-head">
              <LogoMark width={20} height={14} />
              <b>{e.server.title}</b>
              <span className="ex-here">
                <Icon name="cpu" />
                {e.server.here}
              </span>
            </div>
            <div className="ex-server-body">
              <div>
                <p className="ex-sub">{e.server.reasoning}</p>
                <ul className="ex-stream">
                  <li data-on={at("think")}>
                    <Icon name="spark" />
                    {e.server.think.replace("{x}", run.thought)}
                  </li>
                  <li data-on={at("profile")}>
                    <Icon name="check" />
                    {run.profile}
                  </li>
                  <li data-on={at("review")}>
                    <Icon name="check" />
                    {run.gate}
                  </li>
                  <li data-on={at("send")}>
                    <Icon name="arrow-right" />
                    {e.server.send.replace("{x}", e.devices[active].name)}
                  </li>
                </ul>
              </div>
              <div>
                <p className="ex-sub">{e.server.shared}</p>
                {/* The rows keep their place before the artifact returns, so the card never grows. */}
                <div className="ex-shared">
                  {at("back") ? (
                    <div className="ex-artifact" key={runId}>
                      <Icon name="file" />
                      <b>{run.out}</b>
                      <span>{e.devices[active].team}</span>
                    </div>
                  ) : (
                    <div className="ex-artifact ex-waiting">
                      <Icon name="file" />
                      <span>{e.server.waiting.replace("{x}", e.devices[active].name)}</span>
                    </div>
                  )}
                  <ul className="ex-events">
                    <li data-on={at("share")}>
                      <Icon name="users" />
                      {run.share}
                    </li>
                    <li data-on={at("ref")}>
                      <Icon name="chat" />
                      {run.ref}
                    </li>
                    <li data-on={at("audit")}>
                      <Icon name="history" />
                      {run.audit}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="ex-policy">
            <span className="ex-policy-label">
              <Icon name="shield" />
              {e.policy.label}
            </span>
            {e.policy.items.map((item) => (
              <span className="ex-policy-item" key={item}>
                {item}
              </span>
            ))}
          </div>

          <div className="ex-devices">
            {EX_DEVICES.map((device) => {
              const on = device.id === active;
              const copy = e.devices[device.id];
              return (
                <div className="ex-device-cell" key={device.id}>
                  <span
                    className="ex-stem"
                    data-flow={on ? (flow ?? "rest") : "off"}
                    aria-hidden="true"
                  >
                    <i />
                  </span>
                  <div className="ex-device" data-on={on}>
                    <div className="ex-device-head">
                      <span className="tile">
                        <Icon name={device.kind === "laptop" ? "laptop" : "box"} />
                      </span>
                      <span className="ex-device-name">
                        <b>{copy.name}</b>
                        <span>
                          {copy.team} · {e.kinds[device.kind]}
                        </span>
                      </span>
                    </div>
                    <div className="ex-screen mono">
                      {/* Every run's finished screen, invisible, reserves the tallest height. */}
                      {EX_RUNS.map((id) => (
                        <div className="ex-layer ex-ghost" aria-hidden="true" key={id}>
                          <ScreenRun run={e.runs[id]} />
                        </div>
                      ))}
                      <div className="ex-layer ex-ghost" aria-hidden="true">
                        <IdleScreen copy={copy} asleep={device.kind === "sandbox"} />
                      </div>
                      <div className="ex-layer">
                        {on && at("cmd") ? (
                          <>
                            {run.url && (
                              <span className="ex-url">
                                <Icon name="globe" />
                                {run.url}
                              </span>
                            )}
                            <span className="ex-line">
                              <DeviceLine text={run.lines[0]} />
                            </span>
                            {at("out") && (
                              <span className="ex-line ex-ok">
                                <Icon name="check" />
                                <DeviceLine text={run.lines[1]} />
                              </span>
                            )}
                            {run.live && (
                              <span className="ex-live">
                                <span className="ex-dot" />
                                {run.live}
                              </span>
                            )}
                          </>
                        ) : (
                          <IdleScreen copy={copy} asleep={device.kind === "sandbox"} />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="ex-foot">
            <span className="ex-here">
              <Icon name="laptop" />
              {e.here}
            </span>
            <fieldset className="ex-highlights" aria-label={e.here}>
              {EX_RUNS.map((id) => (
                <button type="button" key={id} aria-pressed={runId === id} onClick={() => pick(id)}>
                  <Icon name={RUN_ICONS[id]} />
                  {e.runs[id].highlight}
                  <span className="mono">{RUN_PLUGINS[id]}</span>
                </button>
              ))}
            </fieldset>
          </div>
        </div>
      </div>
    </section>
  );
}
