import type { Dict } from "@/content/types";
import { reached, type StepId } from "@/lib/timeline";

const CONTEXT: Partial<Record<StepId, number>> = {
  ask: 12,
  think: 14,
  connector: 18,
  read: 22,
  bash: 25,
  write: 27,
  reply: 29,
  approval: 30,
};

/** The right panel: context, to-dos and files fill in as the run goes. */
export function DemoPanel({
  copy,
  file,
  step,
}: {
  copy: Dict["demo"]["panel"];
  file: string;
  step: StepId;
}) {
  const percent = CONTEXT[step] ?? 31;
  // The last item stays current at the end: the skill is in the org, the run is still open (spec §2).
  const done = [reached(step, "connector"), reached(step, "read"), reached(step, "write"), false];
  const current = done.indexOf(false);
  const files: [string, string, string, StepId][] = [
    ["XLSX", file, "18 KB", "reply"],
    ["MD", "SKILL.md", "2 KB", "write"],
    ["PY", "check.py", "4 KB", "write"],
  ];
  const shown = files.filter((f) => reached(step, f[3]));
  return (
    <div className="d-panel">
      <section className="d-card">
        <header>
          {copy.context}
          <span>{percent}%</span>
        </header>
        <div className="d-bar">
          <span style={{ width: `${percent}%` }} />
        </div>
        <dl className="d-facts">
          {copy.facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="d-card">
        <header>
          {copy.todo}
          <span className="d-muted">{done.filter(Boolean).length} / 4</span>
        </header>
        <ul className="d-todos">
          {copy.todos.map((todo, i) => (
            <li
              key={todo}
              data-done={done[i]}
              data-current={i === current && reached(step, "write")}
            >
              {todo}
            </li>
          ))}
        </ul>
      </section>
      <section className="d-card">
        <header>
          {copy.files}
          <span className="d-muted">{shown.length}</span>
        </header>
        <ul className="d-files">
          {shown.map(([ext, name, size]) => (
            <li key={name}>
              <span className="d-ext">{ext}</span>
              {name}
              <span className="d-muted">{size}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
