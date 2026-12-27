import type { Dict } from "@/content/types";
import { reached, type StepId } from "@/lib/timeline";
import { Icon } from "../icons";
import { LogoMark } from "../pixel";

/** The workspace sidebar as core's nav redesign draws it (#54). */
export function DemoSidebar({ copy, step }: { copy: Dict["demo"]["sidebar"]; step: StepId }) {
  const nav: [string, string][] = [
    ["plus", copy.newChat],
    ["agent", copy.agents],
    ["automations", copy.automations],
    ["sliders", copy.personalize],
    ["kanban", copy.board],
  ];
  return (
    <aside className="d-side">
      <div className="d-row d-brand">
        <span className="d-brand-mark">
          <LogoMark width={22} height={16} />
          <b>CAPYBARA</b>
        </span>
        <span className="d-icons">
          <Icon name="search" />
          <Icon name="inbox" />
          <Icon name="sidebar" />
        </span>
      </div>
      <div className="d-row d-org">
        <span className="d-org-name">
          <span className="d-org-badge">A</span>
          <b>{copy.org}</b>
        </span>
        <span className="d-icons">
          <Icon name="updown" />
          <Icon name="gear" />
        </span>
      </div>
      {nav.map(([icon, label]) => (
        <div className="d-row" key={icon}>
          <Icon name={icon} />
          {label}
          {icon === "sliders" && reached(step, "approved") && <span className="d-badge">+1</span>}
        </div>
      ))}
      <div className="d-row">
        <Icon name="more" />
        {copy.more}
        <span className="d-end">
          <Icon name="chevron-right" />
        </span>
      </div>
      <hr className="d-rule" />
      <div className="d-group-head">
        {copy.conversations}
        <span className="d-icons">
          <Icon name="box" />
          <Icon name="list" />
        </span>
      </div>
      {copy.groups.map((group, g) => (
        <div key={group.name}>
          <div className="d-row d-group">
            <span>
              {group.name}
              <Icon name="chevron" />
            </span>
            <span className="d-end">
              <Icon name="plus" />
            </span>
          </div>
          {group.items.map((item, i) => (
            <div className="d-row d-chat" data-active={g === 0 && i === 0} key={item.title}>
              {item.dot && <span className={`d-dot ${item.dot}`} />}
              {item.title}
              {g === 0 && i === 0 && (
                <span className="d-end">
                  <Icon name="more" />
                </span>
              )}
            </div>
          ))}
        </div>
      ))}
      <div className="d-foot">
        <div className="d-row">
          <Icon name="shield" />
          {copy.admin}
          <span className="d-end">
            <Icon name="external" />
          </span>
        </div>
        <div className="d-row">
          <span className="d-avatar">{copy.userInitial}</span>
          {copy.user}
        </div>
      </div>
    </aside>
  );
}
