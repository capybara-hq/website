"use client";

import { useRef, useState } from "react";
import { EX_INITIAL, EX_LOOP_MS, EX_TARGETS, type ExStepId, type ExTarget, exReached, exStepAt } from "@/lib/execution";
import { usePlayback, type Script } from "./demo/usePlayback";
import { Icon } from "./icons";
import { LogoMark } from "./pixel";
import { useSite } from "./site";

const SCRIPT: Script<ExStepId> = { stepAt: exStepAt, loopMs: EX_LOOP_MS, initial: EX_INITIAL };
const MACHINE_ICONS: Record<ExTarget, string> = { laptop: "laptop", sandbox: "box" };

/** Whether the run is between two steps, both included: the stretch a connector is lit for. */
function during(step: ExStepId, from: ExStepId, to: ExStepId) {
  return exReached(step, from) && exReached(to, step);
}

/**
 * The execution model as one request: asked in chat, reasoned and checked on the company server,
 * run on the employee's computer or a cloud sandbox. Each loop alternates the machine unless the
 * visitor picked one.
 */
export function Execution() {
  const { t } = useSite();
  const e = t.execution;
  const ref = useRef<HTMLDivElement>(null);
  const { step, loops, replay } = usePlayback(ref, SCRIPT);
  const [picked, setPicked] = useState<ExTarget | null>(null);
  const target = picked ?? EX_TARGETS[loops % EX_TARGETS.length];
  const run = e.runs[target];
  const at = (s: ExStepId) => exReached(step, s);
  const pick = (next: ExTarget) => {
    setPicked(next);
    replay();
  };
  return (
    <section className="section" id="execution" aria-labelledby="execution-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">{e.eyebrow}</p>
          <h2 className="section-title" id="execution-title">{e.title}</h2>
          <p className="section-line">{e.line}</p>
        </div>
        <div className="card grid-bg ex" ref={ref}>
          <div className="ex-switch seg" role="group" aria-label={e.eyebrow}>
            {EX_TARGETS.map((id) => (
              <button type="button" key={id} aria-pressed={target === id} onClick={() => pick(id)}>
                <Icon name={MACHINE_ICONS[id]} />{e.switch[id]}
              </button>
            ))}
          </div>
          <div className="ex-flow" aria-live="off">
            <div className="ex-col">
              <p className="ex-label"><span>1</span><Icon name="chat" />{e.columns.chat}</p>
              <div className="ex-pane ex-chat">
                <p className="ex-bubble">{run.ask}</p>
                {at("reply") && (
                  <div className="ex-reply">
                    <LogoMark width={16} height={12} />
                    <div><p>{run.reply}</p><span className="ex-file"><Icon name="file" />{run.file}</span></div>
                  </div>
                )}
              </div>
            </div>
            <div className="ex-arrows" aria-hidden="true">
              <span data-on={during(step, "ask", "think")}><Icon name="arrow-right" /></span>
              <span data-on={step === "reply"} className="back"><Icon name="arrow-right" /></span>
            </div>
            <div className="ex-col">
              <p className="ex-label"><span>2</span><Icon name="server" />{e.columns.server}</p>
              <div className="ex-pane ex-server">
                <div className="ex-server-head"><LogoMark width={20} height={14} /><b>Capybara</b></div>
                <ul>
                  <li data-on={at("think")}><Icon name="spark" />{e.server.think}</li>
                  <li data-on={at("profile")}><Icon name="check" />{run.profile}</li>
                  <li data-on={at("review")}><Icon name="check" />{e.server.review}</li>
                </ul>
                <p className="ex-foot">{e.server.footer}</p>
              </div>
            </div>
            <div className="ex-arrows" aria-hidden="true">
              <span data-on={during(step, "review", "cmd1")}><Icon name="arrow-right" /></span>
              <span data-on={during(step, "out2", "reply")} className="back"><Icon name="arrow-right" /></span>
            </div>
            <div className="ex-col">
              <p className="ex-label"><span>3</span><Icon name={MACHINE_ICONS[target]} />{run.machine}</p>
              <div className="ex-pane ex-term">
                <div className="ex-term-bar"><i /><i /><i /><span className="ex-status"><span className="ex-dot" />{run.status}</span></div>
                <pre className="mono">
                  {at("cmd1") && <span className="ex-line"><b>$</b> {run.cmd1}{"\n"}</span>}
                  {at("out1") && <span className="ex-line ex-out">{run.out1}{"\n"}</span>}
                  {at("cmd2") && <span className="ex-line"><b>$</b> {run.cmd2}{"\n"}</span>}
                  {at("out2") && <span className="ex-line ex-ok">✓ {run.out2}</span>}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
