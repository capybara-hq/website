import { Icon } from "../icons";
import { LogoMark } from "../pixel";
import { NAMES, type SessionEntry, sessionTargetFrame, type Translate } from "./helpers";
import { Mark } from "./Mark";

export function TourSidebar({
  local,
  frame,
  current,
  sessions,
  mapOpen,
  drawer,
  onSeek,
  t,
}: {
  local: boolean;
  frame: number;
  current: number;
  sessions: readonly SessionEntry[];
  mapOpen: boolean;
  drawer: boolean;
  onSeek: (next: number, play?: boolean) => void;
  t: Translate;
}) {
  return (
    <aside inert={mapOpen} data-open={drawer}>
      <div className="word">
        <LogoMark width={20} height={15} /> CAPYBARA
        <Icon name="search" />
        <Icon name="inbox" />
      </div>
      <b className="org">
        <span>C</span>Capybara
        <Icon name="updown" />
      </b>
      <div>
        <Icon name="plus" />
        {t("新会话", "New chat")}
      </div>
      <div>
        <Icon name="agent" />
        {t("智能体", "Agents")}
      </div>
      <div>
        <Icon name="automations" />
        {t("自动化", "Automations")}
      </div>
      {!local && (
        <button type="button" onClick={() => onSeek(7)}>
          <Icon name="kanban" />
          {t("项目协作", "Projects")}
        </button>
      )}
      <small>{t("会话", "Conversations")}</small>
      {sessions.map(([label, id, dest], i) =>
        i > frame ? null : (
          <div className="session" key={label}>
            <b>
              <Mark id={id} />
              {NAMES[id]}
              <Icon name="chevron" />
            </b>
            <button
              type="button"
              aria-pressed={current === i}
              onClick={() => onSeek(sessionTargetFrame(i, local, frame, dest))}
            >
              {label}
              {local && frame < 7 && <i />}
            </button>
          </div>
        ),
      )}
      <div className="account">
        <span>A</span>Alex Chen
        <Icon name="gear" />
      </div>
    </aside>
  );
}
