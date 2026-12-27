import { Icon } from "../icons";
import type { Translate } from "./helpers";

export function ToolCall({
  toolKey,
  label,
  detail,
  link,
  expanded,
  onToggle,
  onSeek,
  t,
}: {
  toolKey: string;
  label: string;
  detail: string;
  link?: number;
  expanded: boolean;
  onToggle: () => void;
  onSeek: (next: number, play?: boolean) => void;
  t: Translate;
}) {
  return (
    <div className="tool">
      <button type="button" aria-expanded={expanded} onClick={onToggle}>
        <i />
        <code>{toolKey}</code>
        <span>{label}</span>
        <Icon name="chevron" />
      </button>
      {expanded && (
        <div className="tool-detail">
          {detail}{" "}
          {link !== undefined && (
            <button type="button" onClick={() => onSeek(link)}>
              {t("查看会话", "Open chat")} ↗
            </button>
          )}
        </div>
      )}
    </div>
  );
}
