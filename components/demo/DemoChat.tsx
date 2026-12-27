import type { Dict } from "@/content/types";
import { reached, type StepId } from "@/lib/timeline";
import { Icon } from "../icons";

type Copy = Dict["demo"];

/** The conversation: the question, the process block, the reply, the approval and the composer. */
export function DemoChat({ copy, step }: { copy: Copy; step: StepId }) {
  const s = copy.steps;
  const rows: { at: StepId; icon: string; tool?: string; arg: string }[] = [
    { at: "think", icon: "bulb", arg: s.think },
    { at: "connector", icon: "plug", tool: s.connector.tool, arg: s.connector.arg },
    { at: "read", icon: "file", tool: s.read.tool, arg: s.read.arg },
    { at: "bash", icon: "terminal", tool: s.bash.tool, arg: s.bash.arg },
    { at: "write", icon: "edit", tool: s.write.tool, arg: s.write.arg },
  ];
  const r = copy.reply;
  const a = copy.approval;
  const decided = reached(step, "submitted");
  return (
    <div className="d-chat-col">
      <div className="d-thread">
        <div className="d-bubble">{copy.ask}</div>
        <div className="d-process">
          {rows
            .filter((row) => reached(step, row.at))
            .map((row) => (
              <div className="d-step" key={row.at} data-current={step === row.at}>
                <Icon name={row.icon} />
                {row.tool ? (
                  <>
                    <b>{row.tool}</b>
                    <span>{row.arg}</span>
                  </>
                ) : (
                  <span>{row.arg}</span>
                )}
                {!row.tool && <Icon name="chevron-right" />}
              </div>
            ))}
        </div>
        {reached(step, "reply") && (
          <p className="d-reply">
            {r.before}
            <b>{r.amount}</b>
            {r.middle}
            <u>{r.file}</u>
            {r.after}
            <b className="d-acc">{r.skill}</b>
            {r.end}
          </p>
        )}
        {reached(step, "approval") && (
          <div className="d-approval" data-decided={decided}>
            <div className="d-approval-head">
              <span className="d-dot accent" />
              <b>{a.need}</b>
              <span>{a.kind}</span>
              <span className="d-faint">{a.tool}</span>
            </div>
            {!decided && (
              <>
                <dl className="d-kv">
                  {a.fields.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="d-actions">
                  <span className="d-btn primary">{a.approve}</span>
                  <span className="d-btn">{a.approveSession}</span>
                  <span className="d-btn">{a.reject}</span>
                  <span className="d-policy">{a.policy}</span>
                </div>
              </>
            )}
          </div>
        )}
        {reached(step, "submitted") && (
          <p className="d-note">
            <Icon name="chat" />
            {copy.submitted}
          </p>
        )}
        {reached(step, "approved") && (
          <p className="d-note d-ok">
            <Icon name="check" />
            {copy.approved}
          </p>
        )}
      </div>
      <div className="d-composer">
        <p>{copy.composer.placeholder}</p>
        <div className="d-composer-tools">
          <Icon name="plus" />
          <span>
            {copy.composer.model}
            <Icon name="chevron" />
          </span>
          <span>
            {copy.composer.effort}
            <Icon name="chevron" />
          </span>
          <span className="d-send">
            <Icon name="send" />
          </span>
        </div>
      </div>
    </div>
  );
}
